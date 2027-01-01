// Code1o1 design system. One sans family (Instrument Sans, condensed a touch for headings),
// JetBrains Mono only inside the code window, cool paper, ink, the logo's blue, a deep navy for
// dark bands and a code-string amber used sparingly. Hairline structure instead of shadows.
export const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --font: 'Instrument Sans Variable', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif;
    --mono: 'JetBrains Mono Variable', ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
    --bg: #F5F7FA;
    --white: #FFFFFF;
    --ink: #0D1B2A;
    --ink-2: #26384C;
    --muted: #556274;
    --blue: #0F4C81;
    --blue-hover: #0B3D69;
    --blue-lt: #E8EFF7;
    --navy: #0B2540;
    --navy-deep: #081B30;
    --line: #DCE3EC;
    --line-strong: #C3CEDB;
    --signal: #F4D47C;
    --border: #DCE3EC;
    --shadow: 0 1px 2px rgba(13,27,42,0.05);
    --shadow-lg: 0 30px 60px -20px rgba(11,37,64,0.35), 0 12px 24px -12px rgba(11,37,64,0.18);
    --radius: 16px;
    --radius-sm: 10px;
    --radius-pill: 999px;
    --display: "wdth" 88;
  }

  html { scroll-behavior: smooth; }
  body {
    font-family: var(--font);
    background: var(--bg);
    color: var(--ink);
    font-size: 1rem;
    line-height: 1.6;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    overflow-x: hidden;
  }
  ::selection { background: #FBE7A6; color: var(--ink); }
  img { max-width: 100%; display: block; }
  button { font-family: var(--font); cursor: pointer; }
  a { color: inherit; }
  :focus-visible { outline: 2px solid var(--blue); outline-offset: 3px; border-radius: 4px; }
  a.c-nav-logo, a.c-nav-link, a.c-mob-link, a.footer-link,
  a.btn-blue, a.btn-white, a.btn-outline, a.btn-course { text-decoration: none; font-family: var(--font); cursor: pointer; }
  a.c-nav-link { display: inline-block; }
  svg { flex-shrink: 0; }

  /* NAV */
  .c-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    height: 68px;
    background: rgba(255,255,255,0.88);
    backdrop-filter: saturate(1.4) blur(14px);
    -webkit-backdrop-filter: saturate(1.4) blur(14px);
    border-bottom: 1px solid var(--line);
    display: flex; align-items: center; justify-content: space-between;
    padding-inline: calc(max(0px, (100% - 1200px) / 2) + 6%);
  }
  .c-nav-logo { display: flex; align-items: center; background: none; border: none; padding: 0; }
  .nav-logo-img { height: 30px; width: auto; object-fit: contain; }
  .c-nav-links { display: flex; align-items: center; gap: 2rem; }
  .c-nav-link {
    font-size: 0.93rem; font-weight: 500; color: var(--ink-2);
    background: none; border: none; padding: 6px 0; position: relative; transition: color 0.15s;
  }
  .c-nav-link::after {
    content: ''; position: absolute; left: 0; right: 0; bottom: -1px; height: 1.5px;
    background: var(--ink); transform: scaleX(0); transform-origin: left; transition: transform 0.2s;
  }
  .c-nav-link:hover { color: var(--ink); }
  .c-nav-link.active { color: var(--ink); }
  .c-nav-link.active::after, .c-nav-link:hover::after { transform: scaleX(1); }
  .c-nav-cta {
    background: var(--ink); color: white; border: none;
    font-size: 0.9rem; font-weight: 600; padding: 0.6rem 1.1rem; border-radius: var(--radius-sm);
    transition: background 0.15s;
  }
  .c-nav-cta:hover { background: var(--blue); }
  .c-hamburger { display: none; flex-direction: column; gap: 5px; background: none; border: none; padding: 8px; }
  .c-hamburger span { display: block; width: 22px; height: 2px; background: var(--ink); border-radius: 2px; }
  .c-mob-menu {
    display: none; position: fixed; top: 68px; left: 0; right: 0; z-index: 999;
    background: var(--white); border-bottom: 1px solid var(--line);
    padding: 1rem 6% 1.5rem; flex-direction: column;
    box-shadow: 0 20px 30px -20px rgba(11,37,64,0.25);
  }
  .c-mob-menu.open { display: flex; }
  .c-mob-link {
    font-size: 1rem; font-weight: 500; color: var(--ink-2); background: none; border: none; text-align: left;
    padding: 0.85rem 0; border-bottom: 1px solid var(--line);
  }
  @media (max-width: 860px) {
    .c-nav-links { display: none; }
    .c-hamburger { display: flex; }
  }

  /* BUTTONS */
  .btn-blue, .btn-outline, .btn-white {
    display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem;
    font-size: 1rem; font-weight: 600; line-height: 1.2;
    padding: 0.9rem 1.45rem; border-radius: var(--radius-sm);
    transition: background 0.15s, border-color 0.15s, color 0.15s;
  }
  .btn-blue { background: var(--blue); color: white; border: 1px solid var(--blue); box-shadow: inset 0 -2px 0 rgba(0,0,0,0.18); }
  .btn-blue:hover { background: var(--blue-hover); border-color: var(--blue-hover); }
  .btn-outline { background: var(--white); color: var(--ink); border: 1px solid var(--line-strong); }
  .btn-outline:hover { border-color: var(--ink); }
  .btn-white { background: var(--white); color: var(--navy); border: 1px solid var(--white); }
  .btn-white:hover { background: #E8EFF7; }

  /* LABELS AND HEADINGS */
  .label-pill {
    display: inline-flex; align-items: center; gap: 8px;
    font-size: 0.88rem; font-weight: 600; color: var(--blue);
    margin-bottom: 1rem; letter-spacing: 0;
  }
  .label-pill > span:first-child { width: 6px !important; height: 6px !important; border-radius: 2px !important; }
  .label-pill-white { color: rgba(255,255,255,0.82); }
  .h1 {
    font-size: clamp(2.6rem, 5.2vw, 4.5rem);
    font-weight: 620; line-height: 1.02; letter-spacing: -0.035em;
    font-variation-settings: var(--display);
    color: var(--ink); text-wrap: balance;
  }
  .h2 {
    font-size: clamp(1.95rem, 3.3vw, 2.85rem);
    font-weight: 600; line-height: 1.07; letter-spacing: -0.03em;
    font-variation-settings: var(--display);
    color: var(--ink); margin-bottom: 1rem; max-width: 22ch; text-wrap: balance;
  }
  .h1 em, .h2 em { font-style: normal; color: inherit; }
  .sub-text { color: var(--muted); font-size: 1.08rem; line-height: 1.65; max-width: 560px; }

  /* LAYOUT */
  .section { padding: 6.5rem 6%; max-width: 1200px; margin: 0 auto; }
  .bg-white { background: var(--white); }
  .bg-bg { background: var(--bg); }
  .bg-blue { background: var(--navy); color: white; }
  .bg-blue .h2 { color: white; }
  .border-top { border-top: 1px solid var(--line); }
  .border-bottom { border-bottom: 1px solid var(--line); }
  .flex-center { display: flex; justify-content: center; }
  .section > .courses-grid:first-child { margin-top: 0; }
  .about-header .h1, .camp-header .h1 { max-width: 15ch !important; }
  .mt-3 { margin-top: 3rem; }
  @media (max-width: 640px) { .section { padding: 4.5rem 6%; } }

  /* HERO */
  .hero-wrap {
    padding-top: 68px; position: relative; overflow: hidden;
    background:
      radial-gradient(circle at 1px 1px, rgba(15,76,129,0.13) 1px, transparent 0) 0 0 / 24px 24px,
      var(--white);
    border-bottom: 1px solid var(--line);
  }
  .hero-wrap::before {
    content: ''; position: absolute; inset: 0; pointer-events: none;
    background: linear-gradient(90deg, var(--white) 0%, var(--white) 38%, rgba(255,255,255,0.55) 70%, rgba(255,255,255,0.2) 100%);
  }
  .hero-inner {
    position: relative; z-index: 1;
    max-width: 1200px; margin: 0 auto; padding: 5.5rem 6% 6rem;
    display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.02fr); gap: 4rem; align-items: center;
  }
  .hero-h1 { margin: 0.25rem 0 1.4rem; }
  .hero-sub { font-size: 1.15rem; line-height: 1.65; color: var(--muted); max-width: 500px; margin-bottom: 2.25rem; }
  .hero-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; align-items: center; margin-bottom: 3rem; }
  .hero-stats {
    display: grid; grid-template-columns: repeat(4, auto); justify-content: start; column-gap: 2.25rem;
    border-top: 1px solid var(--line); padding-top: 1.5rem; max-width: 520px;
  }
  .stat-n { font-size: 1.55rem; font-weight: 600; letter-spacing: -0.02em; color: var(--ink); line-height: 1.1; font-variation-settings: var(--display); }
  .stat-l { font-size: 0.85rem; color: var(--muted); margin-top: 4px; }
  .hero-card-col { position: relative; }
  .hero-card-col .code-win { margin-right: 1.5rem; }
  /* the student card overlaps only this empty strip at the bottom of the terminal */
  .hero-card-col .code-term { padding-bottom: calc(16px + 2.5rem); }

  /* CODE WINDOW */
  .code-win {
    background: var(--navy); border-radius: var(--radius); overflow: hidden;
    box-shadow: var(--shadow-lg); border: 1px solid #0F3255;
    font-family: var(--mono); color: #D4E0EE;
  }
  .code-bar {
    display: flex; align-items: center; gap: 7px; height: 42px; padding: 0 14px;
    background: #0A2038; border-bottom: 1px solid rgba(255,255,255,0.06);
  }
  .code-dot { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,0.16); }
  .code-tab {
    margin-left: 10px; font-size: 0.74rem; color: rgba(255,255,255,0.86);
    background: rgba(255,255,255,0.07); padding: 4px 10px; border-radius: 6px;
  }
  .code-body { padding: 16px 0 18px; font-size: 12.8px; line-height: 1.72; overflow: hidden; }
  @media (min-width: 961px) and (max-width: 1140px) { .code-body { font-size: 11.4px; } .code-ln { width: 2.4rem; padding-right: 0.8rem; } }
  .code-line { display: flex; white-space: pre; }
  .code-ln { width: 3rem; padding-right: 1.1rem; text-align: right; color: rgba(255,255,255,0.24); user-select: none; flex-shrink: 0; }
  .code-src { padding-right: 1rem; }
  .tok-k { color: #82C8FF; }
  .tok-f { color: #9FE6B8; }
  .tok-n { color: #F7A072; }
  .tok-s { color: var(--signal); }
  .tok-c { color: #7F93AD; font-style: italic; }
  .code-term {
    border-top: 1px solid rgba(255,255,255,0.08); background: #071A2E;
    padding: 12px 18px 16px; font-size: 12.4px; line-height: 1.75; color: rgba(255,255,255,0.78);
  }
  .term-prompt { color: #9FE6B8; margin-right: 6px; }
  .term-caret { display: inline-block; width: 7px; height: 14px; margin-left: 6px; vertical-align: -2px; background: var(--signal); animation: blink 1.1s steps(1) infinite; }
  @keyframes blink { 50% { opacity: 0; } }

  /* HERO STUDENT CARD */
  .hero-card {
    position: relative; margin: -2.25rem 0 0 auto; width: 300px;
    display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); column-gap: 0.75rem;
    background: var(--white); border: 1px solid var(--line); border-radius: 14px;
    padding: 1rem 1.1rem 0.95rem; box-shadow: 0 24px 40px -18px rgba(11,37,64,0.35);
  }
  .hero-card-head, .hero-card-quote { grid-column: 1 / -1; }
  .hero-card-badge {
    position: absolute; top: -12px; right: 14px;
    display: inline-flex; align-items: center; gap: 5px;
    background: #FFF3CC; color: #6B4E00; border: 1px solid #F2DC94;
    font-size: 0.75rem; font-weight: 600; padding: 3px 9px; border-radius: 6px;
  }
  .hero-card-head { display: flex; align-items: center; gap: 10px; margin-bottom: 0.7rem; padding-bottom: 0.7rem; border-bottom: 1px solid var(--line); }
  .hero-card-av {
    width: 34px; height: 34px; border-radius: 50%; background: var(--navy); color: white;
    display: flex; align-items: center; justify-content: center; font-size: 0.85rem; font-weight: 600;
  }
  .hero-card-name { font-weight: 600; font-size: 0.92rem; }
  .hero-card-sub { font-size: 0.78rem; color: var(--muted); }
  .hero-card-row { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; }
  .hero-card-row-icon { width: 30px; height: 30px; border-radius: 8px; background: var(--blue-lt); color: var(--blue); display: flex; align-items: center; justify-content: center; }
  .hero-card-row-name { font-weight: 600; font-size: 0.8rem; line-height: 1.2; }
  .hero-card-tag { font-size: 0.72rem; color: var(--muted); }
  .hero-card-quote { margin-top: 0.75rem; padding-top: 0.7rem; border-top: 1px solid var(--line); font-size: 0.8rem; color: var(--ink-2); line-height: 1.5; }

  @media (max-width: 960px) {
    .hero-inner { grid-template-columns: 1fr; gap: 3rem; padding-top: 4rem; padding-bottom: 4rem; }
    .hero-card-col .code-win { margin-right: 0; }
    .hero-card-col .code-term { padding-bottom: 16px; }
    .hero-card { display: none; }
    .hero-wrap::before { background: rgba(255,255,255,0.86); }
  }
  @media (max-width: 520px) {
    .hero-stats { grid-template-columns: repeat(2, auto); row-gap: 1.25rem; }
    .code-body { font-size: 11px; }
    .code-ln { width: 2.2rem; padding-right: 0.7rem; }
  }

  /* ENTRANCE: one sequence on the hero only */
  @keyframes rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  .fu { animation: rise 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  .d1 { animation-delay: 0s; } .d2 { animation-delay: 0.06s; } .d3 { animation-delay: 0.14s; } .d4 { animation-delay: 0.2s; } .d5 { animation-delay: 0.26s; }
  @media (prefers-reduced-motion: reduce) {
    .fu, .term-caret { animation: none; }
    html { scroll-behavior: auto; }
  }

  /* PROOF STRIP */
  .proof-strip { background: var(--white); border-bottom: 1px solid var(--line); }
  .proof-inner {
    max-width: 1200px; margin: 0 auto; padding: 0 6%;
    display: grid; grid-template-columns: repeat(5, 1fr);
  }
  .proof-item { padding: 1.6rem 1.25rem 1.6rem 0; }
  .proof-item + .proof-item { padding-left: 1.25rem; border-left: 1px solid var(--line); }
  .proof-n { font-size: 1rem; font-weight: 600; color: var(--ink); line-height: 1.3; }
  .proof-l { font-size: 0.86rem; color: var(--muted); margin-top: 2px; }
  @media (max-width: 900px) {
    .proof-inner { grid-template-columns: repeat(2, 1fr); }
    .proof-item, .proof-item + .proof-item { padding: 1.1rem 1rem 1.1rem 0; border-left: none; border-bottom: 1px solid var(--line); }
  }

  /* WHAT STUDENTS BUILD: one ruled grid */
  .builds-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px;
    background: var(--line); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden;
    margin-top: 3rem;
  }
  .build-card { background: var(--white); padding: 2rem 1.9rem 2.1rem; }
  .build-emoji, .camp-feat-icon, .course-icon, .why-icon {
    width: 42px; height: 42px; border-radius: 11px;
    display: flex; align-items: center; justify-content: center;
    background: var(--blue-lt); color: var(--blue); margin-bottom: 1.15rem;
  }
  .build-title { font-weight: 600; font-size: 1.08rem; margin-bottom: 0.45rem; letter-spacing: -0.01em; }
  .build-desc { font-size: 0.95rem; color: var(--muted); line-height: 1.65; }
  @media (max-width: 900px) { .builds-grid { grid-template-columns: repeat(2, 1fr); } }
  @media (max-width: 600px) { .builds-grid { grid-template-columns: 1fr; } }

  /* COURSES */
  .courses-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.25rem; margin-top: 3rem; }
  .course-card {
    background: var(--white); border: 1px solid var(--line); border-radius: var(--radius);
    padding: 1.75rem 1.75rem 1.6rem; display: flex; flex-direction: column;
    transition: border-color 0.15s;
  }
  .course-card:hover { border-color: var(--line-strong); }
  .course-level {
    align-self: flex-start; display: inline-block;
    font-size: 0.78rem; font-weight: 600; padding: 0.22rem 0.6rem; border-radius: 6px; margin-bottom: 1.25rem;
  }
  .lv-beginner { background: #E6F4EC; color: #15603A; }
  .lv-intermediate { background: #FFF0D9; color: #874600; }
  .lv-advanced { background: var(--blue-lt); color: var(--blue); }
  .course-name { font-size: 1.2rem; font-weight: 600; letter-spacing: -0.015em; line-height: 1.25; margin-bottom: 0.55rem; }
  .course-desc { font-size: 0.95rem; color: var(--muted); line-height: 1.65; flex: 1; margin-bottom: 1.4rem; }
  .course-meta { display: flex; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); margin-bottom: 0.9rem; }
  .meta-item { flex: 1; padding: 0.75rem 0; font-size: 0.8rem; }
  .meta-item + .meta-item { padding-left: 0.9rem; border-left: 1px solid var(--line); }
  .meta-item strong { display: block; color: var(--ink); font-weight: 600; font-size: 0.95rem; }
  .meta-item span { color: var(--muted); }
  .course-perclass { font-size: 0.82rem; color: var(--muted); margin: 0 0 1.1rem; }
  .course-outcome {
    display: flex; gap: 0.6rem; align-items: flex-start;
    font-size: 0.88rem; color: var(--ink-2); line-height: 1.5;
    background: var(--bg); border-radius: var(--radius-sm); padding: 0.75rem 0.9rem; margin-bottom: 1.25rem;
  }
  .course-outcome svg { color: var(--blue); margin-top: 2px; }
  .btn-course {
    width: 100%; background: var(--white); color: var(--ink); border: 1px solid var(--line-strong);
    font-size: 0.95rem; font-weight: 600; padding: 0.75rem 1rem; border-radius: var(--radius-sm);
    text-align: center; transition: background 0.15s, color 0.15s, border-color 0.15s;
  }
  .btn-course:hover { background: var(--ink); color: white; border-color: var(--ink); }
  @media (max-width: 400px) { .courses-grid { grid-template-columns: 1fr; } }

  /* WHY (dark band) */
  .why-grid {
    display: grid; grid-template-columns: repeat(3, 1fr); column-gap: 3rem;
    margin-top: 3rem;
  }
  .why-card { padding: 1.75rem 0 2.25rem; border-top: 1px solid rgba(255,255,255,0.16); }
  .why-icon { background: rgba(255,255,255,0.08); color: var(--signal); }
  .why-title { font-size: 1.1rem; font-weight: 600; color: white; margin-bottom: 0.45rem; }
  .why-desc { font-size: 0.95rem; color: rgba(255,255,255,0.78); line-height: 1.65; }
  @media (max-width: 900px) { .why-grid { grid-template-columns: 1fr 1fr; column-gap: 2rem; } }
  @media (max-width: 600px) { .why-grid { grid-template-columns: 1fr; } }

  /* STEPS (a real sequence) */
  .steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: 3rem; position: relative; }
  .step-card { background: var(--white); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.75rem; position: relative; }
  .step-badge {
    width: 34px; height: 34px; border-radius: 50%; border: 1px solid var(--line-strong);
    display: flex; align-items: center; justify-content: center;
    font-weight: 600; font-size: 0.92rem; color: var(--blue); margin-bottom: 1.1rem; background: var(--white);
  }
  .step-title { font-weight: 600; font-size: 1.08rem; margin-bottom: 0.4rem; }
  .step-desc { font-size: 0.95rem; color: var(--muted); line-height: 1.65; }
  .step-arrow { display: none; }
  @media (max-width: 760px) { .steps-grid { grid-template-columns: 1fr; } }

  /* TESTIMONIALS */
  .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.25rem; margin-top: 3rem; }
  .testi-card { background: var(--white); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.9rem; display: flex; flex-direction: column; }
  .testi-stars { display: flex; gap: 2px; color: #D99A00; margin-bottom: 1.1rem; order: 0; }
  .testi-quote { font-size: 1.02rem; color: var(--ink); line-height: 1.65; margin-bottom: 1.5rem; flex: 1; order: 1; }
  .testi-av {
    order: 2; width: 38px; height: 38px; border-radius: 50%; background: var(--navy); color: white;
    display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 0.82rem; margin-bottom: 0.6rem;
  }
  .testi-name { order: 3; font-weight: 600; font-size: 0.95rem; }
  .testi-role { order: 4; font-size: 0.85rem; color: var(--muted); margin-top: 2px; }
  @media (max-width: 900px) { .testi-grid { grid-template-columns: 1fr; } }

  /* CALL TO ACTION BAND */
  .cta-section {
    position: relative; overflow: hidden; text-align: left;
    background:
      linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px) 0 0 / 48px 48px,
      linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px) 0 0 / 48px 48px,
      var(--navy);
    padding: 6.5rem 0;
  }
  .cta-blob { display: none; }
  .cta-inner { position: relative; max-width: 1200px; margin: 0 auto; padding: 0 6%; }
  .cta-inner > * { max-width: 640px; }
  .cta-inner > .cta-h2 { max-width: none; }
  .cta-h2 {
    font-size: clamp(2rem, 4vw, 3.25rem); font-weight: 600; letter-spacing: -0.03em; line-height: 1.05;
    font-variation-settings: var(--display); color: white; margin-bottom: 1rem; text-wrap: balance;
  }
  .cta-sub { color: rgba(255,255,255,0.78); font-size: 1.1rem; line-height: 1.65; margin-bottom: 2rem; max-width: 560px; }
  .cta-note { color: rgba(255,255,255,0.66); font-size: 0.9rem; margin-top: 1.1rem; }
  @media (max-width: 760px) { .cta-section { padding: 4.5rem 0; } }

  /* FOOTER */
  .footer { background: var(--navy-deep); padding: 4.5rem 0 2.5rem; color: rgba(255,255,255,0.75); }
  .footer-grid {
    max-width: 1200px; margin: 0 auto 3rem; padding: 0 6%;
    display: grid; grid-template-columns: 1.4fr 1fr 1fr 1.2fr; gap: 2.5rem;
  }
  .footer img { filter: brightness(0) invert(1); opacity: 0.92; margin-bottom: 1rem; }
  .footer-tag { font-size: 0.9rem; color: rgba(255,255,255,0.68); line-height: 1.65; max-width: 280px; margin-bottom: 1rem; }
  .footer-email { color: white; font-size: 0.92rem; text-decoration: none; border-bottom: 1px solid rgba(255,255,255,0.3); }
  .footer-email:hover { border-color: white; }
  .footer-h { font-size: 0.9rem; font-weight: 600; color: white; margin-bottom: 1rem; }
  .footer-link {
    display: block; font-size: 0.9rem; color: rgba(255,255,255,0.7); background: none; border: none;
    text-align: left; padding: 0.3rem 0; transition: color 0.15s;
  }
  .footer-link:hover { color: white; }
  .footer-contact { font-size: 0.9rem; line-height: 1.6; margin-bottom: 0.75rem; color: rgba(255,255,255,0.7); }
  .footer-contact a { color: white; text-decoration: none; }
  .footer-bottom {
    margin-inline: calc(max(0px, (100% - 1200px) / 2) + 6%); padding-top: 1.5rem; border-top: 1px solid rgba(255,255,255,0.12);
    display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap;
  }
  .footer-copy { font-size: 0.85rem; color: rgba(255,255,255,0.6); }
  @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 520px) { .footer-grid { grid-template-columns: 1fr; } }

  /* CONTACT */
  .contact-page { padding-top: 68px; background: var(--bg); }
  .contact-grid {
    max-width: 1200px; margin: 0 auto; padding: 4.5rem 6% 6rem;
    display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: 4rem; align-items: start;
  }
  @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; gap: 3rem; } }
  .form-box { background: var(--white); border: 1px solid var(--line); border-radius: 18px; padding: 2.5rem; box-shadow: var(--shadow); }
  .form-group { margin-bottom: 1.2rem; }
  .form-label { display: block; font-size: 0.88rem; font-weight: 600; color: var(--ink-2); margin-bottom: 0.45rem; }
  .form-input, .form-select {
    width: 100%; background: var(--white); color: var(--ink);
    border: 1px solid var(--line-strong); border-radius: var(--radius-sm);
    padding: 0.8rem 0.95rem; font-family: var(--font); font-size: 1rem; outline: none; appearance: none;
    transition: border-color 0.15s, box-shadow 0.15s;
  }
  .form-input::placeholder { color: #8A96A6; }
  .form-input:focus, .form-select:focus { border-color: var(--blue); box-shadow: 0 0 0 3px rgba(15,76,129,0.15); }
  .success-box { background: var(--bg); border: 1px solid var(--line); border-radius: 14px; padding: 2.25rem; text-align: center; }
  .success-emoji {
    width: 56px; height: 56px; border-radius: 50%; margin: 0 auto 1rem;
    display: flex; align-items: center; justify-content: center; background: var(--blue-lt); color: var(--blue);
  }
  .success-title { font-weight: 600; font-size: 1.2rem; margin-bottom: 0.6rem; }
  .success-sub { color: var(--muted); font-size: 0.95rem; line-height: 1.65; }
  .contact-aside h2 {
    font-size: clamp(1.9rem, 3vw, 2.5rem); font-weight: 600; line-height: 1.1; letter-spacing: -0.03em;
    font-variation-settings: var(--display); margin-bottom: 1rem; color: var(--ink);
  }
  .contact-aside h2 span { color: inherit !important; }
  .form-box h2 span { color: inherit !important; }
  .contact-aside p { color: var(--muted); font-size: 1rem; line-height: 1.65; margin-bottom: 2rem; }
  .c-detail { display: flex; gap: 14px; align-items: flex-start; padding: 1rem 0; border-top: 1px solid var(--line); }
  .c-detail-icon {
    width: 38px; height: 38px; border-radius: 10px; background: var(--white); border: 1px solid var(--line);
    color: var(--blue); display: flex; align-items: center; justify-content: center; flex-shrink: 0;
  }
  .c-detail-label { display: block; font-size: 0.82rem; font-weight: 600; color: var(--muted); margin-bottom: 2px; }
  .c-detail-val { font-size: 0.98rem; color: var(--ink); }
  .c-detail-val a { color: var(--blue); text-decoration: none; font-weight: 600; }
  .wa-btn {
    display: inline-flex; align-items: center; gap: 0.55rem;
    background: #25D366; color: #052E16; border: none; text-decoration: none;
    font-family: var(--font); font-size: 0.98rem; font-weight: 600;
    padding: 0.85rem 1.35rem; border-radius: var(--radius-sm); margin-top: 1.25rem;
    transition: background 0.15s;
  }
  .wa-btn:hover { background: #1EBE5B; }
  .info-box { background: var(--white); border: 1px solid var(--line); border-radius: 14px; padding: 1.5rem; margin-top: 2rem; }
  .info-box-title { font-size: 0.95rem; font-weight: 600; color: var(--ink); margin-bottom: 0.75rem; }
  .info-row { display: flex; gap: 10px; align-items: flex-start; font-size: 0.93rem; color: var(--muted); padding: 0.45rem 0; line-height: 1.5; }
  .info-row strong { color: var(--ink); font-weight: 600; }
  .info-ico { color: var(--blue); display: inline-flex; margin-top: 3px; }

  /* FLOATING WHATSAPP */
  .wa-float {
    position: fixed; right: 20px; bottom: 20px; z-index: 990;
    display: inline-flex; align-items: center; gap: 8px;
    background: #25D366; color: #052E16; text-decoration: none;
    font-family: var(--font); font-size: 0.92rem; font-weight: 600;
    padding: 0.7rem 1.1rem 0.7rem 0.95rem; border-radius: var(--radius-pill);
    box-shadow: 0 10px 24px -8px rgba(5,46,22,0.45); transition: background 0.15s;
  }
  .wa-float:hover { background: #1EBE5B; }
  .wa-float-icon { display: inline-flex; }
  @media (max-width: 640px) { .wa-float { right: 16px; bottom: 16px; padding: 0.8rem; } .wa-float-text { display: none; } }

  /* ABOUT */
  .about-header { padding: 7.5rem 6% 4rem; max-width: 1200px; margin: 0 auto; }
  .about-split { display: grid; grid-template-columns: 1.2fr 1fr; gap: 4rem; align-items: center; }
  @media (max-width: 860px) { .about-split { grid-template-columns: 1fr; } }
  .about-nums { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; }
  .about-num-card { background: var(--white); padding: 1.75rem 1.5rem; }
  .about-num-n { font-size: 2rem; font-weight: 600; letter-spacing: -0.03em; color: var(--ink); font-variation-settings: var(--display); }
  .about-num-l { font-size: 0.88rem; color: var(--muted); margin-top: 2px; }
  .founders-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-top: 3rem; }
  @media (max-width: 700px) { .founders-grid { grid-template-columns: 1fr; } }
  .founder-card { background: var(--white); border: 1px solid var(--line); border-radius: var(--radius); padding: 2rem; }
  .founder-av {
    width: 52px; height: 52px; border-radius: 50%; background: var(--navy); color: white;
    display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 1rem; margin-bottom: 1.1rem;
  }
  .founder-name { font-weight: 600; font-size: 1.15rem; }
  .founder-role { font-size: 0.88rem; color: var(--blue); font-weight: 600; margin-bottom: 0.75rem; }
  .founder-bio { font-size: 0.95rem; color: var(--muted); line-height: 1.7; }
  .founder-ph { display: flex; align-items: center; gap: 6px; font-size: 0.92rem; color: var(--muted); margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--line); }
  .founder-ph a { color: var(--blue); text-decoration: none; font-weight: 600; }

  /* CAMP */
  .camp-header { padding: 7.5rem 6% 4rem; max-width: 1200px; margin: 0 auto; }
  .camp-feats {
    display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px;
    background: var(--line); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; margin-top: 3rem;
  }
  .camp-feat { background: var(--white); padding: 1.9rem 1.6rem; }
  .camp-feat-title { font-weight: 600; font-size: 1.05rem; margin-bottom: 0.4rem; }
  .camp-feat-desc { font-size: 0.93rem; color: var(--muted); line-height: 1.65; }
  @media (max-width: 900px) { .camp-feats { grid-template-columns: 1fr 1fr; } }
  @media (max-width: 560px) { .camp-feats { grid-template-columns: 1fr; } }
  .camp-weeks { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; margin-top: 3rem; }
  @media (max-width: 760px) { .camp-weeks { grid-template-columns: 1fr; } }
  .camp-week-card { background: var(--white); border: 1px solid var(--line); border-radius: var(--radius); padding: 2rem; }
  .cw-pill { display: inline-block; font-size: 0.8rem; font-weight: 600; color: var(--blue); background: var(--blue-lt); padding: 0.25rem 0.65rem; border-radius: 6px; margin-bottom: 0.9rem; }
  .camp-week-card h3 { font-size: 1.2rem; font-weight: 600; letter-spacing: -0.015em; margin-bottom: 1rem; }
  .camp-week-card ul { list-style: none; }
  .camp-week-card li { font-size: 0.95rem; color: var(--ink-2); padding: 0.55rem 0 0.55rem 1.4rem; border-top: 1px solid var(--line); position: relative; }
  .camp-week-card li::before { content: ''; position: absolute; left: 0; top: 1.05rem; width: 7px; height: 7px; border-radius: 2px; background: var(--blue); }

  /* COURSE FINDER */
  .finder-wrap { max-width: 880px; margin: 0 auto; padding: 7.5rem 6% 5rem; }
  .finder-q { margin-bottom: 2.25rem; }
  .finder-q-title { font-weight: 600; font-size: 1.12rem; color: var(--ink); margin-bottom: 0.85rem; }
  .finder-opts { display: flex; flex-wrap: wrap; gap: 0.6rem; }
  .finder-opt {
    background: var(--white); color: var(--ink); font-size: 0.95rem; font-weight: 500;
    padding: 0.65rem 1.05rem; border-radius: var(--radius-sm); border: 1px solid var(--line-strong);
    transition: border-color 0.15s, background 0.15s;
  }
  .finder-opt:hover { border-color: var(--ink); }
  .finder-opt.on { background: var(--ink); color: white; border-color: var(--ink); }
  .finder-results { display: grid; gap: 1.25rem; margin-top: 1rem; }
  .finder-tag { display: inline-block; font-size: 0.85rem; font-weight: 600; color: var(--blue); margin-bottom: 0.75rem; }
  .finder-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 0.25rem; }
  .finder-note { font-size: 0.9rem; color: var(--muted); margin-top: 1.25rem; line-height: 1.6; }
  a.finder-link { color: var(--blue); font-weight: 600; font-size: 0.95rem; text-decoration: none; border-bottom: 1px solid rgba(15,76,129,0.3); }
  a.finder-link:hover { border-color: var(--blue); }
  a.wa-share { display: inline-flex; align-items: center; gap: 0.4rem; line-height: 1.5; }
  .share-row { display: flex; align-items: center; gap: 0.5rem 0.75rem; flex-wrap: wrap; margin-top: 1.5rem; font-size: 0.95rem; color: var(--muted); }
  .guide-body .share-row { margin-top: 1.75rem; }

  /* GUIDES AND FAQ */
  .guide-head { padding: 7.5rem 6% 2.5rem; max-width: 820px; margin: 0 auto; }
  .guide-title { font-size: clamp(2rem, 4vw, 3rem); font-weight: 600; line-height: 1.1; letter-spacing: -0.03em; font-variation-settings: var(--display); color: var(--ink); margin-bottom: 1rem; }
  .guide-meta { font-size: 0.9rem; color: var(--muted); }
  a.guide-back { color: var(--blue); font-weight: 600; font-size: 0.9rem; text-decoration: none; }
  .guide-body { max-width: 820px; margin: 0 auto; padding: 0 6% 5rem; }
  .guide-body p { font-size: 1.06rem; line-height: 1.8; color: var(--ink-2); margin-bottom: 1.25rem; max-width: 68ch; }
  .guide-body h2 { font-size: 1.5rem; font-weight: 600; line-height: 1.25; letter-spacing: -0.02em; color: var(--ink); margin: 2.75rem 0 0.9rem; }
  .guide-body ul { margin: 0 0 1.4rem 1.2rem; }
  .guide-body li { font-size: 1.06rem; line-height: 1.75; color: var(--ink-2); margin-bottom: 0.45rem; }
  .guide-body a { color: var(--blue); font-weight: 600; }
  .guide-body a.btn-blue { color: white; text-decoration: none; }
  .guide-body strong { color: var(--ink); }
  .guide-note { background: var(--blue-lt); color: var(--blue); border-radius: var(--radius-sm); padding: 0.95rem 1.1rem; font-size: 0.93rem; line-height: 1.65; margin-bottom: 1.75rem; }
  .guide-table-wrap { overflow-x: auto; margin: 0 0 1.5rem; border: 1px solid var(--line); border-radius: 12px; }
  .guide-table { width: 100%; border-collapse: collapse; font-size: 0.93rem; background: var(--white); }
  .guide-table th { text-align: left; background: var(--bg); color: var(--ink); font-weight: 600; padding: 0.8rem 0.95rem; border-bottom: 1px solid var(--line); }
  .guide-table td { padding: 0.8rem 0.95rem; border-top: 1px solid var(--line); color: var(--ink-2); vertical-align: top; line-height: 1.55; }
  .guide-sources { border-top: 1px solid var(--line); margin-top: 2.5rem; padding-top: 1.5rem; }
  .guide-sources h2 { font-size: 1rem; margin-top: 0; }
  .guide-sources li { font-size: 0.92rem; }
  .guide-cta {
    background: var(--navy); color: white; border-radius: var(--radius); padding: 2rem;
    margin-top: 2.75rem; display: flex; align-items: center; justify-content: space-between; gap: 1.25rem; flex-wrap: wrap;
  }
  .guide-cta-title { font-weight: 600; font-size: 1.2rem; color: white; }
  .guide-cta-sub { font-size: 0.93rem; color: rgba(255,255,255,0.75); margin-top: 0.25rem; }
  .guide-cta .btn-blue { background: var(--white); color: var(--navy); border-color: var(--white); box-shadow: none; }
  /* inside guides and the FAQ, keep the white button's words navy (".guide-body a.btn-blue" made them white on white) */
  .guide-body .guide-cta a.btn-blue { color: var(--navy); }
  .guide-list { display: grid; gap: 1px; background: var(--line); border: 1px solid var(--line); border-radius: var(--radius); overflow: hidden; margin-top: 2.25rem; }
  .guide-card { display: block; background: var(--white); padding: 1.6rem 1.75rem; text-decoration: none; transition: background 0.15s; }
  .guide-card:hover { background: #FAFBFD; }
  .guide-card-title { font-weight: 600; font-size: 1.12rem; color: var(--ink); line-height: 1.35; margin-bottom: 0.35rem; letter-spacing: -0.01em; }
  .guide-card-desc { font-size: 0.95rem; color: var(--muted); line-height: 1.6; max-width: 70ch; }
  .guide-card-meta { font-size: 0.82rem; color: var(--blue); font-weight: 600; margin-top: 0.7rem; }
  /* "More guides for parents" at the end of each guide */
  .guide-related { border-top: 1px solid var(--line); margin-top: 2.5rem; padding-top: 1.5rem; }
  .guide-related h2 { font-size: 1.2rem; margin-top: 0; }
  .guide-related .guide-list { margin-top: 1rem; }
  .guide-body .guide-related a.guide-card { font-weight: 400; padding: 1.25rem 1.4rem; }

  /* FREE SESSION BAND (home page) */
  .free-band-wrap { padding: 2.75rem 6%; max-width: 1200px; margin: 0 auto; }
  .free-band {
    background: var(--white); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.75rem 2rem;
    display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) auto; align-items: center; gap: 1.5rem 2.25rem;
  }
  .free-band .label-pill { margin-bottom: 0.6rem; }
  .free-band-title { font-weight: 600; font-size: 1.3rem; color: var(--ink); line-height: 1.3; letter-spacing: -0.01em; text-wrap: balance; }
  .free-band-sub { font-size: 0.95rem; color: var(--muted); line-height: 1.6; margin-top: 0.35rem; }
  .free-band-list { list-style: none; display: grid; gap: 0.75rem; }
  .free-band-list li { display: flex; flex-direction: column; gap: 0.1rem; padding-left: 0.85rem; border-left: 2px solid var(--blue); font-size: 0.93rem; color: var(--ink-2); line-height: 1.45; }
  .free-band-list strong { color: var(--ink); font-weight: 600; }
  @media (max-width: 860px) {
    .free-band { grid-template-columns: 1fr; padding: 1.5rem; }
    .free-band .btn-blue { justify-self: start; }
  }

  /* PUZZLES */
  .puzzle-grid { display: grid; gap: 1.25rem; margin-top: 2rem; }
  .puzzle { background: var(--white); border: 1px solid var(--line); border-radius: var(--radius); padding: 1.75rem 2rem; break-inside: avoid; }
  .puzzle-skill { font-size: 0.85rem; font-weight: 600; color: var(--blue); margin-bottom: 0.35rem; }
  .puzzle-title { font-weight: 600; font-size: 1.15rem; color: var(--ink); margin-bottom: 0.6rem; }
  .puzzle p, .puzzle li { font-size: 1rem; line-height: 1.75; color: var(--ink-2); }
  .puzzle ol, .puzzle ul { margin: 0.5rem 0 0.5rem 1.3rem; }
  .puzzle-code { font-family: var(--mono); background: var(--bg); border: 1px solid var(--line); border-radius: 8px; padding: 0.65rem 0.9rem; margin: 0.6rem 0; font-size: 0.93rem; }
  .puzzle-space { border-bottom: 1.5px dashed var(--line-strong); height: 2.2rem; margin-top: 0.4rem; }
  .puzzle-grid-svg { margin: 0.75rem 0; max-width: 220px; }
  .puzzle-answers li { margin-bottom: 0.6rem; }
  @media print {
    .c-nav, .c-mob-menu, .footer, .wa-float, .no-print { display: none !important; }
    body { background: white; }
    .bg-white, .bg-bg { background: white !important; }
    .finder-wrap { padding-top: 1rem; }
    .puzzle { box-shadow: none; border: 1px solid #ccc; }
    .puzzle-answers { break-before: page; }
  }
`;
