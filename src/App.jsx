import { useState, useEffect } from "react";
import { Analytics } from "@vercel/analytics/react"
import { SpeedInsights } from '@vercel/speed-insights/react';
import { applyPageHead, PAGE_PATHS, pageFromPath, pageLabel } from "./seo.js";
import { GUIDES, guidePageKey, guideFromKey } from "./guides.js";
import { FAQ } from "./faq.js";

const WHATSAPP_NUMBER = "919920799534";
const WHATSAPP_GREETING = "Hi Code1o1, I'd like to know more about your coding classes.";
const FREE_SESSION_FORM = "https://tally.so/r/gb5zXP?utm_source=website&utm_medium=free-session-page";
const CLASSES_PER_WEEK = 2; // every student has two live classes a week

/* "28 live classes · about ₹700 each", worked out from a course's duration and fee */
function perClassLine(c) {
  const fee = Number(String(c.fee).replace(/[^0-9]/g, ""));
  const weeks = /week/i.test(c.duration) ? (c.duration.match(/\d+/g) || []).map(Number) : [];
  if (!fee || !weeks.length) return null;
  const counts = weeks.map(w => w * CLASSES_PER_WEEK);
  const prices = counts.map(n => Math.round(fee / n / 50) * 50).sort((a, b) => a - b);
  const classes = counts.length > 1 ? `${counts[0]}–${counts[counts.length - 1]}` : `${counts[0]}`;
  const lo = prices[0], hi = prices[prices.length - 1];
  return `${classes} live classes · about ₹${lo === hi ? lo : `${lo}–${hi}`} each`;
}
// eslint-disable-next-line react-refresh/only-export-components -- shared with the prerender step
export const COURSES = [
  { id:"foundations", icon:"🧱", level:"beginner", levelLabel:"Beginner",
    name:"Foundations of Coding",
    desc:"Start with Scratch to master logic visually, then move to real Python using our unique translation method. Perfect for complete beginners.",
    duration:"12 Weeks", fee:"₹21,600", age:"10–12 yrs",
    outcome:"Build an Obstacle Dodger arcade game + Python Mini Game Collection" },
  { id:"python1", icon:"🐍", level:"beginner", levelLabel:"Beginner",
    name:"Python Essentials",
    desc:"Dive into Python from scratch. Write clean scripts, solve real problems, build projects that actually run. Your gateway to AI and beyond.",
    duration:"14 Weeks", fee:"₹19,600", age:"10–16 yrs",
    outcome:"Build games, data scripts, and a full capstone Python application" },
  { id:"python2", icon:"⚡", level:"intermediate", levelLabel:"Intermediate",
    name:"Advanced Python — Beyond the Basics",
    desc:"Stop just writing code — start designing it. Covers algorithmic thinking, OOP, data processing, and a first taste of AI thinking.",
    duration:"14 Weeks", fee:"₹22,400", age:"12+ yrs",
    outcome:"Build a Multi-Level Game, Smart System, or Data Explorer" },
  { id:"webdev", icon:"🌐", level:"beginner", levelLabel:"Beginner",
    name:"Web Development Mastery",
    desc:"From zero to front-end specialist. HTML, CSS, JavaScript, Bootstrap — all while building real projects you will actually be proud to show off.",
    duration:"14–16 Weeks", fee:"₹22,400", age:"12–18 yrs",
    outcome:"Build a stunning multi-page responsive portfolio website" },
  { id:"oop", icon:"🏗️", level:"intermediate", levelLabel:"Intermediate",
    name:"Object Oriented Programming",
    desc:"Think like a software architect. Master OOP principles in C++ with insights from Java — classes, inheritance, polymorphism, real systems.",
    duration:"14–16 Weeks", fee:"₹22,400", age:"13–18 yrs",
    outcome:"Design and present a complete software system in C++ or Java" },
  { id:"aiml", icon:"🤖", level:"intermediate", levelLabel:"Intermediate",
    name:"AI and ML — The Fields Broken Down",
    desc:"Use Python to explore data, build predictive models, and understand the intelligence behind real apps. From regression to clustering.",
    duration:"16 Weeks", fee:"₹22,400", age:"13–18 yrs",
    outcome:"Build ML models and a full capstone AI project on real-world data" },
  { id:"finance", icon:"📈", level:"advanced", levelLabel:"Advanced",
    name:"Python for Finance",
    desc:"Combine coding with financial intelligence. Live market data, trading strategy backtests, and professional dashboards. Bonus: industry sessions.",
    duration:"20 Weeks", fee:"₹30,000", age:"17–19 yrs",
    outcome:"Build stock analysis tools, a Strategy Backtester and Factor Report" },
  { id:"camp", icon:"🏕️", level:"beginner", levelLabel:"Beginner",
    name:"Coding Camp",
    desc:"A 4-week intensive bootcamp for complete beginners. Scratch games, websites, Python basics, and your first AI intro — all in one sprint.",
    duration:"1 Month", fee:"On Request", age:"10–18 yrs",
    outcome:"Final showcase with games, a website, and Python programs" },
];

