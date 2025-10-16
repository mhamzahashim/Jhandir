import { useState } from 'react'
import './App.css'

function App() {
  const [selectedBranch, setSelectedBranch] = useState<string | null>(null)

  return (
    <div className="heritage-page">
      {/* Header Banner */}
      <header className="heritage-header">
        <div className="ornamental-top"></div>
        <div className="header-content">
          <div className="arabic-calligraphy">جھنڈیر</div>
          <h1 className="heritage-title">The Jhandir Lineage</h1>
          <div className="subtitle-group">
            <div className="ornamental-divider"></div>
            <p className="heritage-subtitle">A Chronicle of the Flag-Bearers</p>
            <div className="ornamental-divider"></div>
          </div>
          <p className="heritage-tagline">From the Sands of Arabia to the Rivers of Punjab</p>
          <div className="heritage-meta">
            <span className="meta-item">Est. 7th Century CE</span>
            <span className="separator">•</span>
            <span className="meta-item">Banu Hashim Descent</span>
            <span className="separator">•</span>
            <span className="meta-item">Southern Punjab</span>
          </div>
        </div>
        <div className="ornamental-bottom"></div>
      </header>

      {/* Introduction */}
      <section className="heritage-section introduction">
        <div className="section-container">
          <div className="section-header">
            <div className="decorative-corner top-left"></div>
            <div className="decorative-corner top-right"></div>
            <h2 className="section-title">Historical Overview</h2>
            <div className="title-underline"></div>
          </div>
          <div className="heritage-card">
            <div className="quote-mark opening">"</div>
            <p className="intro-text">
              The Jhandir are a Muslim biradari of Punjab, Pakistan, bearing a name that echoes through
              the annals of Islamic history. Tracing their lineage to the noble Quraysh of Arabia—the
              Banu Hashim line—their identity is woven into the sacred narrative of faith and honor.
            </p>
            <p className="intro-text">
              The appellation "Jhandir" derives from <em>jhanda-gir</em>, meaning "flag-bearer," a title
              commemorating the valor of Hazrat Abbas ibn Ali, who carried the standard at Karbala in
              680 CE. This emblematic role has defined the community's character: steadfast, honorable,
              and devoted to knowledge.
            </p>
            <div className="quote-mark closing">"</div>
          </div>
        </div>
      </section>

      {/* Etymology */}
      <section className="heritage-section etymology-section">
        <div className="section-container">
          <div className="section-header">
            <div className="decorative-corner top-left"></div>
            <div className="decorative-corner top-right"></div>
            <h2 className="section-title">Etymology & Meaning</h2>
            <div className="title-underline"></div>
          </div>
          <div className="etymology-box">
            <div className="etymology-formula">
              <div className="word-component">
                <span className="urdu-text">جھنڈا</span>
                <span className="translation">jhanda</span>
                <span className="meaning">flag, standard</span>
              </div>
              <span className="operator">+</span>
              <div className="word-component">
                <span className="urdu-text">گیر</span>
                <span className="translation">gir</span>
                <span className="meaning">bearer, holder</span>
              </div>
              <span className="operator">=</span>
              <div className="word-component result">
                <span className="urdu-text">جھنڈیر</span>
                <span className="translation">Jhandir</span>
                <span className="meaning">The Flag-Bearers</span>
              </div>
            </div>
            <div className="etymology-note">
              <p>
                This honorific title is forever associated with Hazrat Abbas ibn Ali, whose unwavering
                courage at Karbala enshrined the flag-bearer as a symbol of devotion, sacrifice, and sacred trust.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Genealogical Tree */}
      <section className="heritage-section genealogy-section">
        <div className="section-container-wide">
          <div className="section-header">
            <div className="decorative-corner top-left"></div>
            <div className="decorative-corner top-right"></div>
            <h2 className="section-title">Genealogical Chart</h2>
            <div className="title-underline"></div>
            <p className="section-description">A lineage from Mecca to Punjab, spanning fourteen centuries</p>
          </div>

          <div className="genealogy-chart">
            {/* Arabian Origins */}
            <div className="chart-tier tier-1">
              <div className="tier-label">Arabian Origins • 7th Century CE</div>
              <div className="chart-node primary" onClick={() => setSelectedBranch('quraysh')}>
                <div className="node-badge">⚜</div>
                <h3>QURAYSH</h3>
                <p>The Noble Tribe of Mecca</p>
              </div>
            </div>

            <div className="lineage-connector"></div>

            {/* Prophetic Line */}
            <div className="chart-tier tier-2">
              <div className="tier-label">The Prophetic Clan</div>
              <div className="chart-node" onClick={() => setSelectedBranch('hashim')}>
                <div className="node-badge">✦</div>
                <h3>BANU HASHIM</h3>
                <p>Clan of the Prophet ﷺ</p>
              </div>
            </div>

            <div className="lineage-connector"></div>

            {/* Karbala Legacy */}
            <div className="chart-tier tier-3">
              <div className="tier-label">Karbala • 680 CE</div>
              <div className="chart-node honored" onClick={() => setSelectedBranch('abbas')}>
                <div className="node-badge">🏴</div>
                <h3>HAZRAT ABBAS IBN ALI</h3>
                <p>The Standard-Bearer</p>
                <span className="honor-title">Jhanda-gir</span>
              </div>
            </div>

            <div className="lineage-connector wide"></div>

            {/* Community Identity */}
            <div className="chart-tier tier-4">
              <div className="tier-label">Community Identity Established</div>
              <div className="chart-node community" onClick={() => setSelectedBranch('jhandir')}>
                <div className="node-badge">⚔</div>
                <h3>JHANDIR COMMUNITY</h3>
                <p>"Bearers of the Sacred Standard"</p>
              </div>
            </div>

            <div className="lineage-connector wide"></div>

            {/* Migration to South Asia */}
            <div className="chart-tier tier-5">
              <div className="tier-label">Medieval Migration to the Subcontinent</div>
              <div className="chart-node" onClick={() => setSelectedBranch('southasia')}>
                <div className="node-badge">🕌</div>
                <h3>SOUTH ASIAN SETTLEMENT</h3>
                <p>Uch Sharif & Bahawalpur Corridor</p>
                <span className="era-tag">Medieval Period</span>
              </div>
            </div>

            <div className="lineage-connector wide"></div>

            {/* Riverine Phase */}
            <div className="chart-tier tier-6">
              <div className="tier-label">Pastoral Era along the Rivers</div>
              <div className="chart-node" onClick={() => setSelectedBranch('riverine')}>
                <div className="node-badge">≋</div>
                <h3>RIVERINE (HITHAR) PHASE</h3>
                <p>Chenab & Sutlej Valleys</p>
                <span className="era-tag">Pre-Colonial Era</span>
              </div>
            </div>

            <div className="lineage-connector branching"></div>

            {/* Modern Settlements */}
            <div className="chart-tier tier-7 final">
              <div className="tier-label">Canal Colonization & Permanent Settlement • Late 19th–20th Century</div>
              <div className="modern-settlements">
                <div className="settlement-node" onClick={() => setSelectedBranch('jhang')}>
                  <div className="settlement-marker">I</div>
                  <h4>Jhang</h4>
                  <p>Shorkot District</p>
                </div>
                <div className="settlement-node featured" onClick={() => setSelectedBranch('vehari')}>
                  <div className="settlement-marker">II</div>
                  <h4>Vehari</h4>
                  <p>Sardarpur Jhandir</p>
                  <span className="distinction">⭐ Home of the Library</span>
                </div>
                <div className="settlement-node" onClick={() => setSelectedBranch('khanewal')}>
                  <div className="settlement-marker">III</div>
                  <h4>Khanewal</h4>
                  <p>Agricultural Center</p>
                </div>
                <div className="settlement-node" onClick={() => setSelectedBranch('multan')}>
                  <div className="settlement-marker">IV</div>
                  <h4>Multan</h4>
                  <p>Southern Periphery</p>
                </div>
                <div className="settlement-node" onClick={() => setSelectedBranch('lodhran')}>
                  <div className="settlement-marker">V</div>
                  <h4>Lodhran</h4>
                  <p>Cotton Belt</p>
                </div>
                <div className="settlement-node" onClick={() => setSelectedBranch('muzaffargarh')}>
                  <div className="settlement-marker">VI</div>
                  <h4>Muzaffargarh</h4>
                  <p>River Valley</p>
                </div>
                <div className="settlement-node" onClick={() => setSelectedBranch('bahawalpur')}>
                  <div className="settlement-marker">VII</div>
                  <h4>Bahawalpur</h4>
                  <p>Sutlej Fringe</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Historical Timeline */}
      <section className="heritage-section timeline-section">
        <div className="section-container">
          <div className="section-header">
            <div className="decorative-corner top-left"></div>
            <div className="decorative-corner top-right"></div>
            <h2 className="section-title">Historical Chronology</h2>
            <div className="title-underline"></div>
          </div>

          <div className="historical-timeline">
            <div className="timeline-entry">
              <div className="timeline-year">7th Century CE</div>
              <div className="timeline-event">
                <h3>Arabian Origins</h3>
                <p>The Quraysh tribe of Mecca; the noble lineage of Banu Hashim established.</p>
              </div>
            </div>

            <div className="timeline-entry">
              <div className="timeline-year">680 CE</div>
              <div className="timeline-event">
                <h3>Battle of Karbala</h3>
                <p>Hazrat Abbas ibn Ali bears the sacred standard, immortalizing the title "Jhanda-gir."</p>
              </div>
            </div>

            <div className="timeline-entry">
              <div className="timeline-year">Medieval Era</div>
              <div className="timeline-event">
                <h3>Migration to the Subcontinent</h3>
                <p>Settlement in southern Punjab: Uch Sharif and the Bahawalpur corridor become early footholds.</p>
              </div>
            </div>

            <div className="timeline-entry">
              <div className="timeline-year">Pre-Colonial</div>
              <div className="timeline-event">
                <h3>Riverine (Hithar) Pastoralism</h3>
                <p>Semi-nomadic life along the Chenab and Sutlej; seasonal movement sustains livestock and community bonds.</p>
              </div>
            </div>

            <div className="timeline-entry">
              <div className="timeline-year">Late 19th Century</div>
              <div className="timeline-event">
                <h3>Canal Colonization</h3>
                <p>British irrigation schemes transform the Jhandir from pastoral herders to settled agriculturalists.</p>
              </div>
            </div>

            <div className="timeline-entry">
              <div className="timeline-year">20th Century</div>
              <div className="timeline-event">
                <h3>Zamindar Establishment</h3>
                <p>Land ownership, village founding, and an enduring emphasis on literacy and education.</p>
              </div>
            </div>

            <div className="timeline-entry">
              <div className="timeline-year">Modern Era</div>
              <div className="timeline-event">
                <h3>Education & Leadership</h3>
                <p>The renowned research library at Sardarpur Jhandir; professional pathways in medicine, engineering, and civil service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cultural Profile */}
      <section className="heritage-section cultural-section">
        <div className="section-container">
          <div className="section-header">
            <div className="decorative-corner top-left"></div>
            <div className="decorative-corner top-right"></div>
            <h2 className="section-title">Sociocultural Profile</h2>
            <div className="title-underline"></div>
          </div>

          <div className="profile-grid">
            <div className="profile-card">
              <div className="card-icon">📍</div>
              <h3>Geographic Distribution</h3>
              <div className="card-divider"></div>
              <ul className="heritage-list">
                <li>Jhang District (Shorkot)</li>
                <li>Vehari (Sardarpur Jhandir)</li>
                <li>Khanewal, Multan, Lodhran</li>
                <li>Muzaffargarh & Bahawalpur</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="card-icon">🗣</div>
              <h3>Language & Dialect</h3>
              <div className="card-divider"></div>
              <ul className="heritage-list">
                <li>Punjabi/Seraiki continuum</li>
                <li>Jhangochi in the north</li>
                <li>Rich oral traditions</li>
                <li>Sufi literary heritage</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="card-icon">☪</div>
              <h3>Faith & Tradition</h3>
              <div className="card-divider"></div>
              <ul className="heritage-list">
                <li>Sunni Muslim identity</li>
                <li>Ashraf lineage narrative</li>
                <li>Muharram observances</li>
                <li>Reverence for Islamic figures</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="card-icon">🌾</div>
              <h3>Economic Foundation</h3>
              <div className="card-divider"></div>
              <ul className="heritage-list">
                <li>Agricultural leadership</li>
                <li>Wheat, cotton, sugarcane</li>
                <li>Land-owning Zamindar class</li>
                <li>Tenancy management</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="card-icon">📚</div>
              <h3>Education & Scholarship</h3>
              <div className="card-divider"></div>
              <ul className="heritage-list">
                <li>Above-average literacy rates</li>
                <li>Private research library</li>
                <li>Strong scholarly tradition</li>
                <li>Professional pathways</li>
              </ul>
            </div>

            <div className="profile-card">
              <div className="card-icon">👥</div>
              <h3>Social Structure</h3>
              <div className="card-divider"></div>
              <ul className="heritage-list">
                <li>Patriarchal kinship system</li>
                <li>Endogamous marriages</li>
                <li>Village councils (panchayat)</li>
                <li>Codes of honor & hospitality</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Institution */}
      <section className="heritage-section library-section">
        <div className="section-container">
          <div className="section-header">
            <div className="decorative-corner top-left"></div>
            <div className="decorative-corner top-right"></div>
            <h2 className="section-title">The Sardarpur Jhandir Library</h2>
            <div className="title-underline"></div>
            <p className="section-description">A Beacon of Knowledge in Vehari District</p>
          </div>

          <div className="library-showcase">
            <div className="library-icon">📖</div>
            <div className="library-description">
              <p>
                This landmark private research library, built over generations, stands as a testament
                to the Jhandir community's unwavering dedication to scholarship and preservation of knowledge.
                Housing rare manuscripts, historical documents, and literary works, the institution has
                earned national recognition as a center of learning and cultural heritage.
              </p>
            </div>
            <div className="library-timeline">
              <div className="lib-milestone">
                <div className="milestone-year">Late 19th Century</div>
                <div className="milestone-desc">Foundation & Early Collection</div>
              </div>
              <div className="lib-milestone">
                <div className="milestone-year">20th Century</div>
                <div className="milestone-desc">Expansion of Books & Manuscripts</div>
              </div>
              <div className="lib-milestone">
                <div className="milestone-year">Modern Era</div>
                <div className="milestone-desc">Nationally Renowned Research Center</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="heritage-footer">
        <div className="ornamental-top"></div>
        <div className="footer-content">
          <div className="footer-emblem">جھنڈیر</div>
          <h3>The Jhandir Legacy</h3>
          <p>From the Banner of Karbala to the Fields of Punjab</p>
          <div className="footer-meta">
            <span>Banu Hashim</span>
            <span className="separator">✦</span>
            <span>Flag-Bearers</span>
            <span className="separator">✦</span>
            <span>Keepers of Knowledge</span>
          </div>
        </div>
        <div className="ornamental-bottom"></div>
      </footer>
    </div>
  )
}

export default App
