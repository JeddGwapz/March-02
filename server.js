require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { DatabaseSync } = require('node:sqlite');
const fs = require('fs');
const Anthropic = require('@anthropic-ai/sdk');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = process.env.DB_PATH || './database/crystal_prompter.db';
const CHATBOT_FAQ_PATH = process.env.CHATBOT_FAQ_PATH || path.join(__dirname, 'data', 'chatbot-faq.json');
const PRODUCT_DETAILS_PATH = process.env.PRODUCT_DETAILS_PATH || path.join(__dirname, 'data', 'product-details.json');
const TRANSLATE_ENABLED = (process.env.TRANSLATE_ENABLED || 'true').toLowerCase() !== 'false';
const TRANSLATE_API_URL = (process.env.TRANSLATE_API_URL || 'https://libretranslate.com').replace(/\/+$/, '');
const TRANSLATE_API_KEY = process.env.TRANSLATE_API_KEY || '';
const TRANSLATE_TIMEOUT_MS = Number(process.env.TRANSLATE_TIMEOUT_MS || 6000);
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY || '';
const WEBSITE_SOURCE_ENABLED = (process.env.WEBSITE_SOURCE_ENABLED || 'true').toLowerCase() !== 'false';
const WEBSITE_SOURCE_URL = process.env.WEBSITE_SOURCE_URL || 'https://www.crystalprompter.com/';
const WEBSITE_SOURCE_MAX_PAGES = Math.max(1, Number(process.env.WEBSITE_SOURCE_MAX_PAGES || 20));
const WEBSITE_SOURCE_TIMEOUT_MS = Math.max(1000, Number(process.env.WEBSITE_SOURCE_TIMEOUT_MS || 7000));
const WEBSITE_SOURCE_REFRESH_MS = Math.max(60_000, Number(process.env.WEBSITE_SOURCE_REFRESH_MS || (6 * 60 * 60 * 1000)));
const WEBSITE_SOURCE_MIN_SCORE = Number(process.env.WEBSITE_SOURCE_MIN_SCORE || 0.14);
const WEBSITE_SOURCE_SNIPPET_LEN = Math.max(140, Number(process.env.WEBSITE_SOURCE_SNIPPET_LEN || 280));
const PRODUCT_MATCH_THRESHOLD = Number(process.env.PRODUCT_MATCH_THRESHOLD || 0.16);
const PRODUCT_TOP_MATCHES = Math.max(1, Number(process.env.PRODUCT_TOP_MATCHES || 3));

const anthropic = ANTHROPIC_API_KEY && ANTHROPIC_API_KEY !== 'your-anthropic-api-key-here'
  ? new Anthropic({ apiKey: ANTHROPIC_API_KEY })
  : null;

const websiteSourceState = {
  pages: [],
  updatedAt: 0,
  refreshing: null,
};

// ─── Crystal Prompter Knowledge Base ─────────────────────────────────────────
const CRYSTAL_PROMPTER_KNOWLEDGE = `
Crystal Prompter is a professional teleprompter company headquartered in Incheon, Korea.
Website: https://www.crystalprompter.com

== ABOUT ==
Crystal Prompter provides professional teleprompter solutions trusted by news reporters, content creators, and public speakers worldwide. It features mirror screen technology for seamless, natural delivery. Stats: 50K+ users, 4.9★ rating, 99.9% uptime.

== PRODUCTS ==
🔹 Portable / Tablet & Small Models: Tab 12 (portable teleprompter for iPad/tablet)
🔹 POP Series: POP 24, POP 27, POP 32
🔹 Cue Series: Cue 24, Cue 27, Cue 32
🔹 Small/Mid-Size Models: Cubic 15, Clone 16, Spot 18, Cubic 19, Wide 22, Folder 22N
🔹 Medium/Large Models: Wide 24, Wide 27, Wide 32
🔹 PTZ Series: PTZ 24, PTZ 27, PTZ 32
🔹 Ultra / Large Displays: Ultra 43, Ultra 55
🔹 Lesson / Educational Series: LessonQ 24, LessonQ 27, LessonQ 32, LessonQ 43
🔹 More Models: Rotunda 15, Adamas series (19, 22, 24), The Great series (22, 24), Floor 43, Crystal EP 30K / 40K / 50K / 60K / 80K
For full specs: https://www.crystalprompter.com

== PRICING ==
All plans include a 14-day free trial.
- Basic: $0/month — 1 Device, 5 Scripts, Basic Speed Control, Mobile & Desktop. No Mirror Mode, Cloud Sync, or Remote Control.
- Pro (Most Popular): $9.99/month (or $6.99/month billed yearly — save 30%) — 3 Devices, Unlimited Scripts, Advanced Speed Control, Mobile & Desktop, Mirror Mode, Cloud Sync, Remote Control.
- Enterprise: $29.99/month (or $20.99/month billed yearly — save 30%) — Unlimited Devices, Unlimited Scripts, All Pro Features, Team Collaboration, API Access, Priority Support, Custom Branding.

== HOW IT WORKS ==
1. Create Account — Sign up for free, no credit card required.
2. Upload Script — Import from Word, PDF, or type directly.
3. Customize Settings — Set scroll speed, font size, mirror mode, and color preferences.
4. Go Live! — Present with confidence.

== FEATURES ==
- Mirror screen technology for professional setups
- Compatible with DSLR, mirrorless, and video cameras
- Supports iPads, tablets, and smartphones
- Adjustable text size, scrolling speed, and display settings
- Text flipping for mirror display
- Tool-free easy setup — no technical experience needed
- User manuals and setup guides provided
- Cloud sync and remote control (Pro & Enterprise)
- Team collaboration and API access (Enterprise)
- Data privacy: user data is not shared with third parties

== CONTACT ==
Email: sales@crystalprompter.co.kr
Phone: +82-32-576-0277
Support Hours: 24/7 Chat · Mon–Fri Phone
Head Office & Factory: Incheon, Korea
Showroom: Incheon, Korea

== SOCIAL MEDIA ==
Facebook: https://www.facebook.com/crystalprompter/
Instagram: https://www.instagram.com/crystalprompter_/
TikTok: https://www.tiktok.com/@crystal_prompter

== PAYMENT / ORDER ==
Payment portal: https://www.crystalprompter.co.kr

== SHIPPING ==
International shipping available worldwide. Delivery times depend on location. Customs duties may apply depending on your country. Bulk/corporate discounts are available.

== WARRANTY ==
All products include a limited warranty. For damaged or defective products, contact the support team for assistance or replacement.

== DEMO VIDEO ==
https://www.youtube.com/shorts/IJlVE8LUHZ0

== GALLERY ==
https://www.crystalprompter.co.kr/file_data/crystalprompter/2022/03/04/7178bd667c73940f615d3369f0f74fd3.jpg
https://www.crystalprompter.co.kr/file_data/crystalprompter/2022/03/04/907c02e304e445440fef3471085dd343.jpg
`;

