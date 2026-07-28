

import { useEffect, useRef } from "react";

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Work+Sans:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap');

.tooc{
  --night:#0D2118; --night-2:#163628; --forest:#17442F; --forest-light:#1F5A3E;
  --gold:#C89B3C; --gold-light:#E4C878; --clay:#A8562A; --sand:#EAE3CE; --sand-2:#F5F0E1;
  --ink:#1B1812; --ink-soft:#4A463B; --line:rgba(27,24,18,0.12);
  font-family:'Work Sans', sans-serif; color:var(--ink); background:var(--sand-2); line-height:1.6;
  -webkit-font-smoothing:antialiased;
}
.tooc *{ box-sizing:border-box; }
.tooc body{ overflow-x:scroll; margin:0; }
.tooc body{ overflow-y:scroll; margin:0; }
.tooc h1,.tooc h2,.tooc h3,.tooc h4{ font-family:'Fraunces', serif; font-weight:600; letter-spacing:-0.01em; color:var(--ink); margin:0; }
.tooc a{ color:inherit; text-decoration:none; }
.tooc .mono{ font-family:'IBM Plex Mono', monospace; letter-spacing:0.06em; text-transform:uppercase; }
.tooc .wrap{ max-width:1180px; margin:0 auto; padding:0 32px; }

.tooc header{ position:sticky; top:0; z-index:50; background:rgba(245,240,225,0.9); backdrop-filter:blur(10px); border-bottom:1px solid var(--line); }
.tooc nav{ display:flex; align-items:center; justify-content:space-between; padding:18px 32px; max-width:1180px; margin:0 auto; }
.tooc .brand{ display:flex; align-items:center; gap:12px; }
.tooc .brand-mark{ width:38px; height:38px; border-radius:50%; border:2px solid var(--forest); display:flex; align-items:center; justify-content:center; font-family:'Fraunces', serif; font-weight:700; font-size:16px; color:var(--forest); }
.tooc .brand-name .t1{ font-family:'Fraunces', serif; font-weight:600; font-size:15px; }
.tooc .brand-name .t2{ font-family:'IBM Plex Mono', monospace; font-size:9.5px; letter-spacing:0.12em; color:var(--ink-soft); text-transform:uppercase; }
.tooc .nav-links{ display:flex; gap:34px; font-size:14.5px; font-weight:500; }
.tooc .nav-links a{ position:relative; padding:4px 0; color:var(--ink-soft); transition:color .2s; }
.tooc .nav-links a:hover{ color:var(--forest); }
.tooc .nav-cta{ font-size:13.5px; font-weight:600; padding:10px 20px; background:var(--forest); color:var(--sand-2); border-radius:2px; transition:background .2s; white-space:nowrap; }
.tooc .nav-cta:hover{ background:var(--night); }
@media(max-width:880px){ .tooc .nav-links{ display:none; } }

