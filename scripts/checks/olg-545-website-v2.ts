// OLG-545 acceptance check for the v2 website. Run with
//   npx tsx scripts/checks/olg-545-website-v2.ts
//
// Christina, Dec 17. The v2 design built into the site. This reads the
// source. What a browser shows (fonts on the glyphs, colours, spacing at
// six widths, every control) is measured on a running build and recorded
// on the pull request.

import fs from "node:fs";
import path from "node:path";
import { ARCHETYPES } from "../../lib/archetypes";
import { INVESTORS } from "../../lib/investors";
import { DNA_DEMO, GALLERY, GUIDE_QUESTIONS, HISTORY } from "../../lib/guide";
import { faqsList } from "../../lib/faqs";
import { FEATURED } from "../../lib/featuredInvestors";
import { PUBLIC_PAGES } from "../../lib/publicPages";
import { SOCIAL_LINKS } from "../../lib/socialLinks";
import { JOIN_LABEL, JOIN_URL, SIGNIN_URL, SITE_URL } from "../../lib/site";
import sitemap from "../../app/sitemap";
import robots from "../../app/robots";

const root = path.resolve(__dirname, "../..");
const read = (p: string) => fs.readFileSync(path.join(root, p), "utf8");
const bare = (s: string) => s.replace(/\{\/\*[\s\S]*?\*\/\}/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|\s)\/\/[^\n]*/gm, "$1");

let failed = 0;
const ok = (name: string, pass: boolean, detail: unknown = "") => {
  if (!pass) failed++;
  console.log(pass ? "PASS" : "FAIL", name, pass ? "" : JSON.stringify(detail).slice(0, 400));
};

const home = bare(read("components/v2/HomePage.tsx"));
const guide = bare(read("components/v2/GuidePage.tsx"));
const enhance = bare(read("components/v2/enhance.ts"));
const css = read("app/v2.css");
const homePage = read("app/page.tsx");
const guidePage = read("app/financial-astrology/page.tsx");
const layout = read("app/layout.tsx");

