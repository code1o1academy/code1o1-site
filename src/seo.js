// Page addresses, <head> tags and machine-readable files for search engines and AI assistants.
// Every title and description below reuses wording that already appears on the page it describes.

import { GUIDES, guidePageKey } from "./guides.js";
import { FAQ } from "./faq.js";

export const SITE_URL = "https://www.code1o1.com";

export const PAGE_PATHS = {
  Home: "/", Courses: "/courses", Camp: "/camp", About: "/about", Contact: "/contact", FreeSession: "/free-session",
  Guides: "/guides", CourseFinder: "/course-finder", Puzzles: "/puzzles", FAQ: "/faq",
  ...Object.fromEntries(GUIDES.map(g => [guidePageKey(g.slug), "/guides/" + g.slug])),
};

/* Link text for pages whose key is not a plain word */
export const PAGE_LABELS = {
  FreeSession: "Free Session",
  CourseFinder: "Course Finder",
  Puzzles: "Free Puzzles",
  FAQ: "Parent FAQ",
  ...Object.fromEntries(GUIDES.map(g => [guidePageKey(g.slug), g.navTitle])),
};
export const pageLabel = page => PAGE_LABELS[page] || page;

export function pageFromPath(pathname) {
  const clean = (pathname || "/").replace(/\/+$/, "") || "/";
  return Object.keys(PAGE_PATHS).find(k => PAGE_PATHS[k] === clean) || "Home";
}

export const PAGE_META = {
  Home: {
    title: "Code1o1 | Mumbai's Youth-Led Coding Academy · Ages 10–18",
    description: "Not drag-and-drop. Not templates. Actual code, actual projects, actual skills — taught by mentors who still remember being students.",
  },
  Courses: {
    title: "All courses — Pick your path | Code1o1",
    description: "Every course is project-based, small-batch, and taught by mentors who actually code. Online or right in your society.",
  },
  Camp: {
    title: "Coding Camp — One month. Zero experience. Infinite possibilities. | Code1o1",
    description: "A 4-week intensive bootcamp for complete beginners. From Scratch games to Python programs — students leave with real projects, real code, and real confidence.",
  },
  About: {
    title: "About Code1o1 — We don't just teach coding. We teach thinking.",
    description: "Code1o1 is a youth-led coding academy based in Mumbai, India. We believe the best way to learn to code is from someone who just did it themselves — relatable, current, and genuinely excited about tech.",
  },
  Contact: {
    title: "Book a demo | Code1o1",
    description: "We will reach out within 24 hours to book your free, no-obligation demo session.",
  },
  FreeSession: {
    title: "Free weekend coding session for kids, live online | Code1o1",
    description: "Every weekend, a Code1o1 mentor runs a free one-hour coding session online. Ages 10–14 build an arcade game on Saturday; ages 13–18 build a Python chatbot on Sunday.",
  },
  CourseFinder: {
    title: "Which coding course fits my child? A three-question course finder | Code1o1",
    description: "Answer three questions about your child's age, experience and interests to see which Code1o1 course fits best, with fees, duration and a free session to try.",
  },
  FAQ: {
    title: "Questions parents ask: fees, timings, ages and free sessions | Code1o1",
    description: "Straight answers for parents: what Code1o1's courses cost, how often classes run, which ages we teach, how to pay, and how to try a free session first.",
  },
  Puzzles: {
    title: "Free computational thinking puzzles for ages 10–13 (printable) | Code1o1",
    description: "Eight free, printable puzzles that practise the thinking behind coding: patterns, algorithms, debugging, loops and binary. Answers at the end. For ages 10–13.",
  },
  Guides: {
    title: "Guides for parents: coding, AI and school computer science | Code1o1",
    description: "Plain-English guides for parents on coding, AI and school computer science in India, with sources for every fact.",
  },
  ...Object.fromEntries(GUIDES.map(g => [guidePageKey(g.slug), { title: `${g.title} | Code1o1`, description: g.description }])),
};

