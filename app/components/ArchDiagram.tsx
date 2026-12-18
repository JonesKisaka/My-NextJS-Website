// Architecture diagrams for the project cards and detail pages.
// Every diagram draws on a 640×360 canvas so it fills a 16:9 cover.

export type DiagramName = 'platform' | 'ci' | 'gitops' | 'iac' | 'workflow' | 'wmbus'

const TITLES: Record<DiagramName, string> = {
  platform: 'LyfeyTech platform architecture: browser, Next.js route handlers and the services behind them',
  ci: 'CI/CD pipeline: pull request, CI gate, multi-arch Buildx build and push to GHCR',
  gitops: 'GitOps loop: Flux image automation commits new tags to Git and rolls them out to k3s',
  iac: 'Terraform imports live Vercel and GitHub resources and keeps state in S3',
  workflow: 'Team workflow: feature branches and Dependabot PRs pass required checks and review before main',
  wmbus: 'Wireless M-Bus telegram layout and the decode pipeline',
}

export default function ArchDiagram({ name }: { name: DiagramName }) {
  const head = `dg-head-${name}`
  return (
    <svg className="diagram" viewBox="0 0 640 360" role="img" aria-label={TITLES[name]}>
      <title>{TITLES[name]}</title>
      <defs>
        <marker id={head} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0L10 5L0 10z" className="dg-headfill" />
        </marker>
      </defs>
      {DIAGRAMS[name](head)}
    </svg>
  )
}

type BoxProps = {
  x: number; y: number; w: number; h: number
  label: string; sub?: string; fs?: number; accent?: boolean
}

function Box({ x, y, w, h, label, sub, fs = 14, accent }: BoxProps) {
  const cx = x + w / 2
  const cy = y + h / 2
  return (
    <g className={accent ? 'dg-box dg-accent' : 'dg-box'}>
      <rect x={x} y={y} width={w} height={h} rx={8} />
      <text x={cx} y={sub ? cy - 3 : cy + fs * 0.35} textAnchor="middle" className="dg-label" style={{ fontSize: fs }}>
        {label}
      </text>
      {sub && (
        <text x={cx} y={cy + 14} textAnchor="middle" className="dg-sub">
          {sub}
        </text>
      )}
    </g>
  )
}

function Group({ x, y, w, h, label }: { x: number; y: number; w: number; h: number; label: string }) {
  return (
    <g className="dg-group">
      <rect x={x} y={y} width={w} height={h} rx={10} />
      <text x={x + 12} y={y + 17}>{label}</text>
    </g>
  )
}

function Arrow({ d, head, dashed, both }: { d: string; head: string; dashed?: boolean; both?: boolean }) {
  return (
    <path
      d={d}
      className={dashed ? 'dg-arrow dg-dashed' : 'dg-arrow'}
      markerEnd={`url(#${head})`}
      markerStart={both ? `url(#${head})` : undefined}
    />
  )
}

function Note({ x, y, children, anchor = 'start' }: { x: number; y: number; children: string; anchor?: 'start' | 'middle' | 'end' }) {
  return <text x={x} y={y} textAnchor={anchor} className="dg-note">{children}</text>
}