.tooc .hero{ background:radial-gradient(circle at 82% 18%, rgba(200,155,60,0.16), transparent 45%), linear-gradient(180deg, var(--night) 0%, var(--night-2) 100%); color:var(--sand-2); padding:88px 0 0; overflow:hidden; }
.tooc .hero-inner{ display:grid; grid-template-columns:1.05fr 0.95fr; gap:40px; align-items:center; max-width:1180px; margin:0 auto; padding:0 32px 70px; }
.tooc .eyebrow{ font-family:'IBM Plex Mono', monospace; font-size:11.5px; letter-spacing:0.16em; text-transform:uppercase; color:var(--gold-light); margin-bottom:22px; display:flex; align-items:center; gap:10px; }
.tooc .eyebrow::before{ content:''; width:26px; height:1px; background:var(--gold-light); display:inline-block; }
.tooc .hero h1{ font-size:clamp(2.4rem,4.4vw,3.8rem); line-height:1.06; color:#F6F1E2; margin-bottom:24px; max-width:11.5ch; }
.tooc .hero h1 em{ font-style:italic; color:var(--gold-light); }
.tooc .hero p.lead{ font-size:17px; color:rgba(245,240,225,0.78); max-width:46ch; margin-bottom:36px; font-weight:300; }
.tooc .hero-ctas{ display:flex; gap:16px; flex-wrap:wrap; }
.tooc .btn{ display:inline-flex; align-items:center; gap:10px; padding:14px 26px; font-size:14.5px; font-weight:600; border-radius:2px; transition:all .22s ease; cursor:pointer; border:1px solid transparent; }
.tooc .btn-primary{ background:var(--gold); color:var(--night); }
.tooc .btn-primary:hover{ background:var(--gold-light); transform:translateY(-1px); }
.tooc .btn-ghost{ border-color:rgba(245,240,225,0.35); color:var(--sand-2); }
.tooc .btn-ghost:hover{ border-color:var(--gold-light); color:var(--gold-light); }
.tooc .hero-facts{ display:flex; gap:30px; margin-top:56px; padding-top:26px; border-top:1px solid rgba(245,240,225,0.15); flex-wrap:wrap; }
.tooc .hero-facts .fact-num{ font-family:'Fraunces', serif; font-size:1.5rem; color:var(--gold-light); }
.tooc .hero-facts .fact-label{ font-family:'IBM Plex Mono', monospace; font-size:10px; letter-spacing:0.08em; text-transform:uppercase; color:rgba(245,240,225,0.55); margin-top:2px; }

.tooc .route-svg{ width:100%; height:auto; overflow:visible; }
.tooc .route-dash{ stroke-dasharray:6 7; animation:dashflow 2.6s linear infinite; }
@keyframes dashflow{ to{ stroke-dashoffset:-52; } }
.tooc .node-pulse{ animation:pulse 2.4s ease-in-out infinite; transform-origin:center; }
.tooc .node-pulse.d1{ animation-delay:.2s; } .tooc .node-pulse.d2{ animation-delay:.6s; }
.tooc .node-pulse.d3{ animation-delay:1s; } .tooc .node-pulse.d4{ animation-delay:1.4s; }
@keyframes pulse{ 0%,100%{ opacity:.35; r:9; } 50%{ opacity:0; r:16; } }
.tooc .route-label{ font-family:'IBM Plex Mono', monospace; font-size:10.5px; letter-spacing:0.05em; fill:rgba(245,240,225,0.72); }
.tooc .route-label.hub{ fill:var(--gold-light); font-weight:500; }
@media(max-width:920px){ .tooc .hero-inner{ grid-template-columns:1fr; padding-bottom:50px; } .tooc .route-box{ order:-1; max-width:420px; margin:0 auto 20px; } }

.tooc section{ padding:100px 0; }
.tooc .section-head{ max-width:640px; margin-bottom:56px; }
.tooc .section-tag{ font-family:'IBM Plex Mono', monospace; font-size:11px; letter-spacing:0.16em; text-transform:uppercase; color:var(--clay); margin-bottom:14px; display:block; }
.tooc .section-head h2{ font-size:clamp(1.7rem,3vw,2.5rem); line-height:1.15; }
.tooc .reveal{ opacity:0; transform:translateY(22px); transition:opacity .7s ease, transform .7s ease; }
.tooc .reveal.is-visible{ opacity:1; transform:translateY(0); }

.tooc .about{ background:var(--sand-2); border-bottom:1px solid var(--line); }
.tooc .about-grid{ display:grid; grid-template-columns:1.1fr 0.9fr; gap:64px; align-items:start; }
.tooc .about-grid p{ color:var(--ink-soft); margin-bottom:18px; font-size:15.5px; max-width:52ch; }
.tooc .vision-card{ background:var(--night); color:var(--sand-2); padding:34px 32px; border-radius:2px; border-left:3px solid var(--gold); }
.tooc .vision-card .section-tag{ color:var(--gold-light); }
.tooc .vision-card p{ color:rgba(245,240,225,0.8); font-size:15px; font-style:italic; font-family:'Fraunces', serif; font-weight:400; line-height:1.5; }
.tooc .id-strip{ display:flex; margin-top:34px; border-top:1px solid var(--line); flex-wrap:wrap; }
.tooc .id-item{ flex:1; min-width:150px; padding:18px 22px 0; border-right:1px solid var(--line); }
.tooc .id-item:last-child{ border-right:none; }
.tooc .id-item .mono{ font-size:10px; color:var(--ink-soft); }
.tooc .id-item .val{ font-family:'Fraunces', serif; font-size:1.05rem; margin-top:4px; }
@media(max-width:880px){ .tooc .about-grid{ grid-template-columns:1fr; } }

.tooc .areas{ background:var(--sand); }
.tooc .area-grid{ display:grid; grid-template-columns:repeat(3,1fr); gap:2px; background:var(--line); border:1px solid var(--line); }
.tooc .area-card{ background:var(--sand-2); padding:40px 32px; transition:background .25s; }
.tooc .area-card:hover{ background:#fff; }
.tooc .area-letter{ font-family:'Fraunces', serif; font-size:2.4rem; color:var(--gold); line-height:1; margin-bottom:20px; font-weight:500; }
.tooc .area-card h3{ font-size:1.15rem; margin-bottom:14px; }
.tooc .area-card p{ color:var(--ink-soft); font-size:14.5px; }
.tooc .area-card ul{ list-style:none; margin-top:16px; padding:0; }
.tooc .area-card li{ font-size:13.5px; color:var(--ink-soft); padding:6px 0; border-top:1px solid var(--line); }
.tooc .area-card li:first-child{ border-top:none; }
@media(max-width:880px){ .tooc .area-grid{ grid-template-columns:1fr; } }

.tooc .sectors{ background:var(--sand-2); }
.tooc .sector-row{ display:flex; flex-wrap:wrap; gap:14px; }
.tooc .pill{ font-family:'IBM Plex Mono', monospace; font-size:12.5px; letter-spacing:0.04em; padding:12px 22px; border:1px solid var(--line); border-radius:30px; color:var(--ink-soft); transition:all .2s; }
.tooc .pill:hover{ border-color:var(--forest); color:var(--forest); background:rgba(23,68,47,0.05); }

.tooc .network{ background:var(--night); color:var(--sand-2); }
.tooc .network .section-tag{ color:var(--gold-light); }
.tooc .network .section-head h2{ color:#F6F1E2; }
.tooc .network-grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:rgba(245,240,225,0.14); border:1px solid rgba(245,240,225,0.14); }
.tooc .country-card{ background:var(--night-2); padding:30px 22px; }
.tooc .country-card .cc{ font-family:'IBM Plex Mono', monospace; font-size:10.5px; color:var(--gold-light); letter-spacing:0.1em; }
.tooc .country-card h4{ color:#F6F1E2; font-size:1.05rem; margin-top:8px; font-weight:500; }
.tooc .network-note{ margin-top:36px; color:rgba(245,240,225,0.65); font-size:14.5px; max-width:60ch; }
@media(max-width:880px){ .tooc .network-grid{ grid-template-columns:repeat(2,1fr); } }

.tooc .leader{ background:var(--sand); }
.tooc .leader-inner{ display:flex; gap:48px; align-items:center; flex-wrap:wrap; }
.tooc .leader-portrait{ width:120px; height:120px; border-radius:50%; flex-shrink:0; background:linear-gradient(160deg, var(--forest), var(--night)); display:flex; align-items:center; justify-content:center; font-family:'Fraunces', serif; font-size:2.2rem; color:var(--gold-light); border:3px solid var(--sand-2); }
.tooc .leader-text{ max-width:56ch; }
.tooc .leader-text h3{ font-size:1.4rem; }
.tooc .leader-text .role{ font-family:'IBM Plex Mono', monospace; font-size:11.5px; letter-spacing:0.1em; text-transform:uppercase; color:var(--clay); margin:6px 0 16px; }
.tooc .leader-text p{ color:var(--ink-soft); font-size:15px; }

.tooc .contact{ background:linear-gradient(180deg, var(--night-2), var(--night)); color:var(--sand-2); }
.tooc .contact-inner{ display:grid; grid-template-columns:1.1fr 0.9fr; gap:60px; }
.tooc .contact h2{ color:#F6F1E2; font-size:clamp(1.8rem,3vw,2.6rem); max-width:14ch; margin-bottom:20px; }
.tooc .tag-line{ font-family:'Fraunces', serif; font-style:italic; color:var(--gold-light); font-size:1.1rem; margin-bottom:44px; }
.tooc .contact-detail{ padding:22px 0; border-top:1px solid rgba(245,240,225,0.15); display:flex; justify-content:space-between; gap:20px; flex-wrap:wrap; }
.tooc .contact-detail:last-child{ border-bottom:1px solid rgba(245,240,225,0.15); }
.tooc .contact-detail .k{ font-family:'IBM Plex Mono', monospace; font-size:11px; letter-spacing:0.1em; text-transform:uppercase; color:rgba(245,240,225,0.5); }
.tooc .contact-detail .v{ font-size:15.5px; color:#F6F1E2; }
.tooc .contact-detail a.v:hover{ color:var(--gold-light); }
@media(max-width:880px){ .tooc .contact-inner{ grid-template-columns:1fr; } }

.tooc footer{ text-align:center; padding:26px 0; font-family:'IBM Plex Mono', monospace; font-size:11px; color:rgba(245,240,225,0.4); border-top:1px solid rgba(245,240,225,0.1); letter-spacing:0.04em; }
`;

function useReveal() {
  const rootRef = useRef(null);
  useEffect(() => {
    const els = rootRef.current.querySelectorAll(".reveal");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return rootRef;
}

export default function LandingPage() {
  const rootRef = useReveal();

  return (
    <div className="tooc" ref={rootRef}>
      <style>{CSS}</style>

      <header>
        <nav>
          <div className="brand">
            <div className="brand-mark">1</div>
            <div className="brand-name">
              <div className="t1">The Only One</div>
              <div className="t2">International Company Ltd.</div>
            </div>
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#areas">What We Do</a>
            <a href="#sectors">Sectors</a>
            <a href="#network">Network</a>
            <a href="#leadership">Leadership</a>
          </div>
          <a className="nav-cta" href="#contact">Start a Partnership</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-inner">
          <div>
            <span className="eyebrow">Investment Facilitation &amp; Business Consultancy</span>
            <h1>Connecting <em>Opportunities</em>, Creating Value</h1>
            <p className="lead">
              The Only One International Company Limited bridges West African governments with
              Gulf Cooperation Council investors — turning bankable projects in agriculture, mining,
              energy and infrastructure into lasting cross-border partnerships.
            </p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#contact">Start a Partnership</a>
              <a className="btn btn-ghost" href="#areas">Explore What We Do</a>
            </div>
            <div className="hero-facts">
              <div>
                <div className="fact-num">3</div>
                <div className="fact-label">Core Business Areas</div>
              </div>
              <div>
                <div className="fact-num">7</div>
                <div className="fact-label">Sectors of Focus</div>
              </div>
              <div>
                <div className="fact-num">4+</div>
                <div className="fact-label">GCC Markets Reached</div>
              </div>
            </div>
          </div>

          <div className="route-box">
            <svg className="route-svg" viewBox="0 0 460 460" xmlns="http://www.w3.org/2000/svg">
              <path className="route-dash" d="M 90 300 C 180 200, 260 150, 360 100" stroke="rgba(228,200,120,0.55)" strokeWidth="1.4" fill="none" />
              <path className="route-dash" d="M 90 300 C 190 260, 280 220, 375 190" stroke="rgba(228,200,120,0.4)" strokeWidth="1.4" fill="none" />
              <path className="route-dash" d="M 90 300 C 180 300, 280 290, 370 275" stroke="rgba(228,200,120,0.4)" strokeWidth="1.4" fill="none" />
              <path className="route-dash" d="M 90 300 C 170 330, 260 350, 350 360" stroke="rgba(228,200,120,0.4)" strokeWidth="1.4" fill="none" />

              <circle className="node-pulse" cx="90" cy="300" r="9" fill="none" stroke="#E4C878" strokeWidth="1" />
              <circle cx="90" cy="300" r="5.5" fill="#E4C878" />
              <text className="route-label hub" x="106" y="304">WEST AFRICA</text>
              <text className="route-label hub" x="106" y="318" style={{ fill: "rgba(245,240,225,0.5)", fontSize: "9px" }}>HQ · Nigeria</text>

              <circle className="node-pulse d1" cx="360" cy="100" r="9" fill="none" stroke="#E4C878" strokeWidth="1" />
              <circle cx="360" cy="100" r="5" fill="#C89B3C" />
              <text className="route-label" x="374" y="104">SAUDI ARABIA</text>

              <circle className="node-pulse d2" cx="375" cy="190" r="9" fill="none" stroke="#E4C878" strokeWidth="1" />
              <circle cx="375" cy="190" r="5" fill="#C89B3C" />
              <text className="route-label" x="389" y="194">U.A.E.</text>

              <circle className="node-pulse d3" cx="370" cy="275" r="9" fill="none" stroke="#E4C878" strokeWidth="1" />
              <circle cx="370" cy="275" r="5" fill="#C89B3C" />
              <text className="route-label" x="384" y="279">QATAR</text>

              <circle className="node-pulse d4" cx="350" cy="360" r="9" fill="none" stroke="#E4C878" strokeWidth="1" />
              <circle cx="350" cy="360" r="5" fill="#C89B3C" />
              <text className="route-label" x="364" y="364">KUWAIT</text>
            </svg>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap">
          <div className="about-grid">
            <div className="reveal">
              <span className="section-tag">01 · About Us</span>
              <h2 style={{ marginBottom: "26px" }}>A diversified Nigerian company with international reach</h2>
              <p>
                The Only One International Company Limited operates across three connected disciplines:{" "}
                <strong>Investment Facilitation</strong>, <strong>International Trade</strong>, and{" "}
                <strong>Business Consultancy</strong> — bridging West African governments with credible GCC
                investors, especially from the Kingdom of Saudi Arabia.
              </p>
              <p>
                Our goal is straightforward: promote economic growth, create jobs, and build durable
                partnerships between Africa and the GCC — one bankable project at a time.
              </p>
              <div className="id-strip">
                <div className="id-item"><div className="mono">RC Number</div><div className="val">1716780</div></div>
                <div className="id-item"><div className="mono">Headquartered</div><div className="val">Nigeria</div></div>
                <div className="id-item"><div className="mono">Chief Executive</div><div className="val">M. Sani Lawan</div></div>
              </div>
            </div>
            <div className="reveal">
              <div className="vision-card">
                <span className="section-tag">Our Vision</span>
                <p>"To be a leading international company that stimulates trade, investment, and development between Africa and the global market."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="areas" id="areas">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="section-tag">02 · Core Business Areas</span>
            <h2>Three disciplines, one bridge between Africa and the GCC</h2>
          </div>
        </div>
        <div className="wrap">
          <div className="area-grid reveal">
            <div className="area-card">
              <div className="area-letter">A</div>
              <h3>Investment Facilitation</h3>
              <p>Connecting credible GCC investors to bankable projects across West Africa.</p>
              <ul>
                <li>Agriculture</li>
                <li>Mining</li>
                <li>Energy</li>
                <li>Infrastructure &amp; Manufacturing</li>
              </ul>
            </div>
            <div className="area-card">
              <div className="area-letter">B</div>
              <h3>International Trade &amp; Commodities</h3>
              <p>Import and export of goods that move between Nigeria, West Africa, the GCC and other international markets.</p>
              <ul>
                <li>Sesame, ginger, shea butter, cashew</li>
                <li>Solid minerals</li>
                <li>Consumer goods &amp; industrial equipment</li>
                <li>General merchandise</li>
              </ul>
            </div>
            <div className="area-card">
              <div className="area-letter">C</div>
              <h3>Business Consultancy &amp; Advisory</h3>
              <p>Market entry support and government liaison for investors moving into new territory.</p>
              <ul>
                <li>Market research &amp; feasibility studies</li>
                <li>Company registration &amp; compliance</li>
                <li>Government relations &amp; incentives</li>
                <li>Trade missions &amp; B2B matchmaking</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sectors" id="sectors">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="section-tag">03 · Sectors of Focus</span>
            <h2>Where we put our network to work</h2>
          </div>
          <div className="sector-row reveal">
            {["Agriculture", "Mining", "Renewable Energy", "Infrastructure", "Manufacturing", "International Trade", "Logistics"].map((s) => (
              <span className="pill" key={s}>{s}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="network" id="network">
        <div className="wrap">
          <div className="section-head reveal">
            <span className="section-tag">04 · Our Network</span>
            <h2>Direct access to GCC investors, partners &amp; suppliers</h2>
          </div>
          <div className="network-grid reveal">
            {["Saudi Arabia", "United Arab Emirates", "Qatar", "Kuwait"].map((c) => (
              <div className="country-card" key={c}>
                <div className="cc">GCC</div>
                <h4>{c}</h4>
              </div>
            ))}
          </div>
          <p className="network-note reveal">
            …and other international markets. Whether the interest is small, medium, or large-scale, our
            network is built to guide investors from first introduction through to on-the-ground execution.
          </p>
        </div>
      </section>

      <section className="leader" id="leadership">
        <div className="wrap">
          <div className="leader-inner reveal">
            <div className="leader-portrait">MSL</div>
            <div className="leader-text">
              <span className="section-tag">05 · Leadership</span>
              <h3>Muhammad Sani Lawan</h3>
              <div className="role">Chief Executive Officer</div>
              <p>
                Experienced in cross-border investment, international trade, and government partnerships
                across Africa and the GCC — leading the relationships that turn introductions into signed,
                executed projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap">
          <h2>Let's build the next partnership</h2>
          <p className="tag-line">Connecting Opportunities, Creating Value.</p>
          <div className="contact-inner">
            <div>
              <div className="contact-detail">
                <span className="k">Email</span>
                <a className="v" href="mailto:THEONLYONEINTLCOMP@gmail.com">THEONLYONEINTLCOMP@Gmail.com</a>
              </div>
              <div className="contact-detail">
                <span className="k">Phone</span>
                <a className="v" href="tel:+2349081963332">+234 908 196 3332</a>
              </div>
              <div className="contact-detail">
                <span className="k">Phone (Alt)</span>
                <a className="v" href="tel:+2348103301609">+234 810 330 1609</a>
              </div>
              <div className="contact-detail">
                <span className="k">RC Number</span>
                <span className="v">1716780</span>
              </div>
            </div>
            <div>
              <p style={{ color: "rgba(245,240,225,0.7)", fontSize: "15px", maxWidth: "44ch" }}>
                Whether you represent a government agency seeking investors, or a GCC investor seeking a
                bankable project in West Africa — reach out, and let's find the right fit.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer>
        © 2026 THE ONLY ONE INTERNATIONAL COMPANY LIMITED · RC 1716780 · NIGERIA
      </footer>
    </div>
  );
}