export const css = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #e9eaec;
    --blue: #0f4c81;
    --blue-hover: #1460a3;
    --blue-lt: #daeaf7;
    --white: #ffffff;
    --ink: #111827;
    --muted: #5f6672;
    --border: rgba(15,76,129,0.1);
    --shadow: 0 2px 16px rgba(15,76,129,0.07);
    --shadow-lg: 0 8px 40px rgba(15,76,129,0.12);
    --radius: 16px;
    --radius-sm: 10px;
    --radius-pill: 999px;
  }

  html { scroll-behavior: smooth; }

  body {
    font-family: 'Poppins', sans-serif;
    background: var(--bg);
    color: var(--ink);
    line-height: 1.6;
    overflow-x: hidden;
  }

  ::selection { background: var(--blue); color: white; }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--blue); border-radius: 3px; }

  img { max-width: 100%; display: block; }
  button { font-family: 'Poppins', sans-serif; cursor: pointer; }
  a.c-nav-logo, a.c-nav-link, a.c-mob-link, a.footer-link { text-decoration: none; font-family: 'Poppins', sans-serif; cursor: pointer; line-height: normal; }
  a.c-nav-link { display: inline-block; }
  a.btn-blue, a.btn-white { text-decoration: none; font-family: 'Poppins', sans-serif; }

  /* NAV */
  .c-nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
    height: 68px;
    background: rgba(233,234,236,0.85);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center;
    padding: 0 6%;
    justify-content: space-between;
  }

  .c-nav-logo {
    display: flex; align-items: center; gap: 0px;
    background: none; border: none; padding: 0;
    cursor: pointer;
  }
  .nav-logo-img {
    height: 34px;
    width: auto;
    object-fit: contain;
  }
  .c-nav-logo-text {
    font-size: 1.4rem; font-weight: 800;
    color: var(--blue); letter-spacing: -0.03em;
  }

  .c-nav-links {
    display: flex; align-items: center; gap: 2rem;
  }

  .c-nav-link {
    font-size: 0.875rem; font-weight: 500;
    color: var(--muted); background: none; border: none;
    padding: 4px 0; position: relative; transition: color 0.2s;
  }

  .c-nav-link::after {
    content: ''; position: absolute; bottom: -2px; left: 0; right: 0;
    height: 2px; background: var(--blue); border-radius: 2px;
    transform: scaleX(0); transition: transform 0.2s;
    transform-origin: left;
  }

  .c-nav-link:hover { color: var(--blue); }
  .c-nav-link:hover::after { transform: scaleX(1); }
  .c-nav-link.active { color: var(--blue); }
  .c-nav-link.active::after { transform: scaleX(1); }

  .c-nav-cta {
    background: var(--blue); color: white;
    font-size: 0.85rem; font-weight: 600;
    padding: 0.55rem 1.4rem;
    border-radius: var(--radius-pill); border: none;
    transition: all 0.2s;
    box-shadow: 0 4px 14px rgba(15,76,129,0.28);
  }

  .c-nav-cta:hover {
    background: var(--blue-hover);
    transform: translateY(-1px);
    box-shadow: 0 6px 20px rgba(15,76,129,0.35);
  }

  .c-hamburger {
    display: none; flex-direction: column; gap: 5px;
    background: none; border: none; padding: 4px;
  }

  .c-hamburger span {
    display: block; width: 22px; height: 2px;
    background: var(--blue); border-radius: 2px; transition: all 0.3s;
  }

  .c-mob-menu {
    display: none; position: fixed;
    top: 68px; left: 0; right: 0; z-index: 999;
    background: var(--white);
    border-bottom: 1px solid var(--border);
    padding: 1.5rem 6%;
    flex-direction: column; gap: 4px;
    box-shadow: var(--shadow);
  }

  .c-mob-menu.open { display: flex; }

  .c-mob-link {
    font-size: 0.95rem; font-weight: 500;
    color: var(--muted); background: none; border: none;
    text-align: left; padding: 0.7rem 0;
    border-bottom: 1px solid var(--border);
    transition: color 0.2s;
  }

  .c-mob-link:hover { color: var(--blue); }

  @media (max-width: 768px) {
    .c-nav-links { display: none; }
    .c-hamburger { display: flex; }
  }

  /* BUTTONS */
  .btn-blue {
    background: var(--blue); color: white;
    font-size: 0.95rem; font-weight: 600;
    padding: 0.85rem 2rem;
    border-radius: var(--radius-pill); border: none;
    transition: all 0.22s;
    box-shadow: 0 4px 18px rgba(15,76,129,0.25);
    display: inline-block;
  }

  .btn-blue:hover {
    background: var(--blue-hover);
    transform: translateY(-2px);
    box-shadow: 0 8px 28px rgba(15,76,129,0.32);
  }

  .btn-outline {
    background: transparent; color: var(--blue);
    font-size: 0.95rem; font-weight: 600;
    padding: 0.85rem 2rem;
    border-radius: var(--radius-pill);
    border: 2px solid rgba(15,76,129,0.25);
    transition: all 0.22s;
    display: inline-block;
  }

  .btn-outline:hover {
    border-color: var(--blue);
    background: var(--blue-lt);
  }

  .btn-white {
    background: white; color: var(--blue);
    font-size: 1rem; font-weight: 700;
    padding: 0.95rem 2.25rem;
    border-radius: var(--radius-pill); border: none;
    transition: all 0.22s;
    box-shadow: 0 4px 20px rgba(0,0,0,0.12);
    display: inline-block;
  }

  .btn-white:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(0,0,0,0.18);
  }

  /* LABEL PILL */
  .label-pill {
    display: inline-flex; align-items: center; gap: 7px;
    font-size: 0.75rem; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.08em;
    color: var(--blue); background: var(--blue-lt);
    padding: 0.3rem 0.9rem; border-radius: var(--radius-pill);
    border: 1px solid rgba(15,76,129,0.15);
    margin-bottom: 1.1rem;
  }

  .label-pill-white {
    color: rgba(255,255,255,0.75);
    background: rgba(255,255,255,0.1);
    border-color: rgba(255,255,255,0.15);
  }

  /* HEADINGS */
  .h1 {
    font-size: clamp(2.6rem, 5.5vw, 4.4rem);
    font-weight: 800; line-height: 1.08;
    letter-spacing: -0.025em; color: var(--ink);
  }

  .h2 {
    font-size: clamp(1.9rem, 3.2vw, 2.9rem);
    font-weight: 800; line-height: 1.12;
    letter-spacing: -0.02em; color: var(--ink);
    margin-bottom: 0.9rem;
  }

  .h2 em { font-style: italic; color: var(--blue); }
  .h1 em { font-style: italic; color: var(--blue); }

  .sub-text {
    color: var(--muted); font-size: 1.05rem;
    max-width: 500px; line-height: 1.75;
  }

  /* SECTION */
  .section {
    padding: 5.5rem 6%;
    max-width: 1200px;
    margin: 0 auto;
  }

  /* HERO */
  .hero-wrap {
    padding-top: 68px;
    min-height: 100vh;
    display: flex; align-items: center;
    position: relative; overflow: hidden;
    background:
      radial-gradient(ellipse 65% 55% at 5% 95%, rgba(15,76,129,0.07) 0%, transparent 60%),
      radial-gradient(ellipse 50% 45% at 95% 5%, rgba(15,76,129,0.05) 0%, transparent 60%),
      var(--bg);
  }

  .hero-blob {
    position: absolute; border-radius: 50%;
    filter: blur(70px); pointer-events: none; opacity: 0.6;
  }

  .hero-blob-1 {
    width: 500px; height: 500px;
    background: rgba(15,76,129,0.08);
    top: -100px; right: -100px;
  }

  .hero-blob-2 {
    width: 350px; height: 350px;
    background: rgba(15,76,129,0.06);
    bottom: -80px; left: 8%;
  }

  .hero-inner {
    position: relative; z-index: 2;
    width: 100%; max-width: 1200px; margin: 0 auto;
    padding: 4rem 6%;
    display: grid;
    grid-template-columns: 1fr 400px;
    gap: 3rem; align-items: center;
  }

  @media (max-width: 960px) {
    .hero-inner { grid-template-columns: 1fr; }
    .hero-card-col { display: none; }
  }

  .hero-pill-dot {
    width: 7px; height: 7px;
    background: var(--blue); border-radius: 50%;
    animation: dot-pulse 2s ease infinite;
  }

  @keyframes dot-pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.4; transform: scale(0.6); }
  }

  .hero-h1 { margin: 0 0 1.5rem; }

  .hero-sub {
    font-size: 1.1rem; color: var(--muted);
    max-width: 480px; line-height: 1.75;
    margin-bottom: 2.5rem;
  }

  .hero-actions {
    display: flex; gap: 1rem; flex-wrap: wrap;
    align-items: center; margin-bottom: 3.5rem;
  }

  .hero-stats {
    display: flex; gap: 2.5rem; flex-wrap: wrap;
    padding-top: 2.5rem;
    border-top: 1px solid var(--border);
  }

  .stat-n {
    font-size: 2rem; font-weight: 800;
    color: var(--blue); line-height: 1;
  }

  .stat-l {
    font-size: 0.76rem; font-weight: 500;
    color: var(--muted); margin-top: 3px;
    text-transform: uppercase; letter-spacing: 0.05em;
  }

  /* HERO CARD */
  .hero-card {
    background: var(--white); border-radius: 24px;
    padding: 1.75rem;
    box-shadow: var(--shadow-lg);
    position: relative;
  }

  .hero-card-badge {
    position: absolute; top: -14px; right: 20px;
    background: var(--blue); color: white;
    font-size: 0.75rem; font-weight: 700;
    padding: 0.35rem 1rem; border-radius: var(--radius-pill);
    box-shadow: 0 4px 14px rgba(15,76,129,0.35);
  }

  .hero-card-head {
    display: flex; align-items: center;
    gap: 10px; margin-bottom: 1.4rem;
  }

  .hero-card-av {
    width: 42px; height: 42px; border-radius: 50%;
    background: var(--blue-lt);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; flex-shrink: 0;
  }

  .hero-card-name { font-weight: 700; font-size: 0.9rem; }
  .hero-card-sub { font-size: 0.75rem; color: var(--muted); }

  .hero-card-row {
    display: flex; align-items: center; gap: 12px;
    background: var(--bg); border-radius: 12px;
    padding: 0.8rem 1rem; margin-bottom: 0.6rem;
    transition: transform 0.2s;
  }

  .hero-card-row:hover { transform: translateX(4px); }

  .hero-card-row-icon {
    width: 36px; height: 36px; border-radius: 10px;
    background: var(--blue-lt);
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; flex-shrink: 0;
  }

  .hero-card-row-name { font-weight: 600; font-size: 0.84rem; }

  .hero-card-tag {
    display: inline-block; font-size: 0.68rem; font-weight: 600;
    color: var(--blue); background: var(--blue-lt);
    padding: 2px 7px; border-radius: var(--radius-pill);
    margin-top: 2px;
  }

  .hero-card-quote {
    margin-top: 1.1rem; background: #f0f7ff;
    border-radius: 12px; padding: 0.9rem 1rem;
    font-size: 0.8rem; color: var(--blue);
    font-weight: 500; line-height: 1.6;
  }

  /* PROOF STRIP */
  .proof-strip {
    background: var(--blue); padding: 3rem 6%;
  }

  .proof-inner {
    max-width: 1200px; margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 1.5rem;
  }

  .proof-item { text-align: center; }
  .proof-n { font-size: 2.2rem; font-weight: 800; color: white; line-height: 1; }
  .proof-l { font-size: 0.76rem; font-weight: 500; color: rgba(255,255,255,0.82); margin-top: 4px; }

  /* CARDS — BUILDS */
  .builds-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1.25rem; margin-top: 2.5rem;
  }

  .build-card {
    background: var(--white); border-radius: var(--radius);
    padding: 1.75rem;
    border: 1.5px solid transparent;
    box-shadow: var(--shadow);
    transition: all 0.28s;
  }

  .build-card:hover {
    border-color: rgba(15,76,129,0.15);
    transform: translateY(-4px);
    box-shadow: var(--shadow-lg);
  }

  .build-emoji { font-size: 2rem; margin-bottom: 0.9rem; }
  .build-title { font-weight: 700; font-size: 0.97rem; margin-bottom: 0.4rem; }
  .build-desc { font-size: 0.84rem; color: var(--muted); line-height: 1.65; }

  /* CARDS — COURSES */
  .courses-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem; margin-top: 2.5rem;
  }

  .course-card {
    background: var(--white); border-radius: 20px;
    padding: 2rem; display: flex; flex-direction: column;
    border: 1.5px solid transparent;
    box-shadow: var(--shadow);
    transition: all 0.28s;
  }

  .course-card:hover {
    border-color: rgba(15,76,129,0.18);
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
  }

  .course-level {
    display: inline-block; font-size: 0.7rem;
    font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.07em;
    padding: 0.28rem 0.85rem;
    border-radius: var(--radius-pill);
    margin-bottom: 1rem;
  }

  .lv-beginner { background: #e8f9ef; color: #1a7a4a; }
  .lv-intermediate { background: #fff3e0; color: #9a4a00; }
  .lv-advanced { background: var(--blue-lt); color: var(--blue); }

  .course-icon { font-size: 1.8rem; margin-bottom: 0.75rem; }
  .course-name { font-size: 1.05rem; font-weight: 700; margin-bottom: 0.6rem; line-height: 1.3; }
  .course-desc { font-size: 0.86rem; color: var(--muted); line-height: 1.65; flex: 1; margin-bottom: 1.5rem; }

  .course-meta {
    display: flex; gap: 1.25rem; flex-wrap: wrap;
    margin-bottom: 1.25rem;
  }

  .meta-item { font-size: 0.78rem; }
  .meta-item strong { display: block; color: var(--ink); font-weight: 600; }
  .meta-item span { color: var(--muted); }

  .course-perclass { font-size: 0.76rem; color: var(--muted); margin: -0.6rem 0 1.25rem; }

  .course-outcome {
    font-size: 0.8rem; color: var(--blue); font-weight: 500;
    background: var(--blue-lt); border-radius: var(--radius-sm);
    padding: 0.65rem 0.9rem; margin-bottom: 1.5rem;
    line-height: 1.5;
  }

  .btn-course {
    background: transparent; color: var(--blue);
    font-size: 0.875rem; font-weight: 600;
    padding: 0.7rem 1.5rem;
    border-radius: var(--radius-pill);
    border: 2px solid rgba(15,76,129,0.22);
    transition: all 0.2s; text-align: center; width: 100%;
  }

  .btn-course:hover { background: var(--blue); color: white; border-color: var(--blue); }

  /* WHY SECTION */
  .why-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
    gap: 1.5rem; margin-top: 2.5rem;
  }

  .why-card {
    background: rgba(255,255,255,0.09);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 18px; padding: 2rem;
    transition: all 0.25s;
  }

  .why-card:hover {
    background: rgba(255,255,255,0.15);
    transform: translateY(-3px);
  }

  .why-icon { font-size: 1.9rem; margin-bottom: 0.9rem; }
  .why-title { font-size: 1rem; font-weight: 700; color: white; margin-bottom: 0.5rem; }
  .why-desc { font-size: 0.86rem; color: rgba(255,255,255,0.82); line-height: 1.7; }

  /* STEPS */
  .steps-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 2rem; margin-top: 2.5rem;
  }

  .step-card {
    background: var(--white); border-radius: 20px;
    padding: 2rem; position: relative;
    box-shadow: var(--shadow); transition: transform 0.25s;
  }

  .step-card:hover { transform: translateY(-4px); }

  .step-badge {
    width: 40px; height: 40px; border-radius: 50%;
    background: var(--blue); color: white;
    font-weight: 800; font-size: 1rem;
    display: flex; align-items: center; justify-content: center;
    margin-bottom: 1.25rem;
  }

  .step-title { font-weight: 700; font-size: 1rem; margin-bottom: 0.5rem; }
  .step-desc { font-size: 0.86rem; color: var(--muted); line-height: 1.7; }
  .step-arrow { position: absolute; right: -1.1rem; top: 2.2rem; color: var(--border); font-size: 1.5rem; z-index: 2; }
  @media (max-width: 640px) { .step-arrow { display: none; } }

  /* TESTIMONIALS */
  .testi-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
    gap: 1.5rem; margin-top: 2.5rem;
  }

  .testi-card {
    background: var(--white); border-radius: 20px;
    padding: 2rem; border: 1px solid var(--border);
    transition: box-shadow 0.25s;
  }

  .testi-card:hover { box-shadow: var(--shadow); }

  .testi-av {
    width: 38px; height: 38px; border-radius: 50%;
    background: var(--blue-lt);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; margin-bottom: 1.1rem;
  }

  .testi-stars { color: #f59e0b; font-size: 0.95rem; letter-spacing: 2px; margin-bottom: 0.9rem; }
  .testi-quote { font-size: 0.88rem; color: var(--ink); line-height: 1.75; font-style: italic; margin-bottom: 1.4rem; }
  .testi-name { font-weight: 700; font-size: 0.9rem; }
  .testi-role { font-size: 0.76rem; color: var(--muted); margin-top: 2px; }

  /* CTA SECTION */
  .cta-section {
    background: var(--blue); text-align: center;
    padding: 6rem 6%; position: relative; overflow: hidden;
  }

  .cta-blob {
    position: absolute; border-radius: 50%;
    filter: blur(70px); pointer-events: none;
  }

  .cta-blob-1 { width: 420px; height: 420px; background: rgba(255,255,255,0.06); top: -120px; right: -80px; }
  .cta-blob-2 { width: 300px; height: 300px; background: rgba(255,255,255,0.04); bottom: -80px; left: -50px; }

  .cta-inner { position: relative; z-index: 2; max-width: 600px; margin: 0 auto; }
  .cta-h2 { font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 800; color: white; line-height: 1.1; letter-spacing: -0.02em; margin-bottom: 1rem; }
  .cta-sub { color: rgba(255,255,255,0.68); font-size: 1.05rem; line-height: 1.75; margin-bottom: 2.5rem; }
  .cta-note { color: rgba(255,255,255,0.45); font-size: 0.82rem; margin-top: 1.1rem; }

  /* CONTACT PAGE */
  .contact-page { padding-top: 68px; }

  .contact-grid {
    max-width: 1200px; margin: 0 auto;
    padding: 4rem 6%;
    display: grid;
    grid-template-columns: 1fr 420px;
    gap: 4rem; align-items: start;
  }

  @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; } }

  .form-box {
    background: var(--white); border-radius: 24px;
    padding: 2.5rem; box-shadow: var(--shadow-lg);
  }

  .form-label {
    display: block; font-size: 0.77rem; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.09em;
    color: var(--muted); margin-bottom: 0.5rem;
  }

  .form-input {
    width: 100%; background: var(--bg);
    border: 1.5px solid transparent; border-radius: var(--radius-sm);
    padding: 0.82rem 1.1rem; font-family: 'Poppins', sans-serif;
    font-size: 0.95rem; color: var(--ink); outline: none;
    transition: border-color 0.2s;
  }

  .form-input::placeholder { color: #b0b5bd; }
  .form-input:focus { border-color: rgba(15,76,129,0.38); background: white; }

  .form-select {
    width: 100%; background: var(--bg);
    border: 1.5px solid transparent; border-radius: var(--radius-sm);
    padding: 0.82rem 1.1rem; font-family: 'Poppins', sans-serif;
    font-size: 0.95rem; color: var(--ink); outline: none;
    appearance: none; transition: border-color 0.2s;
  }

  .form-select:focus { border-color: rgba(15,76,129,0.38); background: white; }
  .form-group { margin-bottom: 1.25rem; }

  .success-box {
    background: #f0f8ff; border: 1.5px solid rgba(15,76,129,0.2);
    border-radius: 16px; padding: 2.5rem; text-align: center;
  }

  .success-emoji { font-size: 3rem; margin-bottom: 1rem; }
  .success-title { font-weight: 700; font-size: 1.15rem; margin-bottom: 0.75rem; }
  .success-sub { color: var(--muted); font-size: 0.9rem; line-height: 1.7; }

  /* CONTACT ASIDE */
  .contact-aside h2 {
    font-size: clamp(1.8rem, 3vw, 2.4rem);
    font-weight: 800; line-height: 1.2; letter-spacing: -0.02em;
    margin-bottom: 1rem; color: var(--ink);
  }

  .contact-aside p { color: var(--muted); font-size: 0.95rem; line-height: 1.75; margin-bottom: 2rem; }

  .c-detail { display: flex; gap: 14px; margin-bottom: 1.5rem; align-items: flex-start; }

  .c-detail-icon {
    width: 42px; height: 42px; border-radius: 12px;
    background: var(--blue-lt);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; flex-shrink: 0;
  }

  .c-detail-label {
    font-size: 0.74rem; font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.08em;
    color: var(--muted); margin-bottom: 3px; display: block;
  }

  .c-detail-val { font-size: 0.9rem; color: var(--ink); }
  .c-detail-val a { color: var(--blue); text-decoration: none; font-weight: 500; }

  .wa-btn {
    display: inline-flex; align-items: center; gap: 10px;
    background: #25d366; color: black;
    font-family: 'Poppins', sans-serif;
    font-size: 0.9rem; font-weight: 700;
    padding: 0.82rem 1.75rem; border-radius: var(--radius-pill);
    border: none; transition: all 0.22s; margin-top: 0.5rem;
    box-shadow: 0 4px 14px rgba(37,211,102,0.28);
    text-decoration: none;
  }

  .wa-btn:hover { background: #1fb955; transform: translateY(-1px); }

  .wa-float {
    position: fixed; right: 20px; bottom: 20px; z-index: 990;
    display: inline-flex; align-items: center; gap: 8px;
    background: #25d366; color: black;
    font-family: 'Poppins', sans-serif; font-size: 0.88rem; font-weight: 700;
    padding: 0.75rem 1.25rem; border-radius: var(--radius-pill);
    box-shadow: 0 6px 20px rgba(0,0,0,0.18);
    text-decoration: none; transition: background 0.22s, transform 0.22s;
  }
  .wa-float:hover { background: #1fb955; transform: translateY(-2px); }
  .wa-float-icon { font-size: 1.2rem; line-height: 1; }
  @media (max-width: 640px) {
    .wa-float { right: 16px; bottom: 16px; padding: 0.8rem; }
    .wa-float-text { display: none; }
  }

  /* COURSE FINDER */
  .finder-wrap { max-width: 860px; margin: 0 auto; padding: 7rem 6% 4rem; }
  .finder-q { margin-bottom: 2.25rem; }
  .finder-q-title { font-weight: 700; font-size: 1.1rem; color: var(--ink); margin-bottom: 0.85rem; }
  .finder-opts { display: flex; flex-wrap: wrap; gap: 0.6rem; }
  .finder-opt { background: var(--white); color: var(--ink); font-size: 0.9rem; font-weight: 500; padding: 0.65rem 1.15rem; border-radius: var(--radius-pill); border: 1.5px solid rgba(15,76,129,0.2); transition: all 0.2s; }
  .finder-opt:hover { border-color: var(--blue); }
  .finder-opt.on { background: var(--blue); color: white; border-color: var(--blue); }
  .finder-results { display: grid; gap: 1.25rem; margin-top: 1rem; }
  .finder-tag { display: inline-block; font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--blue); margin-bottom: 0.6rem; }
  .finder-actions { display: flex; gap: 0.75rem; flex-wrap: wrap; margin-top: 0.5rem; }
  .finder-note { font-size: 0.85rem; color: var(--muted); margin-top: 1.25rem; line-height: 1.6; }
  a.finder-link { color: var(--blue); font-weight: 600; font-size: 0.92rem; text-decoration: none; }
  a.finder-link:hover { text-decoration: underline; }
  a.btn-outline { text-decoration: none; font-family: 'Poppins', sans-serif; }

  /* PUZZLES */
  .puzzle-grid { display: grid; gap: 1.25rem; margin-top: 2rem; }
  .puzzle { background: var(--white); border-radius: 20px; padding: 1.75rem 2rem; box-shadow: var(--shadow); break-inside: avoid; }
  .puzzle-skill { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.07em; color: var(--blue); margin-bottom: 0.4rem; }
  .puzzle-title { font-weight: 700; font-size: 1.1rem; color: var(--ink); margin-bottom: 0.6rem; }
  .puzzle p, .puzzle li { font-size: 0.98rem; line-height: 1.75; color: #374151; }
  .puzzle ol, .puzzle ul { margin: 0.5rem 0 0.5rem 1.3rem; }
  .puzzle-code { font-family: ui-monospace, Menlo, Consolas, monospace; background: var(--bg); border-radius: 8px; padding: 0.6rem 0.9rem; margin: 0.6rem 0; font-size: 0.95rem; }
  .puzzle-space { border-bottom: 1.5px dashed rgba(15,76,129,0.25); height: 2.2rem; margin-top: 0.4rem; }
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

  /* GUIDES */
  .guide-head { padding: 7rem 6% 2.5rem; max-width: 820px; margin: 0 auto; }
  .guide-title { font-size: clamp(2rem, 4vw, 2.9rem); font-weight: 800; line-height: 1.15; letter-spacing: -0.02em; color: var(--ink); margin-bottom: 1rem; }
  .guide-meta { font-size: 0.85rem; color: var(--muted); }
  a.guide-back { color: var(--blue); font-weight: 600; font-size: 0.85rem; text-decoration: none; }
  .guide-body { max-width: 820px; margin: 0 auto; padding: 0 6% 4rem; }
  .guide-body p { font-size: 1.02rem; line-height: 1.85; color: #374151; margin-bottom: 1.25rem; }
  .guide-body h2 { font-size: 1.45rem; font-weight: 800; line-height: 1.25; letter-spacing: -0.01em; color: var(--ink); margin: 2.5rem 0 0.9rem; }
  .guide-body ul { margin: 0 0 1.4rem 1.2rem; }
  .guide-body li { font-size: 1.02rem; line-height: 1.8; color: #374151; margin-bottom: 0.45rem; }
  .guide-body a { color: var(--blue); font-weight: 600; }
  .guide-body a.btn-blue { color: white; }
  .guide-body strong { color: var(--ink); }
  .guide-note { background: var(--blue-lt); color: var(--blue); border-radius: var(--radius-sm); padding: 0.9rem 1.1rem; font-size: 0.9rem; line-height: 1.65; margin-bottom: 1.75rem; }
  .guide-table-wrap { overflow-x: auto; margin: 0 0 1.5rem; }
  .guide-table { width: 100%; border-collapse: collapse; font-size: 0.92rem; background: var(--white); border-radius: 12px; overflow: hidden; box-shadow: var(--shadow); }
  .guide-table th { text-align: left; background: var(--blue); color: white; font-weight: 600; padding: 0.75rem 0.9rem; }
  .guide-table td { padding: 0.75rem 0.9rem; border-top: 1px solid var(--border); color: #374151; vertical-align: top; line-height: 1.55; }
  .guide-sources { border-top: 1px solid var(--border); margin-top: 2.5rem; padding-top: 1.5rem; }
  .guide-sources h2 { font-size: 1rem; margin-top: 0; }
  .guide-sources li { font-size: 0.88rem; }
  .guide-cta { background: var(--white); border-radius: 20px; box-shadow: var(--shadow); padding: 2rem; margin-top: 2.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1.25rem; flex-wrap: wrap; }
  .guide-cta-title { font-weight: 800; font-size: 1.15rem; color: var(--ink); }
  .guide-cta-sub { font-size: 0.9rem; color: var(--muted); margin-top: 0.25rem; }
  .guide-list { display: grid; gap: 1.25rem; margin-top: 2rem; }
  .guide-card { display: block; background: var(--white); border-radius: 20px; padding: 1.75rem 2rem; box-shadow: var(--shadow); text-decoration: none; border: 1.5px solid transparent; transition: all 0.25s; }
  .guide-card:hover { border-color: rgba(15,76,129,0.18); transform: translateY(-3px); box-shadow: var(--shadow-lg); }
  .guide-card-title { font-weight: 700; font-size: 1.1rem; color: var(--ink); line-height: 1.35; margin-bottom: 0.4rem; }
  .guide-card-desc { font-size: 0.9rem; color: var(--muted); line-height: 1.65; }
  .guide-card-meta { font-size: 0.78rem; color: var(--blue); font-weight: 600; margin-top: 0.75rem; }

  .info-box {
    background: var(--white); border-radius: 16px;
    padding: 1.5rem; border: 1px solid var(--border);
    box-shadow: var(--shadow); margin-top: 2rem;
  }

  .info-box-title {
    font-size: 0.74rem; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.1em;
    color: var(--blue); margin-bottom: 1rem;
  }

  .info-row {
    display: flex; gap: 8px;
    font-size: 0.875rem; color: var(--muted);
    padding: 0.38rem 0;
  }

  .info-row strong { color: var(--ink); font-weight: 600; }

  /* ABOUT PAGE */
  .about-header { padding: 7rem 6% 3rem; max-width: 1200px; margin: 0 auto; }

  .about-split {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 4rem; align-items: center; margin-top: 4rem;
  }

  @media (max-width: 768px) { .about-split { grid-template-columns: 1fr; } }

  .about-nums {
    display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem;
  }

  .about-num-card {
    background: var(--white); border-radius: 16px;
    padding: 1.5rem; text-align: center; box-shadow: var(--shadow);
  }

  .about-num-n { font-size: 2rem; font-weight: 800; color: var(--blue); }
  .about-num-l { font-size: 0.72rem; color: var(--muted); margin-top: 3px; text-transform: uppercase; letter-spacing: 0.08em; font-weight: 500; }

  .founders-grid {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 1.5rem; margin-top: 2.5rem;
  }

  @media (max-width: 640px) { .founders-grid { grid-template-columns: 1fr; } }

  .founder-card {
    background: var(--white); border-radius: 20px;
    padding: 2rem; box-shadow: var(--shadow);
    border: 1.5px solid transparent; transition: all 0.28s;
  }

  .founder-card:hover { border-color: rgba(15,76,129,0.2); transform: translateY(-3px); box-shadow: var(--shadow-lg); }

  .founder-av {
    width: 54px; height: 54px; border-radius: 50%;
    background: var(--blue); color: white;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; font-weight: 800; margin-bottom: 1rem;
  }

  .founder-name { font-weight: 700; font-size: 1.05rem; }
  .founder-role { font-size: 0.74rem; color: var(--blue); text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; margin-bottom: 0.75rem; }
  .founder-bio { font-size: 0.86rem; color: var(--muted); line-height: 1.7; }
  .founder-ph { font-size: 0.82rem; color: var(--muted); margin-top: 0.75rem; }
  .founder-ph a { color: var(--blue); text-decoration: none; font-weight: 500; }

  /* CAMP */
  .camp-header { padding: 7rem 6% 3rem; max-width: 1200px; margin: 0 auto; }

  .camp-feats {
    display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1.25rem; margin-top: 2.5rem;
  }

  .camp-feat {
    background: var(--white); border-radius: 18px; padding: 1.75rem;
    text-align: center; box-shadow: var(--shadow);
    border: 1.5px solid transparent; transition: all 0.25s;
  }

  .camp-feat:hover { border-color: rgba(15,76,129,0.18); transform: translateY(-4px); box-shadow: var(--shadow-lg); }
  .camp-feat-icon { font-size: 2.4rem; margin-bottom: 0.75rem; }
  .camp-feat-title { font-weight: 700; font-size: 0.95rem; margin-bottom: 0.4rem; }
  .camp-feat-desc { font-size: 0.82rem; color: var(--muted); line-height: 1.65; }

  .camp-weeks {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 1.5rem; margin-top: 2.5rem;
  }

  @media (max-width: 640px) { .camp-weeks { grid-template-columns: 1fr; } }

  .camp-week-card {
    background: var(--white); border-radius: 20px;
    padding: 2rem; box-shadow: var(--shadow);
  }

  .cw-pill {
    display: inline-block; font-size: 0.72rem; font-weight: 700;
    text-transform: uppercase; letter-spacing: 0.09em;
    color: var(--blue); background: var(--blue-lt);
    padding: 0.25rem 0.8rem; border-radius: var(--radius-pill);
    margin-bottom: 1rem;
  }

  .camp-week-card h3 { font-weight: 700; font-size: 1.05rem; margin-bottom: 1rem; }

  .camp-week-card ul { list-style: none; }

  .camp-week-card li {
    font-size: 0.875rem; color: var(--muted);
    padding: 0.38rem 0; border-bottom: 1px solid var(--bg);
    display: flex; align-items: flex-start; gap: 8px;
  }

  .camp-week-card li::before { content: "✦"; color: var(--blue); font-size: 0.6rem; margin-top: 5px; flex-shrink: 0; }

  /* FOOTER */
  .footer { background: #111827; padding: 4rem 6% 2.5rem; }

  .footer-grid {
    max-width: 1200px; margin: 0 auto;
    display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
    gap: 3rem; margin-bottom: 3rem;
  }

  .footer-logo { font-size: 1.3rem; font-weight: 800; color: white; margin-bottom: 0.75rem; }
  .footer-logo span { color: #5aa3e0; }
  .footer-tag { font-size: 0.82rem; color: rgba(255,255,255,0.62); line-height: 1.7; }
  .footer-email { font-size: 0.82rem; color: #5aa3e0; margin-top: 0.75rem; text-decoration: none; display: block; }

  .footer-h {
    font-size: 0.72rem; font-weight: 700; text-transform: uppercase;
    letter-spacing: 0.12em; color: rgba(255,255,255,0.58); margin-bottom: 1.1rem;
  }

  .footer-link {
    display: block; font-size: 0.875rem;
    color: rgba(255,255,255,0.52);
    background: none; border: none; text-align: left;
    padding: 0.3rem 0; transition: color 0.2s;
  }

  .footer-link:hover { color: #5aa3e0; }

  .footer-contact { font-size: 0.875rem; color: rgba(255,255,255,0.48); line-height: 1.65; margin-bottom: 0.5rem; }
  .footer-contact a { color: #5aa3e0; text-decoration: none; }

  .footer-bottom {
    max-width: 1200px; margin: 0 auto;
    border-top: 1px solid rgba(255,255,255,0.07);
    padding-top: 1.5rem;
    display: flex; justify-content: space-between;
    align-items: center; flex-wrap: wrap; gap: 1rem;
  }

  .footer-copy { font-size: 0.78rem; color: rgba(255,255,255,0.55); }

  /* UTILITIES */
  .bg-white { background: var(--white); }
  .bg-bg { background: var(--bg); }
  .bg-blue { background: var(--blue); }
  .border-top { border-top: 1px solid var(--border); }
  .border-bottom { border-bottom: 1px solid var(--border); }
  .text-center { text-align: center; }
  .mt-1 { margin-top: 1rem; }
  .mt-2 { margin-top: 2rem; }
  .mt-3 { margin-top: 3rem; }
  .mb-2 { margin-bottom: 2rem; }
  .flex-center { display: flex; justify-content: center; }

  /* ANIMATIONS */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .fu { animation: fadeUp 0.55s ease both; }
  .d1 { animation-delay: 0.08s; }
  .d2 { animation-delay: 0.16s; }
  .d3 { animation-delay: 0.24s; }
  .d4 { animation-delay: 0.32s; }
  .d5 { animation-delay: 0.42s; }
`;

/* ─── SHARED COMPONENTS ─────────────────────────────────────── */

function Pill({ children, white }) {
  return (
    <div className={"label-pill" + (white ? " label-pill-white" : "")}>
      <span style={{ width: 7, height: 7, background: white ? "rgba(255,255,255,0.6)" : "var(--blue)", borderRadius: "50%", display: "inline-block" }} />
      {children}
    </div>
  );
}

/* ─── PAGE LINK (real URL for crawlers, same in-page navigation for people) ─── */
function PageLink({ to, setPage, className, onNavigate, children }) {
  return (
    <a
      href={PAGE_PATHS[to]}
      className={className}
      onClick={e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        if (onNavigate) onNavigate();
        setPage(to);
      }}
    >
      {children}
    </a>
  );
}

/* ─── NAVBAR ─────────────────────────────────────────────────── */
function Navbar({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const links = ["Home", "Courses", "Camp", "About", "Contact"];

  return (
    <nav className="c-nav">
      <PageLink to="Home" setPage={setPage} className="c-nav-logo">
  <img src="/logo-sm.png" alt="Code1o1 Logo" className="nav-logo-img" width="361" height="80" />
</PageLink>

      <div className="c-nav-links">
        {links.map(l => (
          <PageLink key={l} to={l} setPage={setPage} className={"c-nav-link" + (page === l ? " active" : "")}>
            {l}
          </PageLink>
        ))}
        <button className="c-nav-cta" onClick={() => setPage("Contact")}>Book a Demo</button>
      </div>

      <button className="c-hamburger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>

      <div className={"c-mob-menu" + (open ? " open" : "")}>
        {links.map(l => (
          <PageLink key={l} to={l} setPage={setPage} className="c-mob-link" onNavigate={() => setOpen(false)}>{l}</PageLink>
        ))}
        <button className="btn-blue" style={{ marginTop: "1rem", width: "100%", textAlign: "center" }} onClick={() => { setPage("Contact"); setOpen(false); }}>
          Book Your Demo Now
        </button>
      </div>
    </nav>
  );
}

/* ─── WHATSAPP BUTTON (every page except Contact, which has its own) ─── */
function WhatsAppFloat() {
  return (
    <a
      className="wa-float"
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_GREETING)}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <span className="wa-float-icon" aria-hidden="true">💬</span>
      <span className="wa-float-text">Chat on WhatsApp</span>
    </a>
  );
}

/* ─── FOOTER ─────────────────────────────────────────────────── */
function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
        <img src="/logo-sm.png" alt="Code1o1 Logo" width="361" height="80" style={{ height: "36px", width: "auto" }} />
          <div className="footer-tag">Mumbai's youth-led coding academy for students aged 10–18. Real code. Real projects. Real skills.</div>
          <a href="mailto:contact@code1o1.com" className="footer-email">contact@code1o1.com</a>
        </div>
        <div>
          <div className="footer-h">Pages</div>
          {["Home", "Courses", "Camp", "About", "Contact", "FreeSession", "CourseFinder", "FAQ", "Guides", "Puzzles"].map(p => (
            <PageLink key={p} to={p} setPage={setPage} className="footer-link">{pageLabel(p)}</PageLink>
          ))}
        </div>
        <div>
          <div className="footer-h">Courses</div>
          {["Foundations", "Python Essentials", "Advanced Python", "Web Development", "AI and ML", "OOP", "Python for Finance", "Coding Camp"].map(c => (
            <PageLink key={c} to="Courses" setPage={setPage} className="footer-link">{c}</PageLink>
          ))}
        </div>
        <div>
          <div className="footer-h">Contact</div>
          <div className="footer-contact">
            <strong style={{ color: "rgba(255,255,255,0.65)" }}>Aditya Vaishnav</strong><br />
            <a href="tel:+919920799534">+91 99207 99534</a>
          </div>
          <div className="footer-contact">
            <strong style={{ color: "rgba(255,255,255,0.65)" }}>Shubham Tanna</strong><br />
            <a href="tel:+919987415701">+91 99874 15701</a>
          </div>
          <div className="footer-contact" style={{ marginTop: "0.75rem" }}>
            B-52 Veera Desai Industrial Estate,<br />Andheri West, Mumbai
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">© 2025 Code1o1. All rights reserved.</div>
        <div className="footer-copy">code the future; one line at a time</div>
      </div>
    </footer>
  );
}

/* ─── CTA BANNER ─────────────────────────────────────────────── */
function CtaBanner({ title, sub, setPage }) {
  return (
    <div className="cta-section">
      <div className="cta-blob cta-blob-1" />
      <div className="cta-blob cta-blob-2" />
      <div className="cta-inner">
        <div className="cta-h2">{title}</div>
        <div className="cta-sub">{sub}</div>
        <button className="btn-white" onClick={() => setPage("Contact")}>Book Your Demo Now</button>
        <div className="cta-note">contact@code1o1.com · +91 99207 99534</div>
      </div>
    </div>
  );
}

/* ─── FREE WEEKEND SESSION PAGE ──────────────────────────────── */
const FREE_SESSIONS = [
  { day: "Saturday", time: "11:00 am IST", ages: "Ages 10–14", level: "beginner", icon: "🎮",
    name: "First Game in 60",
    desc: "Your child builds a simple arcade game in one hour, step by step with the mentor, and plays it at the end." },
  { day: "Sunday", time: "5:00 pm IST", ages: "Ages 13–18", level: "intermediate", icon: "💬",
    name: "Python in an Hour",
    desc: "Your child writes real Python and builds a simple chatbot that answers back, in one hour." },
];

/* Keep a shared link's utm tags (e.g. ?utm_source=whatsapp) on the way to the form, so sign-ups show where they came from */
function carryUtmTags(e) {
  const incoming = new URLSearchParams(window.location.search);
  const target = new URL(FREE_SESSION_FORM);
  for (const k of ["utm_source", "utm_medium", "utm_campaign"]) {
    if (incoming.get(k)) target.searchParams.set(k, incoming.get(k));
  }
  e.currentTarget.href = target.toString();
}

function FreeSessionPage() {
  return (
    <>
      <div className="bg-white" style={{ paddingTop: "68px" }}>
        <div className="camp-header">
          <Pill>Free weekend session</Pill>
          <h1 className="h1" style={{ maxWidth: "700px", marginBottom: "1.25rem" }}>
            One free hour.<br />One real project.<br /><em>Built live.</em>
          </h1>
          <p className="sub-text" style={{ maxWidth: "560px", marginBottom: "2rem" }}>
            Every weekend, a Code1o1 mentor runs a free one-hour coding session online. Your child builds a small working project from scratch, and you see how we teach before you spend anything.
          </p>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
            <a className="btn-blue" href={FREE_SESSION_FORM} onClick={carryUtmTags}>Register for free</a>
            {["Free", "1 Hour", "Live Online", "Ages 10–18"].map(b => (
              <span key={b} style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--blue)", background: "var(--blue-lt)", padding: "0.35rem 0.9rem", borderRadius: "999px", border: "1px solid rgba(15,76,129,0.15)" }}>{b}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-bg">
        <div className="section">
          <Pill>Pick a session</Pill>
          <h2 className="h2">Two sessions, <em>every weekend.</em></h2>
          <div className="courses-grid">
            {FREE_SESSIONS.map(s => (
              <div className="course-card" key={s.name}>
                <span className={"course-level lv-" + s.level}>{s.ages}</span>
                <div className="course-icon">{s.icon}</div>
                <h3 className="course-name">{s.name}</h3>
                <div className="course-desc">{s.desc}</div>
                <div className="course-meta">
                  <div className="meta-item"><strong>{s.day}</strong><span>Day</span></div>
                  <div className="meta-item"><strong>{s.time}</strong><span>Time</span></div>
                  <div className="meta-item"><strong>1 Hour</strong><span>Length</span></div>
                </div>
                <a className="btn-course" style={{ textDecoration: "none", display: "block" }} href={FREE_SESSION_FORM} onClick={carryUtmTags}>Register for {s.day}</a>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="section">
          <Pill>How it works</Pill>
          <h2 className="h2">Three steps to <em>the session.</em></h2>
          <div className="steps-grid">
            {[
              { n: 1, t: "Register", d: "Two minutes. Pick the session and the weekend that suits you." },
              { n: 2, t: "We confirm on WhatsApp", d: "We confirm your date and send the joining link before the session." },
              { n: 3, t: "Your child builds live", d: "One hour with a mentor. If you want to continue afterwards, we help you pick a course. No pressure." },
            ].map((s, i) => (
              <div className="step-card" key={s.n}>
                <div className="step-badge">{s.n}</div>
                <div className="step-title">{s.t}</div>
                <div className="step-desc">{s.d}</div>
                {i < 2 && <div className="step-arrow">›</div>}
              </div>
            ))}
          </div>
          <p className="sub-text" style={{ maxWidth: "none", marginTop: "2rem", fontSize: "0.95rem" }}>
            <strong style={{ color: "var(--ink)" }}>What your child needs:</strong> a laptop or desktop with internet.
          </p>
        </div>
      </div>

      <div className="cta-section">
        <div className="cta-blob cta-blob-1" />
        <div className="cta-blob cta-blob-2" />
        <div className="cta-inner">
          <div className="cta-h2">Book a free seat this weekend.</div>
          <div className="cta-sub">Free, live online, one hour. No payment details asked.</div>
          <a className="btn-white" href={FREE_SESSION_FORM} onClick={carryUtmTags}>Register for free</a>
          <div className="cta-note">Questions? WhatsApp +91 99207 99534</div>
        </div>
      </div>
    </>
  );
}

/* ─── COURSE FINDER ──────────────────────────────────────────── */
/* Suggests a course from the site's own course data; a mentor confirms the fit at the free session or demo. */
const FINDER_QUESTIONS = [
  { id: "age", q: "How old is your child?", opts: [["10-12", "10–12"], ["13-14", "13–14"], ["15-16", "15–16"], ["17-19", "17–19"]] },
  { id: "exp", q: "Has your child written code before?", opts: [["none", "No, never"], ["little", "A little: Scratch or school lessons"], ["basics", "Yes: some Python or web basics"], ["confident", "Yes: comfortable writing programs"]] },
  { id: "interest", q: "What sounds most exciting to them?", opts: [["games", "Making games"], ["web", "Building websites"], ["ai", "AI and data"], ["finance", "Money and markets"], ["unsure", "Not sure yet"]] },
];
const LEVEL_FIT = {
  none: { beginner: 3, intermediate: -2, advanced: -4 },
  little: { beginner: 2, intermediate: 0, advanced: -3 },
  basics: { beginner: 0, intermediate: 3, advanced: 1 },
  confident: { beginner: -1, intermediate: 2, advanced: 3 },
};
const INTEREST_FIT = {
  games: { foundations: 3, python1: 2, python2: 2 },
  web: { webdev: 5 },
  ai: { aiml: 5, python1: 1, python2: 1 },
  finance: { finance: 5, python1: 1 },
  unsure: { foundations: 2, python1: 2 },
};

function courseAgeRange(age) {
  const n = String(age).match(/\d+/g) || [];
  if (/\+/.test(age)) return [Number(n[0]), 99];
  return [Number(n[0]), Number(n[1] ?? n[0])];
}

function rankCourses(ans) {
  const [lo, hi] = ans.age.split("-").map(Number);
  return COURSES
    .filter(c => /\d/.test(c.fee) && /week/i.test(c.duration))
    .filter(c => { const [a, b] = courseAgeRange(c.age); return a <= hi && b >= lo; })
    .map((c, i) => ({ c, i, score: (LEVEL_FIT[ans.exp][c.level] ?? 0) + (INTEREST_FIT[ans.interest][c.id] ?? 0) }))
    .sort((x, y) => y.score - x.score || x.i - y.i)
    .map(x => x.c);
}

function freeSessionFor(ageBand) {
  if (ageBand === "10-12") return "Saturday 11:00 am IST, First Game in 60 (ages 10–14)";
  if (ageBand === "13-14") return "Saturday 11:00 am IST (ages 10–14) or Sunday 5:00 pm IST (ages 13–18)";
  return "Sunday 5:00 pm IST, Python in an Hour (ages 13–18)";
}

function CourseFinderPage({ setPage }) {
  const [ans, setAns] = useState({});
  const done = FINDER_QUESTIONS.every(q => ans[q.id]);
  const ranked = done ? rankCourses(ans) : [];
  return (
    <div className="bg-white" style={{ minHeight: "80vh" }}>
      <div className="finder-wrap">
        <Pill>Course finder</Pill>
        <h1 className="h1" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", marginBottom: "1rem" }}>Which course <em>fits?</em></h1>
        <p className="sub-text" style={{ maxWidth: "620px", marginBottom: "2.5rem" }}>Three quick questions about your child. You'll see the course that fits best, its fee and length, and a free session to try first.</p>
        {FINDER_QUESTIONS.map(q => (
          <div className="finder-q" key={q.id}>
            <div className="finder-q-title">{q.q}</div>
            <div className="finder-opts" role="group" aria-label={q.q}>
              {q.opts.map(([v, label]) => (
                <button key={v} type="button" aria-pressed={ans[q.id] === v} className={"finder-opt" + (ans[q.id] === v ? " on" : "")} onClick={() => setAns({ ...ans, [q.id]: v })}>{label}</button>
              ))}
            </div>
          </div>
        ))}
        {done && ranked.length > 0 && (
          <div className="finder-results" aria-live="polite">
            {ranked.slice(0, 2).map((c, i) => (
              <div className="course-card" key={c.id}>
                <span className="finder-tag">{i === 0 ? "Best fit" : "Also worth a look"}</span>
                <div className="course-icon">{c.icon}</div>
                <div className="course-name">{c.name}</div>
                <div className="course-desc">{c.desc}</div>
                <div className="course-meta">
                  <div className="meta-item"><strong>{c.duration}</strong><span>Duration</span></div>
                  <div className="meta-item"><strong>{c.fee}</strong><span>Fee</span></div>
                  <div className="meta-item"><strong>{c.age}</strong><span>Age</span></div>
                </div>
                {perClassLine(c) && <div className="course-perclass">{perClassLine(c)}</div>}
                <div className="course-outcome">🎯 {c.outcome}</div>
                {i === 0 && (
                  <div className="finder-actions">
                    <a className="btn-blue" href={`https://tally.so/r/gb5zXP?utm_source=course-finder&utm_medium=website&utm_campaign=${c.id}`}>Try a free session first</a>
                    <button className="btn-outline" onClick={() => setPage("Contact")}>Book a demo</button>
                  </div>
                )}
              </div>
            ))}
            <p className="finder-note">Free session for this age: {freeSessionFor(ans.age)}. This is a starting suggestion from our course pages; a mentor confirms the right fit at the free session or demo.</p>
          </div>
        )}
        {done && ranked.length === 0 && (
          <p className="finder-note">No course matches that age on our site yet. <PageLink to="Contact" setPage={setPage} className="finder-link">Tell us about your child</PageLink> and we'll suggest a path.</p>
        )}
      </div>
    </div>
  );
}

/* ─── FREE PUZZLES (printable) ──────────────────────────────── */
function RobotGrid() {
  const cells = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
    cells.push(<rect key={`${r}-${c}`} x={c * 40 + 1} y={r * 40 + 1} width="38" height="38" fill={r === 4 && c === 0 ? "#daeaf7" : "white"} stroke="#9ca3af" />);
  }
  return (
    <svg className="puzzle-grid-svg" viewBox="0 0 202 202" role="img" aria-label="A 5 by 5 grid. The robot starts in the bottom-left square, facing up.">
      {cells}
      <path d="M20 192 L20 170 M12 178 L20 170 L28 178" stroke="#0f4c81" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const PUZZLES = [
  { skill: "Pattern recognition", title: "1. What comes next?", body: <><p>Fill in the next two numbers.</p><div className="puzzle-code">3, 6, 12, 24, ___, ___</div></>,
    answer: "48 and 96. Each number is double the one before." },
  { skill: "Pattern recognition", title: "2. A trickier pattern", body: <><p>Find the next number, then explain the rule in one sentence.</p><div className="puzzle-code">2, 5, 10, 17, 26, ___</div></>,
    answer: "37. The gaps are 3, 5, 7, 9, so the next gap is 11. (Each number is also a square number plus one: 1+1, 4+1, 9+1, and so on.)" },
  { skill: "Algorithms", title: "3. Where does the robot stop?", body: <><p>The robot starts in the shaded bottom-left square, facing up. <strong>F</strong> moves it forward one square, <strong>L</strong> turns it left and <strong>R</strong> turns it right, without moving. Follow the program and mark where it stops.</p><RobotGrid /><div className="puzzle-code">F F R F F F L F</div></>,
    answer: "Fourth square from the left, fourth row from the bottom, facing up. After F F it is two squares up; R turns it right; F F F takes it three squares right; L turns it up again; the last F moves it one more square up." },
  { skill: "Debugging", title: "4. Find the bug", body: <><p>These instructions for making lemonade have one step in the wrong place. Which one, and where should it go?</p><ol><li>Pour the lemonade into a glass.</li><li>Squeeze two lemons into a jug.</li><li>Add water and sugar to the jug.</li><li>Stir until the sugar dissolves.</li></ol></>,
    answer: "Step 1 should be last: you can't pour the lemonade until it has been made." },
  { skill: "Loops", title: "5. What shape?", body: <><p>A turtle follows this program. What shape does it draw?</p><div className="puzzle-code">repeat 4 times:<br />&nbsp;&nbsp;move forward 3 steps<br />&nbsp;&nbsp;turn right 90 degrees</div><p>Bonus: what would you change to draw a triangle?</p></>,
    answer: "A square with sides of 3 steps. For a triangle: repeat 3 times and turn 120 degrees each time." },
  { skill: "Conditions", title: "6. What do you take?", body: <><p>Follow the rule exactly.</p><div className="puzzle-code">if it is raining: take an umbrella<br />otherwise, if it is sunny: take a cap<br />otherwise: take nothing</div><p>What do you take on a cloudy day with no rain?</p></>,
    answer: "Nothing. It isn't raining, and it isn't sunny, so only the last rule applies." },
  { skill: "Abstraction", title: "7. Only what matters", body: <><p>You are telling a new classmate how to walk from the school gate to the library. Tick the details they actually need.</p><ul><li>The walls in the corridor are yellow</li><li>Turn left after the canteen</li><li>There are 42 steps on the main staircase</li><li>The library is the second door on the right</li><li>The guard's name is Ramesh</li></ul></>,
    answer: "\"Turn left after the canteen\" and \"the library is the second door on the right\". The rest is true but doesn't help them get there; leaving it out is abstraction." },
  { skill: "Binary", title: "8. Secret numbers", body: <><p>Four cards have 8, 4, 2 and 1 dots. To show a number, you turn some cards face up and add their dots. Each card is either up (1) or down (0).</p><div className="puzzle-code">8 &nbsp;4 &nbsp;2 &nbsp;1<br />1 &nbsp;0 &nbsp;1 &nbsp;1 &nbsp;= ?</div><p>Which number is shown? Then work out how to show 6.</p></>,
    answer: "11, because 8 + 2 + 1 = 11. Six is 0 1 1 0 (4 + 2). This is how computers store numbers: in binary." },
];

function PuzzlesPage({ setPage }) {
  return (
    <div className="bg-bg" style={{ minHeight: "80vh" }}>
      <div className="finder-wrap">
        <Pill>Free printable puzzles</Pill>
        <h1 className="h1" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", marginBottom: "1rem" }}>Think like a <em>coder.</em></h1>
        <p className="sub-text" style={{ maxWidth: "640px" }}>Eight puzzles for ages 10–13 that practise the thinking behind coding: spotting patterns, writing exact steps, finding bugs, loops, conditions and binary. No computer needed. Answers are at the end.</p>
        <div className="no-print" style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap", marginTop: "1.5rem" }}>
          <button className="btn-blue" onClick={() => window.print()}>Print the puzzles</button>
          <PageLink to={guidePageKey("cbse-computational-thinking-ai-curriculum")} setPage={setPage} className="finder-link">Why this matters for CBSE Classes 3–8 →</PageLink>
        </div>
        <div className="puzzle-grid">
          {PUZZLES.map(pz => (
            <section className="puzzle" key={pz.title}>
              <div className="puzzle-skill">{pz.skill}</div>
              <h2 className="puzzle-title">{pz.title}</h2>
              {pz.body}
              <div className="puzzle-space" />
            </section>
          ))}
        </div>
        <section className="puzzle puzzle-answers" style={{ marginTop: "2rem" }}>
          <h2 className="puzzle-title">Answers</h2>
          <ol>{PUZZLES.map(pz => <li key={pz.title}><strong>{pz.title.replace(/^\d+\. /, "")}:</strong> {pz.answer}</li>)}</ol>
        </section>
        <div className="guide-cta no-print">
          <div>
            <div className="guide-cta-title">Enjoyed these? Try real code next.</div>
            <div className="guide-cta-sub">A free one-hour session online every weekend. Ages 10–14 on Saturday, 13–18 on Sunday.</div>
          </div>
          <PageLink to="FreeSession" setPage={setPage} className="btn-blue">See the sessions</PageLink>
        </div>
      </div>
    </div>
  );
}

/* ─── PARENT FAQ ─────────────────────────────────────────────── */
function FaqPage({ setPage }) {
  return (
    <div className="bg-white" style={{ minHeight: "80vh" }}>
      <div className="guide-head">
        <Pill>Questions parents ask</Pill>
        <h1 className="guide-title">Fees, timings, ages and free sessions</h1>
        <p className="sub-text" style={{ maxWidth: "620px" }}>Straight answers to the questions parents ask us most. Anything else, WhatsApp us on +91 99207 99534.</p>
      </div>
      <div className="guide-body">
        {FAQ.map(f => (
          <section key={f.q}>
            <h2>{f.q}</h2>
            <p>{richText(f.a)}</p>
          </section>
        ))}
        <div className="guide-cta">
          <div>
            <div className="guide-cta-title">Try a free coding session this weekend</div>
            <div className="guide-cta-sub">One hour, live online. Ages 10–14 on Saturday, 13–18 on Sunday.</div>
          </div>
          <PageLink to="FreeSession" setPage={setPage} className="btn-blue">See the sessions</PageLink>
        </div>
      </div>
    </div>
  );
}

/* ─── GUIDES ─────────────────────────────────────────────────── */
/* [label](url) links and **bold** inside guide text */
function richText(text) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0, m, i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1]) {
      const external = /^https?:/.test(m[2]);
      parts.push(<a key={i++} href={m[2]} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{m[1]}</a>);
    } else {
      parts.push(<strong key={i++}>{m[3]}</strong>);
    }
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function formatGuideDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}

