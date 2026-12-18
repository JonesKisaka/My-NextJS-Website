import { Callout, PiLabDrawing, Scenario, ScenarioIndex, SpecTable, StatStrip } from '../../components/Tour'

const SCENARIOS = [
  { id: 'bad-image', title: 'A broken image ships', verdict: 'The old version keeps serving.' },
  { id: 'pod-dies', title: 'A pod hangs or crashes', verdict: 'It is restarted; the other replica carries traffic.' },
  { id: 'hand-edit', title: 'Someone edits the cluster by hand', verdict: 'Flux puts it back.' },
  { id: 'branch-image', title: 'A feature-branch image lands in GHCR', verdict: 'Flux ignores it.' },
  { id: 'github-down', title: 'GitHub or GHCR goes down', verdict: 'Nothing that is running stops.' },
  { id: 'secret-leak', title: 'The repo leaks', verdict: 'The secrets in it are ciphertext.' },
  { id: 'pi-dies', title: 'The Pi, its SD card or the HDD dies', verdict: 'The Pi copy goes down; nothing is lost.' },
]

export default function GitOpsTour() {
  return (
    <>
      <StatStrip
        stats={[
          { value: '1', label: 'node, the Pi on my desk' },
          { value: '2', label: 'replicas behind Traefik' },
          { value: '≤ 8 min', label: 'image push → rollout start' },
          { value: '0', label: 'manual deploy steps' },
        ]}
      />
      <p className="tour-small">
        The 8 minutes is the worst case of the polling intervals added up: GHCR is scanned every 2
        minutes, the tag commit runs every 5, and Git is fetched every minute.
      </p>

      <h2>What sits on the desk</h2>
      <figure className="tour-figure">
        <PiLabDrawing />
      </figure>
      <ol className="tour-devices">
        <li>
          <Callout n={1} />
          <div>
            <strong>Laptop.</strong> Where manifests are written, secrets are encrypted with{' '}
            <code>sops</code>, and the <code>flux</code> CLI is run. Its kubectl context points at
            the Pi. App changes go through Git, not <code>kubectl apply</code>.
          </div>
        </li>
        <li>
          <Callout n={2} />
          <div>
            <strong>LAN router.</strong> The <code>10.0.10.0/24</code> network. The Pi&apos;s API
            server and Traefik both answer on <code>10.0.10.20</code>, where the ingress serves{' '}
            <code>pi.lyfeytech.co.ke</code>.
          </div>
        </li>
        <li>
          <Callout n={3} />
          <div>
            <strong>Raspberry Pi 4.</strong> A single-node k3s cluster, so it is both control plane
            and worker. It runs the Flux controllers, the bundled Traefik ingress and the two
            LyfeyTech pods. The images are built for <code>linux/arm64</code> for this board.
          </div>
        </li>
        <li>
          <Callout n={4} />
          <div>
            <strong>microSD card.</strong> Boot only. SD cards survive a limited number of write
            cycles, and a Kubernetes node writes constantly, so the card is kept out of the write
            path.
          </div>
        </li>
        <li>
          <Callout n={5} />
          <div>
            <strong>500 GB hard drive.</strong> Connected over USB as the Pi&apos;s mass storage.
            The data is stored here, so the cluster&apos;s writes land on a disk built for them
            instead of wearing out the SD card.
          </div>
        </li>
        <li>
          <Callout n={6} />
          <div>
            <strong>USB-C power.</strong> After a power cut, k3s and Flux start with the Pi and
            reconcile back to whatever Git says.
          </div>
        </li>
      </ol>

      <h2>How a deploy reaches the Pi</h2>
      <p>
        An <code>ImageRepository</code> polls GHCR every 2 minutes. An <code>ImagePolicy</code>{' '}
        filters for <code>main-&lt;timestamp&gt;-&lt;sha&gt;</code> and picks the newest
        numerically. An <code>ImageUpdateAutomation</code> rewrites the tag at a marker in{' '}
        <code>deployment.yaml</code> and pushes the commit as <code>fluxcdbot</code>, so Git stays the
        single source of truth for what is running. The <code>lyfeytech</code> Kustomization then
        applies the change.
      </p>
      <pre className="deepdive-code">{`image: ghcr.io/joneskisaka/lyfeytech-ui:main-20261211224313-a79dce4 # {"$imagepolicy": "flux-system:lyfeytech-ui"}`}</pre>
      <p>
        Every deploy is therefore a commit with the same message,{' '}
        <code>chore(lyfeytech): deploy new lyfeytech-ui image</code>, which makes the Git log the
        deploy history, and makes rollback a <code>git revert</code>.
      </p>

      <h2>When something breaks</h2>
      <ScenarioIndex items={SCENARIOS} />

      <Scenario {...SCENARIOS[0]}>
        <p>
          A new pod only receives traffic once its readiness probe (<code>GET /</code> every 10 s)
          passes, and the rollout uses <code>maxUnavailable: 0</code> / <code>maxSurge: 1</code>, so
          an old pod is removed only after a new one is ready. A build that crashes on start or
          can&apos;t serve its home page never replaces anything. The Kustomization has{' '}
          <code>wait: true</code> and a 5-minute timeout, so the stuck rollout shows up as a failed
          reconciliation in <code>flux get kustomizations</code> instead of silently hanging.
        </p>
        <p>Recovery is a revert. Automation is paused first, or it would put the newest tag straight back:</p>
        <pre className="deepdive-code">{`flux suspend image update lyfeytech
git revert <deploy commit> && git push
flux resume image update lyfeytech     # once the fix is built`}</pre>
      </Scenario>

      <Scenario {...SCENARIOS[1]}>
        <p>
          A TCP liveness probe checks the app port every 20 s, so a hung Next.js process is
          restarted rather than left half-alive. The memory limit is 512&nbsp;Mi: a leak gets that one
          container OOM-killed and restarted, not the whole Pi swapping to a halt. Two replicas sit
          behind one Service, so the other pod keeps answering while it comes back.
        </p>
      </Scenario>

      <Scenario {...SCENARIOS[2]}>
        <p>
          The <code>lyfeytech</code> Kustomization re-applies <code>apps/lyfeytech</code> every 5
          minutes, so a <code>kubectl edit</code> or <code>kubectl scale</code> lasts until the next
          reconcile. <code>prune: true</code> works the other way too: anything deleted from Git is
          deleted from the cluster. The only thing that writes to the repo on its own is the image
          automation, and it only touches the tag marker.
        </p>
      </Scenario>

      <Scenario {...SCENARIOS[3]}>
        <p>
          CI pushes several tags for every image: <code>sha-*</code>, semver, and{' '}
          <code>main-&lt;timestamp&gt;-&lt;sha&gt;</code>, which it only adds on the default branch.
          The policy only accepts the last form, and orders by the extracted timestamp rather than by
          push time, so a slow build that finishes late can&apos;t overwrite a newer one.
        </p>
        <pre className="deepdive-code">{`filterTags:
  pattern: '^main-(?P<ts>[0-9]{14})-[a-f0-9]+$'
  extract: '$ts'
policy:
  numerical:
    order: asc`}</pre>
      </Scenario>

      <Scenario {...SCENARIOS[4]}>
        <p>
          The pods keep running what they have. With <code>imagePullPolicy: IfNotPresent</code> a
          restarted pod reuses the image already on the Pi, so it doesn&apos;t need GHCR either. What
          stops is change: Flux can&apos;t fetch Git or scan the registry, so no new deploys happen
          until they are back, and then the controllers catch up on their next interval with nothing to
          do by hand.
        </p>
      </Scenario>

      <Scenario {...SCENARIOS[5]}>
        <p>
          Only <code>secret.enc.yaml</code> is committed, and SOPS encrypts its <code>data</code> and{' '}
          <code>stringData</code> fields with an age key, so the key names stay readable in review but
          the values don&apos;t. The plaintext <code>secret.yaml</code> is in{' '}
          <code>.gitignore</code>. Flux decrypts in the cluster, using the private key stored there as
          the <code>sops-age</code> Secret.
        </p>
        <p>
          The real asset is therefore the age private key, which never goes in Git. If it leaks, the
          fix is to rotate the values at Supabase, Paystack and the other providers, then re-encrypt
          with a new key.
        </p>
      </Scenario>

      <Scenario {...SCENARIOS[6]}>
        <p>
          With one node there is no failover: when the Pi stops, <code>pi.lyfeytech.co.ke</code>{' '}
          stops. The public site at lyfeytech.co.ke is served from Vercel, so it is unaffected. Nothing needs restoring from a backup, because everything the cluster runs is
          described in Git. A dead SD card is the cheap case: it only holds the boot files,
          so a freshly flashed card brings the Pi back onto the data already on the HDD. A dead HDD
          takes the cluster&apos;s local data with it, but that is rebuilt from Git too, and the
          platform&apos;s own data lives in Supabase, not on the Pi. What has to be put back by hand is the short list of things that
          deliberately aren&apos;t in Git:
        </p>
        <SpecTable
          head={['In Git (Flux restores it)', 'Outside Git (recreate by hand)']}
          rows={[
            ['Flux components and sync config', <><code>sops-age</code>: the age private key</>],
            ['Namespace, Deployment, Service, Ingress', <><code>ghcr-auth</code>: registry token for the scanner</>],
            ['ConfigMap and encrypted Secret', <><code>ghcr-pull</code>: registry token for the pods</>],
            ['Image policy and automation', 'Flux deploy key (bootstrap makes a new one)'],
          ]}
        />
        <ol className="tour-steps">
          <li>Replace whichever part failed: flash a new card, or attach a new drive as the data disk, and install k3s.</li>
          <li>
            Bootstrap Flux against the same repo and path. It finds <code>clusters/pi</code> already
            there and starts applying it.
            <pre className="deepdive-code">{`flux bootstrap github --owner=JonesKisaka --repository=pi-k8s \\
  --personal --branch=main --path=clusters/pi --read-write-key \\
  --components-extra=image-reflector-controller,image-automation-controller`}</pre>
          </li>
          <li>
            Recreate <code>sops-age</code>, <code>ghcr-auth</code> and <code>ghcr-pull</code>. Until
            they exist the app Kustomization fails to decrypt and the pods can&apos;t pull, and both
            clear themselves on the next reconcile.
          </li>
        </ol>
      </Scenario>

      <h2>What broke while building it</h2>
      <p>
        The cluster went from first commit to working deploys over 11–12 December 2026, and each
        fix is a commit in the repo:
      </p>
      <SpecTable
        head={['Symptom', 'Cause', 'Fix']}
        rows={[
          [
            'Flux could not scan the registry',
            <>Image written as <code>ghcr.io/JonesKisaka/…</code>: OCI references must be lowercase</>,
            <>Lowercased to <code>joneskisaka</code></>,
          ],
          [
            'Pods could not pull the image',
            'The GHCR package is private',
            <>Added a <code>ghcr-pull</code> imagePullSecret</>,
          ],
          [
            'Nothing to deploy on day one',
            <>The marker held a placeholder tag, <code>main-20261210000000-0000000</code>, that no image had</>,
            'Pinned a real image by sha digest until CI produced main-* tags',
          ],
          [
            'The Namespace manifest was a cluster snapshot',
            <>It was copied from <code>kubectl get -o yaml</code>, with <code>uid</code>, <code>resourceVersion</code> and <code>status</code> in it</>,
            'Cut down to just the name: Git holds desired state, not a snapshot',
          ],
        ]}
      />

      <h2>Watching it</h2>
      <p>Day to day the cluster is checked from the laptop with the Flux CLI:</p>
      <pre className="deepdive-code">{`flux get kustomizations     # is Git applied, and did the last rollout finish?
flux get images all         # newest tag seen, and the one the policy picked
flux logs --follow          # controller logs while a deploy goes through`}</pre>

      <h2>Tech specs</h2>
      <SpecTable
        rows={[
          ['Node', 'Raspberry Pi 4, single node, arm64'],
          ['Storage', 'microSD for boot · 500 GB USB HDD for data, keeping writes off the SD card'],
          ['Kubernetes', 'k3s with its bundled Traefik ingress'],
          ['GitOps', 'Flux v2.10.2 with the image reflector and image automation controllers'],
          ['Git sync', <><code>GitRepository</code> every 1 m, over SSH</>],
          ['Apply', <><code>Kustomization</code> every 5 m, <code>prune</code>, <code>wait</code>, 5 m timeout</>],
          ['Registry scan', <><code>ImageRepository</code> every 2 m</>],
          ['Tag commits', <><code>ImageUpdateAutomation</code> every 5 m, Setters strategy, as fluxcdbot</>],
          ['App', '2 replicas · 100m CPU / 192 Mi requested · 512 Mi limit · port 3000'],
          ['Probes', 'Readiness GET / every 10 s · liveness TCP every 20 s'],
          ['Secrets', 'SOPS + age, data/stringData only, decrypted in-cluster'],
        ]}
      />
    </>
  )
}
