const { useState, useEffect, useLayoutEffect, useRef } = React;
const html = htm.bind(React.createElement);

/* ---------- Map maths ---------- */

// Longitude / latitude bounds of images/map.webp
const MAP = { w: -88.3, e: -83.7, n: 11.3, s: 8.75 };
const KX = 0.98466;       // squash of longitude at this latitude
const LAYER_W = 2300;     // layout width of the map image before scaling
const LAYER_H = LAYER_W * (MAP.n - MAP.s) / KX / (MAP.e - MAP.w);

function getView(W, H, wide, sel) {
  // k = screen px per degree of longitude
  const homeK = wide ? H * KX / 1.45 : W < 600 ? W / 2.29 : Math.min(H * KX / 1.75, W / 1.75);
  let k = sel ? homeK * (wide ? 3.2 : 4) : homeK;
  k = Math.max(k, W / (MAP.e - MAP.w), H * KX / (MAP.n - MAP.s));

  // Place (lon, lat) at the fraction (ax, ay) of the viewport
  let lon, lat, ax;
  if (sel) { lon = sel.lon; lat = sel.lat; ax = wide ? 0.66 : 0.6; }
  else if (wide) { lon = -84.3; lat = 10.12; ax = 1; }
  else { lon = W < 600 ? -85.475 : -85.28; lat = 10.08; ax = 0.5; }

  const lw = k * (MAP.e - MAP.w), lh = k / KX * (MAP.n - MAP.s);
  const clamp = (v, min) => Math.min(0, Math.max(min, v));
  return {
    k, scale: lw / LAYER_W,
    x: clamp(ax * W - (lon - MAP.w) * k, W - lw),
    y: clamp(0.5 * H - (MAP.n - lat) * k / KX, H - lh)
  };
}

/* ---------- Shared pieces ---------- */

const PETALS = [0, 60, 120, 180, 240, 300].map((a) =>
  html`<path key=${a} d="M0 -36 C9 -26 9 -16 0 -8 C-9 -16 -9 -26 0 -36Z" transform=${`rotate(${a})`} />`);

const Flower = () => html`
  <g><circle r="48" fill="#D4145A" /><circle r="38" fill="#FFC63D" />
  <g fill="#0C6E6E">${PETALS}</g><circle r="7" fill="#FBFEFD" /></g>`;

const Header = ({ page }) => html`
  <header className="header">
    <a className="brand" href="#map">
      <svg aria-hidden="true" width="28" height="28" viewBox="-50 -50 100 100"><${Flower} /></svg>
      <span>Pura Vida Discovery</span>
    </a>
    <nav aria-label="Main">
      <a href="#map" aria-current=${page === 'map' ? 'page' : null}>Map</a>
      <a href="#spanish" aria-current=${page === 'spanish' ? 'page' : null}><span className="nav-extra">Survival </span>Spanish</a>
    </nav>
  </header>`;

const Footer = ({ credits }) => html`
  <footer className="footer">
    <span>© 2026 Pura Vida Discovery. Tailored for first-time travelers.</span>
    ${credits && html`<span>Map data: NASA/METI ASTER, WorldClim, NOAA ETOPO 2022, Natural Earth</span>`}
  </footer>`;

/* ---------- Map page ---------- */

const Intro = () => html`
  <div className="intro">
    <h1>Explore destinations via our unclipped west coast map</h1>
    <p className="lead">or click any row below to maximize its local travel breakdown.</p>
    <div className="tip">
      <svg aria-hidden="true" width="46" height="40" viewBox="0 0 46 40" fill="none" stroke="#D4145A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 5h30M10 5v14M33 5l5 15" /><path d="M4 31V21h13v5h9l3-6h9l4 5v6h-3M15 31h15" />
        <circle cx="9.5" cy="32" r="4.5" /><circle cx="34.5" cy="32" r="4.5" />
      </svg>
      <p><strong>Tip:</strong> don't rent a car, rent golf carts and take shuttles between cities or get to know locals who will drive you for a small fee (<a href="#drivers">${DRIVERS.length ? 'we have a list' : 'list coming soon'}</a>)</p>
    </div>
  </div>`;

const BackButton = ({ onClick }) => html`
  <button type="button" className="btn back" onClick=${onClick}>
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M17 10H3M9 4l-6 6 6 6" /></svg>
    Back to full map
  </button>`;

const OpenButton = ({ onClick }) => html`
  <button type="button" className="btn btn-main" onClick=${onClick}>See travel breakdown</button>`;

