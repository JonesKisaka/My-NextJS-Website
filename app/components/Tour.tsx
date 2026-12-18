import type { ReactNode } from 'react'

// Building blocks for "tour" style write-ups: a hardware drawing with numbered
// callouts, a stat strip, failure scenarios and spec tables.

export function StatStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <dl className="tour-stats">
      {stats.map((s) => (
        <div key={s.label}>
          <dt>{s.value}</dt>
          <dd>{s.label}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Callout({ n }: { n: number }) {
  return <span className="tour-callout" aria-label={`item ${n}`}>{n}</span>
}

export function ScenarioIndex({ items }: { items: { id: string; title: string; verdict: string }[] }) {
  return (
    <ol className="tour-index">
      {items.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>{s.title}</a>
          <span>{s.verdict}</span>
        </li>
      ))}
    </ol>
  )
}

export function Scenario({ id, title, verdict, children }: { id: string; title: string; verdict: string; children: ReactNode }) {
  return (
    <section className="tour-scenario" id={id} aria-labelledby={`${id}-h`}>
      <h3 id={`${id}-h`}>{title}</h3>
      <p className="tour-verdict">{verdict}</p>
      {children}
    </section>
  )
}

export function SpecTable({ head, rows }: { head?: string[]; rows: ReactNode[][] }) {
  return (
    <div className="tour-table-wrap">
      <table className="tour-table">
        {head && (
          <thead>
            <tr>{head.map((h) => <th key={h}>{h}</th>)}</tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Line drawing of the home-lab setup behind the k3s GitOps project. */
export function PiLabDrawing() {
  const num = (x: number, y: number, n: number) => (
    <g className="hw-num">
      <circle cx={x} cy={y} r={11} />
      <text x={x} y={y + 4} textAnchor="middle">{n}</text>
    </g>
  )
  return (
    <svg className="hw" viewBox="0 0 720 520" role="img"
      aria-label="Drawing of the setup: a laptop and a Raspberry Pi 4 on the same LAN router, the Pi powered over USB-C, booting from a microSD card and storing its data on a 500 GB USB hard drive, with GitHub and GHCR on the internet">
      {/* Internet */}
      <g className="hw-cloud">
        <rect x={190} y={18} width={170} height={46} rx={8} />
        <text x={275} y={38} textAnchor="middle" className="hw-strong">GitHub</text>
        <text x={275} y={54} textAnchor="middle">pi-k8s repo</text>
        <rect x={380} y={18} width={170} height={46} rx={8} />
        <text x={465} y={38} textAnchor="middle" className="hw-strong">GHCR</text>
        <text x={465} y={54} textAnchor="middle">lyfeytech-ui images</text>
      </g>
      <path className="hw-wire" d="M275 64V92H465V64M375 92V150" />
      <text x={446} y={122} className="hw-note">internet uplink</text>

      {/* Router */}
      <g className="hw-dev">
        <path d="M322 150L312 112M428 150L438 112" />
        <rect x={300} y={150} width={150} height={54} rx={10} />
        <circle cx={322} cy={185} r={3} className="hw-led" />
        <circle cx={336} cy={185} r={3} className="hw-led" />
        <circle cx={350} cy={185} r={3} />
        <text x={400} y={182} textAnchor="middle" className="hw-strong">LAN</text>
        <text x={400} y={196} textAnchor="middle">router</text>
      </g>
      {num(466, 156, 2)}
      <text x={300} y={222} className="hw-note">10.0.10.0/24</text>

      {/* Laptop */}
      <g className="hw-dev">
        <rect x={40} y={178} width={170} height={106} rx={7} />
        <rect x={50} y={188} width={150} height={84} rx={3} className="hw-screen" />
        <path d="M24 284H226L244 302H6Z" />
      </g>
      <text x={58} y={208} className="hw-term">$ flux get images all</text>
      <text x={58} y={224} className="hw-term">$ sops secret.enc.yaml</text>
      <text x={58} y={240} className="hw-term">$ kubectl rollout status</text>
      <text x={58} y={258} className="hw-term hw-cursor">$ _</text>
      {num(28, 172, 1)}
      <path className="hw-wire" d="M210 230C250 230 262 186 300 182" />
      <text x={118} y={322} textAnchor="middle" className="hw-note">laptop · kubectl + flux CLI</text>

      {/* Raspberry Pi 4 */}
      <g className="hw-board">
        <rect x={470} y={250} width={210} height={140} rx={10} />
        {[480, 670].flatMap((x) => [260, 380].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r={4} />))}
      </g>
      <g className="hw-part">
        {/* GPIO header */}
        {Array.from({ length: 20 }, (_, i) => (
          <g key={i}>
            <rect x={496 + i * 8} y={256} width={6} height={6} />
            <rect x={496 + i * 8} y={264} width={6} height={6} />
          </g>
        ))}
        {/* SoC and RAM */}
        <rect x={540} y={302} width={46} height={46} rx={3} className="hw-chip" />
        <rect x={598} y={306} width={30} height={38} rx={2} />
        {/* Ethernet and USB on the short edge */}
        <rect x={650} y={276} width={44} height={30} rx={2} />
        <rect x={654} y={312} width={40} height={30} rx={2} />
        <rect x={654} y={348} width={40} height={30} rx={2} />
        {/* USB-C, 2× micro-HDMI, audio on the long edge */}
        <rect x={492} y={380} width={22} height={14} rx={4} />
        <rect x={528} y={382} width={18} height={12} rx={2} />
        <rect x={556} y={382} width={18} height={12} rx={2} />
        <circle cx={600} cy={388} r={6} />
        {/* microSD slot */}
        <rect x={462} y={304} width={10} height={28} rx={2} />
      </g>
      <text x={563} y={330} textAnchor="middle" className="hw-chiptext">BCM2711</text>
      <text x={672} y={295} textAnchor="middle" className="hw-port">ETH</text>
      <text x={674} y={331} textAnchor="middle" className="hw-port">USB</text>
      <text x={674} y={367} textAnchor="middle" className="hw-port">USB</text>
      {num(452, 232, 3)}
      <text x={594} y={236} textAnchor="middle" className="hw-label">Raspberry Pi 4 · k3s · 10.0.10.20</text>

      {/* Ethernet cable router → Pi */}
      <path className="hw-cable" d="M450 182C610 182 716 214 694 291" />
      <text x={560} y={176} className="hw-note">ethernet</text>

      {/* microSD card */}
      <g className="hw-dev">
        <path d="M410 300H440V346H404V306Z" />
        <path d="M414 300V310M420 300V310M426 300V310M432 300V310" />
      </g>
      <path className="hw-leader" d="M440 318H462" />
      {num(422, 282, 4)}
      <text x={380} y={366} className="hw-note">microSD · boot</text>

      {/* Power */}
      <path className="hw-cable" d="M503 394V426H400" />
      <rect x={350} y={414} width={50} height={24} rx={5} className="hw-psu" />
      <text x={375} y={430} textAnchor="middle" className="hw-port">5V</text>
      {num(334, 426, 6)}
      <text x={412} y={444} className="hw-note">USB-C power</text>

      {/* USB hard drive: mass storage, so the SD card isn't written to */}
      <path className="hw-cable" d="M694 363H712V470H700" />
      <g className="hw-dev">
        <rect x={560} y={440} width={140} height={60} rx={8} />
        <circle cx={592} cy={470} r={18} />
        <circle cx={592} cy={470} r={3} />
        <circle cx={688} cy={452} r={2.5} className="hw-led" />
      </g>
      <text x={652} y={467} textAnchor="middle" className="hw-strong">500 GB</text>
      <text x={652} y={483} textAnchor="middle">HDD · data</text>
      {num(544, 446, 5)}
      <text x={430} y={492} className="hw-note">USB · mass storage</text>
    </svg>
  )
}
