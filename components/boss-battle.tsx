"use client"

import {
  aboutParagraphs,
  commands,
  contactLinks,
  heroStats,
  projects,
  reelMoments,
  skillCategories,
} from "@/data/portfolio"
import dynamic from "next/dynamic"
import { ScrollProvider } from "@/components/webgl/scroll-context"

const WebGLVoid = dynamic(() => import("@/components/webgl/webgl-void"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        background:
          "repeating-linear-gradient(to bottom, rgba(255,255,255,0.02) 0, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 7px)",
      }}
      aria-hidden
    />
  ),
})

const missionNotes = [
  "static export safe",
  "local assets only",
  "mobile aware",
  "no app chrome",
] as const

export default function BossBattle() {
  return (
    <ScrollProvider>
      {/* 3D atmospheric layer — renders behind all DOM content */}
      <WebGLVoid />

      <main className="encounter-screen encounter-screen--webgl" role="main" aria-label="Retro battle interface portfolio for Vance Cole">
        <div className="encounter-shell">
          <header className="battle-header" aria-label="Operator header">
            <div className="battle-header__block battle-header__block--left">
              <span className="battle-kicker">DEEP FILE // ONE-PAGE ENCOUNTER</span>
              <p>Motion / Film / Sound</p>
            </div>

            <div className="battle-header__block battle-header__block--center">
              <span className="battle-header__signal">// VANCE COLE //</span>
              <strong>OPERATOR CORE</strong>
              <p>Combat interface, not a portfolio brochure.</p>
            </div>

            <dl className="battle-header__block battle-header__block--right" aria-label="Battle readout">
              {heroStats.map((stat) => (
                <div key={stat.label} className="battle-chip">
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </header>

          <nav className="battle-route" aria-label="Encounter navigation">
            {commands.map((command, index) => (
              <a key={command.target} className="battle-route__link" href={`#${command.target}`}>
                <span className="battle-route__index">0{index + 1}</span>
                <span className="battle-route__label">{command.label}</span>
                <span className="battle-route__accent">{command.accent}</span>
              </a>
            ))}
          </nav>

          <section id="battle" className="battle-grid" aria-labelledby="battle-title">
            <aside className="data-rail frame-line">
              <div className="frame-line__head">
                <span>// OPERAND LOG</span>
                <strong>STATUS FEED</strong>
              </div>

              <div className="data-rail__copy">
                <h2 id="battle-title">Field note, stripped down.</h2>
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <dl className="stat-list" aria-label="Operator stats">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mission-row" aria-label="Mission notes">
                {missionNotes.map((note) => (
                  <span key={note}>{note}</span>
                ))}
              </div>
            </aside>

            <article className="operator-core frame-line">
              <div className="frame-line__head">
                <span>// CENTER MASS</span>
                <strong>BOSS AVATAR</strong>
              </div>

              <div className="operator-core__stage operator-core__stage--webgl" aria-hidden>
                {/* CSS rings hidden via webgl modifier — 3D rings render in WebGLVoid */}
                <div className="operator-core__ring operator-core__ring--outer" />
                <div className="operator-core__ring operator-core__ring--inner" />
                <div className="operator-core__sigil" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="operator-core__art"
                  src="/vance-boss-sprite.png"
                  alt="Vance Cole boss avatar"
                  draggable={false}
                />
              </div>

              <div className="operator-core__identity">
                <span className="battle-kicker">MULTI-ROLE UNIT</span>
                <h1>VANCE COLE</h1>
                <p>
                  A multidisciplinary motion, film, and sound operator — tuned for sharp pacing, ritual texture,
                  and deliveries that hit like a finishing move.
                </p>
              </div>

              <div className="operator-core__readouts" aria-label="Core systems">
                <div>
                  <span>Role</span>
                  <strong>Direction / edit / motion / sound</strong>
                </div>
                <div>
                  <span>Mode</span>
                  <strong>Selective commissions</strong>
                </div>
              </div>
            </article>

            <aside className="signal-rail frame-line">
              <div className="frame-line__head">
                <span>// LIVE REEL</span>
                <strong>SIGNAL TRACE</strong>
              </div>

              <figure className="reel-display">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/media/reel-poster-moody.png" alt="Moody demo reel poster" draggable={false} />
                <figcaption>
                  <span>DEMO REEL</span>
                  <strong>Moody cut / opener frame</strong>
                </figcaption>
              </figure>

              <div className="signal-log" aria-label="Reel moments">
                {reelMoments.map((moment, index) => (
                  <article key={moment.title} className="signal-log__row">
                    <span>{String(index + 1).padStart(2, "0")}</span>
                    <div>
                      <strong>{moment.title}</strong>
                      <p>{moment.detail}</p>
                    </div>
                    <em>{moment.metric}</em>
                  </article>
                ))}
              </div>
            </aside>
          </section>

          <section id="reel" className="combat-section combat-section--reel" aria-labelledby="reel-title">
            <div className="section-head">
              <div>
                <span className="battle-kicker">TACTICAL LOG</span>
                <h2 id="reel-title">Demo reel signals</h2>
              </div>
              <p>Cut-first. Impact-first. A reel that reads like a hostile transmission.</p>
            </div>

            <div className="reel-grid" role="list" aria-label="Featured reel moments">
              {reelMoments.map((moment) => (
                <article key={moment.title} className="reel-strip" role="listitem">
                  <span>{moment.label}</span>
                  <strong>{moment.title}</strong>
                  <p>{moment.detail}</p>
                  <em>{moment.metric}</em>
                </article>
              ))}
            </div>
          </section>

          <section id="campaign" className="combat-section combat-section--campaign" aria-labelledby="campaign-title">
            <div className="section-head">
              <div>
                <span className="battle-kicker">FIELD DATA</span>
                <h2 id="campaign-title">Projects forged as campaign units</h2>
              </div>
              <p>Finished engagements presented as readouts: role, tools, outcome.</p>
            </div>

            <div className="archive-log" aria-label="Project archive">
              {projects.map((project) => (
                <article key={project.title} className="archive-row">
                  <div className="archive-row__meta">
                    <span>{project.year}</span>
                    <span>{project.type}</span>
                  </div>
                  <div className="archive-row__body">
                    <div className="archive-row__copy">
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                    </div>
                    <dl className="archive-row__facts">
                      <div>
                        <dt>Role</dt>
                        <dd>{project.role}</dd>
                      </div>
                      <div>
                        <dt>Outcome</dt>
                        <dd>{project.outcome}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="archive-row__tools" aria-label={`${project.title} tools`}>
                    {project.tools.map((tool) => (
                      <span key={tool}>{tool}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="loadout" className="combat-section combat-section--loadout" aria-labelledby="loadout-title">
            <div className="section-head">
              <div>
                <span className="battle-kicker">LOADOUT</span>
                <h2 id="loadout-title">Battle arts and systems</h2>
              </div>
              <p>Tool stack, process stack, and the parts that keep the machine dangerous.</p>
            </div>

            <div className="loadout-grid">
              <div className="briefing-copy">
                {skillCategories.map((category) => (
                  <article key={category.title} className="skill-terminal">
                    <h3>{category.title}</h3>
                    <ul>
                      {category.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="about-log">
                {aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </section>

          <section id="comms" className="combat-section combat-section--comms" aria-labelledby="comms-title">
            <div className="section-head">
              <div>
                <span className="battle-kicker">COMMS</span>
                <h2 id="comms-title">Open a channel</h2>
              </div>
              <p>Direct lines only. No polished wrapper. No extraneous signal.</p>
            </div>

            <div className="comms-grid">
              <div className="dialogue-box">
                <span className="frame-line__head--small">COMM LINE // OPEN</span>
                <p>&quot;You want something made? Pitch me. I take the contracts worth devouring.&quot;</p>
              </div>

              <div className="comms-channel">
                {contactLinks.map((link) => (
                  <a key={link.label} className="comms-link" href={link.href}>
                    <span className="comms-link__label">{link.label}</span>
                    <span className="comms-link__value">{link.value}</span>
                  </a>
                ))}
              </div>
            </div>
          </section>

          <footer className="battle-footer" aria-label="Interface footer">
            <span>STATIC EXPORT SAFE</span>
            <span>LOCAL ASSETS ONLY</span>
            <span>MOBILE AWARE</span>
          </footer>
        </div>
      </main>
    </ScrollProvider>
  )
}