const ORG_DESCRIPTION = "Mumbai's youth-led coding academy for students aged 10–18. Real code. Real projects. Real skills.";

function pageUrl(page) {
  const path = PAGE_PATHS[page] || "/";
  return SITE_URL + (path === "/" ? "/" : path);
}

/* Browser: keep the tab title and meta tags in step with in-page navigation. */
export function applyPageHead(page) {
  if (typeof document === "undefined") return;
  const meta = PAGE_META[page] || PAGE_META.Home;
  document.title = meta.title;
  const set = (selector, attr, value) => {
    const el = document.head.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  };
  set('meta[name="description"]', "content", meta.description);
  set('link[rel="canonical"]', "href", pageUrl(page));
  set('meta[property="og:title"]', "content", meta.title);
  set('meta[property="og:description"]', "content", meta.description);
  set('meta[property="og:url"]', "content", pageUrl(page));
}

/* Build time: everything below is used by scripts/prerender.mjs. */

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function feeNumber(fee) {
  const digits = String(fee).replace(/[^0-9]/g, "");
  return digits ? Number(digits) : null;
}

function ageRange(age) {
  const nums = String(age).match(/\d+/g) || [];
  if (nums.length >= 2) return `${nums[0]}-${nums[1]}`;
  if (nums.length === 1) return `${nums[0]}-`;
  return null;
}

function organization() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": SITE_URL + "/#organization",
    name: "Code1o1",
    url: SITE_URL + "/",
    logo: SITE_URL + "/logo.png",
    description: ORG_DESCRIPTION,
    email: "contact@code1o1.com",
    telephone: "+91 99207 99534",
    address: {
      "@type": "PostalAddress",
      streetAddress: "B-52, Veera Desai Industrial Estate",
      addressLocality: "Andheri West, Mumbai",
      addressCountry: "IN",
    },
  };
}

function courseList(courses) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((c, i) => {
      const course = {
        "@type": "Course",
        name: c.name,
        description: c.desc,
        provider: { "@id": SITE_URL + "/#organization" },
        educationalLevel: c.levelLabel,
      };
      const age = ageRange(c.age);
      if (age) course.typicalAgeRange = age;
      const price = feeNumber(c.fee);
      if (price) course.offers = { "@type": "Offer", price, priceCurrency: "INR", category: "Paid" };
      return { "@type": "ListItem", position: i + 1, item: course };
    }),
  };
}

/* 1200 × 630 link-preview images (WhatsApp, LinkedIn, X) */
const OG_IMAGES = { FreeSession: "/og-free-session.jpg" };
function ogImage(page) {
  return OG_IMAGES[page] || "/og-default.jpg";
}

/* The free weekend sessions as schema.org Events: the next eight Saturdays and Sundays after the build date (IST). */
const FREE_SESSIONS_LD = [
  { weekday: 6, hour: 11, name: "First Game in 60: free online coding session for kids aged 10–14", ages: "10-14",
    description: "A free one-hour live online session. Children aged 10–14 build a simple arcade game with a Code1o1 mentor." },
  { weekday: 0, hour: 17, name: "Python in an Hour: free online coding session for teens aged 13–18", ages: "13-18",
    description: "A free one-hour live online session. Teens aged 13–18 write real Python and build a simple chatbot with a Code1o1 mentor." },
];

function istDate(d) {
  const ist = new Date(d.getTime() + 5.5 * 3600 * 1000);
  return { y: ist.getUTCFullYear(), m: ist.getUTCMonth(), day: ist.getUTCDate(), weekday: ist.getUTCDay() };
}

