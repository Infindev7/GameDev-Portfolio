import { useEffect } from 'react'
import './App.css'

function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll('.fade-in').forEach((element, index) => {
      ;(element as HTMLElement).style.transitionDelay = `${(index % 4) * 0.08}s`
      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const games = [
    {
      href: 'https://infindev.itch.io/gust',
      accentClass: 'green-accent',
      genre: 'Simulation · Godot 4',
      title: 'Gust,  The Cozy Leaf Clearer',
      description:
        'Top-down cozy simulation: control a lawn-cleaning bot pushing falling leaves into a hole before the lawn overflows. Quota-based stage progression, magnet power-up, escalating difficulty.',
      tags: [
        { label: 'Godot 4', tone: 'green' },
        { label: 'Jam Entry' },
        { label: 'Browser Playable', tone: 'green' },
        { label: 'Top-Down', tone: 'gray' },
        { label: 'No AI', tone: 'gray' },
      ],
      badge: 'Comfy Jam: Autumn 2025',
      playLabel: 'Play →',
    },
    {
      href: 'https://infindev.itch.io/guilty-hunt',
      accentClass: 'pink-accent',
      genre: 'Narrative Puzzle · Pygame',
      title: 'Guilty Hunt',
      description:
        'Courtroom mystery: act as judge across 10 increasingly complex cases, hunting for deliberately planted flaws in testimonies and evidence to deliver the correct verdict.',
      tags: [
        { label: 'Pygame', tone: 'pink' },
        { label: 'Jam Entry' },
        { label: 'Narrative', tone: 'pink' },
        { label: '10 Cases', tone: 'gray' },
        { label: 'Morality Score', tone: 'gray' },
      ],
      badge: 'Fireside Jam 2025',
      playLabel: 'View →',
    },
    {
      href: 'https://infindev.itch.io/relmaster',
      accentClass: 'orange-accent',
      genre: 'Action · Shooter · GDevelop',
      title: 'RelMaster',
      description: (
        <>
          Realm-switching 3D shooter with a limited color palette constraint. Press{' '}
          <kbd className="inline-key">R</kbd> to shift realms and reveal hidden enemies.
          Wield 6 distinct weapons, from a trishot to an instant-kill laser, and manage 4
          power-ups including Slo-Mo and Teleport.
        </>
      ),
      tags: [
        { label: 'GDevelop', tone: 'orange' },
        { label: 'Jam Entry' },
        { label: '6 Weapons', tone: 'orange' },
        { label: 'Realm Switching', tone: 'gray' },
        { label: 'B&W Palette', tone: 'gray' },
        { label: 'No AI', tone: 'gray' },
      ],
      badge: 'GoedWare: Limited Color Palette',
      playLabel: 'View →',
    },
    {
      href: 'https://infindev.itch.io/under-water-treasure',
      accentClass: 'blue-accent',
      genre: 'Puzzle · Adventure · Bitsy',
      title: 'Under Water Treasure',
      description:
        'Bitsy adventure game built for the Seafolk Jam. Collect hints left behind by an ancient tribe, piece together their story, and open the chest of hidden deep-sea treasure. Praised by the community for its music and adventure-exploration feel.',
      tags: [
        { label: 'Bitsy', tone: 'blue' },
        { label: 'Jam Entry' },
        { label: 'Browser Playable', tone: 'blue' },
        { label: '8-Bit', tone: 'gray' },
        { label: 'Exploration', tone: 'gray' },
        { label: '★ 4.3 / 5', tone: 'gray' },
      ],
      badge: '🌊 Seafolk Bitsy Jam',
      playLabel: 'Play →',
    },
    {
      href: 'https://infindev.itch.io/thecrossroads',
      accentClass: '',
      genre: 'Survival · Shooter · MakeCode Arcade',
      title: 'The Cross Roads',
      description:
        'Top-down pixel-art survival shooter built in MakeCode Arcade for the Traffic Jam. Dodge relentless oncoming cars and shoot them down to stay alive as long as possible, pure reflex-driven arcade tension.',
      tags: [
        { label: 'MakeCode Arcade' },
        { label: 'Jam Entry' },
        { label: 'Browser Playable' },
        { label: 'Pixel Art', tone: 'gray' },
        { label: 'Top-Down', tone: 'gray' },
        { label: '2D', tone: 'gray' },
      ],
      badge: 'MakeCode Arcade Traffic Jam',
      playLabel: 'Play →',
    },
  ]

  const jams = [
    {
      year: '~2021',
      name: '🌊 Seafolk Bitsy Jam',
      description: (
        <>
          Built <strong>Under Water Treasure</strong> in Bitsy for an ocean-themed jam. Designed
          multi-room exploration, an original lore narrative around an ancient tribe&apos;s
          treasure, and original music. Received community praise for its atmosphere, earning a
          <strong> 4.3★ rating</strong>.
        </>
      ),
      href: 'https://itch.io/jam/seafolk-bitsy/rate/937366',
      linkLabel: 'Under Water Treasure · View Submission',
    },
    {
      year: '~2022',
      name: 'MakeCode Arcade Traffic Jam',
      description: (
        <>
          Built <strong>The Cross Roads</strong> in MakeCode Arcade,  a top-down pixel-art
          survival shooter where the player must dodge and destroy oncoming traffic. Delivered a
          complete arcade loop within the jam&apos;s constraints.
        </>
      ),
      href: 'https://itch.io/jam/makecode-arcade-traffic-jam/rate/778550',
      linkLabel: 'The Cross Roads · View Submission',
    },
    {
      year: '2024',
      name: 'GoedWare Game Jam: Limited Color Palette',
      description: (
        <>
          Built <strong>RelMaster</strong> around the jam&apos;s hard constraint: a{' '}
          <em>limited color palette</em> (black &amp; white). Designed a realm-switching mechanic
          where shifting dimensions reveals hidden enemies,  giving the B&amp;W palette functional
          meaning beyond aesthetics. Shipped 6 weapons and 4 power-ups within the jam window.
        </>
      ),
      href: 'https://itch.io/jam/goedware-game-jam-limited-color-palette/rate/3246180',
      linkLabel: 'RelMaster · View Submission',
    },
    {
      year: 'Autumn 2025',
      name: 'Comfy Jam: Autumn 2025',
      description: (
        <>
          Shipped solo from concept to release, satisfying both the <strong>Autumn theme</strong>
          and the <em>cutscene-on-start limitation</em> within the jam window. Focused on cozy
          game feel and scalable difficulty.
        </>
      ),
      href: 'https://infindev.itch.io/gust',
      linkLabel: 'Gust,  The Cozy Leaf Clearer · View Game',
    },
    {
      year: '2025',
      name: 'Fireside Jam 2025',
      description: (
        <>
          Designed and built <strong>Guilty Hunt</strong> solo: a 10-case narrative puzzle game
          with original case writing, evidence logic, and a morality scoring system. Received
          positive community reception for its originality.
        </>
      ),
      href: 'https://infindev.itch.io/guilty-hunt',
      linkLabel: 'Guilty Hunt · View Game',
    },
  ]

  const skills = [
    {
      label: 'Game Engines',
      items: ['Godot 4', 'Pygame', 'GDevelop', 'Bitsy', 'MakeCode Arcade'],
    },
    {
      label: 'Languages',
      items: ['GDScript', 'Python', 'TypeScript', 'HTML5'],
    },
    {
      label: 'Game Design',
      items: ['Mechanics Design', 'Level Progression', 'Game Feel', 'Jam Scoping'],
    },
    {
      label: 'Platforms',
      items: ['Windows', 'HTML5 / Browser', 'Android (Godot)'],
    },
    {
      label: 'Other Tech',
      items: ['FastAPI', 'React', 'Supabase', 'Git'],
    },
  ]

  const aboutCards = [
    {
      title: '🗺 RoadPulse',
      description:
        'A smart infrastructure monitoring tool currently in the patenting process. Details withheld pending IP protection.',
    },
    {
      title: '🤖 OpenAI Codex Hackathon - NeuralOps',
      description:
        'Built NeuralOps at the OpenAI Codex Community Hackathon,  an AI agent observability and control platform. Developed with teammates Suraj Phirke and Arya Jannawar.',
    },
    {
      title: '🎓 B.E. - AI & Data Science',
      description:
        'University of Mumbai · 2024–2028 · Member, National Student Data Corps (NSDC) Institutional Chapter.',
    },
  ]

  return (
    <>
      <nav>
        <a href="#hero" className="nav-logo">
          ∞ <span>Infindev</span>
        </a>
        <ul>
          <li>
            <a href="#games">Games</a>
          </li>
          <li>
            <a href="#jams">Jams</a>
          </li>
          <li>
            <a href="#skills">Skills</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>

      <main>
        <section id="hero">
          <div className="hero-tag">Available for collaboration</div>
          <h1 className="hero-name">
            Soham Pansare
            <span className="handle">@Infindev</span>
          </h1>
          <p className="hero-subtitle">
            Indie game developer crafting tight mechanics and player-first design. 5 shipped
            titles across simulation, puzzle, RPG, action, and survival,  built solo, shipped on
            deadline.
          </p>
          <div className="hero-cta">
            <a
              href="https://infindev.itch.io"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.106 2.41 2.435 2.41h.024c1.33 0 2.435-1.102 2.435-2.41 0 1.308 1.034 2.41 2.362 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.283 24 5.98V4.95c-.02-.622-2.08-2.99-3.13-3.612C19.948.768 12.833.72 12 .72c-.833 0-7.948.048-8.87.618zm8.87 8.548c-.67 0-1.302.063-1.892.173-.018.003-2.15.44-3.393 1.902-1.05 1.24-1.05 2.71-1.05 2.71v5.834c0 .787 1.49 1.495 3.327 1.495H15c1.837 0 3.326-.708 3.326-1.495v-5.834s0-1.47-1.05-2.71c-1.243-1.463-3.375-1.9-3.393-1.902-.59-.11-1.22-.173-1.89-.173z" />
              </svg>
              View on itch.io
            </a>
            <a href="#games" className="btn btn-ghost">
              Browse Games ↓
            </a>
          </div>
          <div className="hero-stats">
            <div>
              <div className="stat-num">5</div>
              <div className="stat-label">Shipped Titles</div>
            </div>
            <div>
              <div className="stat-num">5</div>
              <div className="stat-label">Jam Entries</div>
            </div>
            <div>
              <div className="stat-num">5</div>
              <div className="stat-label">Engines Used</div>
            </div>
            <div>
              <div className="stat-num">∞</div>
              <div className="stat-label">More Coming</div>
            </div>
          </div>
        </section>

        <section id="games">
          <div className="section-label">// published titles</div>
          <h2 className="section-title">
            Shipped <span>Games</span>
          </h2>

          <div className="games-grid">
            {games.map((game) => (
              <a
                key={game.title}
                href={game.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`game-card fade-in ${game.accentClass}`.trim()}
              >
                <div className="game-card-accent"></div>
                <div className="game-card-body">
                  <div className="game-genre">{game.genre}</div>
                  <div className="game-title">{game.title}</div>
                  <div className="game-desc">{game.description}</div>
                  <div className="game-tags">
                    {game.tags.map((tag) => (
                      <span key={tag.label} className={`tag ${tag.tone ?? ''}`.trim()}>
                        {tag.label}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="game-card-footer">
                  <span className="jam-badge">{game.badge}</span>
                  <span className="play-link">{game.playLabel}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="jams">
          <div className="section-label">// competitive</div>
          <h2 className="section-title">
            Game Jam <span>Experience</span>
          </h2>

          <div className="jams-grid">
            {jams.map((jam) => (
              <div key={jam.name} className="jam-card fade-in">
                <div className="jam-card-year">{jam.year}</div>
                <div className="jam-card-name">{jam.name}</div>
                <div className="jam-card-desc">{jam.description}</div>
                <a
                  href={jam.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="jam-card-game"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  {jam.linkLabel}
                </a>
              </div>
            ))}
          </div>
        </section>

        <section id="skills">
          <div className="section-label">// toolkit</div>
          <h2 className="section-title">
            Technical <span>Skills</span>
          </h2>
          <div className="skills-grid">
            {skills.map((skill) => (
              <div key={skill.label} className="skill-group fade-in">
                <div className="skill-group-label">{skill.label}</div>
                <div className="skill-items">
                  {skill.items.map((item) => (
                    <span key={item} className="skill-item">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="about">
          <div className="section-label">// background</div>
          <h2 className="section-title">
            About <span>Me</span>
          </h2>
          <div className="about-grid">
            <div className="about-text fade-in">
              <p>
                I&apos;m <strong>Soham Pansare</strong>, an indie game developer publishing under
                the handle <strong>Infindev</strong> on itch.io. I believe the best games are
                built with tight feedback loops, intentional mechanics, and a strong sense of
                feel, not feature bloat.
              </p>
              <p>
                My approach is <strong>project-first</strong>: I pick a concept, ship it under
                real constraints (jams, deadlines, solo), then dissect what worked and what broke.
                Five shipped games across five different genres have given me a broad mechanical
                vocabulary to draw from.
              </p>
              <p>
                Alongside game development I&apos;m studying <strong>AI &amp; Data Science</strong>{' '}
                at Mumbai (University of Mumbai, 2024–28), which feeds directly into my
                interest in procedural systems, AI opponents, and agent-based gameplay.
              </p>
            </div>
            <div className="extra-cards fade-in">
              {aboutCards.map((card) => (
                <div key={card.title} className="extra-card">
                  <div className="extra-card-title">{card.title}</div>
                  <div className="extra-card-desc">{card.description}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="section-label">// get in touch</div>
          <h2 className="section-title">
            Let&apos;s <span>Connect</span>
          </h2>
          <p className="contact-sub">Open to collaborations, jam teams, and feedback on shipped games.</p>
          <div className="contact-links">
            <a
              href="https://infindev.itch.io"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              itch.io / infindev
            </a>
            <a href="mailto:pansaresoham10@gmail.com" className="btn btn-ghost">
              pansaresoham10@gmail.com
            </a>
          </div>
        </section>
      </main>

      <footer>
        <span>© 2025 Soham Pansare · Infindev</span>
        <span>Built with care · Virar, Maharashtra</span>
      </footer>
    </>
  )
}

export default App