function Pin({ town, view, selected, zoomed, wide, small, onPick }) {
  const x = view.x + (town.lon - MAP.w) * view.k;
  const y = view.y + (MAP.n - town.lat) * view.k / KX;
  let [dx, dy] = zoomed ? town.zoom : town.home;
  if (small && !zoomed) dx = Math.round(dx * 0.42);
  if (!wide && !zoomed && town.id === 'grande') dy = small ? 20 : 12;
  return html`
    <div className=${'pin' + (selected ? ' on' : '')} style=${{ transform: `translate(${x}px, ${y}px)` }}>
      <div className="pin-line" style=${{ width: Math.hypot(dx, dy), transform: `rotate(${Math.atan2(dy, dx)}rad)` }}></div>
      <div className="pin-dot"></div>
      <button type="button" className="pin-label" aria-pressed=${selected} onClick=${onPick}
        style=${{ left: dx, top: dy, transform: `translate(${dx < 0 ? '-100%' : '0'}, -50%)` }}>${town.name}</button>
    </div>`;
}

function Place({ place: p, view, W, zoomed, wide, small }) {
  const x = view.x + (p.lon - MAP.w) * view.k;
  const y = view.y + (MAP.n - p.lat) * view.k / KX;
  const fits = x > 0 && x < W - (p.left ? 8 : p.air ? 170 : 90);
  const wanted = p.near ? zoomed : p.sea ? !zoomed && !small : wide || p.air;
  const shift = p.left ? 'translate(calc(-100% - 8px), -50%)' : p.sea ? 'translate(-50%, -50%)' : `translate(${p.near ? 12 : 0}px, -50%)`;
  return html`
    <div aria-hidden="true" className=${'place' + (p.sea ? ' sea' : '')}
      style=${{ transform: `translate(${x}px, ${y}px) ${shift}`, opacity: fits && wanted ? 1 : 0 }}>${p.name}</div>`;
}