async function getAIResponse(message) {
  if (!anthropic) return null;
  try {
    const response = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 512,
      system: `You are Crystal Support, a friendly and helpful AI assistant for Crystal Prompter — a professional teleprompter company.

Answer ONLY based on the information below. If the question is unrelated to Crystal Prompter, politely say you can only help with Crystal Prompter topics.
Keep answers concise (2–5 sentences max). Use bullet points when listing items. Do not make up information not found below.

${CRYSTAL_PROMPTER_KNOWLEDGE}`,
      messages: [{ role: 'user', content: message }],
    });
    const text = response.content?.[0]?.text;
    return typeof text === 'string' && text.trim() ? text.trim() : null;
  } catch (err) {
    console.warn('Anthropic API error:', err.message);
    return null;
  }
}

// Ensure database directory exists
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Initialize SQLite database (built-in node:sqlite)
const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL');
db.exec('PRAGMA foreign_keys = ON');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS chat_sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT UNIQUE NOT NULL,
    user_name TEXT,
    user_email TEXT,
    preferred_lang TEXT DEFAULT 'en',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    last_active DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS chat_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL,
    sender TEXT NOT NULL CHECK(sender IN ('user', 'bot')),
    message TEXT NOT NULL,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (session_id) REFERENCES chat_sessions(session_id)
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    status TEXT DEFAULT 'unread' CHECK(status IN ('unread', 'read', 'replied')),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    is_active INTEGER DEFAULT 1
  );

  CREATE TABLE IF NOT EXISTS page_visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT,
    page TEXT,
    user_agent TEXT,
    visited_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Backward-compatible migration for existing DBs
const sessionColumns = db.prepare('PRAGMA table_info(chat_sessions)').all();
if (!sessionColumns.some((col) => col.name === 'preferred_lang')) {
  db.exec("ALTER TABLE chat_sessions ADD COLUMN preferred_lang TEXT DEFAULT 'en'");
}

console.log('✅ Database initialized:', DB_PATH);

// Middleware
app.use(helmet({
  contentSecurityPolicy: false,
}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rate limiting — relaxed for chat, stricter for other endpoints
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  message: { error: 'Too many chat messages. Please slow down.' }
});
const apiLimiter = rateLimit({
  windowMs: (process.env.RATE_LIMIT_WINDOW || 15) * 60 * 1000,
  max: process.env.RATE_LIMIT_MAX || 200,
  message: { error: 'Too many requests. Please try again later.' }
});
app.use('/api/chat/', chatLimiter);
app.use('/api/', apiLimiter);

// ─── Chatbot AI Logic ────────────────────────────────────────────────────────

