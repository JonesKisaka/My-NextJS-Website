import type { ReactNode } from 'react'
import type { DiagramName } from '../components/ArchDiagram'
import GitOpsTour from './tours/GitOpsTour'

export type ProjectImage = { src: string; alt: string }

export type ProjectCover =
  | { kind: 'diagram'; diagram: DiagramName }
  | { kind: 'screenshot'; image: ProjectImage }
  | { kind: 'photos'; images: ProjectImage[] }

export type ProjectLink =
  | { kind: 'site' | 'github' | 'linkedin' | 'medium'; href: string; label: string }
  | { kind: 'private'; label: string }

export type Project = {
  slug: string
  group: 'software' | 'embedded'
  kind: string
  title: string
  /** Spans the full grid width with the cover beside the text. */
  featured?: boolean
  status: { label: string; tone: 'active' | 'complete' | 'ongoing' }
  org?: { name: string; tag?: { label: string; tone: 'open' | 'private' } }
  /** One or two sentences for the card. */
  summary: string
  /** Opening paragraph on the detail page. */
  overview: ReactNode
  tags: string[]
  cover: ProjectCover
  /** Extra diagram shown in the detail page body, when the cover is not one. */
  diagram?: DiagramName
  gallery?: ProjectImage[]
  links: ProjectLink[]
  body: ReactNode
}

export const GROUPS = {
  software: { title: 'Software & DevOps — LyfeyTech', meta: '2026 · lyfeytech.co.ke' },
  embedded: { title: 'Embedded & Systems', meta: 'Linux kernel · RISC-V · RTOS · hardware' },
} as const

const LYFEYTECH = { name: 'LyfeyTech Technologies' }
const ABSMACH_OPEN = { name: 'Abstract Machines', tag: { label: 'Open Source', tone: 'open' as const } }

