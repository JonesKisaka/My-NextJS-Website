'use client'

import { useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import SiteNav from './components/SiteNav'

export default function Homepage() {
  useEffect(() => {
    const reveals = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), i * 80)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    reveals.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <SiteNav />

      {/* HERO */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-text">
              <h2 className="hero-name">Hi, I&apos;m Jones Kisaka 👋</h2>
              <div className="hero-tag">Software Engineer · Full-Stack &amp; DevOps</div>
              <h1>
                I build software and the <em>pipelines that ship it</em>, from the cloud down
                to the silicon.
              </h1>
              <p className="hero-desc">
                I build production web platforms in Next.js and Supabase, automate their delivery
                with CI/CD, Docker and GitOps on Kubernetes, and manage their infrastructure as
                code. I started in embedded systems (Linux drivers, RISC-V, Zephyr) and still
                bring that low-level rigour to everything I ship.
              </p>
              <div className="hero-links">
                <Link href="/projects" className="btn primary">View Projects</Link>
                <a href="https://github.com/JonesKisaka" className="btn" target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href="#contact" className="btn">Get in Touch</a>
              </div>
              <div className="stack-strip">
                <span>TypeScript</span>
                <span>Next.js</span>
                <span>Supabase</span>
                <span>Docker</span>
                <span>Kubernetes</span>
                <span>Flux</span>
                <span>Terraform</span>
                <span>GitHub Actions</span>
                <span>Linux</span>
              </div>
            </div>
            <div className="hero-photo">
              <Image
                src="/jones-kisaka-photo.png"
                alt="Jones Kisaka"
                width={600}
                height={600}
                className="hero-photo-img"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section id="featured" style={{ background: 'var(--surface)' }}>
        <div className="section-inner section-inner--wide">
          <div className="section-label">{'// Selected Work'}</div>
          <h2 className="section-title">Featured Projects</h2>

          <div className="featured-grid">
            <Link href="/projects#lyfeytech-platform" className="featured-card reveal">
              <div className="featured-kicker">Full-Stack · LyfeyTech</div>
              <h3>LyfeyTech Academy Platform</h3>
              <p>
                A production course platform for networking certifications, with Supabase auth and
                Postgres, Paystack and PayPal checkout with verified webhooks, Redis rate limiting,
                Turnstile bot protection and Sentry observability.
              </p>
              <div className="tech-tags">
                <span className="tech-tag">Next.js 16</span>
                <span className="tech-tag">Supabase</span>
                <span className="tech-tag">Paystack</span>
                <span className="tech-tag">Upstash Redis</span>
              </div>
              <span className="featured-more">Read the breakdown →</span>
            </Link>

            <Link href="/projects#lyfeytech-gitops" className="featured-card reveal">
              <div className="featured-kicker">DevOps · LyfeyTech</div>
              <h3>GitOps Delivery to a Raspberry Pi k3s Cluster</h3>
              <p>
                Every merge to main builds a multi-arch image to GHCR. Flux image automation then
                picks it up, commits the new tag and rolls it out with zero downtime. Secrets are
                encrypted in Git with SOPS and age.
              </p>
              <div className="tech-tags">
                <span className="tech-tag">GitHub Actions</span>
                <span className="tech-tag">Flux CD</span>
                <span className="tech-tag">k3s</span>
                <span className="tech-tag">SOPS</span>
              </div>
              <span className="featured-more">Read the breakdown →</span>
            </Link>

            <Link href="/projects#a1" className="featured-card reveal">
              <div className="featured-kicker">Systems · Abstract Machines</div>
              <h3>A1 — RISC-V Linux Driver Bring-Up</h3>
              <p>
                Ported Espressif&apos;s ESP-Hosted Wi-Fi driver to the BeagleV-Fire, debugging device
                tree, gpiolib numbering and IRQ routing until a real <code>wlan0</code> came up
                on a board it was never written for.
              </p>
              <div className="tech-tags">
                <span className="tech-tag">Linux Kernel</span>
                <span className="tech-tag">C</span>
                <span className="tech-tag">Device Tree</span>
                <span className="tech-tag">RISC-V</span>
              </div>
              <span className="featured-more">Read the breakdown →</span>
            </Link>
          </div>

          <div className="section-footer-link">
            <Link href="/projects" className="btn">See all projects</Link>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <div className="section-inner section-inner--wide">
          <div className="section-label">{'// Capabilities'}</div>
          <h2 className="section-title">Skills &amp; Tools</h2>

          <div className="skills-grid">
            <SkillGroup
              title="Languages"
              items={['TypeScript', 'JavaScript', 'C / C++', 'Python', 'SQL', 'Bash', 'Lua']}
            />
            <SkillGroup
              title="Web & Backend"
              items={['Next.js', 'React', 'Node.js', 'Supabase', 'PostgreSQL', 'Row-Level Security', 'REST APIs', 'Webhooks', 'Tailwind CSS']}
            />
            <SkillGroup
              title="Cloud & DevOps"
              items={['Docker', 'Kubernetes (k3s)', 'Flux CD', 'GitHub Actions', 'GHCR', 'Terraform', 'AWS (S3)', 'Vercel', 'SOPS / age', 'Ansible', 'Sentry', 'Dependabot']}
            />
            <SkillGroup
              title="Embedded & Systems"
              items={['Linux Kernel / Drivers', 'Zephyr RTOS', 'Buildroot', 'ESP-IDF', 'RISC-V', 'SPI / I²C / UART', 'WiFi / BLE / NB-IoT', 'KiCad PCB Design']}
            />
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" style={{ background: 'var(--surface)' }}>
        <div className="section-inner">
          <div className="section-label">{'// Background'}</div>
          <h2 className="section-title">Experience</h2>

          <div className="timeline">
            <div className="timeline-item reveal">
              <div className="timeline-date">2026 — Present</div>
              <h3>LyfeyTech Technologies</h3>
              <div className="role">Software &amp; DevOps Engineer</div>
              <p>
                Lead engineer on the LyfeyTech Academy platform at lyfeytech.co.ke. I own the
                backend (Supabase schema, auth, payments, email, rate limiting) and the whole
                delivery path: CI gates, multi-arch Docker builds to GHCR, GitOps deployment to a
                k3s cluster with Flux, and Terraform for the Vercel and GitHub configuration. I
                also review and merge a collaborator&apos;s frontend work through a PR-based
                workflow with Dependabot keeping the dependencies current.
              </p>
            </div>

            <div className="timeline-item reveal">
              <div className="timeline-date">2025 — 2026</div>
              <h3>Abstract Machines &amp; Ultraviolet</h3>
              <div className="role">Embedded Systems Engineer</div>
              <p>
                Designing IoT hardware and firmware for smart metering and connected
                devices. Building IoT gateways that run on Linux and Zephyr RTOS for smart
                meter applications. Leading the A0 gateway project through multiple board
                revisions, integrating cellular and LPWAN connectivity on RISC-V platforms.
              </p>
            </div>

            <div className="timeline-item reveal">
              <div className="timeline-date">2024</div>
              <h3>BIDCO Africa</h3>
              <div className="role">Electronics &amp; Instrumentation Technician</div>
              <p>
                Assembly of the Bidco Mariandazi Plant in Ruiru, Kenya. Calculated power
                needs for various plant sections and installed the appropriate electrical
                equipment such as circuit breakers and contactors. Routed power cables and
                set up distribution panels for the plant. Troubleshooting and maintenance
                of electrical equipment including motors and power generators.
              </p>
            </div>

            <div className="timeline-item reveal">
              <div className="timeline-date">2023</div>
              <h3>Nakuja Project, JKUAT</h3>
              <div className="role">Avionics System Engineer</div>
              <p>
                Design of the Flight Computer used for a Rocket using the ESP32 as the
                main microcontroller. Design of the Power Distribution Board and Ejection
                Board to support the Pyroejection Mechanism.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WRITING */}
      <section id="writing">
        <div className="section-inner">
          <div className="section-label">{'// Technical Writing'}</div>
          <h2 className="section-title">Blog &amp; Articles</h2>

          <div className="blog-list">
            <div className="blog-entry reveal">
              <span className="blog-date">2026</span>
              <div>
                <h3>
                  <a href="https://medium.com/abstract-machines-blog/building-the-s0-the-iot-gateway-of-the-future-blog-d708aa1d1c87" target="_blank" rel="noopener noreferrer">
                    Building the S0 — The IoT Gateway of the Future
                  </a>
                </h3>
                <p className="blog-excerpt">
                  The design story behind the S0: rethinking the smart meter gateway from
                  the ground up for a connected, edge-driven IoT future.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="section-inner">
          <div className="section-label">{"// Let's connect"}</div>
          <h2 className="section-title">Contact</h2>

          <div className="contact-grid">
            <div className="contact-item">
              <div className="contact-label">Email</div>
              <a href="mailto:kisakathejones@gmail.com">kisakathejones@gmail.com</a>
            </div>
            <div className="contact-item">
              <div className="contact-label">LinkedIn</div>
              <a
                href="https://www.linkedin.com/in/jones-kisaka"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/jones-kisaka
              </a>
            </div>
            <div className="contact-item">
              <div className="contact-label">GitHub</div>
              <a
                href="https://github.com/JonesKisaka"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/JonesKisaka
              </a>
            </div>
            <div className="contact-item">
              <div className="contact-label">Location</div>
              <span style={{ color: 'var(--text-dim)' }}>Nairobi, Kenya</span>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <p>&copy; 2026 Jones Kisaka — Built with Next.js.</p>
      </footer>
    </>
  )
}

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="skill-group reveal">
      <h3>{title}</h3>
      <div className="chip-list">
        {items.map((item) => (
          <span key={item} className="chip">{item}</span>
        ))}
      </div>
    </div>
  )
}