const DIAGRAMS: Record<DiagramName, (head: string) => JSX.Element> = {
  platform: (head) => (
    <>
      <Box x={20} y={140} w={110} h={70} label="Browser" sub="Next.js UI" />
      <Arrow d="M130 175H170" head={head} />

      <Group x={170} y={20} w={240} h={320} label="NEXT.JS 16 · ROUTE HANDLERS" />
      <Box x={185} y={45} w={210} h={52} label="Auth forms" sub="browser + server clients" />
      <Box x={185} y={110} w={210} h={52} label="Rate limit · Turnstile" sub="fails open after 2 s" />
      <Box x={185} y={175} w={210} h={52} label="Checkout · verify" sub="HMAC-SHA512 webhook" accent />
      <Box x={185} y={240} w={210} h={52} label="complete_order()" sub="idempotent DB transaction" accent />

      <Box x={460} y={25} w={160} h={52} label="Supabase" sub="Auth · Postgres RLS" accent />
      <Box x={460} y={90} w={160} h={52} label="Paystack · PayPal" fs={13} />
      <Box x={460} y={155} w={160} h={52} label="Upstash Redis" sub="sliding window" />
      <Box x={460} y={220} w={160} h={52} label="Resend" sub="transactional email" />
      <Box x={460} y={285} w={160} h={52} label="Sentry" sub="client · server · edge" />
      <Arrow d="M410 51H460" head={head} />
      <Arrow d="M410 116H460" head={head} both />
      <Arrow d="M410 181H460" head={head} />
      <Arrow d="M410 246H460" head={head} />
      <Arrow d="M410 311H460" head={head} dashed />
    </>
  ),

  ci: (head) => (
    <>
      <Box x={20} y={40} w={130} h={56} label="Pull request" sub="feature branch" />
      <Box x={190} y={40} w={200} h={56} label="CI gate" sub="lint · tsc · test · build" accent />
      <Box x={430} y={40} w={190} h={56} label="merge → main" sub="CI reused as a gate" />
      <Arrow d="M150 68H190" head={head} />
      <Arrow d="M390 68H430" head={head} />

      <Arrow d="M525 96V122H320V150" head={head} />

      <Box x={20} y={175} w={150} h={60} label="Build secret" sub="mount=type=secret" />
      <Arrow d="M170 205H210" head={head} dashed />

      <Group x={210} y={150} w={220} h={110} label="DOCKER BUILDX + QEMU" />
      <Box x={222} y={185} w={96} h={56} label="linux/" sub="amd64" fs={13} accent />
      <Box x={322} y={185} w={96} h={56} label="linux/" sub="arm64" fs={13} accent />

      <Box x={470} y={175} w={150} h={60} label="GHCR" sub="main-<ts>-<sha>" />
      <Arrow d="M430 205H470" head={head} />

      <Box x={210} y={290} w={220} h={44} label="GHA layer cache" fs={13} />
      <Arrow d="M320 260V290" head={head} both dashed />
      <Note x={445} y={308}>env SHA-256 fingerprint</Note>
      <Note x={445} y={324}>busts the right layer</Note>
    </>
  ),

  gitops: (head) => (
    <>
      <Box x={20} y={45} w={140} h={60} label="GHCR" sub="multi-arch images" />
      <Arrow d="M160 75H200" head={head} />

      <Group x={190} y={18} w={430} h={102} label="FLUX IMAGE AUTOMATION" />
      <Box x={200} y={46} w={128} h={60} label="ImageRepository" sub="poll every 2m" fs={12} />
      <Box x={338} y={46} w={118} h={60} label="ImagePolicy" sub="newest main-*" fs={12} />
      <Box x={466} y={46} w={146} h={60} label="ImageUpdateAutomation" sub="rewrite tag" fs={10.5} accent />
      <Arrow d="M328 76H338" head={head} />
      <Arrow d="M456 76H466" head={head} />

      <Arrow d="M539 106V150" head={head} />
      <Note x={531} y={140} anchor="end">commit + push</Note>

      <Box x={440} y={150} w={180} h={60} label="Git repo" sub="single source of truth" accent />
      <Box x={200} y={150} w={200} h={60} label="kustomize-controller" sub="SOPS + age decrypt" />
      <Arrow d="M440 180H400" head={head} />

      <Arrow d="M300 210V250" head={head} />
      <Note x={308} y={235}>apply</Note>
      <Arrow d="M90 105V250" head={head} dashed />
      <Note x={98} y={180}>pull image</Note>

      <Group x={20} y={250} w={600} h={92} label="K3S · RASPBERRY PI 4" />
      <Box x={40} y={275} w={160} h={52} label="Traefik ingress" fs={13} />
      <Box x={230} y={275} w={150} h={52} label="ClusterIP Service" fs={12} />
      <Box x={410} y={275} w={190} h={52} label="Deployment ×2" sub="maxUnavailable: 0" accent />
      <Arrow d="M200 301H230" head={head} />
      <Arrow d="M380 301H410" head={head} />
    </>
  ),

  iac: (head) => (
    <>
      <Note x={20} y={26}>LIVE RESOURCES</Note>
      <Box x={20} y={40} w={170} h={60} label="Vercel project" sub="framework · Node · Git" />
      <Box x={20} y={130} w={170} h={60} label="GitHub repo" sub="repository settings" />
      <Box x={20} y={220} w={170} h={60} label="Env variables" sub="sensitive: write-only" />

      <Arrow d="M190 70L258 128" head={head} both />
      <Arrow d="M190 160H258" head={head} both />
      <Arrow d="M190 250L258 192" head={head} both />

      <Box x={260} y={110} w={150} h={100} label="Terraform" sub="import · plan · apply" accent />

      <Note x={470} y={56}>REMOTE STATE</Note>
      <Box x={470} y={70} w={150} h={60} label="S3 backend" sub="terraform.tfstate" />
      <Box x={470} y={190} w={150} h={60} label="use_lockfile" sub="S3-native locking" />
      <Arrow d="M410 140L470 105" head={head} both />
      <Arrow d="M410 180L470 215" head={head} />

      <Note x={20} y={322}>import blocks pulled live config into code without touching production;</Note>
      <Note x={20} y={340}>drift now shows up in terraform plan instead of in production.</Note>
    </>
  ),

  workflow: (head) => (
    <>
      <Box x={20} y={30} w={150} h={44} label="feature/dev-a" fs={13} />
      <Box x={20} y={86} w={150} h={44} label="feature/dev-b" fs={13} />
      <Box x={20} y={142} w={150} h={56} label="Dependabot" sub="grouped · weekly" />
      <Arrow d="M170 52L210 92" head={head} />
      <Arrow d="M170 108H210" head={head} />
      <Arrow d="M170 170L210 128" head={head} dashed />

      <Box x={210} y={70} w={170} h={80} label="Pull request" sub="PR template" />
      <Box x={420} y={70} w={200} h={80} label="Required checks" sub="lint · tsc · test · build" accent />
      <Arrow d="M380 110H420" head={head} />

      <Arrow d="M520 150V190H295V230" head={head} />

      <Box x={210} y={230} w={170} h={70} label="Code review" sub="approve → merge" />
      <Box x={420} y={230} w={200} h={70} label="main" sub="→ CI/CD → GHCR → Flux" accent />
      <Arrow d="M380 265H420" head={head} />

      <text x={20} y={262} className="dg-stat">≈50</text>
      <Note x={20} y={284}>PRs reviewed and</Note>
      <Note x={20} y={300}>merged this way</Note>
    </>
  ),

  wmbus: (head) => {
    const cells: [string, string, number][] = [
      ['L', '1B', 50], ['C', '1B', 50], ['M', '2B', 70], ['A', '6B', 120],
      ['CI', '1B', 50], ['ACC', '1B', 55], ['ST', '1B', 50], ['CFG', '2B', 70], ['payload', 'n×16B', 85],
    ]
    let x = 20
    return (
      <>
        <Note x={20} y={40}>LINK LAYER</Note>
        <Note x={310} y={40}>SHORT HEADER</Note>
        <Note x={535} y={40}>ENCRYPTED</Note>
        {cells.map(([label, size, w], i) => {
          const cx = x
          x += w
          return (
            <Box key={label} x={cx} y={50} w={w} h={56} label={label} sub={size}
              fs={label === 'payload' ? 12 : 14} accent={i === cells.length - 1} />
          )
        })}

        <Arrow d="M320 120V170H85V215" head={head} />
        <Note x={328} y={150}>per-frame decode</Note>

        <Box x={20} y={215} w={130} h={64} label="Frame check" sub="reject bad length" fs={13} />
        <Box x={176} y={215} w={130} h={64} label="AES-128" sub="per-meter key" accent />
        <Box x={332} y={215} w={130} h={64} label="DIF / VIF" sub="data records" />
        <Box x={488} y={215} w={130} h={64} label="Reading" sub="normalised output" accent />
        <Arrow d="M150 247H176" head={head} />
        <Arrow d="M306 247H332" head={head} />
        <Arrow d="M462 247H488" head={head} />

        <Note x={20} y={326}>Validated on Sharky 774 · Axioma · Sontex 566 · Supercal 539 · Euris 2</Note>
      </>
    )
  },
}