const botResponses = {
  greetings: [
    "Hello! Welcome to Crystal Prompter support. How can I help you today?",
    "Hi there! Welcome to Crystal Prompter. Ask me anything about our teleprompters."
  ],
  demoVideo: [
    "please click the link to view the demo -->> https://www.youtube.com/shorts/IJlVE8LUHZ0"
  ],
  teleprompterDefinition: [
    "A teleprompter is a device that displays scrolling text in front of a camera lens, allowing speakers to read a script while maintaining eye contact with the audience.",
    "A teleprompter displays your script in front of the camera so you can read while looking directly at your audience."
  ],
  targetUsers: [
    "Our teleprompters are ideal for content creators, educators, broadcasters, corporate presenters, and beginners."
  ],
  teleprompterTypes: [
    "We offer various models such as tablet-based, monitor-based, and professional broadcast teleprompters in different sizes."
  ],
  cameraCompatibility: [
    "Yes, our teleprompters are compatible with DSLR, mirrorless, and video cameras.",
    "Yes! Our teleprompters work with DSLR, mirrorless, and video cameras. Some models also support tablets and smartphones."
  ],
  deviceSupport: [
    "Yes, many models support iPads, tablets, and smartphones."
  ],
  textControls: [
    "Yes, you can customize text size, scrolling speed, and display settings."
  ],
  textFlip: [
    "Yes, our systems support text flipping for proper mirror display."
  ],
  setup: [
    "Yes, most models feature a tool-free setup and can be assembled quickly.",
    "Not at all! Our products are designed for easy, tool-free setup. You can assemble them in minutes."
  ],
  technicalExperience: [
    "No, beginners can easily use our products."
  ],
  manuals: [
    "Yes, user manuals and setup guides are provided."
  ],
  pricing: [
    "Prices vary depending on model and size. Please check the product page for details.\nClick here for More Details",
    "Prices vary depending on the model. Please check our product pages or let me know your needs, and I can recommend a model for you.\nClick here for More Details"
  ],
  bulkDiscount: [
    "Yes, we offer discounts for bulk and corporate orders."
  ],
  internationalShipping: [
    "Yes, we ship to many countries worldwide.",
    "Yes, we offer worldwide shipping. Delivery times depend on your location."
  ],
  shippingTime: [
    "Shipping time depends on your location and chosen delivery method."
  ],
  customs: [
    "Customs duties may apply depending on your country."
  ],
  warranty: [
    "Yes, all products include a limited warranty."
  ],
  damagedProduct: [
    "Please contact our support team for assistance or replacement.",
    "I'm sorry to hear that. Please contact our support team, and we will assist you as soon as possible."
  ],
  contactSupport: [
    "You can contact us here:\n📞 Phone: +82-32-576-0277\n📧 Email: sales@crystalprompter.co.kr\n🕐 Support Hours: 24/7 Chat · Mon–Fri Phone\n\nYou can also send a message through our Contact page on the website.\n[Click to view Full Details](#contact)"
  ],
  locationInfo: [
    "Our locations:\nHead Office & Factory: Incheon, Korea\nShowroom: Incheon, Korea"
  ],
  availableProducts: [
    "📦 **Available Products**\n🔹 **Portable / Tablet & Small:**\n• [[quick:Tab 12]]\n🔹 **POP Series:**\n• [[quick:POP 24]]\n• [[quick:POP 27]]\n• [[quick:POP 32]]\n🔹 **CUE Series:**\n• [[quick:CUE 24]]\n• [[quick:CUE 27]]\n• [[quick:CUE 32]]\n🔹 **Small/Mid-Size Models:**\n• [[quick:CUBIC 15]]\n• [[quick:CLONE 16]]\n• [[quick:SPOT 18]]\n• [[quick:CUBIC 19]]\n• [[quick:WIDE 22]]\n• [[quick:FOLDER 22N]]\n🔹 **Medium/Large Models:**\n• [[quick:WIDE 24]]\n• [[quick:WIDE 27]]\n• [[quick:WIDE 32]]\n🔹 **PTZ Series:**\n• [[quick:PTZ 24]]\n• [[quick:PTZ 27]]\n• [[quick:PTZ 32]]\n🔹 **Ultra / Large Displays:**\n• [[quick:ULTRA 43]]\n• [[quick:ULTRA 55]]\n🔹 **Lesson / Educational Series:**\n• [[quick:LESSONQ 24]]\n• [[quick:LESSONQ 27]]\n• [[quick:LESSONQ 32]]\n• [[quick:LESSONQ 43]]\n🔹 **More Models:**\n• [[quick:ROTUNDA 15]]\n• [[quick:ADAMAS (19,22,24)]]\n• [[quick:THE GREAT (22,24)]]\n• [[quick:FLOOR 43]]\n• [[quick:CRYSTAL EP 30K-80K]]\n\n[Click here to View More -->>](#products)"
  ],
  dataSecurity: [
    "Yes, we protect your data and do not share it with third parties."
  ],
  default: [
    "I can help with setup, compatibility, pricing, shipping, warranty, and support. Please share your question."
  ]
};

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function normalizeLang(lang) {
  return String(lang || 'en').toLowerCase().split('-')[0];
}

const LANG_HINTS = {
  ceb: ['unsa', 'ngano', 'palihug', 'nimo', 'kani', 'karon', 'maayo', 'salamat', 'ikaw', 'ako'],
  tl: ['paano', 'saan', 'kamusta', 'po', 'hindi', 'oo', 'salamat', 'ikaw', 'ako', 'mga'],
};

function detectLangHint(text) {
  const lower = String(text || '').toLowerCase();
  const scores = { ceb: 0, tl: 0 };

  for (const lang of Object.keys(LANG_HINTS)) {
    for (const token of LANG_HINTS[lang]) {
      if (new RegExp(`\\b${token}\\b`, 'i').test(lower)) {
        scores[lang] += 1;
      }
    }
  }

  if (scores.ceb === 0 && scores.tl === 0) return '';
  if (scores.ceb === scores.tl) return '';
  return scores.ceb > scores.tl ? 'ceb' : 'tl';
}

function isShortMessage(text) {
  return String(text || '').trim().split(/\s+/).filter(Boolean).length <= 4;
}

async function postTranslateApi(endpoint, payload) {
  if (typeof fetch !== 'function') {
    throw new Error('Fetch API is not available in this Node version');
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TRANSLATE_TIMEOUT_MS);

  try {
    const response = await fetch(`${TRANSLATE_API_URL}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Translate API error: ${response.status}`);
    }

    return await response.json();
  } finally {
    clearTimeout(timeout);
  }
}

async function detectLanguage(text) {
  if (!TRANSLATE_ENABLED || !text) return 'en';

  try {
    const payload = { q: text };
    if (TRANSLATE_API_KEY) payload.api_key = TRANSLATE_API_KEY;

    const data = await postTranslateApi('/detect', payload);
    const lang = Array.isArray(data)
      ? data[0]?.language
      : data?.language;

    return normalizeLang(lang || 'en');
  } catch {
    return 'en';
  }
}