// ---------- the fifteen, exactly as locked in the brand system
const LOCKED: Record<string, [string, string]> = {
  "Volatility Warden": ["Calmest when the market is bleeding.", "#45A79E"],
  "Momentum Navigator": ["Knows exactly when to leave the party.", "#D97F2E"],
  "Pattern Sentinel": ["No setup, no trade. No exceptions.", "#3A72FF"],
  "Contrarian Intuit": ["Gets nervous when everyone agrees.", "#E23C9E"],
  "Rhythm Steward": ["Patience is the whole position.", "#D96438"],
  "Steady Cultivator": ["Buys it once, holds it for years.", "#F2A93C"],
  "Breakout Hunter": ["Lives for the moment it rips.", "#F03D3D"],
  "Risk Alchemist": ["Loses small on purpose, wins big by design.", "#FB6B25"],
  "Trend Tactician": ["Feels the turn before the chart does.", "#24B6F5"],
  "Position Architect": ["Never bets it all on one trade.", "#7C9BD1"],
  "Sentiment Analyst": ["Trades on everyone else's emotions.", "#2AA6B5"],
  "Timing Purist": ["Would rather miss the trade than enter it wrong.", "#2E9CD6"],
  "Calibrated Maverick": ["Crazy thesis, cold execution.", "#510011"],
  "Reserved Operator": ["Quiet for months, then all in.", "#2EE6A8"],
  "Intuitive Visionary": ["Looks wrong, until the chart catches up.", "#9957FF"],
};
ok("fifteen archetype readings, no more and no fewer", ARCHETYPES.length === 15 && new Set(ARCHETYPES.map((a) => a.name)).size === 15);
const off = ARCHETYPES.filter((a) => !LOCKED[a.name] || LOCKED[a.name][0] !== a.tagline || LOCKED[a.name][1] !== a.color).map((a) => a.name);
ok("every name, tagline and accent is the locked one", off.length === 0, off);
ok("Calibrated Maverick carries its line colour, and only it has one", ARCHETYPES.filter((a) => a.line).map((a) => `${a.name} ${a.line}`).join() === "Calibrated Maverick #E0446A");
ok("every archetype has its texture file", ARCHETYPES.every((a) => fs.existsSync(path.join(root, "public/v2/archetypes", `${a.slug}.webp`))));
ok("all fifteen are written on the page by the server, on the wheel, in the list and as readings", (home.match(/ARCHETYPES\.map\(/g) ?? []).length === 4 && /data-reading=\{i\}/.test(home) && /\{a\.summary\}/.test(home) && /\{a\.shadow\}/.test(home));
// Round 2, Dec 17. The inline pause icon and the divider are gone. The wheel keeps its arrows, the list, swipe and the keyboard, and the one motion control is text in the footer.
ok("the wheel can be stepped, swiped, browsed and driven from the keyboard", ["car-prev", "car-next", "data-browse"].every((c) => home.includes(c)) && /aria-roledescription="carousel"/.test(home) && /touchstart|pointerdown/.test(enhance) && /ArrowRight: index \+ 1/.test(enhance));
ok("no inline pause control and no divider beside the wheel controls", !/auto-toggle/.test(home + enhance + css) && !/className="(stop|go)"/.test(home));
ok("one text motion control sits in the footer and remembers the choice", /<footer[\s\S]*className="motion-setting"[\s\S]*Reduce motion[\s\S]*<\/footer>/.test(home) && /"Enable motion" : "Reduce motion"/.test(enhance) && /ology-motion/.test(enhance) && !/<svg|<Icon/.test(home.slice(home.indexOf('className="motion-setting"'), home.indexOf("Reduce motion"))));
ok("the wheel rests while a hand is on it, then goes on", /held = win\.setTimeout/.test(enhance) && /manual \|\| held > 0 \|\| hovering/.test(enhance));
ok("no sample or example wording is left, in labels, accessible names or the script", !/Sample archetype|View example|Sample data|sample archetypes|example readings|Investor example|Read the \$\{[^}]+\} example/i.test(home + enhance));
ok("reduced motion stops the wheel and removes the motion control", /prefers-reduced-motion: reduce/.test(enhance) && /auto\.hidden = still\.matches/.test(enhance) && /@media\(prefers-reduced-motion:reduce\)\{\s*\*,\*:before,\*:after\{[^}]*animation:none!important/.test(css));
ok("no copy or save action anywhere on the two pages", !/clipboard|navigator\.share|\bSave\b|\bCopy\b|download=/.test(home + guide + enhance));

// ---------- Trade DNA, the fixed order
ok("Trade DNA runs Risk, Pressure, Conviction, Discipline, Horizon", DNA_DEMO.readings.map((r) => r.dimension).join() === "Risk,Pressure,Conviction,Discipline,Horizon");
ok("the home page names the five in the same order", /Risk, Pressure, Conviction, Discipline and Horizon/.test(faqsList.map((f) => f.answer).join(" ")));

// ---------- Inside Ology
ok("five product views, in order", ["Observatory", "Trade DNA", "Weekly climate", "Daily Insight", "Journal"].every((n, i, all) => home.indexOf(`name: "${n}"`) > -1 && (i === 0 || home.indexOf(`name: "${n}"`) > home.indexOf(`name: "${all[i - 1]}"`))));
// Round 2, Dec 17. One crop per view per layout, captured from the live beta in the demonstration account.
// The page and the enlarged view show the same file. No longer view exists anywhere in public/.
const crops = [...home.matchAll(/`\$\{PRODUCT\}\/([\w-]+\.png)`/g)].map((m) => m[1]);
const productDir = path.join(root, "public/v2/product");
ok("ten crops, a desktop and a phone layout for each of the five views", crops.length === 10 && ["observatory", "trade-dna", "weekly-climate", "daily-insight", "journal"].every((v) => crops.includes(`${v}-desktop.png`) && crops.includes(`${v}-phone.png`)), crops);
ok("the ten crops are the only product pictures in public", fs.readdirSync(productDir).sort().join() === [...crops].sort().join() && !fs.existsSync(path.join(root, "public/v2/screens")), fs.readdirSync(productDir));
const png = (f: string) => { const b = fs.readFileSync(path.join(productDir, f)); return { w: b.readUInt32BE(16), h: b.readUInt32BE(20), alpha: b[25] === 6 }; };
const stated = [...home.matchAll(/src: `\$\{PRODUCT\}\/([\w-]+\.png)`, w: (\d+), h: (\d+), css: (\d+)/g)].map((m) => ({ f: m[1], w: +m[2], h: +m[3], css: +m[4] }));
ok("each crop is the size the page says, with a clear exterior, at 1.85 times the app's size or more", stated.length === 10 && stated.every((s) => { const d = png(s.f); return d.w === s.w && d.h === s.h && d.alpha && s.w / s.css >= 1.85; }), stated.filter((s) => { const d = png(s.f); return !(d.w === s.w && d.h === s.h && d.alpha && s.w / s.css >= 1.85); }));
ok("crops are sized by the image service, one picture per view with a phone source", /getImageProps\(/.test(home) && /<source media="\(max-width: 985px\)" srcSet=\{phone\} sizes=\{narrow\}/.test(home) && /loading: first \? "eager" : "lazy"/.test(home));
ok("no original, long view or second screenshot is named anywhere", !/data-full|fullPhone|shots:|observe\.png|mobile\.png|sky\.png|day-phone|record\.png|screen-set/.test(home + enhance + css));
ok("enlarge shows the same crop and fetches no other picture", /shown\.cloneNode\(true\)/.test(enhance) && !/\.src = /.test(enhance.slice(enhance.indexOf("enlarge a preview"), enhance.indexOf("the four investor"))) && /area\.replaceChildren\(copy\)/.test(enhance));
ok("the enlarged view keeps the demo account caption", /<small>Ology · Demo account<\/small>/.test(home));
ok("no device frame is drawn around the product", !/hardware|casing|aperture|phone-header/.test(home + css));
ok("the enlarge view closes on Escape with focus restored, by using the browser's own dialog", /showModal\(\)/.test(enhance) && !/tabindex="-1" role="dialog"/.test(home) && (home.match(/<dialog /g) ?? []).length === 5);

// ---------- the four investors
ok("four public investor examples", INVESTORS.length === 4);
ok("each is paired with one of the fifteen", INVESTORS.every((p) => ARCHETYPES.some((a) => a.name === p.archetype)));
ok("each portrait has a credit, a source, a licence, its file and one framing", INVESTORS.every((p) => p.photo.credit && /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(p.photo.source) && p.photo.license && p.photo.crop.scale >= 1 && p.photo.round.scale >= 1 && fs.existsSync(path.join(root, "public/v2/portraits", `${p.slug}.jpg`))));
ok("the grid and the opened profile draw a face from the same framing, one for the tile and one for every circle", (home.match(/<Portrait p=\{p\} at="(grid|profile)" \/>/g) ?? []).length === 2 && /"--fp": crop\.focus, "--fo": crop\.origin, "--fs": crop\.scale, "--rp": round\.focus, "--ro": round\.origin, "--rs": round\.scale/.test(home) && /\.photo img\{[^}]*object-position:var\(--fp\);transform-origin:var\(--fo\);scale:var\(--fs\)\}/.test(css) && /\.profile-photo img\{object-position:var\(--rp\);transform-origin:var\(--ro\);scale:var\(--rs\)\}/.test(css) && /#library \.photo img\{object-position:var\(--rp\);transform-origin:var\(--ro\);scale:var\(--rs\)\}/.test(css) && !fs.existsSync(path.join(root, "public/v2/people")));
ok("Graham's portrait is the 485 by 600 source, never enlarged into a new file", INVESTORS.filter((p) => p.slug === "benjamin-graham").every((p) => p.photo.w === 485 && p.photo.h === 600));
ok("the weekly rotation publishes nothing by itself and keeps three of four", FEATURED.autoPublish === false && FEATURED.live.length === 4 && FEATURED.rotatingSeat >= 0 && FEATURED.rotatingSeat < 4 && !/writeFileSync|git |fetch\(/.test(read("scripts/featured-investors.ts")));
ok("the page prints the credits and the no endorsement note", /Photo credits/.test(home) && /No endorsement implied\./.test(home) && /p\.photo\.source/.test(home) && /p\.photo\.license/.test(home));
ok("the rest of the library stays in the beta, and the page says where it is there", /Join to see the full library/.test(home) && /Inside the beta, open Library in the menu, then Investor Profiles\./.test(home) && !/Investor-profile/.test(home));
ok("the readings are about the archetype, never a claim about the person", INVESTORS.every((p) => new RegExp(`^A ${p.archetype} `).test(p.body) && !new RegExp(p.name.split(" ")[1]).test(p.body + p.shadow)));

// ---------- one primary action, and sign in
ok("the one button reads Find my trader archetype and goes to the one door", JOIN_LABEL === "Find my trader archetype" && JOIN_URL === "https://beta.ologyapp.com/join");
ok("sign in is kept, at the beta's own page", SIGNIN_URL === "https://beta.ologyapp.com/signin" && /Sign in/.test(home));
ok("no waitlist, application or invitation code", !/waitlist|wait list|apply (for|to join)|application|invite code|invitation code/i.test(home + guide + JSON.stringify(faqsList) + JSON.stringify(GUIDE_QUESTIONS)));
// Round 2, Dec 17. The line under the buttons is gone from both pages. Who can join stays in the questions and in the beta's own enrollment.
ok("no eligibility line sits under a button, and the questions still say who can join", !/Free beta/.test(home + guide) && faqsList.some((f) => /Who can join/.test(f.question) && /United States/.test(f.answer) && /18/.test(f.answer)));

// ---------- attribution is the site's own, never the reference page's shortcut
ok("the script never writes a campaign tag or touches a join link", !/utm_|\.search\s*=|data-join-link|\.join['"`]\)\.forEach|website/.test(enhance));
ok("the reference page's own script and single file are not shipped", !fs.existsSync(path.join(root, "public/v2/site.js")) && !fs.existsSync(path.join(root, "public/Ology_Website_v2.html")) && !fs.existsSync(path.join(root, "public/v2/style.css")));
ok("the press count carries the button and the landing page, two properties as the Pro plan keeps, and nothing about the person", /track\("join_click", \{ location, landing: landing\(\) \}\)/.test(read("components/v2/JoinCta.tsx")) && !/email|birth|journal|referrer|search/.test(bare(read("components/v2/JoinCta.tsx")).replace(/sessionStorage/g, "")));

// ---------- found in search. The prototype was noindex,nofollow. The site is not.
ok("neither page carries the prototype's noindex", !/noindex|nofollow|index: false/.test(homePage + guidePage + home + guide));
ok("previews stay out of search and production is indexable, decided in one place", /const isVercelPreview =\s*process\.env\.VERCEL_ENV && process\.env\.VERCEL_ENV !== "production";/.test(layout) && /robots: isVercelPreview\s*\?\s*\{\s*index: false,\s*follow: false,\s*\}\s*:\s*\{\s*index: true,\s*follow: true,\s*\}/.test(layout));
ok("the home page names itself as canonical, the guide names itself", /alternates: \{ canonical: "\/" \}/.test(homePage) && /alternates: \{ canonical: "\/financial-astrology" \}/.test(guidePage));
ok("each page has its own title, description and share picture", /Ology \| Trader Archetypes and Financial Astrology/.test(homePage) && /share-home\.jpg/.test(homePage) && /share-guide\.jpg/.test(guidePage) && !/share-home/.test(guidePage) && fs.existsSync(path.join(root, "public/v2/share-home.jpg")) && fs.existsSync(path.join(root, "public/v2/share-guide.jpg")));
const map = sitemap();
ok("the sitemap is home, the guide, Privacy and Terms, on www", map.map((m) => m.url).join() === [SITE_URL, `${SITE_URL}/financial-astrology`, `${SITE_URL}/privacy-policy`, `${SITE_URL}/Terms-of-service`].join());
ok("no sitemap address carries a tag, a fragment, the beta or a preview", map.every((m) => !/[?#]|beta\.|vercel\.app/.test(m.url)));
ok("the short social addresses and the baseline form are not in the sitemap", !PUBLIC_PAGES.some((p) => p.path === "/baseline" || SOCIAL_LINKS.some((l) => l.path === p.path)));
ok("the guide's date is a real day, today or earlier", PUBLIC_PAGES.filter((p) => p.path === "/financial-astrology").every((p) => new Date(p.lastModified).getTime() <= Date.now() + 86400000));
const rb = JSON.stringify(robots());
ok("robots lets every crawler read the public pages and names no crawler, so training preferences are untouched", rb.includes('"userAgent":"*"') && rb.includes('"allow":"/"') && !/GPTBot|OAI-SearchBot|ClaudeBot|PerplexityBot|Google-Extended|bingbot|CCBot/i.test(rb));

// ---------- structured data says only what the page shows
const sd = read("components/StructuredData.tsx");
ok("company, site and web application, linked by id", ["#organization", "#website", "#software"].every((id) => sd.includes(id)) && /"@type": "WebApplication"/.test(sd));
ok("the guide is an article by the company, with its questions", /"@type": "Article"/.test(guidePage) && /author: \{ "@id": `\$\{SITE_URL\}\/#organization` \}/.test(guidePage) && /"@type": "FAQPage"/.test(guidePage) && /GUIDE_QUESTIONS\.map/.test(guidePage));
ok("the guide's marked up questions are the four printed on the page", GUIDE_QUESTIONS.length === 4 && /GUIDE_QUESTIONS\.map/.test(guide));
ok("no rating, review or award is claimed anywhere", !/aggregateRating|reviewCount|ratingValue|"Review"|award/.test(sd + guidePage + homePage));

// ---------- the guide answers the question in its first words
const opening = guide.slice(guide.indexOf("<h1"), guide.indexOf('className="collection"')).replace(/<[^>]+>|\{[^}]*\}/g, " ").split(/\s+/).filter(Boolean);
ok("the guide defines financial astrology, and says who it is for, inside its first 100 words", opening.length <= 100 && /Financial astrology for traders/.test(opening.join(" ")) && /Financial astrology is the practice of comparing planetary cycles with events in financial markets\./.test(opening.join(" ")), opening.length);
ok("the Morgan account is attributed to Adams's memoir", /^In her memoir The Bowl of Heaven, Evangeline Adams wrote that/.test(HISTORY[0].text) && !/billionaires|Millionaires/.test(JSON.stringify(HISTORY)));
ok("every history row names its source", HISTORY.every((h) => h.sources.length >= 1 && h.sources.every((s) => /^https:\/\//.test(s.href))));
ok("the page says the studies do not test a personal reading", /The studies leave open what caused the\s+differences\. Neither tested whether a birth chart describes an individual trader\./.test(guide));
ok("the guide leads back into Ology", /href="\/#journal"/.test(guide) && (guide.match(/<JoinCta /g) ?? []).length === 2 && /Back to Ology/.test(guide));
// Round 2, Dec 17. The guide opens as an exhibition.
ok("three prints open the guide, each with a title, a date, a source record and a detail", GALLERY.length === 3 && GALLERY.every((g) => g.title && g.year && /^https:\/\/commons\.wikimedia\.org\/wiki\/File:/.test(g.source) && g.detail.length > 30 && g.alt.length > 20 && fs.existsSync(path.join(root, "public/v2/gallery", `${g.slug}.jpg`))));
ok("each print is a plain link to the whole sheet, so it opens with scripts off", /<a href=\{file\} className="inspect"/.test(guide) && /works figure\[data-off\]\[data-off\]\{display:block/.test(guide));
ok("the print viewer is its own dialog and can be zoomed and moved", /<dialog id="plate-view"/.test(guide) && /setSize\(!pane\.classList\.contains\("detailed"\)\)/.test(enhance) && !/#zoom|preview-area/.test(guide));
ok("the five readings are plain paragraphs with no quotation marks", /<p className="reading-line">\{r\.line\}<\/p>/.test(guide) && !/blockquote|“\{r\.line\}”/.test(guide) && DNA_DEMO.readings.every((r) => !/[“”"]/.test(r.line)));
ok("a native selector on phones and keyboard tabs on wider screens, Pressure first", /<select id="dimension" defaultValue=\{`d\$\{DNA_DEMO\.open\}`\}>/.test(guide) && DNA_DEMO.open === 1 && /role="tablist" aria-label="Trade DNA dimensions"/.test(guide) && /max-width: 660px/.test(enhance));
ok("four numbered chapters", /padStart\(2, "0"\)/.test(guide) && (guide.match(/id: "(trader|demo|history|questions)"/g) ?? []).length === 4);
ok("each record says what kind it is, memoir, book, newsletter or published research", HISTORY.map((h) => h.kind).join() === "Memoir,Book,Newsletter,Published research" && /<small>\{row\.kind\}<\/small>/.test(guide));

// ---------- the words. Voice rules and the standing restricted vocabulary.
const quoted = (s: string) => [...s.matchAll(/"((?:[^"\\\n]|\\.){12,})"/g)].map((m) => m[1]);
const jsxText = (s: string) => [...s.matchAll(/>([^<>{}]{3,})</g)].map((m) => m[1].trim()).filter((t) => t && !/[=;()]/.test(t));
const copy = [
  ...quoted(read("lib/archetypes.ts")),
  ...quoted(read("lib/investors.ts")).filter((s) => !/^https?:/.test(s)),
  ...quoted(read("lib/guide.ts")).filter((s) => !/^https?:/.test(s)),
  ...quoted(read("lib/faqs.ts")),
  ...jsxText(home),
  ...jsxText(guide),
  ...quoted(home).filter((s) => / /.test(s) && !/^[a-z0-9-]+( [a-z0-9-]+)*$/.test(s) && !/[=<>()]|^\(|^M\d|^m\d/.test(s)),
  ...quoted(homePage + guidePage).filter((s) => / /.test(s) && !/^@|^font\//.test(s)),
];
const hits = (re: RegExp) => copy.filter((s) => re.test(s));
ok(`the words were read (${copy.length} lines)`, copy.length > 150);
ok("no em or en dash", hits(/[\u2014\u2013]/).length === 0, hits(/[\u2014\u2013]/));
ok("no exclamation mark", hits(/!/).length === 0, hits(/!/));
ok("no colon in a sentence", hits(/[a-z]: [A-Za-z]/).length === 0, hits(/[a-z]: [A-Za-z]/));
ok("no restricted word", hits(/predictive|\bpredict|forecast|win rate|price target|\bsignals?\b|guarantee|sure thing|can't lose/i).length === 0, hits(/predictive|\bpredict|forecast|win rate|price target|\bsignals?\b|guarantee/i));
ok("no trading direction or promise of a result", hits(/\b(you should (buy|sell)|buy now|sell now|will (rise|fall|outperform)|profitable|beat the market|returns? of \d)/i).length === 0);
ok("no false urgency or hype", hits(/limited time|hurry|last chance|don't miss|act now|spots? (are )?(left|filling)|revolutionary|game.?changing|unlock/i).length === 0, hits(/limited time|hurry|last chance|don't miss|act now|unlock/i));
ok("no canned contrast of the not X, it is Y kind in the site's own words", hits(/\b(isn't|is not|aren't|not) [^.]{2,40}, (it's|it is|they're|but)\b/i).length === 0, hits(/\b(isn't|is not|aren't|not) [^.]{2,40}, (it's|it is|they're|but)\b/i));
ok("no engine mechanics", hits(/\b(orb|stellium|whole sign|house system|score modifier|scoring|weights?|gate|tier [12]|hard aspects?)\b/i).length === 0, hits(/\b(orb|stellium|whole sign|house system|scoring|gate|tier [12])\b/i));
ok("Ology is never in capitals and never called an astrology app", hits(/OLOGY|astrology (app|platform|tool)\b|Ology AI/).length === 0);
ok("no private record, a real member is never shown", hits(/@gmail|@yahoo|member since|\bDOB\b|Christina/i).length === 0 && /Demo account/.test(home));
ok("the ruled sentence is on the home page and in its search data", faqsList[0].answer.startsWith("Ology is a behavioral timing engine for markets, built on financial astrology.") && /Ology is a behavioral timing engine for markets, built on financial astrology\./.test(homePage));

// ---------- brand, as written in the stylesheet (the rendered values are measured in a browser)
const rules = css.replace(/\/\*[\s\S]*?\*\//g, "");
const top = rules.replace(/\.o2\{[\s\S]*\}\s*$/, "");
ok("every rule of the v2 design sits under .o2, so Privacy, Terms and the baseline form are untouched", /^\s*html:has\(\.o2\)/.test(top) && !/(^|\})\s*(body|h1|h2|a|button|dialog|header|nav|p|\*)\s*[{,]/.test(top) && /\n\.o2\{\n/.test(rules));
const token = (n: string) => rules.match(new RegExp(`--${n}:(#[0-9a-f]{6})`))?.[1];
ok("the shell tokens are the approved ones", token("ink") === "#0d1220" && token("card") === "#131a2c" && token("raised") === "#1b2440" && token("text") === "#ededf2" && token("muted") === "#9ba3b8", [token("ink"), token("card"), token("raised"), token("text"), token("muted")]);
ok("the primary button is the beta's own, accent fill with Satoshi Medium", token("ice") === "#7fa8d4" && /\.join\{[^}]*background:var\(--ice\);color:var\(--ink\)[^}]*font-weight:500\}/.test(rules) && /\.join:hover\{background:#93b7dd/.test(rules));
ok("the preview's pale aqua and teal are gone", !/#acd6d5|#c0e8e6|#b0e4e2|#a8e0dc|#b4f0ec|#caede7|#235254|#234a53/i.test(rules));
ok("no weight heavier than Medium, so no face is faked or left unused", !/font-weight:(600|700|800|900|bold)/.test(rules) && !/font:(600|700|bold)/.test(rules));
ok("display type is Recoleta, the rest is Satoshi, and nothing else is named", /--display:Recoleta,Georgia,serif/.test(rules) && [...rules.matchAll(/font(?:-family)?:[^;}]*?([A-Z][a-z]+),(?:sans-)?serif/g)].every((m) => ["Satoshi", "Georgia"].includes(m[1])));
ok("the site no longer asks Google for two faces it never used", !/next\/font\/google|Geist/.test(layout));
ok("the three faces of the first screen are asked for early, on both pages", [homePage, guidePage].every((p) => /\["recoleta-regular", "Satoshi-Regular", "Satoshi-Medium"\]/.test(p) && /crossOrigin: "anonymous"/.test(p)));
ok("the marks are the official inverse SVGs", ["ology-wordmark-inverse-lunar-haze.svg", "ology-mark-inverse-lunar-haze.svg"].every((f) => fs.existsSync(path.join(root, "public/v2/brand", f))) && /ology-wordmark-inverse-lunar-haze\.svg/.test(home + guide));
ok("no wordmark is set under 120 px wide", !/\.guide-home img\{width:100px/.test(rules) && /\.guide-nav \.guide-home img\{width:clamp\(120px/.test(rules) && /\.logo img\{width:clamp\(120px/.test(rules) && /width=\{120\} height=\{50\}/.test(home));

console.log(failed === 0 ? "\nall passed" : `\n${failed} failed`);
process.exit(failed === 0 ? 0 : 1);