export const projects: Project[] = [
  /* ════════ SOFTWARE & DEVOPS ════════ */
  {
    slug: 'lyfeytech-platform',
    group: 'software',
    kind: 'Client platform',
    title: 'LyfeyTech Academy — Course & Payments Platform',
    featured: true,
    status: { label: 'Live', tone: 'active' },
    org: { name: 'LyfeyTech Technologies', tag: { label: 'Private Repo', tone: 'private' } },
    summary:
      'A production training platform for MikroTik, Huawei and Nokia certifications. I built the backend: Supabase schema and auth, Paystack and PayPal payments, email, rate limiting and monitoring.',
    overview: (
      <>
        A full-stack training platform for MikroTik, Huawei and Nokia networking certifications,
        with a catalogue of live and recorded courses, checkout, a course player and an admin
        dashboard. I built the backend and its integrations: the Supabase schema and auth, Paystack
        and PayPal payments, transactional email, rate limiting, bot protection and error
        monitoring. I also run the PR workflow with a frontend collaborator.
      </>
    ),
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Supabase Auth', 'PostgreSQL + RLS', 'Paystack', 'PayPal', 'Upstash Redis', 'Cloudflare Turnstile', 'Resend', 'Sentry'],
    cover: { kind: 'screenshot', image: { src: '/projects/lyfeytech-home.png', alt: 'LyfeyTech Academy home page' } },
    diagram: 'platform',
    gallery: [
      { src: '/projects/lyfeytech-home.png', alt: 'Home page on desktop' },
      { src: '/projects/lyfeytech-mobile.png', alt: 'Home page on mobile' },
    ],
    links: [
      { kind: 'site', href: 'https://lyfeytech.co.ke', label: 'lyfeytech.co.ke' },
      { kind: 'private', label: 'Private repository · LyfeyTech' },
    ],
    body: (
      <>
        <h2>Data model and auth</h2>
        <p>
          The academy schema covers profiles, trainers, courses, commerce and learning. It is built
          up through versioned Supabase migrations, with row-level security on the tables and
          storage buckets for lesson resources and course media. Auth forms use Supabase Auth with
          separate browser-side and server-side clients, so privileged keys never reach the browser.
          Public read endpoints serve course data as JSON, and seed data keeps local environments
          reproducible.
        </p>

        <h2>Payments you can trust</h2>
        <p>
          Orders are fulfilled only after Paystack confirms money moved: either the server verifies
          the transaction directly, or a webhook arrives with a valid HMAC-SHA512 signature, checked
          with a constant-time compare. The browser is never trusted. Completion runs as a single
          database transaction (<code>complete_order</code>) that is safe to call twice, so the
          webhook and the verify call can race and the student still gets exactly one enrolment and
          one confirmation email.
        </p>
        <pre className="deepdive-code">{`// Called from the verify endpoint or the verified webhook,
// whichever arrives first. Never from anything the browser says.
const { data: completedNow } = await admin.rpc("complete_order", {
  p_order_id: orderId,
  p_capture_id: String(transaction.id),
  p_amount_cents: transaction.amount,
  p_currency: transaction.currency,
});
if (completedNow) await sendEmail("enrolment-confirmation", orderId);`}</pre>

        <h2>Abuse protection</h2>
        <p>
          Public forms are rate-limited per IP with an Upstash Redis sliding window, because
          serverless instances can&apos;t share an in-memory counter. Cloudflare Turnstile screens
          bots. The limiter fails open after a 2&nbsp;s timeout so a Redis outage doesn&apos;t lock
          out real visitors. In production it fails closed if it is unconfigured, so a missing
          setting gets noticed.
        </p>

        <h2>Observability and maintenance</h2>
        <p>
          Sentry covers the client, server and edge runtimes, with session replay allowed through a
          strict content security policy. Dependabot opens grouped weekly PRs for npm and GitHub
          Actions, and every PR passes lint, type check, tests and a production build before it can
          merge.
        </p>
      </>
    ),
  },
  {
    slug: 'lyfeytech-ci',
    group: 'software',
    kind: 'DevOps',
    title: 'CI/CD: Multi-Arch Container Builds to GHCR',
    status: { label: 'Running', tone: 'active' },
    org: LYFEYTECH,
    summary:
      'A multi-stage, non-root Docker image for the Next.js app, built for amd64 and arm64 with Buildx after the CI gate passes, and pushed to GHCR with Flux-friendly tags.',
    overview: (
      <>
        I containerised the Next.js app as a multi-stage, standalone Docker image that runs as a
        non-root user. GitHub Actions reuses the CI workflow as a gate, then builds for{' '}
        <code>linux/amd64</code> and <code>linux/arm64</code> with QEMU and Buildx and pushes to GHCR
        with sortable, Flux-friendly tags.
      </>
    ),
    tags: ['GitHub Actions', 'Docker Buildx', 'QEMU', 'GHCR', 'Docker Compose'],
    cover: { kind: 'diagram', diagram: 'ci' },
    links: [{ kind: 'private', label: 'Private repository · LyfeyTech' }],
    body: (
      <>
        <h2>Secrets stay out of image layers</h2>
        <p>
          Next.js inlines public config at build time, so the build needs real values. These come
          from one <code>BUILD_ENV_FILE</code> secret, written to the runner&apos;s temp directory and
          mounted with <code>--mount=type=secret</code>. Only an allow-list of public keys is
          exported, so nothing ends up in an image layer, and the file is deleted in an{' '}
          <code>if: always()</code> step.
        </p>
        <h2>Cache that notices config changes</h2>
        <p>
          Builds use the GitHub Actions layer cache. A SHA-256 fingerprint of the env file is passed
          as a build arg, so changing a config value busts exactly the right layer instead of
          shipping a stale bundle.
        </p>
        <h2>Tags designed for automation</h2>
        <pre className="deepdive-code">{`tags: |
  type=sha,format=short
  type=raw,value=main-{{date 'YYYYMMDDHHmmss'}}-{{sha}},enable={{is_default_branch}}
  type=semver,pattern={{version}}
  type=semver,pattern={{major}}.{{minor}}`}</pre>
        <p>
          The timestamped <code>main-*</code> tag sorts numerically, which is what the Flux image
          policy on the cluster keys off.
        </p>
      </>
    ),
  },
  {
    slug: 'lyfeytech-gitops',
    group: 'software',
    kind: 'DevOps',
    title: 'GitOps on a Raspberry Pi k3s Cluster',
    status: { label: 'Running', tone: 'active' },
    org: { name: 'LyfeyTech · Home Lab' },
    summary:
      'k3s on a Raspberry Pi 4, reconciled by Flux v2. Flux watches GHCR, commits the newest image tag back to Git and rolls it out, so a merge to main reaches the cluster with no manual steps.',
    overview: (
      <>
        A self-hosted deployment target for the platform: k3s on a Raspberry Pi 4, reconciled by
        Flux v2 from a Git repo. Flux watches GHCR, writes the newest image tag back into the
        manifests and applies them, so a merge to main reaches the cluster with no manual steps.
      </>
    ),
    tags: ['Kubernetes', 'k3s', 'Flux CD', 'Kustomize', 'Traefik', 'SOPS + age', 'Raspberry Pi'],
    cover: { kind: 'diagram', diagram: 'gitops' },
    links: [{ kind: 'private', label: 'Private repository · LyfeyTech' }],
    body: <GitOpsTour />,
  },
  {
    slug: 'lyfeytech-iac',
    group: 'software',
    kind: 'DevOps',
    title: 'Infrastructure as Code with Terraform',
    status: { label: 'In Progress', tone: 'ongoing' },
    org: LYFEYTECH,
    summary:
      'The hand-configured Vercel project, env vars and GitHub repo settings, imported into Terraform so they are reviewable and protected from drift, with state in S3.',
    overview: (
      <>
        The platform&apos;s Vercel project, environment variables and GitHub repository settings
        were configured by hand. I brought them under Terraform by importing the live resources, so
        the configuration is reviewable, reproducible and protected from drift. State is stored
        remotely in S3 with native state locking.
      </>
    ),
    tags: ['Terraform', 'Vercel Provider', 'GitHub Provider', 'AWS S3 Backend'],
    cover: { kind: 'diagram', diagram: 'iac' },
    links: [{ kind: 'private', label: 'Private repository · LyfeyTech' }],
    body: (
      <>
        <h2>Import, don&apos;t recreate</h2>
        <p>
          Terraform <code>import</code> blocks with config generation pulled the existing Vercel
          project (framework, Node version, Git integration, fork protection) and the GitHub
          repository into code without touching production. Sensitive env values stay write-only and
          are never stored in the config.
        </p>
        <h2>Remote state</h2>
        <pre className="deepdive-code">{`backend "s3" {
  key          = "vercel/terraform.tfstate"
  use_lockfile = true   # S3-native locking, no DynamoDB table
}`}</pre>
      </>
    ),
  },
  {
    slug: 'team-workflow',
    group: 'software',
    kind: 'DevOps',
    title: 'Team Workflow & Supply-Chain Hygiene',
    status: { label: 'Running', tone: 'active' },
    org: LYFEYTECH,
    summary:
      'Feature branches, PR templates, required CI checks and conventional commits for a two-person team, with grouped Dependabot updates. About 50 PRs reviewed and merged.',
    overview: (
      <>
        I set up how the two-person team ships: feature branches per developer, PR templates,
        required CI checks and conventional commits. Dependabot raises grouped minor and patch
        updates for npm and GitHub Actions. About 50 PRs have been reviewed and merged this way,
        keeping the platform on current Next.js, React and Actions releases.
      </>
    ),
    tags: ['GitHub PRs', 'Dependabot', 'Code Review', 'Conventional Commits'],
    cover: { kind: 'diagram', diagram: 'workflow' },
    links: [{ kind: 'private', label: 'Private repository · LyfeyTech' }],
    body: (
      <>
        <h2>Every change goes through a PR</h2>
        <p>
          Each developer works on their own feature branch, and changes land on <code>main</code>{' '}
          through a PR: it opens from the template, the required checks (lint, type check, tests and a
          production build) must pass, and the other developer reviews it before it merges.
          Conventional commit messages keep the history readable.
        </p>
        <h2>Dependencies stay current</h2>
        <p>
          Dependabot groups minor and patch updates for npm and GitHub Actions into weekly PRs, so
          upgrades arrive as a few reviewable changes instead of a stream of single-package bumps.
          They pass the same checks as feature work, which is how the platform stays on current
          Next.js, React and Actions releases.
        </p>
        <h2>Where it leads</h2>
        <p>
          A merge to <code>main</code> starts the{' '}
          <a href="/projects/lyfeytech-ci">container build</a>, and the{' '}
          <a href="/projects/lyfeytech-gitops">GitOps loop</a> rolls the new image out to the cluster.
        </p>
      </>
    ),
  },

  /* ════════ EMBEDDED & SYSTEMS ════════ */
  {
    slug: 'a1',
    group: 'embedded',
    kind: 'Linux kernel',
    title: 'A1 — Linux-Based Smart Meter Gateway (RISC-V Driver Bring-Up)',
    status: { label: 'Active', tone: 'active' },
    org: ABSMACH_OPEN,
    summary:
      "Ported Espressif's ESP-Hosted Wi-Fi/BLE driver from the Raspberry Pi to the BeagleV-Fire (PolarFire SoC), landing a real wlan0 over an FPGA-routed SPI bus, and patched option.ko for a SIM7080G modem.",
    overview: (
      <>
        Brought a Wi-Fi/BLE network device driver up on a non-reference RISC-V platform: the
        BeagleV-Fire (Microchip PolarFire SoC). Ported Espressif&apos;s ESP-Hosted driver, which
        treats an ESP32-C6 as the Linux host&apos;s radio over SPI, from its Raspberry Pi origins to
        a board with an FPGA-routed SPI bus, landing a real <code>wlan0</code> interface backed by
        the kernel&apos;s cfg80211 subsystem. Separately patched the in-tree <code>option.ko</code>{' '}
        USB serial driver to bind the SIM7080G cellular modem for NB-IoT.
      </>
    ),
    tags: ['Linux Kernel', 'Device Drivers', 'Device Tree', 'SPI Subsystem', 'GPIO / gpiolib', 'IRQ Handling', 'cfg80211', 'USB Serial (option.ko)', 'RISC-V', 'BeagleV-Fire', 'PolarFire SoC'],
    cover: {
      kind: 'photos',
      images: [
        { src: '/beagle.png', alt: 'BeagleV-Fire (PolarFire SoC)' },
        { src: '/a0.png', alt: 'A0 board, used as the A1 cape' },
      ],
    },
    gallery: [
      { src: '/beagle.png', alt: 'BeagleV-Fire, the RISC-V host' },
      { src: '/a0.png', alt: 'A0 board, used as the ESP32-C6 cape' },
      { src: '/image-35.png', alt: 'ESP32-C6 firmware boot log: SPI transport and BLE controller up' },
      { src: '/image-32.png', alt: 'hciconfig on the BeagleV-Fire: hci0 up on the UART bus' },
      { src: '/image-30.png', alt: 'bluetoothctl scanning through the ESP32-C6' },
      { src: '/image-25.png', alt: 'Advertising as beagle-esp-bluetooth' },
      { src: '/Screenshot_2026-04-29-21-11-25-565_no.nordicsemi.android.mcp.jpg', alt: 'Phone connected to the board in nRF Connect' },
      { src: '/image-28.png', alt: "The board resolving the phone's GATT services" },
    ],
    links: [
      { kind: 'github', href: 'https://github.com/absmach/a1', label: 'GitHub' },
      // TODO: add { kind: 'medium', href: <published write-up URL>, label: 'Read the write-up' }
    ],
    body: (
      <>
        <h2>Objective</h2>
        <p>
          ESP-Hosted lets a Linux host offload its wireless stack to an ESP32, carrying 802.11 frames
          over SPI with two out-of-band GPIO signals (handshake and data-ready). The driver was
          written, tested, and documented exclusively against the Raspberry Pi. The goal was a
          working <code>wlan0</code> on the BeagleV-Fire that could scan, associate, and route
          traffic, which meant debugging every layer of the Linux device model on a board the driver
          had never seen.
        </p>

        <h2>Device tree: resolving a chip-select conflict</h2>
        <p>
          The first <code>insmod</code> failed with <code>spi spi0.0: chipselect 0 already in use</code>.
          The base DTS instantiated a placeholder SPI device (
          <code>compatible = &quot;rohm,dh2228fv&quot;</code>, the well-known spidev stand-in) that
          claimed CS0 before the driver&apos;s <code>spi_new_device()</code> could register its own.
          The fix was to remove the offending child node from the SPI controller, recompile the DTS
          with <code>dtc</code>, and install the new DTB, keeping a golden copy aside after one
          in-place edit dropped the board to a bare U-Boot prompt.
        </p>
        <pre className="deepdive-code">{`spi@20108000 {
    compatible = "microchip,mpfs-spi";
    esp32_spi@0 {                      /* ← removed: it squats on CS0 */
        compatible = "rohm,dh2228fv";
        reg = <0>;
    };
};`}</pre>

        <h2>GPIO subsystem: per-controller line numbering</h2>
        <p>
          The driver hard-coded Raspberry Pi BCM numbers (e.g. GPIO 22). On the BeagleV-Fire,
          gpiolib allocates line numbers dynamically: the six gpiochips start at 512, so GPIO 22
          simply does not exist (the request returned <code>-EPROBE_DEFER</code>). I read the live
          mapping from <code>/sys/kernel/debug/gpio</code> and remapped the handshake and data-ready
          signals to the actual line numbers behind the physical header pins.
        </p>

        <h2>Interrupt routing: not every gpiochip is IRQ-capable</h2>
        <p>
          With valid line numbers the GPIO request succeeded, but requesting an interrupt returned{' '}
          <code>-EINVAL</code>. Cross-referencing <code>/proc/interrupts</code> showed only the
          SoC&apos;s MPFS GPIO controller (<code>gpiochip2</code>) registers an interrupt parent; the
          FPGA-fabric COREGPIO controllers can do level I/O but expose no irqchip. Moving the
          handshake/data-ready lines onto <code>gpiochip2</code> let <code>request_irq()</code>{' '}
          succeed, and the IRQs then incremented on every ESP transaction.
        </p>

        <h2>Driver instrumentation &amp; signal-integrity debugging</h2>
        <p>
          The IRQs fired but no netdev registered: the protocol handshake never completed. I
          instrumented <code>esp_spi_work()</code> with a <code>print_hex_dump()</code> of the RX
          buffer right after <code>spi_sync_transfer()</code>, gated at <code>KERN_ERR</code> so it
          surfaced regardless of the driver&apos;s verbosity. The dump turned a guessing game into a
          decision tree: all-<code>0xFF</code> meant MISO was floating; structured-but-corrupted bytes
          meant a signal-integrity / clock problem rather than a SPI mode mismatch.
        </p>
        <pre className="deepdive-code">{`rx: 00000000: ff ff ff ff ff ff ff ff ...   /* MISO floating  */
rx: 00000000: 01 80 00 00 0f 80 06 00 ...   /* framed but corrupt → SI/clock */`}</pre>

        <h2>SPI clock negotiation in the driver</h2>
        <p>
          At the ESP-Hosted default of 10 MHz the flying-lead wiring mis-sampled bits; worse, the ESP
          firmware renegotiates the bus up to 26 MHz mid-boot, which the wiring could not sustain, so
          the interface-init command timed out every time. I patched <code>adjust_spi_clock()</code>{' '}
          to clamp any requested rate to a value the link could actually hold, refusing the
          renegotiation rather than complying with it.
        </p>
        <pre className="deepdive-code">{`static void adjust_spi_clock(u8 spi_clk_mhz)
{
    if (spi_clk_mhz > SPI_INITIAL_CLK_MHZ)   /* refuse the 26 MHz bump */
        spi_clk_mhz = SPI_INITIAL_CLK_MHZ;
    ...
    spi_context.esp_spi_dev->max_speed_hz = spi_clk_mhz * NUMBER_1M;
}`}</pre>

        <h2>Bluetooth over HCI</h2>
        <p>
          The same ESP32-C6 also provides the board&apos;s Bluetooth. Its BLE controller shows up on
          the host as <code>hci0</code> over a UART bus, so the standard BlueZ tools work unchanged:{' '}
          <code>bluetoothctl</code> can scan, advertise as <code>beagle-esp-bluetooth</code> and
          accept a connection from a phone, after which each side resolves the other&apos;s GATT services. The
          screenshots below show each step.
        </p>

        <h2>USB serial: patching option.ko for the SIM7080G</h2>
        <p>
          For the cellular side I built the in-tree <code>option</code> USB serial driver from source
          and modified it to claim the SIM7080G modem&apos;s interfaces, exposing the AT-command{' '}
          <code>ttyUSB</code> ports so NB-IoT sessions could be driven from Python on the host.
        </p>

        <h2>Result</h2>
        <p>
          After capping the clock the boot sequence completed and <code>wlan0</code> registered with
          the ESP32-C6&apos;s MAC. With <code>eth0</code> forced down, <code>ping</code> returned steady
          replies, every packet travelling host → SPI → ESP32-C6 → Wi-Fi. The full path was exercised
          end to end, from the cfg80211 wireless subsystem down to bit timing on the physical wire.
        </p>
      </>
    ),
  },
  {
    slug: 'a0',
    group: 'embedded',
    kind: 'Zephyr RTOS · PCB',
    title: 'A0 — ZephyrOS-based Smart Meter Gateway',
    status: { label: 'Active', tone: 'active' },
    org: ABSMACH_OPEN,
    summary:
      'A custom ESP32-C6 smart meter gateway running Zephyr, with NB-IoT and wireless M-Bus radios. Pin-compatible with the BeagleV-Fire so it doubles as the A1 cape, plus a companion baseboard.',
    overview: (
      <>
        A custom-designed Zephyr RTOS-based smart meter gateway built around the ESP32-C6, with
        onboard NB-IoT and wireless M-Bus modules for meter data collection, pin-compatible with the
        BeagleV-Fire so it can also act as the A1 cape. Paired with the A0 Baseboard, which supplies
        regulated power, adds Ethernet and an SD-card interface for local logging, and integrates the
        TSS721ADR wired M-Bus transceiver.
      </>
    ),
    tags: ['Zephyr RTOS', 'Devicetree', 'Kconfig', 'Driver Bindings', 'ESP32-C6', 'NB-IoT', 'wM-Bus', 'TSS721ADR', 'KiCad', 'PCB Design'],
    cover: {
      kind: 'photos',
      images: [
        { src: '/a0_anim.png', alt: 'A0 main board, 3D render' },
        { src: '/baseboard.png', alt: 'A0 Baseboard' },
      ],
    },
    gallery: [
      { src: '/a0_anim.png', alt: 'A0 main board, 3D render' },
      { src: '/a0.png', alt: 'A0 main board' },
      { src: '/baseboard.png', alt: 'A0 Baseboard' },
    ],
    links: [
      { kind: 'github', href: 'https://github.com/absmach/a0', label: 'GitHub' },
      {
        kind: 'linkedin',
        href: 'https://www.linkedin.com/posts/jones-kisaka_iot-edgecomputing-risc-activity-7432077516082798593-1cl0?utm_source=share&utm_medium=member_desktop&rcm=ACoAADYSsncBpDkFmTw0qxqXWAmT_1sK9960V48',
        label: 'LinkedIn',
      },
    ],
    body: (
      <>
        <h2>Why it matters for kernel work</h2>
        <p>
          Zephyr shares the same configuration idioms as the upstream Linux kernel: a devicetree
          describes the hardware, Kconfig gates the build, and peripherals are reached through
          subsystem driver APIs. A0 was a ground-up board where I owned both the schematic and the
          firmware, which meant writing the devicetree overlays and binding the on-board peripherals
          to their drivers rather than inheriting a working board definition.
        </p>
        <h2>Hardware &amp; integration</h2>
        <p>
          Designed the main board and companion baseboard in KiCad: regulated power rails, an
          ESP32-C6 host, NB-IoT and wireless M-Bus radios, the TSS721ADR wired M-Bus front end,
          Ethernet, and an SD-card slot for local logging. The board is deliberately pin-compatible
          with the BeagleV-Fire so the same hardware doubles as the <a href="/projects/a1">A1</a>{' '}
          Linux cape: one PCB feeding two software stacks (Zephyr on A0, Linux on A1).
        </p>
        <h2>Firmware</h2>
        <p>
          Brought up the peripherals under Zephyr: configuring buses in devicetree, enabling the
          relevant subsystems through Kconfig, and wiring the metering radios into the data path so
          collected readings could be forwarded upstream over NB-IoT.
        </p>
      </>
    ),
  },
  {
    slug: 'flight-computer',
    group: 'embedded',
    kind: 'Embedded · PCB',
    title: 'Rocket Flight Computer — Nakuja Project',
    status: { label: 'Complete', tone: 'complete' },
    summary:
      'Two custom ESP32 flight computers for the Nakuja rocketry project, with barometer, IMU, GPS and pyro ejection channels. One streams telemetry over Wi-Fi, the other over 433 MHz LoRa.',
    overview: (
      <>
        Designed and built two custom flight computers for the Nakuja rocketry project. Both feature
        the ESP32 with a BMP180 barometer, MPU6050 IMU, GPS, pyrotechnic ejection channels, and LiPo
        power management. The first variant transmits real-time telemetry over Wi-Fi, the second over
        LoRa at 433 MHz, for which I also designed a 433 MHz Yagi-Uda antenna for the ground station.
      </>
    ),
    tags: ['Embedded C/C++', 'I²C / SPI Sensors', 'Real-Time Telemetry', 'ESP32', 'LoRa 433MHz', 'Yagi-Uda Antenna', 'KiCad', 'Pyrotechnics'],
    cover: {
      kind: 'photos',
      images: [
        { src: '/FrontWiFi FC.png', alt: 'Wi-Fi flight computer, front' },
        { src: '/BackWiFi FC.png', alt: 'Wi-Fi flight computer, back' },
      ],
    },
    gallery: [
      { src: '/FrontWiFi FC.png', alt: 'Wi-Fi flight computer, front' },
      { src: '/BackWiFi FC.png', alt: 'Wi-Fi flight computer, back' },
      { src: '/RoutesWiFiFC.png', alt: 'Wi-Fi flight computer, PCB routes' },
    ],
    // TODO: add the LinkedIn post URL as { kind: 'linkedin', href, label: 'LinkedIn' }
    links: [],
    body: (
      <>
        <h2>Low-level systems relevance</h2>
        <p>
          The flight computer is bare-metal-adjacent embedded work: integrating multiple sensors over
          I²C and SPI, servicing them within a real-time budget, and moving sampled data off-board
          reliably under vibration and power transients. It is where I first worked directly against
          peripheral registers and timing constraints, the same instincts that later carried into
          driver debugging.
        </p>
        <h2>What I built</h2>
        <p>
          Two PCB revisions in KiCad carrying an ESP32, BMP180 barometric sensor, MPU6050 IMU, and
          GPS, plus a power-distribution and ejection board driving the pyrotechnic recovery channels
          off LiPo power. One build streamed telemetry over Wi-Fi; the other over a 433 MHz LoRa link,
          paired with a directional Yagi-Uda antenna I designed for long-range reception at the ground
          base station.
        </p>
      </>
    ),
  },
  {
    slug: 'wmbus-parser',
    group: 'embedded',
    kind: 'Protocol decoding',
    title: 'Smart Water Meter Data Parser',
    status: { label: 'Complete', tone: 'complete' },
    org: { name: 'Abstract Machines', tag: { label: 'Private Repo', tone: 'private' } },
    summary:
      'A Lua parser that decrypts AES-128 wireless M-Bus frames from smart water meters and extracts readings. Validated against five commercial meter families.',
    overview: (
      <>
        A Lua parser that decrypts and decodes encrypted wireless M-Bus frames from smart water
        meters using AES-128, extracting meter readings and consumption data. Validated against the
        Sharky 774, Axioma, Sontex 566, Supercal 539, and Euris 2.
      </>
    ),
    tags: ['Binary Protocol Decode', 'AES-128', 'wM-Bus', 'Lua'],
    cover: { kind: 'diagram', diagram: 'wmbus' },
    links: [{ kind: 'private', label: 'Private repository · Abstract Machines' }],
    body: (
      <>
        <h2>Relevance</h2>
        <p>
          Decoding wireless M-Bus is exactly the kind of byte-exact, spec-driven binary parsing that
          the receive path of a device driver demands: walking a framed wire format field by field,
          decrypting the payload with AES-128, and rejecting malformed frames rather than trusting
          their length headers. The driver work on <a href="/projects/a1">A1</a>, where corrupted SPI
          frames had to be told apart from valid ones by their byte signature, drew on the same
          discipline.
        </p>
        <h2>What it does</h2>
        <p>
          Parses encrypted wM-Bus telegrams from a range of commercial meters, performs AES-128
          decryption, and extracts consumption readings into a normalised form. Tested across five
          meter families with differing frame layouts.
        </p>
      </>
    ),
  },
]

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug)
}