function GuideBlock({ b }) {
  if (b.type === "h2") return <h2>{b.text}</h2>;
  if (b.type === "note") return <div className="guide-note">{richText(b.text)}</div>;
  if (b.type === "ul") return <ul>{b.items.map((it, i) => <li key={i}>{richText(it)}</li>)}</ul>;
  if (b.type === "table") {
    return (
      <div className="guide-table-wrap">
        <table className="guide-table">
          <thead><tr>{b.head.map(h => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{richText(c)}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  return <p>{richText(b.text)}</p>;
}

function GuidePage({ guide, setPage }) {
  return (
    <div className="bg-white">
      <div className="guide-head">
        <PageLink to="Guides" setPage={setPage} className="guide-back">← All guides</PageLink>
        <div style={{ height: "1rem" }} />
        <h1 className="guide-title">{guide.title}</h1>
        <div className="guide-meta">Code1o1 · {formatGuideDate(guide.updated)} · {guide.readMinutes} min read</div>
      </div>
      <article className="guide-body">
        {guide.blocks.map((b, i) => <GuideBlock key={i} b={b} />)}
        <div className="guide-cta">
          <div>
            <div className="guide-cta-title">Try a free coding session this weekend</div>
            <div className="guide-cta-sub">One hour, live online. Ages 10–14 on Saturday, 13–18 on Sunday.</div>
          </div>
          <PageLink to="FreeSession" setPage={setPage} className="btn-blue">See the sessions</PageLink>
        </div>
        <div className="guide-sources">
          <h2>Sources</h2>
          <ul>{guide.sources.map(src => <li key={src.url}><a href={src.url} target="_blank" rel="noopener">{src.label}</a></li>)}</ul>
        </div>
      </article>
    </div>
  );
}

function GuidesIndexPage({ setPage }) {
  return (
    <div className="bg-white" style={{ minHeight: "70vh" }}>
      <div className="guide-head" style={{ maxWidth: "1000px" }}>
        <Pill>Guides for parents</Pill>
        <h1 className="h1" style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)", marginBottom: "1rem" }}>Straight answers, <em>with sources.</em></h1>
        <p className="sub-text" style={{ maxWidth: "620px" }}>Plain-English guides for parents on coding, AI and school computer science in India, with sources for every fact.</p>
        <div className="guide-list">
          {GUIDES.map(g => (
            <PageLink key={g.slug} to={guidePageKey(g.slug)} setPage={setPage} className="guide-card">
              <div className="guide-card-title">{g.title}</div>
              <div className="guide-card-desc">{g.description}</div>
              <div className="guide-card-meta">{formatGuideDate(g.updated)} · {g.readMinutes} min read</div>
            </PageLink>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── HOME PAGE ──────────────────────────────────────────────── */
function HomePage({ setPage }) {
  return (
    <>
      {/* HERO */}
      <div className="hero-wrap">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-inner">
          {/* Left */}
          <div>
            <div className="fu d1">
              <Pill>Mumbai's Youth-Led Coding Academy · Ages 10–18</Pill>
            </div>
            <h1 className="h1 hero-h1 fu d2">
              Your kid will build<br /><em>real things.</em>
            </h1>
            <p className="hero-sub fu d3">
              Not drag-and-drop. Not templates. Actual code, actual projects, actual skills — taught by mentors who still remember being students.
            </p>
            <div className="hero-actions fu d4">
              <button className="btn-blue" onClick={() => setPage("Contact")}>Book Your Demo Now</button>
              <button className="btn-outline" onClick={() => setPage("Courses")}>See all courses</button>
            </div>
            <div className="hero-stats fu d5">
              {[["8+", "Courses"], ["≤ 6", "Per batch"], ["100%", "Project-based"], ["Free", "Demo session"]].map(([n, l]) => (
                <div key={l}>
                  <div className="stat-n">{n}</div>
                  <div className="stat-l">{l}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right card */}
          <div className="hero-card-col fu d3">
            <div className="hero-card">
              <div className="hero-card-badge">🔥 6 spots left</div>
              <div className="hero-card-head">
                <div className="hero-card-av">👦</div>
                <div>
                  <div className="hero-card-name">Rohan, Grade 9</div>
                  <div className="hero-card-sub">Enrolled this semester</div>
                </div>
              </div>
              {[{ icon: "🤖", name: "AI and ML", tag: "Intermediate" }, { icon: "🌐", name: "Web Dev", tag: "Beginner" }, { icon: "🐍", name: "Python Essentials", tag: "Beginner" }].map(c => (
                <div className="hero-card-row" key={c.name}>
                  <div className="hero-card-row-icon">{c.icon}</div>
                  <div>
                    <div className="hero-card-row-name">{c.name}</div>
                    <div className="hero-card-tag">{c.tag}</div>
                  </div>
                </div>
              ))}
              <div className="hero-card-quote">
                "He built his first game in week 3. We couldn't believe it."
                <div style={{ color: "var(--muted)", fontWeight: 400, fontSize: "0.76rem", marginTop: "4px" }}>— Priya, Parent</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* PROOF STRIP */}
      <div className="proof-strip">
        <div className="proof-inner">
          {[
 ["Real Coding", "From Day 1"],
 ["Live Classes", "No recordings"],
 ["Small Batches", "Max 6 students"],
 ["Project Showcase", "Every course ends with one"],
 ["Offline + Online", "Flexible learning"]
].map(([n, l]) => (
            <div className="proof-item" key={l}>
              <div className="proof-n">{n}</div>
              <div className="proof-l">{l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* WHAT STUDENTS BUILD */}
      <div className="bg-white">
        <div className="section">
          <Pill>What students actually build</Pill>
          <h2 className="h2">Real projects. <em>Real code.</em></h2>
          <p className="sub-text">Every course ends with a showcase project your student can show the world — not just their parents.</p>
          <div className="builds-grid">
            {[
              { e: "🎮", t: "Arcade Games", d: "Obstacle dodgers, number guessers, text adventures — with scoring, sound, and custom menus." },
              { e: "🌐", t: "Live Websites", d: "Multi-page responsive sites with HTML, CSS, JavaScript and Bootstrap. Portfolio-ready." },
              { e: "🤖", t: "AI and ML Models", d: "Predictive models, classifiers, clustering — trained on real data and presented at a showcase." },
              { e: "🐍", t: "Python Apps", d: "Scripts, data tools, task managers, story bots — programs that actually run and do things." },
              { e: "📊", t: "Financial Dashboards", d: "Stock analysis tools, strategy backtests, and market data visualizations using live APIs." },
              { e: "⚙️", t: "Software Systems", d: "OOP-designed apps in C++ — library managers, vehicle simulations, character-based games." },
            ].map(p => (
              <div className="build-card" key={p.t}>
                <div className="build-emoji">{p.e}</div>
                <div className="build-title">{p.t}</div>
                <div className="build-desc">{p.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* COURSES */}
      <div className="bg-bg">
        <div className="section">
          <Pill>Learning paths</Pill>
          <h2 className="h2">Find the right <em>course.</em></h2>
          <p className="sub-text">A clear roadmap from your first line of code to AI, finance, and beyond.</p>
          <div className="courses-grid">
            {COURSES.slice(0, 6).map(c => (
              <div className="course-card" key={c.id}>
                <span className={"course-level lv-" + c.level}>{c.levelLabel}</span>
                <div className="course-icon">{c.icon}</div>
                <div className="course-name">{c.name}</div>
                <div className="course-desc">{c.desc}</div>
                <div className="course-meta">
                  <div className="meta-item"><strong>{c.duration}</strong><span>Duration</span></div>
                  <div className="meta-item"><strong>{c.fee}</strong><span>Fee</span></div>
                  <div className="meta-item"><strong>{c.age}</strong><span>Age</span></div>
                </div>
                {perClassLine(c) && <div className="course-perclass">{perClassLine(c)}</div>}
                <button className="btn-course" onClick={() => setPage("Contact")}>Book Demo</button>
              </div>
            ))}
          </div>
          <div className="flex-center mt-3">
            <button className="btn-outline" onClick={() => setPage("Courses")}>View all 8 courses →</button>
          </div>
          <div className="flex-center" style={{ marginTop: "1rem" }}>
            <PageLink to="CourseFinder" setPage={setPage} className="finder-link">Not sure which one? Find the right course in three questions →</PageLink>
          </div>
        </div>
      </div>

      {/* WHY */}
      <div className="bg-blue">
        <div className="section">
          <Pill white>Why Code1o1</Pill>
          <h2 className="h2" style={{ color: "white" }}>Not just another coding class.</h2>
          <div className="why-grid">
            {[
              { i: "👾", t: "Youth-led mentors", d: "Your mentors are students themselves — relatable, energetic, and genuinely current. No corporate instructor energy." },
              { i: "🛠️", t: "Real code only", d: "We don't use drag-and-drop toys. Students write actual typed code from the very first session." },
              { i: "🎯", t: "Every lesson is a project", d: "Concepts are applied immediately. Every class, every week, something gets built." },
              { i: "👥", t: "Tiny batch sizes", d: "Max 6 students per batch. Real attention, real feedback, real learning." },
              { i: "🗺️", t: "A structured roadmap", d: "From Foundations to Python to Web Dev to AI/ML — a clear path that grows with your student." },
              { i: "🏠", t: "We come to you", d: "Offline classes right in your society or locality. Get 4 students together and we set up." },
            ].map(w => (
              <div className="why-card" key={w.t}>
                <div className="why-icon">{w.i}</div>
                <div className="why-title">{w.t}</div>
                <div className="why-desc">{w.d}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="bg-white">
        <div className="section">
          <Pill>How it works</Pill>
          <h2 className="h2">Three steps to <em>getting started.</em></h2>
          <div className="steps-grid">
            {[
              { n: 1, t: "Book a free demo", d: "Fill out the form and we'll schedule a no-obligation demo session — your student tries before they commit." },
              { n: 2, t: "Attend a session", d: "Experience a live class. See the teaching style, meet the mentor, decide if it clicks — zero pressure." },
              { n: 3, t: "Join your batch", d: "Pick your course, confirm your schedule, and we sort the rest. Offline near you or live online." },
            ].map((s, i) => (
              <div className="step-card" key={s.n}>
                <div className="step-badge">{s.n}</div>
                <div className="step-title">{s.t}</div>
                <div className="step-desc">{s.d}</div>
                {i < 2 && <div className="step-arrow">›</div>}
              </div>
            ))}
          </div>
          <div className="flex-center mt-3">
            <button className="btn-blue" style={{ fontSize: "1rem", padding: "0.95rem 2.5rem" }} onClick={() => setPage("Contact")}>
              Book Your Demo Now
            </button>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <div className="bg-bg">
        <div className="section">
          <Pill>What people say</Pill>
          <h2 className="h2">Results that <em>speak.</em></h2>
          <div className="testi-grid">
            {[
              { av: "👩", q: "My son was playing games all day. Six weeks into the Python course, he built his own game. The mentors are young and relatable — he actually looks forward to class.", nm: "Priya Mehta", rl: "Parent · Grade 8 student" },
              { av: "👦", q: "I joined Web Dev not knowing HTML. Now I have a live portfolio website. The projects are real and the mentors actually explain things in a way that makes sense.", nm: "Aryan Shah", rl: "Student · Age 16" },
              { av: "👨", q: "The small batch size is what makes the difference. My daughter gets attention every class. She finished the AI course with a complete ML project — I couldn't believe it.", nm: "Rohan Kapoor", rl: "Parent · Grade 10 student" },
            ].map(t => (
              <div className="testi-card" key={t.nm}>
                <div className="testi-av">{t.av}</div>
                <div className="testi-stars">★★★★★</div>
                <div className="testi-quote">{t.q}</div>
                <div className="testi-name">{t.nm}</div>
                <div className="testi-role">{t.rl}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* GUIDES FOR PARENTS */}
      <div className="bg-white">
        <div className="section">
          <Pill>Guides for parents</Pill>
          <h2 className="h2">Straight answers, <em>with sources.</em></h2>
          <div className="guide-list">
            {GUIDES.slice(0, 2).map(g => (
              <PageLink key={g.slug} to={guidePageKey(g.slug)} setPage={setPage} className="guide-card">
                <div className="guide-card-title">{g.title}</div>
                <div className="guide-card-desc">{g.description}</div>
              </PageLink>
            ))}
          </div>
          <div style={{ marginTop: "1.5rem" }}>
            <PageLink to="Guides" setPage={setPage} className="finder-link">All guides →</PageLink>
          </div>
        </div>
      </div>

      <CtaBanner title="Code the future. One line at a time." sub="Book a free, no-obligation demo. Your student writes their first real line of code — on us." setPage={setPage} />
    </>
  );
}

/* ─── COURSES PAGE ───────────────────────────────────────────── */
function CoursesPage({ setPage }) {
  return (
    <>
      <div className="bg-white border-bottom" style={{ paddingTop: "68px" }}>
        <div className="section" style={{ paddingTop: "4rem", paddingBottom: "3rem" }}>
          <Pill>All courses</Pill>
          <h1 className="h2" style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>Pick your <em>path.</em></h1>
          <p className="sub-text">Every course is project-based, small-batch, and taught by mentors who actually code. Online or right in your society.</p>
          <div style={{ marginTop: "1.25rem" }}>
            <PageLink to="CourseFinder" setPage={setPage} className="finder-link">Not sure which one? Find the right course in three questions →</PageLink>
          </div>
        </div>
      </div>
      <div className="bg-bg">
        <div className="section">
          <div className="courses-grid">
            {COURSES.map(c => (
              <div className="course-card" key={c.id}>
                <span className={"course-level lv-" + c.level}>{c.levelLabel}</span>
                <div className="course-icon">{c.icon}</div>
                <div className="course-name">{c.name}</div>
                <div className="course-desc">{c.desc}</div>
                <div className="course-meta">
                  <div className="meta-item"><strong>{c.duration}</strong><span>Duration</span></div>
                  <div className="meta-item"><strong>{c.fee}</strong><span>Fee</span></div>
                  <div className="meta-item"><strong>{c.age}</strong><span>Age</span></div>
                </div>
                {perClassLine(c) && <div className="course-perclass">{perClassLine(c)}</div>}
                <div className="course-outcome">🎯 {c.outcome}</div>
                <button className="btn-course" onClick={() => setPage("Contact")}>Book Your Demo Now</button>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "2.5rem", background: "var(--white)", borderRadius: "20px", padding: "2.5rem", boxShadow: "var(--shadow)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem" }}>
            <div>
              <Pill>Also available</Pill>
              <h2 style={{ fontSize: "1.3rem", fontWeight: 700, marginBottom: "0.5rem" }}>Personalised School CS Tuitions</h2>
              <p style={{ color: "var(--muted)", fontSize: "0.9rem", maxWidth: "480px", lineHeight: 1.7 }}>
                Boards: IGCSE, IB (MYP and DP), A-Levels, CBSE, ICSE. Customized to your school's syllabus and student's pace. Starting at ₹16,000.
              </p>
            </div>
            <button className="btn-blue" onClick={() => setPage("Contact")}>Get in Touch</button>
          </div>
        </div>
      </div>
      <CtaBanner title="Not sure which course?" sub="Book a free demo and we'll help you find the perfect fit for your student's level and goals." setPage={setPage} />
    </>
  );
}

/* ─── CAMP PAGE ──────────────────────────────────────────────── */
function CampPage({ setPage }) {
  return (
    <>
      <div className="bg-white" style={{ paddingTop: "68px" }}>
        <div className="camp-header">
          <Pill>Coding Camp</Pill>
          <h1 className="h1" style={{ maxWidth: "700px", marginBottom: "1.25rem" }}>
            One month.<br />Zero experience.<br /><em>Infinite possibilities.</em>
          </h1>
          <p className="sub-text" style={{ maxWidth: "540px", marginBottom: "2rem" }}>
            A 4-week intensive bootcamp for complete beginners. From Scratch games to Python programs — students leave with real projects, real code, and real confidence.
          </p>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center", flexWrap: "wrap" }}>
            <button className="btn-blue" onClick={() => setPage("Contact")}>Book Your Demo Now</button>
            {["1 Month", "Beginner Friendly", "Final Showcase", "Ages 10–18"].map(b => (
              <span key={b} style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--blue)", background: "var(--blue-lt)", padding: "0.35rem 0.9rem", borderRadius: "999px", border: "1px solid rgba(15,76,129,0.15)" }}>{b}</span>
            ))}
          </div>
        </div>

        <div className="bg-bg border-top">
          <div className="section">
            <Pill>What is covered</Pill>
            <h2 className="h2">Four weeks, <em>four skills.</em></h2>
            <div className="camp-feats">
              {[
                { e: "🎮", t: "Scratch Games", d: "Animations, interactive stories, and a full Obstacle Dodger arcade game with scoring, sound, and screens." },
                { e: "🌐", t: "Your First Website", d: "Write real HTML and CSS. Build a personal page you can actually put online and share." },
                { e: "🐍", t: "Python Basics", d: "Transition from Scratch to real typed code. Quiz Master, Story Bot, and a mini game collection." },
                { e: "🤖", t: "AI Introduction", d: "Get a taste of what AI actually is and build your first simple AI-powered program." },
              ].map(f => (
                <div className="camp-feat" key={f.t}>
                  <div className="camp-feat-icon">{f.e}</div>
                  <div className="camp-feat-title">{f.t}</div>
                  <div className="camp-feat-desc">{f.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white border-top">
          <div className="section">
            <Pill>The journey</Pill>
            <h2 className="h2">Week by <em>week.</em></h2>
            <div className="camp-weeks">
              {[
                { wks: "Weeks 1–2", t: "The Scratch Logic Bootcamp", items: ["Core programming logic through Scratch", "Build animations and interactive stories", "Create an Obstacle Dodger arcade game", "Add scoring, sound effects and game screens"] },
                { wks: "Weeks 3–4", t: "The Python Text Adventure", items: ["Transition from Scratch to real Python", "Learn to write typed code with confidence", "Build Quiz Master and Mad Libs Story Bot", "Capstone: Mini Game Collection with custom menu"] },
              ].map(w => (
                <div className="camp-week-card" key={w.wks}>
                  <div className="cw-pill">{w.wks}</div>
                  <h3>{w.t}</h3>
                  <ul>{w.items.map(i => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <CtaBanner title="Your student's journey starts here." sub="Book a free demo and let your child write their very first lines of code — with us." setPage={setPage} />
    </>
  );
}

/* ─── ABOUT PAGE ─────────────────────────────────────────────── */
function AboutPage({ setPage }) {
  return (
    <>
      <div className="bg-white" style={{ paddingTop: "68px" }}>
        <div className="about-header">
          <Pill>About Code1o1</Pill>
          <h1 className="h1" style={{ maxWidth: "680px", marginBottom: "1.25rem" }}>
            We don't just teach coding.<br /><em>We teach thinking.</em>
          </h1>
          <p className="sub-text" style={{ maxWidth: "560px" }}>
            Code1o1 is a youth-led coding academy based in Mumbai, India. We believe the best way to learn to code is from someone who just did it themselves — relatable, current, and genuinely excited about tech.
          </p>
        </div>

        <div className="bg-bg border-top">
          <div className="section">
            <div className="about-split">
              <div>
                <Pill>Our mission</Pill>
                <h2 className="h2">Real skills. <em>Early start.</em></h2>
                <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  Most coding classes for kids either teach drag-and-drop tools that aren't really coding, or dump theory on students who lose interest fast. We do neither.
                </p>
                <p style={{ color: "var(--muted)", lineHeight: 1.8, marginBottom: "1.25rem", fontSize: "0.95rem" }}>
                  At Code1o1, students write real typed code from day one. They build real projects. They debug, they fail, they figure it out — and they walk away with skills that actually transfer.
                </p>
                <p style={{ color: "var(--muted)", lineHeight: 1.8, fontSize: "0.95rem" }}>
                  Our philosophy: <strong style={{ color: "var(--ink)" }}>teach thinking, not memorization.</strong> Syntax can be Googled. Problem-solving cannot.
                </p>
              </div>
              <div className="about-nums">
                {[["10–18", "Age range"], ["≤ 6", "Per batch"], ["8+", "Courses"], ["Mumbai", "Home base"]].map(([n, l]) => (
                  <div className="about-num-card" key={l}>
                    <div className="about-num-n">{n}</div>
                    <div className="about-num-l">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border-top">
          <div className="section">
            <Pill>The founders</Pill>
            <h2 className="h2">Meet the people <em>behind it.</em></h2>
            <p className="sub-text">
              Code1o1 was founded by two young coders who wanted to give younger students the mentorship they wished they had.
            </p>
            <div className="founders-grid">
              {[
                { init: "AV", name: "Aditya Vaishnav", role: "Co-Founder", bio: "A passionate educator who makes learning clear, practical, and inspiring. Aditya helps students build both technical knowledge and genuine confidence in their abilities.", ph: "+91 99207 99534", tel: "+919920799534" },
                { init: "ST", name: "Shubham Tanna", role: "Co-Founder", bio: "A Computer Science student and passionate mentor who makes coding fun and purposeful. Shubham helps students build real skills through hands-on projects and structured problem-solving.", ph: "+91 99874 15701", tel: "+919987415701" },
              ].map(f => (
                <div className="founder-card" key={f.name}>
                  <div className="founder-av">{f.init}</div>
                  <div className="founder-name">{f.name}</div>
                  <div className="founder-role">{f.role}</div>
                  <div className="founder-bio">{f.bio}</div>
                  <div className="founder-ph">📞 <a href={"tel:" + f.tel}>{f.ph}</a></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <CtaBanner title="Ready to get started?" sub="Book a free demo and meet the mentors. No obligation, no pressure — just good coding." setPage={setPage} />
    </>
  );
}

/* ─── CONTACT PAGE ───────────────────────────────────────────── */
function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", grade: "", course: "", mode: "" });
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  // When the details could not be saved, the parent finishes by pressing Send in WhatsApp.
  const [waLink, setWaLink] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit() {
    if (!form.name || !form.phone || sending) return;
    setSending(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, page: window.location.pathname }),
      });
      if (res.ok) {
        setSent(true);
        return;
      }
    } catch {
      // network or server problem: fall through to WhatsApp so the request is not lost
    }
    // Fallback: open WhatsApp with the details filled in, so the parent can send them directly.
    const lines = [
      "Hi Code1o1, I'd like to book a free demo.",
      `Name: ${form.name}`,
      `WhatsApp: ${form.phone}`,
      form.grade && `Grade: ${form.grade}`,
      form.course && `Course: ${form.course}`,
      form.mode && `Mode: ${form.mode}`,
    ].filter(Boolean);
    const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWaLink(link);
    setSending(false);
    window.location.assign(link);
  }

  return (
    <div className="contact-page">
      <div className="contact-grid">
        {/* FORM */}
        <div className="form-box">
          <Pill>Book a demo</Pill>
          <h2 style={{ fontFamily: "'Poppins', sans-serif", fontSize: "clamp(1.8rem,3vw,2.3rem)", fontWeight: 800, letterSpacing: "-0.02em", marginBottom: "0.5rem", lineHeight: 1.2, color: "var(--ink)" }}>
            Let's get <span style={{ color: "var(--blue)" }}>started.</span>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: "0.9rem", marginBottom: "2rem", lineHeight: 1.7 }}>
            We will reach out within 24 hours to book your free, no-obligation demo session.
          </p>

          {waLink && !sent ? (
            <div className="success-box">
              <div className="success-emoji">💬</div>
              <div className="success-title">One last step</div>
              <div className="success-sub">
                WhatsApp should have opened with your details. Press <strong style={{ color: "var(--blue)" }}>Send</strong> there so we receive your request; we reply within 24 hours.
              </div>
              <a className="wa-btn" href={waLink} target="_blank" rel="noreferrer" style={{ marginTop: "1.25rem" }}>
                <span style={{ fontSize: "1.2rem" }}>💬</span> Open WhatsApp again
              </a>
              <div className="success-sub" style={{ marginTop: "1rem", fontSize: "0.82rem" }}>
                Prefer a call? <a href="tel:+919920799534" style={{ color: "var(--blue)", fontWeight: 600 }}>+91 99207 99534</a>
              </div>
            </div>
          ) : sent ? (
            <div className="success-box">
              <div className="success-emoji">🚀</div>
              <div className="success-title">You are on the list!</div>
              <div className="success-sub">
                We will reach out to <strong style={{ color: "var(--blue)" }}>{form.name}</strong> at{" "}
                <strong style={{ color: "var(--blue)" }}>{form.phone}</strong> within 24 hours to book your free demo session.
              </div>
            </div>
          ) : (
            <>
              <div className="form-group">
                <label className="form-label" htmlFor="lead-name">Name *</label>
                <input className="form-input" id="lead-name" name="name" placeholder="e.g. Priya Sharma" value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="lead-phone">WhatsApp Number *</label>
                <input className="form-input" id="lead-phone" name="phone" placeholder="+91 98765 43210" value={form.phone} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="lead-grade">Student Grade</label>
                <select className="form-select" id="lead-grade" name="grade" value={form.grade} onChange={handleChange}>
                  <option value="">Select grade</option>
                  {["Grade 4", "Grade 5", "Grade 6", "Grade 7", "Grade 8", "Grade 9", "Grade 10", "Grade 11", "Grade 12", "College"].map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="lead-course">Course of Interest</label>
                <select className="form-select" id="lead-course" name="course" value={form.course} onChange={handleChange}>
                  <option value="">Select a course</option>
                  {COURSES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                  <option value="not-sure">Not sure yet</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="lead-mode">Preferred Mode</label>
                <select className="form-select" id="lead-mode" name="mode" value={form.mode} onChange={handleChange}>
                  <option value="">Select mode</option>
                  <option value="offline">Offline (Society / Locality)</option>
                  <option value="online">Online (Live Interactive)</option>
                  <option value="either">Either works</option>
                </select>
              </div>
              <button className="btn-blue" style={{ width: "100%", fontSize: "1rem", padding: "0.95rem", borderRadius: "999px" }} onClick={handleSubmit}>
                Book Your Demo Now
              </button>
              <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginTop: "0.75rem", textAlign: "center" }}>
                Free and no-obligation. We will get back within 24 hours.
              </p>
            </>
          )}
        </div>

        {/* ASIDE */}
        <div className="contact-aside">
          <h2>Get in touch <span style={{ color: "var(--blue)" }}>directly.</span></h2>
          <p>Prefer to call or WhatsApp? Reach our founders directly — no automated systems, no waiting.</p>

          {[
            { icon: "👤", label: "Aditya Vaishnav", val: "+91 99207 99534", href: "tel:+919920799534" },
            { icon: "👤", label: "Shubham Tanna", val: "+91 99874 15701", href: "tel:+919987415701" },
            { icon: "✉️", label: "Email", val: "contact@code1o1.com", href: "mailto:contact@code1o1.com" },
            { icon: "📍", label: "Address", val: "B-52, Veera Desai Industrial Estate, Andheri West, Mumbai", href: null },
          ].map(d => (
            <div className="c-detail" key={d.label}>
              <div className="c-detail-icon">{d.icon}</div>
              <div>
                <span className="c-detail-label">{d.label}</span>
                <div className="c-detail-val">
                  {d.href ? <a href={d.href}>{d.val}</a> : <span style={{ color: "var(--muted)" }}>{d.val}</span>}
                </div>
              </div>
            </div>
          ))}

          <a className="wa-btn" href="https://wa.me/919920799534" target="_blank" rel="noreferrer">
            <span style={{ fontSize: "1.2rem" }}>💬</span> WhatsApp Us Now
          </a>

          <div className="info-box">
            <div className="info-box-title">Classes available</div>
            {[
              ["🏠", "Offline", "In your society or locality (min. 4 students)"],
              ["💻", "Online", "Live interactive sessions from home"],
              ["🗓️", "Flexible", "Weekend and weekday batches available"],
            ].map(([e, t, d]) => (
              <div className="info-row" key={t}>
                <span>{e}</span>
                <span><strong>{t}</strong> — {d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── APP ROOT ───────────────────────────────────────────────── */
export default function App({ initialPage = "Home" }) {
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    const styleId = "c101-styles";
    if (!document.getElementById(styleId)) {
      const el = document.createElement("style");
      el.id = styleId;
      el.textContent = css;
      document.head.appendChild(el);
    }
    return () => {
      const el = document.getElementById(styleId);
      if (el) el.remove();
    };
  }, []);

  useEffect(() => {
    function onPopState() {
      const p = pageFromPath(window.location.pathname);
      setPage(p);
      applyPageHead(p);
    }
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function navigate(p) {
    setPage(p);
    const path = PAGE_PATHS[p] || "/";
    if (window.location.pathname !== path) window.history.pushState({}, "", path);
    applyPageHead(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      <Navbar page={page} setPage={navigate} />
      {page === "Home"    && <HomePage    setPage={navigate} />}
      {page === "Courses" && <CoursesPage setPage={navigate} />}
      {page === "Camp"    && <CampPage    setPage={navigate} />}
      {page === "About"   && <AboutPage   setPage={navigate} />}
      {page === "Contact" && <ContactPage />}
      {page === "FreeSession" && <FreeSessionPage />}
      {page === "Guides" && <GuidesIndexPage setPage={navigate} />}
      {page === "CourseFinder" && <CourseFinderPage setPage={navigate} />}
      {page === "Puzzles" && <PuzzlesPage setPage={navigate} />}
      {page === "FAQ" && <FaqPage setPage={navigate} />}
      {guideFromKey(page) && <GuidePage guide={guideFromKey(page)} setPage={navigate} />}
      <Footer setPage={navigate} />
      {page !== "Contact" && <WhatsAppFloat />}
      <Analytics />
      <SpeedInsights />
    </div>
  );
}