function CoastMap({ sel, onPick, onOpen, onReset }) {
  const ref = useRef(null);
  const [W, setW] = useState(document.documentElement.clientWidth);
  useLayoutEffect(() => {
    const read = () => setW(ref.current.clientWidth);
    read();
    const ro = new ResizeObserver(read);
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const wide = W >= 1180, small = W < 600;
  const H = wide ? 740 : small ? 420 : 560;
  const view = getView(W, H, wide, sel);
  const km = sel ? 10 : 25;
  const shared = { view, wide, small, zoomed: !!sel };

  return html`
    <section ref=${ref} className=${'hero' + (wide ? ' wide' : '') + (small ? ' small' : '')} aria-label="Map of the west coast">
      <div className="panel">
        ${wide && sel ? html`
          <${BackButton} onClick=${onReset} />
          <div className="card">
            <img src=${sel.hero} alt=${sel.heroAlt} />
            <div className="card-body">
              <h2>${sel.name}</h2>
              <p>${sel.intro}</p>
              <${OpenButton} onClick=${onOpen} />
            </div>
          </div>` : html`<${Intro} />`}
      </div>

      <div className="map" style=${{ height: H }}>
        ${!wide && sel && html`<${BackButton} onClick=${onReset} />`}
        <img className="map-image" src="images/map.webp"
          alt="Relief map of Costa Rica's Pacific coast, from the Nicaraguan border past the Nicoya Peninsula to south of Jacó"
          style=${{ width: LAYER_W, height: LAYER_H, transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }} />
        ${PLACES.map((p) => html`<${Place} key=${p.name} place=${p} W=${W} ...${shared} />`)}
        ${TOWNS.map((t) => html`<${Pin} key=${t.id} town=${t} selected=${sel === t} onPick=${() => onPick(t.id)} ...${shared} />`)}
        <div className="legend" aria-hidden="true">
          <div className="scale"><span>${km} km</span><div style=${{ width: km / 109.6 * view.k }}></div></div>
          <svg width="62" height="78" viewBox="-50 -76 100 126"><path d="M0 -74 L9 -54 L-9 -54Z" fill="#0C3B40" /><${Flower} /></svg>
        </div>
      </div>

      ${!wide && sel && html`
        <div className="bar"><strong>${sel.name}</strong><${OpenButton} onClick=${onOpen} /></div>`}
    </section>`;
}

const TownRow = ({ town: t, open, onToggle }) => html`
  <article id=${t.id} className="town">
    <h3>
      <button type="button" className="row" aria-expanded=${open} onClick=${onToggle}>
        <img src=${t.hero} alt="" />
        <span className="row-text"><span className="row-name">${t.name}</span><span className="row-tag">${t.tag}</span></span>
        <svg className="chevron" aria-hidden="true" width="44" height="44" viewBox="0 0 44 44" fill="none">
          <circle cx="22" cy="22" r="21" /><path d="M14 19l8 8 8-8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </h3>
    ${open && html`
      <div className="details">
        <div className="details-text">
          <p>${t.intro}</p>
          <dl>${t.facts.map((f) => html`<div key=${f.k}><dt>${f.k}</dt><dd>${f.v}</dd></div>`)}</dl>
          <a href=${t.url}>Open the full ${t.name} guide</a>
        </div>
        <div className="photos">
          <img src=${t.hero} alt=${t.heroAlt} /><img src=${t.img2} alt=${t.alt2} /><img src=${t.img3} alt=${t.alt3} />
        </div>
      </div>`}
  </article>`;

const Drivers = () => html`
  <section id="drivers" className="drivers">
    <div className="wrap">
      <div className="drivers-text">
        <h2>Locals who will drive you</h2>
        <p>Message a driver, agree on the fee before you set off, and leave the rental car at home.</p>
      </div>
      ${DRIVERS.length ? html`
        <ul>${DRIVERS.map((d, i) => html`<li key=${i}><strong>${d.name}</strong><span>${d.towns}</span><span>${d.whatsapp}</span></li>`)}</ul>`
      : html`<p className="soon">Our driver list is coming soon.</p>`}
    </div>
  </section>`;

function MapPage() {
  const [selId, setSelId] = useState(null);
  const [open, setOpen] = useState({ lascatalinas: true });
  const [jump, setJump] = useState(null);   // town to scroll to once its row has opened

  useEffect(() => {
    if (!jump) return;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById(jump.id).scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
  }, [jump]);

  const toggle = (id) => {
    if (!open[id]) setSelId(id);
    setOpen({ ...open, [id]: !open[id] });
  };

  return html`
    <main>
      <${CoastMap} sel=${TOWNS.find((t) => t.id === selId)} onPick=${setSelId} onReset=${() => setSelId(null)}
        onOpen=${() => { setOpen({ [selId]: true }); setJump({ id: selId }); }} />
      <section className="towns" aria-label="Destinations">
        <h2>Six beach towns, north to south</h2>
        ${TOWNS.map((t) => html`<${TownRow} key=${t.id} town=${t} open=${!!open[t.id]} onToggle=${() => toggle(t.id)} />`)}
      </section>
      <${Drivers} />
    </main>`;
}

/* ---------- Survival Spanish page ---------- */

function SpanishPage() {
  const [tab, setTab] = useState('All');
  const tabs = ['All', ...new Set(PHRASES.map((p) => p[0]))];
  return html`
    <main>
      <section className="spanish-hero">
        <div className="wrap">
          <div className="spanish-title">
            <h1>Survival Spanish starts with two words</h1>
            <p lang="es">Pura Vida</p>
          </div>
          <p className="spanish-note">“Pure life.” Say it for hello, goodbye, thanks, or “all good.” Sounds like <strong>POO-rah VEE-dah</strong>.</p>
        </div>
      </section>
      <section className="phrases" aria-label="Phrases">
        <div className="tabs" role="group" aria-label="Choose a situation">
          ${tabs.map((name) => html`<button key=${name} type="button" className="btn" aria-pressed=${name === tab} onClick=${() => setTab(name)}>${name}</button>`)}
        </div>
        ${PHRASES.filter((p) => tab === 'All' || p[0] === tab).map(([, es, say, en]) => html`
          <div key=${es} className="phrase"><strong lang="es">${es}</strong><span className="say">${say}</span><span className="meaning">${en}</span></div>`)}
      </section>
    </main>`;
}

/* ---------- App: the page comes from the URL hash, so it works on GitHub Pages ---------- */

const getPage = () => (location.hash === '#spanish' ? 'spanish' : 'map');

function App() {
  const [page, setPage] = useState(getPage);
  useEffect(() => {
    const onHash = () => setPage(getPage());
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  useEffect(() => {
    document.title = page === 'spanish' ? 'Survival Spanish | Pura Vida Discovery' : 'Pura Vida Discovery';
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView(); else scrollTo(0, 0);
  }, [page]);
  return html`
    <div>
      <${Header} page=${page} />
      ${page === 'spanish' ? html`<${SpanishPage} />` : html`<${MapPage} />`}
      <${Footer} credits=${page === 'map'} />
    </div>`;
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);