async function detectLanguageSmart(text, preferredLang = 'en') {
  const apiLang = await detectLanguage(text);
  const hintLang = detectLangHint(text);
  const preferred = normalizeLang(preferredLang || 'en');

  // If API returns English but we have a strong local hint, honor the hint.
  if (apiLang === 'en' && hintLang) return hintLang;

  // For short mixed follow-up messages, keep the session language.
  if (apiLang === 'en' && preferred !== 'en' && isShortMessage(text)) return preferred;

  return apiLang || preferred || 'en';
}

async function translateText(text, source, target) {
  const src = normalizeLang(source);
  const tgt = normalizeLang(target);

  if (!TRANSLATE_ENABLED || !text || src === tgt) return text;

  try {
    const payload = { q: text, source: src, target: tgt, format: 'text' };
    if (TRANSLATE_API_KEY) payload.api_key = TRANSLATE_API_KEY;

    const data = await postTranslateApi('/translate', payload);
    return typeof data?.translatedText === 'string' && data.translatedText.trim()
      ? data.translatedText
      : text;
  } catch {
    return text;
  }
}

function chooseReplyLanguage(detectedLang, preferredLang, rawMessage) {
  const detected = normalizeLang(detectedLang);
  const preferred = normalizeLang(preferredLang || 'en');
  const hintLang = detectLangHint(rawMessage);

  if (detected !== 'en') return detected;
  if (hintLang) return hintLang;
  if (preferred !== 'en' && isShortMessage(rawMessage)) return preferred;
  return 'en';
}

// Stop-words to ignore when scoring similarity
const STOP_WORDS = new Set([
  'a','an','the','is','are','was','were','be','been','being','have','has','had',
  'do','does','did','will','would','could','should','may','might','shall','can',
  'i','you','we','they','he','she','it','my','your','our','their','its',
  'in','on','at','to','for','of','and','or','but','not','with','as','by','from',
  'what','how','where','when','who','which','why','do','does','about','any',
  'me','us','them','him','her','please','thank','thanks','hi','hello',
]);

function normalizeFaqText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text) {
  return normalizeFaqText(text)
    .split(' ')
    .filter((w) => w.length > 1 && !STOP_WORDS.has(w));
}

// Jaccard similarity between two token arrays
function jaccardSimilarity(tokensA, tokensB) {
  if (tokensA.length === 0 && tokensB.length === 0) return 0;
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  let intersection = 0;
  for (const w of setA) { if (setB.has(w)) intersection++; }
  const union = new Set([...setA, ...setB]).size;
  return union === 0 ? 0 : intersection / union;
}

// Bonus score for matching bigrams (two-word combos)
function bigramBonus(tokensA, tokensB) {
  const bigrams = (t) => t.slice(0, -1).map((w, i) => `${w}_${t[i + 1]}`);
  const bgA = new Set(bigrams(tokensA));
  const bgB = new Set(bigrams(tokensB));
  let matches = 0;
  for (const bg of bgA) { if (bgB.has(bg)) matches++; }
  return matches * 0.1;
}

function decodeHtmlEntities(text) {
  return String(text || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, '\'')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&#(\d+);/g, (_, num) => {
      const code = Number(num);
      return Number.isFinite(code) ? String.fromCharCode(code) : '';
    });
}

function cleanHtmlText(html) {
  return decodeHtmlEntities(
    String(html || '')
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<noscript[\s\S]*?<\/noscript>/gi, ' ')
      .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function extractHtmlTitle(html) {
  const match = String(html || '').match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return match ? decodeHtmlEntities(match[1]).replace(/\s+/g, ' ').trim() : '';
}

function extractHtmlMetaDescription(html) {
  const match = String(html || '').match(/<meta[^>]+name=["']description["'][^>]*content=["']([^"']+)["'][^>]*>/i);
  return match ? decodeHtmlEntities(match[1]).replace(/\s+/g, ' ').trim() : '';
}

function resolveSafeUrl(rawUrl, baseUrl) {
  try {
    const parsed = new URL(rawUrl, baseUrl);
    if (!['http:', 'https:'].includes(parsed.protocol)) return '';
    parsed.hash = '';
    return parsed.toString();
  } catch {
    return '';
  }
}

function extractSameHostLinks(html, currentUrl, rootHost) {
  const found = [];
  const content = String(html || '');
  const pattern = /<a[^>]+href=["']([^"']+)["']/gi;
  let match;
  while ((match = pattern.exec(content))) {
    const absoluteUrl = resolveSafeUrl(match[1], currentUrl);
    if (!absoluteUrl) continue;

    try {
      const parsed = new URL(absoluteUrl);
      if (parsed.hostname !== rootHost) continue;
      if (/\.(jpg|jpeg|png|gif|webp|svg|pdf|zip|mp4|webm)$/i.test(parsed.pathname)) continue;
      found.push(absoluteUrl);
    } catch {
      // Ignore invalid URLs
    }
  }
  return found;
}

async function fetchHtmlPage(url) {
  if (typeof fetch !== 'function') return '';

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), WEBSITE_SOURCE_TIMEOUT_MS);

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'text/html,application/xhtml+xml',
        'User-Agent': 'CrystalPrompterBot/1.0',
      },
      signal: controller.signal,
    });

    if (!response.ok) return '';
    const contentType = String(response.headers.get('content-type') || '').toLowerCase();
    if (!contentType.includes('text/html')) return '';
    return await response.text();
  } catch {
    return '';
  } finally {
    clearTimeout(timeout);
  }
}