function sessionEvents(now, weeks = 8) {
  const pad = n => String(n).padStart(2, "0");
  const today = istDate(now);
  const events = [];
  for (const s of FREE_SESSIONS_LD) {
    let offset = (s.weekday - today.weekday + 7) % 7 || 7;
    for (let w = 0; w < weeks; w++, offset += 7) {
      const d = new Date(Date.UTC(today.y, today.m, today.day + offset));
      const date = `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}`;
      events.push({
        "@context": "https://schema.org",
        "@type": "Event",
        name: s.name,
        description: s.description,
        startDate: `${date}T${pad(s.hour)}:00:00+05:30`,
        endDate: `${date}T${pad(s.hour + 1)}:00:00+05:30`,
        eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "VirtualLocation", url: pageUrl("FreeSession") },
        image: SITE_URL + "/og-free-session.jpg",
        isAccessibleForFree: true,
        typicalAgeRange: s.ages,
        offers: { "@type": "Offer", price: 0, priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl("FreeSession") },
        organizer: { "@type": "Organization", name: "Code1o1", url: SITE_URL + "/" },
      });
    }
  }
  return events.sort((a, b) => a.startDate.localeCompare(b.startDate));
}

const stripLinks = text => text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

function faqLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: stripLinks(f.a) } })),
  };
}

function articleLd(guide) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    datePublished: guide.published,
    dateModified: guide.updated,
    author: { "@type": "Organization", name: "Code1o1", url: SITE_URL + "/" },
    publisher: { "@id": SITE_URL + "/#organization" },
    mainEntityOfPage: pageUrl(guidePageKey(guide.slug)),
    image: SITE_URL + "/og-default.jpg",
    citation: guide.sources.map(src => src.url),
  };
}

/* Home › Guides › this guide, so search results can show where the page sits on the site. */
function guideBreadcrumbLd(guide) {
  const trail = [["Home", pageUrl("Home")], [pageLabel("Guides"), pageUrl("Guides")], [guide.title, pageUrl(guidePageKey(guide.slug))]];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  };
}

export function headTags(page, courses) {
  const meta = PAGE_META[page] || PAGE_META.Home;
  const url = pageUrl(page);
  const blocks = [organization()];
  if (page === "Courses" || page === "Home") blocks.push(courseList(courses));
  if (page === "FreeSession") blocks.push(...sessionEvents(new Date()));
  const guide = GUIDES.find(g => guidePageKey(g.slug) === page);
  if (guide) blocks.push(articleLd(guide), guideBreadcrumbLd(guide));
  if (page === "FAQ") blocks.push(faqLd());
  const jsonLd = blocks
    .map(b => `<script type="application/ld+json">${JSON.stringify(b).replace(/</g, "\\u003c")}</script>`)
    .join("\n    ");
  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Code1o1" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${SITE_URL}${ogImage(page)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    jsonLd,
  ].join("\n    ");
}

export function sitemapXml(isoDate) {
  const urls = Object.keys(PAGE_PATHS)
    .map(p => `  <url><loc>${pageUrl(p)}</loc><lastmod>${isoDate}</lastmod></url>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

export function llmsTxt(courses) {
  const courseLines = courses
    .map(c => `- ${c.name} (${c.levelLabel}; ${c.duration}; fee ${c.fee}; ages ${c.age}): ${c.desc} Outcome: ${c.outcome}.`)
    .join("\n");
  const pageLines = Object.keys(PAGE_PATHS).filter(p => !p.startsWith("Guide:"))
    .map(p => `- [${pageLabel(p)}](${pageUrl(p)}): ${PAGE_META[p].description}`)
    .join("\n");
  const guideLines = GUIDES
    .map(g => `- [${g.title}](${pageUrl(guidePageKey(g.slug))}): ${g.description}`)
    .join("\n");
  return `# Code1o1

> ${ORG_DESCRIPTION}

## Pages

${pageLines}

## Guides for parents

${guideLines}

## Courses

${courseLines}

## Contact

- Email: contact@code1o1.com
- Aditya Vaishnav: +91 99207 99534
- Shubham Tanna: +91 99874 15701
- WhatsApp: https://wa.me/919920799534
- Free demo session: ${pageUrl("Contact")}
- Free weekend coding session: ${pageUrl("FreeSession")}
`;
}
