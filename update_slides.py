import os

file_path = "/Users/taylorwolfe/Downloads/hologram-2026-sko_-own-the-wave/src/App.tsx"

with open(file_path, "r") as f:
    content = f.read()

start_marker = "        <div className=\"slides\">"
end_marker = "        </div>\n      </div>\n    </>\n  );\n}"

start_idx = content.find(start_marker)
end_idx = content.find(end_marker)

if start_idx == -1 or end_idx == -1:
    print("Could not find start or end markers.")
    exit(1)

new_slides = """        <div className="slides">
          {/* ═══ SLIDE 1: TITLE ═══ */}
          <section data-background-color="#00040F">
            <video
              className="slide-video-bg"
              autoPlay loop muted playsInline
              src="/wave-bg.mp4"
            />
            <div className="slide-video-overlay"></div>
            <div className="watermark-text">OWN THE WAVE</div>
            <div className="slide-content title-slide">
              <span className="slide-system-label">// HOLOGRAM_GTM_INIT</span>
              <h1 className="hero-title glitch-text" data-text="State of the Business">
                State of the Business<br />& 2026 Goals
              </h1>
              <div className="accent-bar" style={{ margin: '2rem auto' }}></div>
              <p className="subtitle-meta">
                Where we've been, where we're going, and why now is the moment.
              </p>
            </div>
          </section>

          {/* ═══ SLIDE 2: ICEBREAKER ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// INIT_SEQUENCE</span>
              <h2 className="section-heading">Before We Get Into It...</h2>
              <p className="market-quote">Three questions. Keep it tight.</p>
              <div className="grid-container">
                <div className="data-card fragment fade-up stagger-1">
                  <div className="stat-value" style={{color: '#B6FF00'}}>1</div>
                  <h3>Introduce yourself.</h3>
                  <p className="card-subtitle">Name, role, how long you've been at Hologram.</p>
                </div>
                <div className="data-card fragment fade-up stagger-2">
                  <div className="stat-value" style={{color: '#B6FF00'}}>2</div>
                  <h3>Last vacation</h3>
                  <p className="card-subtitle">Where, and what was the highlight? Doesn't have to be exotic. Just memorable.</p>
                </div>
                <div className="data-card fragment fade-up stagger-3">
                  <div className="stat-value" style={{color: '#B6FF00'}}>3</div>
                  <h3>Your goal</h3>
                  <p className="card-subtitle">What do you hope to get out of this week? One thing. Be specific.</p>
                </div>
              </div>
            </div>
          </section>

          {/* ═══ SLIDE 3: 2025 SCORECARD ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// 2025_PERFORMANCE_METRICS</span>
              <h2 className="section-heading">2025: The Scoreboard</h2>
              <p className="market-quote">We grew where it was easy. We missed where it was hard.</p>
              
              <table className="scorecard-table fragment fade-up">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Actual</th>
                    <th>Target</th>
                    <th>Result</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="row-success">
                    <td>Total iPARR Sold</td>
                    <td>$10.3M</td>
                    <td>$8.5M</td>
                    <td>✓ 121%</td>
                  </tr>
                  <tr className="row-success">
                    <td>Pipeline Generated</td>
                    <td>$44.2M</td>
                    <td>$36.4M</td>
                    <td>✓ 128%</td>
                  </tr>
                  <tr className="row-success">
                    <td>Commit PARR</td>
                    <td>$6.0M</td>
                    <td>$5.96M</td>
                    <td>✓ 100%</td>
                  </tr>
                  <tr className="row-danger">
                    <td>New Customer PARR</td>
                    <td>$3.6M</td>
                    <td>$5.1M</td>
                    <td>✗ 70%</td>
                  </tr>
                  <tr className="row-danger">
                    <td>New % of Bookings</td>
                    <td>35%</td>
                    <td>60%</td>
                    <td>✗ 58% of goal</td>
                  </tr>
                </tbody>
              </table>
              <p className="transition-line fragment fade-up">Let's talk about what we got right.</p>
            </div>
          </section>

          {/* ═══ SLIDE 4: 2025 WINS ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// POSITIVE_OUTCOMES_DETECTED</span>
              <h2 className="section-heading">What We Got Right</h2>
              <p className="market-quote">Pipeline, bookings, and our best customers got bigger.</p>
              
              <div className="grid-container">
                <div className="data-card fragment zoom-in stagger-1">
                  <div className="stat-value mega-stat">$44.2M</div>
                  <h3>Pipeline Machine</h3>
                  <span className="status-badge" style={{color: '#00C8B4', borderColor: '#00C8B4'}}>Generated vs $36.4M target</span>
                  <p className="card-subtitle" style={{marginTop:'1rem'}}>We know how to fill the top of the funnel. 128% of goal.</p>
                </div>
                <div className="data-card fragment zoom-in stagger-2">
                  <div className="stat-value mega-stat">121%</div>
                  <h3>Bookings Attainment</h3>
                  <span className="status-badge" style={{color: '#00C8B4', borderColor: '#00C8B4'}}>Total iPARR vs target</span>
                  <p className="card-subtitle" style={{marginTop:'1rem'}}>When we focused, we closed. $10.3M vs $8.5M target.</p>
                </div>
                <div className="data-card fragment zoom-in stagger-3">
                  <div className="stat-value mega-stat">3</div>
                  <h3>Expansion Wins</h3>
                  <span className="status-badge" style={{color: '#00C8B4', borderColor: '#00C8B4'}}>Metropolis · Verkada · WiseEye</span>
                  <p className="card-subtitle" style={{marginTop:'1rem'}}>Our best accounts — all AI-driven device companies — chose to grow with us.</p>
                </div>
              </div>
              <p className="transition-line fragment fade-up">Which makes the misses harder to look at — because we can't blame the market.</p>
            </div>
          </section>

          {/* ═══ SLIDE 5: 2025 MISSES ═══ */}
          <section data-background-color="#050005" className="slide--danger">
            <div className="slide-content">
              <span className="slide-system-label" style={{ color: '#FF4444' }}>// SYSTEM_FAILURES_IDENTIFIED</span>
              <h2 className="section-heading">Where We Fell Short</h2>
              <p className="market-quote">Three things broke. We know exactly what they are.</p>
              
              <table className="scorecard-table fragment fade-up" style={{fontSize: '1.2rem'}}>
                <thead>
                  <tr>
                    <th>Miss</th>
                    <th style={{color: '#FF4444'}}>What It Cost Us</th>
                    <th style={{color: '#B6FF00'}}>What We're Fixing</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>New customer acquisition</strong></td>
                    <td>35% of bookings vs 60% target. $1.5M left on the table.</td>
                    <td>Time, focus, and tools to execute outbound at scale</td>
                  </tr>
                  <tr>
                    <td><strong>PARR realization on new deals</strong></td>
                    <td>New biz commit attainment: 61%. Non-commit: 33%. Deals didn't deliver what we promised.</td>
                    <td>Tighter forecasting will de-risk realization</td>
                  </tr>
                  <tr>
                    <td><strong>Admin and renewal work consumed capacity</strong></td>
                    <td>Time that should've been hunting was spent on manual work</td>
                    <td>Automation and tooling that makes this take minutes, not hours</td>
                  </tr>
                </tbody>
              </table>
              <p className="transition-line fragment fade-up">In fact — this week is built around exactly these three problems.</p>
            </div>
          </section>

          {/* ═══ SLIDE 6: THE SETUP ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// PATCH_DEPLOYMENT_PLAN</span>
              <h2 className="section-heading">This Week Is the Fix</h2>
              <p className="market-quote">Every session this week targets a specific 2025 failure.</p>
              
              <div className="diagram-container fragment fade-up">
                <div className="diagram-row">
                  <div className="diagram-box danger">New customer acquisition missed</div>
                  <div className="diagram-arrow">→</div>
                  <div className="diagram-box success">The Hunting Lab — Tuesday 10:45AM</div>
                </div>
                <div className="diagram-row">
                  <div className="diagram-box danger">Realization and forecasting gaps</div>
                  <div className="diagram-arrow">→</div>
                  <div className="diagram-box success">Deal Structure Clinic + Big Deal Review — Wednesday</div>
                </div>
                <div className="diagram-row">
                  <div className="diagram-box danger">Admin time drain</div>
                  <div className="diagram-arrow">→</div>
                  <div className="diagram-box success">Automate Your Sales Cycle + Account Management Efficiency — Wednesday</div>
                </div>
              </div>
              <p className="transition-line fragment fade-up">And the timing matters — because the market isn't waiting.</p>
            </div>
          </section>

          {/* ═══ SLIDE 7: MARKET MOMENT ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// EXTERNAL_MARKET_CONDITIONS</span>
              <h2 className="section-heading">The Wave Is Here</h2>
              <p className="market-quote">IoT is the third phase of the Internet. AI is the accelerant. This is the moment.</p>
              
              <div className="grid-container" style={{alignItems: 'center'}}>
                <div className="bubble-card fragment fade-up stagger-1">
                  <h3>IoT Market Spending</h3>
                  <div className="bubble small">2024: $521bn</div>
                  <div className="cagr-arrow">↓ CAGR: 16.4% ↓</div>
                  <div className="bubble large">2029: $1,116bn</div>
                </div>
                <div className="bubble-card fragment fade-up stagger-2">
                  <h3>IoT Data Generated</h3>
                  <div className="bubble small">2024: 70 EB</div>
                  <div className="cagr-arrow">↓ CAGR: 23.6% ↓</div>
                  <div className="bubble large">2029: 201 EB</div>
                </div>
                <div className="bubble-card fragment fade-up stagger-3">
                  <h3>AI IoT Applications</h3>
                  <div className="bubble small">2024: $23bn</div>
                  <div className="cagr-arrow">↓ CAGR: 23.5% ↓</div>
                  <div className="bubble large">2029: $66.7bn</div>
                </div>
              </div>
              <p className="section-footnote" style={{marginTop:'3rem', fontSize:'0.8rem'}}>Source: TechNavio Global AI-Powered IoT Systems Market 2025–2029; The Business Research Company IoT Global Market Report 2024–2032; IDC Global Data Generated Forecast.</p>
              <p className="transition-line fragment fade-up">Here's what we need to accomplish.</p>
            </div>
          </section>

          {/* ═══ SLIDE 8: 2026 GOALS ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content" style={{ alignItems: 'center', textAlign: 'center' }}>
              <span className="slide-system-label">// 2026_TARGET_PARAMETERS</span>
              <h2 className="section-heading" style={{ textAlign: 'center' }}>2026: The Numbers</h2>
              <p className="market-quote" style={{ textAlign: 'center' }}>$13.5M in bookings. 60% from new customers. 1,008 opportunities. 55% margin.</p>
              
              <div className="grid-container" style={{gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '800px', margin: '0 auto'}}>
                <div className="data-card fragment zoom-in" style={{padding: '3rem'}}>
                  <div className="stat-value" style={{fontSize: '5rem', lineHeight: '1'}}>$13.5M</div>
                  <p className="card-subtitle" style={{fontSize: '1.2rem', marginTop: '1rem'}}>Total Bookings Target</p>
                </div>
                <div className="data-card fragment zoom-in" style={{padding: '3rem', position: 'relative'}}>
                  <div className="stat-value" style={{fontSize: '5rem', lineHeight: '1'}}>$8.1M</div>
                  <p className="card-subtitle" style={{fontSize: '1.2rem', marginTop: '1rem'}}>New Business (60% of total)</p>
                  <div className="annotation-badge">vs $3.6M in 2025 — 2.25x</div>
                </div>
                <div className="data-card fragment zoom-in" style={{padding: '3rem'}}>
                  <div className="stat-value" style={{fontSize: '5rem', lineHeight: '1'}}>$61.3M</div>
                  <p className="card-subtitle" style={{fontSize: '1.2rem', marginTop: '1rem'}}>Pipeline to Generate</p>
                </div>
                <div className="data-card fragment zoom-in" style={{padding: '3rem'}}>
                  <div className="stat-value" style={{fontSize: '5rem', lineHeight: '1'}}>55% GM</div>
                  <p className="card-subtitle" style={{fontSize: '1.2rem', marginTop: '1rem'}}>Gross Margin on New Deals (up from 50% in 2025)</p>
                </div>
              </div>
              <p className="transition-line fragment fade-up">Here's how we spend the next three days getting there.</p>
            </div>
          </section>

          {/* ═══ SLIDE 9: AGENDA PREVIEW ═══ */}
          <section data-background-color="#00040F">
            <div className="slide-content">
              <span className="slide-system-label">// OPERATION_SCHEDULE</span>
              <h2 className="section-heading">Three Days to Own the Wave</h2>
              <p className="market-quote">This isn't a conference. Every session has an output. You will be called on.</p>
              
              <div className="grid-container agenda-grid" style={{alignItems: 'stretch'}}>
                <div className="data-card fragment fade-up stagger-1">
                  <h3 style={{color: '#00C8B4'}}>Tuesday<br/><span style={{fontSize:'1.2rem', color:'#fff'}}>Market Position & Hunting</span></h3>
                  <ul className="agenda-list">
                    <li>State of the Business & 2026 Goals <strong>← You are here</strong></li>
                    <li>Product: Get Excited for 2026</li>
                    <li style={{color: '#B6FF00'}}><strong>The Hunting Lab</strong><br/><em>Output: 50+ qualified prospects queued per person</em></li>
                    <li>TOE Product Deep Dive</li>
                    <li>Competitive Positioning + Objection Handling</li>
                  </ul>
                </div>
                <div className="data-card fragment fade-up stagger-2">
                  <h3 style={{color: '#00C8B4'}}>Wednesday<br/><span style={{fontSize:'1.2rem', color:'#fff'}}>Expansion & Deal Mastery</span></h3>
                  <ul className="agenda-list">
                    <li>How to Make $500K at Hologram</li>
                    <li>Mining Gold in Existing Accounts</li>
                    <li>Automate Your Sales Cycle</li>
                    <li>Account Management Efficiency</li>
                    <li style={{color: '#B6FF00'}}><strong>Deal Structure Clinic</strong><br/><em>Output: Fixed close plan for top deals</em></li>
                    <li>Q1 Big Deal Review</li>
                  </ul>
                </div>
                <div className="data-card fragment fade-up stagger-3">
                  <h3 style={{color: '#00C8B4'}}>Thursday<br/><span style={{fontSize:'1.2rem', color:'#fff'}}>Commitment & Launch</span></h3>
                  <ul className="agenda-list">
                    <li>2026 Targets Review</li>
                    <li style={{color: '#B6FF00'}}><strong>30/60/90 Day Execution Plans</strong><br/><em>Output: Accountability doc for 1:1s</em></li>
                    <li>Closing: LFG</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>
"""

new_content = content[:start_idx] + new_slides + content[end_idx:]

with open(file_path, "w") as f:
    f.write(new_content)

print("Successfully updated slides in App.tsx")