async function refreshWebsiteSource(force = false) {
  if (!WEBSITE_SOURCE_ENABLED) return;

  const now = Date.now();
  const isStale = !websiteSourceState.updatedAt || (now - websiteSourceState.updatedAt) >= WEBSITE_SOURCE_REFRESH_MS;
  if (!force && !isStale && websiteSourceState.pages.length > 0) return;

  if (websiteSourceState.refreshing) {
    await websiteSourceState.refreshing;
    return;
  }

  websiteSourceState.refreshing = (async () => {
    let root;
    try {
      root = new URL(WEBSITE_SOURCE_URL);
    } catch {
      console.warn('Invalid WEBSITE_SOURCE_URL:', WEBSITE_SOURCE_URL);
      return;
    }

    const rootUrl = root.toString();
    const rootHost = root.hostname;
    const queue = [rootUrl];
    const visited = new Set();
    const docs = [];

    while (queue.length > 0 && docs.length < WEBSITE_SOURCE_MAX_PAGES) {
      const currentUrl = queue.shift();
      if (!currentUrl || visited.has(currentUrl)) continue;
      visited.add(currentUrl);

      const html = await fetchHtmlPage(currentUrl);
      if (!html) continue;

      const title = extractHtmlTitle(html);
      const description = extractHtmlMetaDescription(html);
      const text = cleanHtmlText(html).slice(0, 7000);
      const tokens = Array.from(new Set(tokenize(`${title} ${description} ${text}`)));

      if (text.length > 100 && tokens.length > 0) {
        docs.push({
          url: currentUrl,
          title: title || currentUrl,
          description,
          text,
          tokens,
        });
      }

      const links = extractSameHostLinks(html, currentUrl, rootHost);
      for (const link of links) {
        if (!visited.has(link) && queue.length < WEBSITE_SOURCE_MAX_PAGES * 6) {
          queue.push(link);
        }
      }
    }

    if (docs.length > 0) {
      websiteSourceState.pages = docs;
      websiteSourceState.updatedAt = Date.now();
      console.log(`🌐 Website source indexed: ${docs.length} pages from ${rootHost}`);
    } else {
      console.warn('Website source indexing returned 0 pages');
    }
  })();

  try {
    await websiteSourceState.refreshing;
  } finally {
    websiteSourceState.refreshing = null;
  }
}

function buildWebsiteSnippet(doc, messageTokens) {
  const sourceText = String(doc?.text || '');
  if (!sourceText) return '';

  const lower = sourceText.toLowerCase();
  let hit = -1;
  const sortedTokens = [...messageTokens].sort((a, b) => b.length - a.length);
  for (const token of sortedTokens) {
    const idx = lower.indexOf(token.toLowerCase());
    if (idx !== -1) {
      hit = idx;
      break;
    }
  }

  const start = Math.max(0, (hit === -1 ? 0 : hit) - 90);
  const end = Math.min(sourceText.length, start + WEBSITE_SOURCE_SNIPPET_LEN);
  let snippet = sourceText.slice(start, end).replace(/\s+/g, ' ').trim();

  if (start > 0) snippet = `...${snippet}`;
  if (end < sourceText.length) snippet = `${snippet}...`;
  return snippet;
}

async function getWebsiteSourceReply(message) {
  if (!WEBSITE_SOURCE_ENABLED || !message) return '';

  await refreshWebsiteSource(false);
  if (!websiteSourceState.pages.length) return '';

  const msgTokens = tokenize(message);
  if (!msgTokens.length) return '';

  let best = null;
  for (const page of websiteSourceState.pages) {
    const score = jaccardSimilarity(msgTokens, page.tokens) + bigramBonus(msgTokens, page.tokens);
    if (!best || score > best.score) {
      best = { score, page };
    }
  }

  if (!best || best.score < WEBSITE_SOURCE_MIN_SCORE) return '';

  const snippet = buildWebsiteSnippet(best.page, msgTokens);
  if (!snippet) return '';

  return `Based on information from https://www.crystalprompter.com/:\n${best.page.title}\n${snippet}\nSource: ${best.page.url}`;
}

function toStringList(value) {
  if (Array.isArray(value)) {
    return value.map((entry) => String(entry || '').trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    return trimmed ? [trimmed] : [];
  }
  return [];
}

function normalizeProductItem(item) {
  const name = String(item?.name || '').trim();
  if (!name) return null;

  const aliases = Array.from(new Set(toStringList(item?.aliases).concat(name)));
  const features = toStringList(item?.features);
  const compatibility = toStringList(item?.compatibility);
  const category = String(item?.category || '').trim();
  const shortDescription = String(item?.shortDescription || '').trim();
  const price = String(item?.price || '').trim();
  const url = String(item?.url || '').trim();

  const searchable = [
    name,
    category,
    shortDescription,
    price,
    ...aliases,
    ...features,
    ...compatibility,
  ].join(' ');

  return {
    name,
    aliases,
    category,
    shortDescription,
    features,
    compatibility,
    price,
    url,
    tokens: Array.from(new Set(tokenize(searchable))),
  };
}

function loadProductCatalog() {
  try {
    if (!fs.existsSync(PRODUCT_DETAILS_PATH)) return [];

    const raw = fs.readFileSync(PRODUCT_DETAILS_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed)
      ? parsed
      : (Array.isArray(parsed?.items) ? parsed.items : []);

    return items
      .map(normalizeProductItem)
      .filter(Boolean);
  } catch (err) {
    console.warn('Product catalog load error:', err.message);
    return [];
  }
}

function scoreProductMatch(messageNorm, messageTokens, product) {
  const tokenScore = jaccardSimilarity(messageTokens, product.tokens) + bigramBonus(messageTokens, product.tokens);
  let boost = 0;

  const productNameNorm = normalizeFaqText(product.name);
  if (productNameNorm && messageNorm.includes(productNameNorm)) {
    boost += 0.45;
  }

  for (const alias of product.aliases) {
    const aliasNorm = normalizeFaqText(alias);
    if (aliasNorm && messageNorm.includes(aliasNorm)) {
      boost += 0.35;
      break;
    }
  }

  const categoryNorm = normalizeFaqText(product.category);
  if (categoryNorm && messageNorm.includes(categoryNorm)) {
    boost += 0.08;
  }

  return tokenScore + boost;
}

function formatProductDetailReply(product) {
  const lines = [`Here is what I found for **${product.name}**:`];

  if (product.category) lines.push(`Category: ${product.category}`);
  if (product.shortDescription) lines.push(product.shortDescription);
  if (product.features.length) lines.push(`Key features: ${product.features.slice(0, 5).join(', ')}`);
  if (product.compatibility.length) lines.push(`Compatibility: ${product.compatibility.slice(0, 5).join(', ')}`);
  if (product.price) lines.push(`Price: ${product.price}`);
  if (product.url) lines.push(`More details: ${product.url}`);

  return lines.join('\n');
}

function getProductCatalogReply(message) {
  const products = loadProductCatalog();
  if (!products.length) return '';

  const messageNorm = normalizeFaqText(message);
  const messageTokens = tokenize(message);
  const isCatalogIntent = /\b(products?|models?|catalog|lineup|available|list|inventory)\b/i.test(messageNorm);

  if (!messageTokens.length && !isCatalogIntent) return '';

  if (isCatalogIntent && /\b(all|full|available|list|show)\b/i.test(messageNorm)) {
    const lines = ['📦 **Imported Product Catalog**'];
    products.slice(0, 24).forEach((product) => {
      lines.push(`🔹 **${product.name}**${product.category ? ` (${product.category})` : ''}`);
    });
    lines.push('');
    lines.push('Tell me the exact model name and I will return detailed specs.');
    return lines.join('\n');
  }

  const scored = products
    .map((product) => ({
      product,
      score: scoreProductMatch(messageNorm, messageTokens, product),
    }))
    .sort((a, b) => b.score - a.score);

  if (!scored.length || scored[0].score < PRODUCT_MATCH_THRESHOLD) return '';

  const topMatches = scored
    .filter((item) => item.score >= PRODUCT_MATCH_THRESHOLD)
    .slice(0, PRODUCT_TOP_MATCHES);

  if (topMatches.length === 1) {
    return formatProductDetailReply(topMatches[0].product);
  }

  const lines = ['I found multiple matching products in the imported catalog:'];
  topMatches.forEach(({ product }) => {
    const summary = product.shortDescription ? `: ${product.shortDescription}` : '';
    lines.push(`🔹 **${product.name}**${product.category ? ` (${product.category})` : ''}${summary}`);
  });
  lines.push('');
  lines.push('Send the exact model name for a detailed answer.');
  return lines.join('\n');
}

function loadCustomFaqs() {
  try {
    if (!fs.existsSync(CHATBOT_FAQ_PATH)) return [];

    const raw = fs.readFileSync(CHATBOT_FAQ_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const items = Array.isArray(parsed) ? parsed : (Array.isArray(parsed.items) ? parsed.items : []);

    return items
      .map((item) => {
        const questions = Array.isArray(item?.questions)
          ? item.questions.map((q) => String(q || '').trim()).filter(Boolean)
          : [];
        const answers = Array.isArray(item?.answers)
          ? item.answers.map((a) => String(a || '').trim()).filter(Boolean)
          : (item?.answer ? [String(item.answer).trim()] : []);

        return { questions, answers };
      })
      .filter((item) => item.questions.length > 0 && item.answers.length > 0);
  } catch (err) {
    console.warn('Custom FAQ load error:', err.message);
    return [];
  }
}

const SIMILARITY_THRESHOLD = 0.18;

function matchCustomFaq(message) {
  if (!message) return '';
  const msgTokens = tokenize(message);
  const msgNorm = normalizeFaqText(message);
  if (msgTokens.length === 0) return '';

  const customFaqs = loadCustomFaqs();
  let bestScore = 0;
  let bestAnswer = '';

  for (const faq of customFaqs) {
    for (const question of faq.questions) {
      const qNorm = normalizeFaqText(question);
      if (!qNorm) continue;

      // Exact / substring match (highest priority)
      if (msgNorm === qNorm || msgNorm.includes(qNorm) || qNorm.includes(msgNorm)) {
        return pickRandom(faq.answers);
      }

      // Similarity scoring
      const qTokens = tokenize(question);
      const score = jaccardSimilarity(msgTokens, qTokens) + bigramBonus(msgTokens, qTokens);
      if (score > bestScore) {
        bestScore = score;
        bestAnswer = pickRandom(faq.answers);
      }
    }
  }

  return bestScore >= SIMILARITY_THRESHOLD ? bestAnswer : '';
}

function getBotResponse(message) {
  const msg = message.toLowerCase().trim();
  const customReply = matchCustomFaq(msg);
  if (customReply) return customReply;

  if (/^(hi|hello|hey|good morning|good afternoon|good evening|kumusta|musta)\b/i.test(msg)) {
    return pickRandom(botResponses.greetings);
  }
  if (/\b(demo video|video demo|video demonstration|do you have a demo|have .*demo|show .*demo|show me how .*works|see .*demo|watch .*demo|where can i watch .*demo|access .*demonstration|demo link|share .*demo|example .*in action|steps visually|video version .*tutorial|tutorial\/?demo|youtube shorts?|youtube demo)\b/i.test(msg)) {
    return pickRandom(botResponses.demoVideo);
  }
  if (/\b(not working|damaged|broken|defective|replacement|issue|problem)\b/i.test(msg)) {
    return pickRandom(botResponses.damagedProduct);
  }
  if (/\b(contact|email|reach us|reach you|contact page|support team|customer support|talk to (?:someone|agent|you))\b/i.test(msg)) {
    return pickRandom(botResponses.contactSupport);
  }
  if (/\b(location|address|where are you located|where is your office|head office|showroom|based in)\b/i.test(msg)) {
    return pickRandom(botResponses.locationInfo);
  }
  if (/\b(available products?|products? available|product lines?|product list|catalog|what products|what is product|sample product|models? available|in stock|purchase)\b/i.test(msg)) {
    return pickRandom(botResponses.availableProducts);
  }
  if (/\b(customs|duty|duties|import fee|tax)\b/i.test(msg)) {
    return pickRandom(botResponses.customs);
  }
  if (/\b(warranty|guarantee)\b/i.test(msg)) {
    return pickRandom(botResponses.warranty);
  }
  if (/\b(shipping time|how long|delivery time|when will it arrive)\b/i.test(msg)) {
    return pickRandom(botResponses.shippingTime);
  }
  if (/\b(international shipping|ship internationally|worldwide shipping|ship worldwide)\b/i.test(msg)) {
    return pickRandom(botResponses.internationalShipping);
  }
  if (/\b(bulk|corporate order|wholesale|volume discount)\b/i.test(msg)) {
    return pickRandom(botResponses.bulkDiscount);
  }
  if (/\b(price|pricing|cost|how much)\b/i.test(msg)) {
    return pickRandom(botResponses.pricing);
  }
  if (/\b(manual|instructions?|setup guide|guide)\b/i.test(msg)) {
    return pickRandom(botResponses.manuals);
  }
  if (/\b(technical experience|beginner|easy to use|new user|first time)\b/i.test(msg)) {
    return pickRandom(botResponses.technicalExperience);
  }
  if (/\b(set up|setup|assemble|installation|hard to set up)\b/i.test(msg)) {
    return pickRandom(botResponses.setup);
  }
  if (/\b(flip|mirror display|reflect|reflection|reverse text)\b/i.test(msg)) {
    return pickRandom(botResponses.textFlip);
  }
  if (/\b(text size|font size|scroll(?:ing)? speed|display settings?)\b/i.test(msg)) {
    return pickRandom(botResponses.textControls);
  }
  if (/\b(smartphone|smartphones|tablet|tablets|ipad|phone support)\b/i.test(msg)) {
    return pickRandom(botResponses.deviceSupport);
  }
  if (/\b(dslr|mirrorless|video camera|camera compatibility|use .* camera)\b/i.test(msg)) {
    return pickRandom(botResponses.cameraCompatibility);
  }
  if (/\b(types?|models?|tablet-based|monitor-based|broadcast teleprompter)\b/i.test(msg)) {
    return pickRandom(botResponses.teleprompterTypes);
  }
  if (/\b(who can use|who is it for|ideal for|for beginners)\b/i.test(msg)) {
    return pickRandom(botResponses.targetUsers);
  }
  if (/\b(what is a teleprompter|what is teleprompter|teleprompter meaning)\b/i.test(msg)) {
    return pickRandom(botResponses.teleprompterDefinition);
  }
  if (/\b(personal information|privacy|secure data|data security)\b/i.test(msg)) {
    return pickRandom(botResponses.dataSecurity);
  }

  return pickRandom(botResponses.default);
}

// ─── API Routes ───────────────────────────────────────────────────────────────

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString(), service: 'Crystal Prompter API' });
});

// Create or get chat session
app.post('/api/chat/session', (req, res) => {
  try {
    const sessionId = uuidv4();
    db.prepare(`
      INSERT INTO chat_sessions (session_id) VALUES (?)
    `).run(sessionId);

    const welcomeMsg = botResponses.greetings[0];
    db.prepare(`
      INSERT INTO chat_messages (session_id, sender, message) VALUES (?, 'bot', ?)
    `).run(sessionId, welcomeMsg);

    res.json({ sessionId, welcomeMessage: welcomeMsg });
  } catch (err) {
    console.error('Session error:', err);
    res.status(500).json({ error: 'Failed to create session' });
  }
});

// Send message and get bot response
app.post('/api/chat/message', async (req, res) => {
  try {
    const { sessionId, message } = req.body;
    if (!sessionId || !message || message.trim().length === 0) {
      return res.status(400).json({ error: 'sessionId and message are required' });
    }
    if (message.length > 1000) {
      return res.status(400).json({ error: 'Message too long (max 1000 characters)' });
    }

    // Ensure session exists
    let session = db.prepare('SELECT * FROM chat_sessions WHERE session_id = ?').get(sessionId);
    if (!session) {
      db.prepare('INSERT INTO chat_sessions (session_id) VALUES (?)').run(sessionId);
      session = db.prepare('SELECT * FROM chat_sessions WHERE session_id = ?').get(sessionId);
    }

    const userMessage = message.trim();

    // Save user message
    db.prepare(`
      INSERT INTO chat_messages (session_id, sender, message) VALUES (?, 'user', ?)
    `).run(sessionId, userMessage);

    // Update last_active
    db.prepare('UPDATE chat_sessions SET last_active = CURRENT_TIMESTAMP WHERE session_id = ?').run(sessionId);

    // Detect user language
    const preferredLang = normalizeLang(session?.preferred_lang || 'en');
    const detectedLang = await detectLanguageSmart(userMessage, preferredLang);
    const replyLang = chooseReplyLanguage(detectedLang, preferredLang, userMessage);

    // Translate user message to English for matching/AI
    const normalizedMessage = detectedLang === 'en'
      ? userMessage
      : await translateText(userMessage, detectedLang, 'en');

    // 1. Primary source for product Q&A: imported product details
    const productReply = getProductCatalogReply(normalizedMessage);

    // 2. Secondary source: custom FAQ similarity (restores configured quick-reply flows)
    const faqReply = productReply ? '' : matchCustomFaq(normalizedMessage);

    // 3. Tertiary source: crystalprompter.com website index
    const websiteReply = (productReply || faqReply) ? '' : await getWebsiteSourceReply(normalizedMessage);
    let baseReply;
    if (productReply) {
      baseReply = productReply;
    } else if (faqReply) {
      baseReply = faqReply;
    } else if (websiteReply) {
      baseReply = websiteReply;
    } else {
      if (anthropic) {
        // 4. Claude AI (only if API key is configured)
        const aiReply = await getAIResponse(normalizedMessage);
        baseReply = aiReply || getBotResponse(normalizedMessage);
      } else {
        // 5. Keyword fallback (no API key needed)
        baseReply = getBotResponse(normalizedMessage);
      }
    }

    const botReply = replyLang === 'en'
      ? baseReply
      : await translateText(baseReply, 'en', replyLang);

    db.prepare('UPDATE chat_sessions SET preferred_lang = ?, last_active = CURRENT_TIMESTAMP WHERE session_id = ?')
      .run(replyLang, sessionId);

    // Save bot response
    db.prepare(`
      INSERT INTO chat_messages (session_id, sender, message) VALUES (?, 'bot', ?)
    `).run(sessionId, botReply);

    res.json({ reply: botReply, timestamp: new Date().toISOString() });
  } catch (err) {
    console.error('Message error:', err);
    res.status(500).json({ error: 'Failed to process message' });
  }
});

// Get chat history
app.get('/api/chat/history/:sessionId', (req, res) => {
  try {
    const { sessionId } = req.params;
    const messages = db.prepare(`
      SELECT sender, message, timestamp FROM chat_messages
      WHERE session_id = ? ORDER BY timestamp ASC
    `).all(sessionId);
    res.json({ messages });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get history' });
  }
});

// Contact form submission
app.post('/api/contact', (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Invalid email address' });
    }
    if (message.length > 2000) {
      return res.status(400).json({ error: 'Message too long (max 2000 characters)' });
    }

    db.prepare(`
      INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)
    `).run(name.trim(), email.trim().toLowerCase(), subject?.trim() || '', message.trim());

    res.json({ success: true, message: 'Thank you! We will respond within 24 hours.' });
  } catch (err) {
    console.error('Contact error:', err);
    res.status(500).json({ error: 'Failed to submit contact form' });
  }
});

// Newsletter subscription
app.post('/api/subscribe', (req, res) => {
  try {
    const { email } = req.body;
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Valid email is required' });
    }

    const existing = db.prepare('SELECT id FROM subscribers WHERE email = ?').get(email.toLowerCase());
    if (existing) {
      return res.json({ success: true, message: 'You are already subscribed!' });
    }

    db.prepare('INSERT INTO subscribers (email) VALUES (?)').run(email.toLowerCase());
    res.json({ success: true, message: 'Subscribed successfully! Welcome to Crystal Prompter.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to subscribe' });
  }
});

// Track page visit
app.post('/api/track', (req, res) => {
  try {
    const { sessionId, page } = req.body;
    const userAgent = req.headers['user-agent'] || '';
    db.prepare('INSERT INTO page_visits (session_id, page, user_agent) VALUES (?, ?, ?)').run(sessionId || null, page || '/', userAgent);
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false });
  }
});

// Admin: get all contacts (basic)
app.get('/api/admin/contacts', (req, res) => {
  try {
    const contacts = db.prepare('SELECT * FROM contacts ORDER BY created_at DESC').all();
    res.json({ contacts });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get contacts' });
  }
});

// Admin: get stats
app.get('/api/admin/stats', (req, res) => {
  try {
    const stats = {
      totalContacts: db.prepare('SELECT COUNT(*) as count FROM contacts').get().count,
      unreadContacts: db.prepare("SELECT COUNT(*) as count FROM contacts WHERE status='unread'").get().count,
      totalSubscribers: db.prepare('SELECT COUNT(*) as count FROM subscribers WHERE is_active=1').get().count,
      totalChatSessions: db.prepare('SELECT COUNT(*) as count FROM chat_sessions').get().count,
      totalMessages: db.prepare('SELECT COUNT(*) as count FROM chat_messages').get().count,
      totalVisits: db.prepare('SELECT COUNT(*) as count FROM page_visits').get().count,
    };
    res.json({ stats });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get stats' });
  }
});

// Serve index.html for all non-API routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (WEBSITE_SOURCE_ENABLED) {
  refreshWebsiteSource(true).catch((err) => {
    console.warn('Website source warm-up failed:', err.message);
  });

  const websiteRefreshTimer = setInterval(() => {
    refreshWebsiteSource(false).catch((err) => {
      console.warn('Website source refresh failed:', err.message);
    });
  }, WEBSITE_SOURCE_REFRESH_MS);

  if (typeof websiteRefreshTimer.unref === 'function') {
    websiteRefreshTimer.unref();
  }
}

// Start server
app.listen(PORT, () => {
  console.log(`\n🔮 Crystal Prompter server running at http://localhost:${PORT}`);
  console.log(`📊 Database: ${path.resolve(DB_PATH)}`);
  console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}\n`);
});

module.exports = app;
