/**
 * Every project on the site. Facts come from each repo's README at
 * github.com/Adhrit-Verma (read Nov 2026); where a resume line and a README
 * disagree, the README wins — it's what a reader can go and check.
 *
 * LookOut has no public repo (signed APK only), so its facts come from the
 * project's own PLAN.md and its site at lookoutapp.pages.dev.
 *
 * Each slug is also a scene id in city.ts: the project's district.
 */
import { GITHUB } from "./resume";

export type PixelIconName =
  | "lock"
  | "search"
  | "shield"
  | "mute"
  | "ask"
  | "check"
  | "loop"
  | "key"
  | "eye"
  | "layers"
  | "bolt"
  | "db"
  | "graph"
  | "grid"
  | "cam"
  | "gate"
  | "box";

export type Shot = { src: string; w: number; h: number; alt: string; caption: string };

export type Project = {
  slug: string;
  code: string;
  name: string;
  kind: string;
  year: string;
  status: string;
  tier: "featured" | "recovered";
  hook: string;
  problem: string;
  approach: string;
  perks: { icon: PixelIconName; title: string; text: string }[];
  tech: { name: string; role: string }[];
  /** `count` draws a pixel meter where one block is one unit — tests, phases. */
  metrics: { k: string; v: string; count?: number }[];
  flow: {
    nodes: { label: string; sub: string; hot?: boolean }[];
    /** a feedback edge, drawn back along the chain */
    loop?: { from: number; to: number; label: string };
    note: string;
  };
  bench?: {
    caption: string;
    legend: { a: string; b: string };
    rows: { k: string; a: number; b: number; unit: string; lowerIsBetter?: boolean }[];
  };
  shots: Shot[];
  /** a finished film with sound — click to play, never autoplays */
  film?: { src: string; poster: string; caption: string; duration: string };
  limits: string[];
  url: string;
};

const repo = (name: string) => `${GITHUB}/${name}`;

export const projects: Project[] = [
  {
    slug: "jimmy",
    code: "JMMY",
    name: "Jimmy",
    kind: "Local-first ambient assistant for Windows 11",
    year: "2026",
    status: "SHIPPED v1.0.6",
    tier: "featured",
    hook: "Remembers what you saw and heard, answers when you ask, and otherwise stays quiet.",
    problem:
      "You saw it, you heard it, and now you can't find it — the deadline on a tab you closed on Tuesday, the thing someone said on a call. Continuous capture is a commodity. The hard part is an assistant that knows when not to interrupt.",
    approach:
      "Screen text and nearby speech become one local, searchable history with a blurred screenshot for every moment. Say “Jimmy, …” out loud and the answer arrives beside the exact moments it came from. Built for six good interruptions an evening, not for throughput.",
    perks: [
      {
        icon: "lock",
        title: "Privacy by construction",
        text: "Faces are blurred before anything is written, and a test re-runs face detection on the saved JPEG and requires zero hits. There is no faces table — the absence is the design.",
      },
      {
        icon: "search",
        title: "Hybrid recall",
        text: "SQLite FTS5 keyword matches fused with local bge-m3 meaning search, so “consulting application” finds a page titled “McKinsey Forward”.",
      },
      {
        icon: "shield",
        title: "The model never writes a card",
        text: "It only answers yes/no questions. Code writes the card from words that exist in the evidence and real timestamps, so a card can't contain anything invented.",
      },
      {
        icon: "mute",
        title: "Knows when to shut up",
        text: "At most 4 cards an hour, never two within 10 minutes. Dismiss one and it stays quiet for 30. Silence is the default.",
      },
      {
        icon: "ask",
        title: "Asks back",
        text: "“What's this?” could mean the screen now or one from last week — so it asks, then waits for a spoken answer. No wake word needed for the reply.",
      },
      {
        icon: "box",
        title: "Ships like a product",
        text: "A Windows installer that brings its own Python and models, checks its own SHA-256, and updates itself with 0.5 MB patches. CI builds it on a clean VM and tests the install path on another.",
      },
      {
        icon: "gate",
        title: "Guards are code, not prompts",
        text: "Once it can click, on-screen text is exactly where an injection would hide. A policy layer in code judges every action, whatever model proposed it — and after each action, code verifies the result rather than trusting the model's word.",
      },
    ],
    tech: [
      { name: "Python 3.12", role: "Capture loop, store, trigger gate" },
      { name: "DXGI + UI Automation", role: "Screen frames and on-screen text" },
      { name: "Whisper large-v3-turbo", role: "Local speech-to-text" },
      { name: "SQLite + FTS5", role: "History and keyword search" },
      { name: "bge-m3 (Ollama)", role: "Local meaning search" },
      { name: "qwen2.5:3b (Ollama)", role: "Yes/no card decisions" },
      { name: "Gemini / NVIDIA", role: "Spoken answers and agent steps" },
      { name: "Electron + React", role: "Click-through overlay" },
      { name: "Inno Setup + CI", role: "One-file installer, self-updating" },
      { name: "MCP", role: "Read-only recall for Claude Desktop" },
    ],
    metrics: [
      { k: "Assert-based checks", v: "175", count: 175 },
      { k: "Decisions written down", v: "52", count: 52 },
      { k: "Spoken-command accuracy", v: "95%" },
      { k: "Card ceiling", v: "4/hr" },
    ],
    flow: {
      nodes: [
        { label: "Capture", sub: "DXGI frames · UI text · mic" },
        { label: "Blur", sub: "faces blurred, exclusions first", hot: true },
        { label: "Store", sub: "SQLite FTS5 · bge-m3 vectors" },
        { label: "Gate / route", sub: "rules, then qwen2.5:3b" },
        { label: "Overlay", sub: "answer beside its evidence", hot: true },
      ],
      note: "Capture never leaves the laptop — only the evidence shown with an answer does.",
    },
    bench: {
      caption:
        "Measured on the same laptop before and after the performance and agent passes. From the repo's decision log (D38, D48).",
      legend: { a: "After", b: "Before" },
      rows: [
        { k: "Spoken-command accuracy, 130 real commands", a: 95, b: 71, unit: "%" },
        { k: "History search", a: 0.5, b: 2.8, unit: "s", lowerIsBetter: true },
        { k: "Capture start-up", a: 2.8, b: 14.6, unit: "s", lowerIsBetter: true },
      ],
    },
    shots: [
      {
        src: "/work/jimmy-answer.webp",
        w: 1600,
        h: 902,
        alt: "Jimmy answering the question 'what was that fellowship application I saw on Tuesday?': two evidence screenshots with timestamps on the left, a spoken answer panel on the right.",
        caption: "A spoken question, answered beside the two moments it came from",
      },
      {
        src: "/work/jimmy-timeline.webp",
        w: 1200,
        h: 814,
        alt: "Jimmy's timeline window: search results, a preview, and a minute-by-minute strip of blurred screenshots.",
        caption: "The timeline — a day as a strip of blurred moments",
      },
      {
        src: "/work/jimmy-askback.webp",
        w: 700,
        h: 384,
        alt: "Jimmy asking whether 'this' means what is on screen now or something seen earlier.",
        caption: "It asks when it isn't sure",
      },
    ],
    film: {
      src: "/work/video/jimmy-film.mp4",
      poster: "/work/video/jimmy-film.jpg",
      caption: "Launch film — the real overlay and the real model, run on an invented set of pages",
      duration: "1:06",
    },
    limits: [
      "The vision models the free key can reach are mid-size, so a picture alone — a canvas, a video — is described less exactly than a window's text.",
      "The installer isn't code-signed yet, so Windows shows a SmartScreen warning on first run.",
      "A face embedding is a biometric template under India's DPDP Act even if never persisted. The design shrinks that exposure substantially; it doesn't take it to zero.",
      "The latest voice, GPU and memory upgrades are built behind flags and not yet measured on real hardware.",
    ],
    url: repo("Jimmy"),
  },
  {
    slug: "contrast",
    code: "CNTR",
    name: "Contrast",
    kind: "AI-assisted accessibility auditing & remediation",
    year: "2026",
    status: "PRODUCTION",
    tier: "featured",
    hook: "Fixes the accessibility failures automated scanners can only shrug at — then re-tests every fix in a fresh browser before daring to call it fixed.",
    problem:
      "Scanners catch missing alt text but not useless alt text, and none of them write the fix. Human auditors spend their hours on the measurable half of the job instead of the judgment calls only they can make.",
    approach:
      "Crawl the site — including pages behind a login — measure everything a machine can prove, ask a model only about what machines are bad at, write remediation grounded in WCAG, then inject each fix into a fresh page and re-scan it. A capacity multiplier for auditors, not a replacement.",
    perks: [
      {
        icon: "eye",
        title: "Measured ≠ assessed",
        text: "Findings a machine measured and findings a model judged are shown differently everywhere. The report states its own limits on the page, not in a footnote.",
      },
      {
        icon: "loop",
        title: "Every fix is verified",
        text: "Injected into a fresh browser and re-scanned: resolved and no new violations. Up to three attempts, then it escalates to a human instead of guessing.",
      },
      {
        icon: "key",
        title: "Sign-ins are an interruption",
        text: "It detects a login wall mid-crawl, stops, and lets you sign in inside the panel. Credentials are never stored — only the session, encrypted with AES-256-GCM.",
      },
      {
        icon: "check",
        title: "Audits itself",
        text: "Zero axe violations across six views in both themes, and that is a build condition. Every feature is keyboard-operable.",
      },
      {
        icon: "layers",
        title: "An audit is a version",
        text: "Runs stack like commits. The change line between runs is measured by fingerprint, so “fixed” means gone — not renumbered.",
      },
    ],
    tech: [
      { name: "Node.js 22", role: "Runtime — no build step, no framework" },
      { name: "LangGraph", role: "Phase 7 orchestration, interrupt() for humans" },
      { name: "Puppeteer", role: "Robots-aware crawl, embedded browser" },
      { name: "axe-core + Lighthouse", role: "The measured findings" },
      { name: "Google Gemini API", role: "Judgment calls and remediation" },
      { name: "RAG over WCAG 2.2", role: "Grounds every proposed fix" },
      { name: "SQLite", role: "Graph checkpoints and run history" },
    ],
    metrics: [
      { k: "Pipeline phases", v: "7", count: 7 },
      { k: "Test suite", v: "72", count: 72 },
      { k: "Axe violations in its UI", v: "0" },
      { k: "Fix attempts before a human", v: "3", count: 3 },
    ],
    flow: {
      nodes: [
        { label: "Crawl", sub: "read-only, same-origin" },
        { label: "Scan", sub: "axe · a11y tree · keyboard" },
        { label: "Assess", sub: "the judgment calls" },
        { label: "Retrieve", sub: "RAG over WCAG + house rules" },
        { label: "Fix", sub: "HTML / ARIA / CSS", hot: true },
        { label: "Verify", sub: "fresh browser re-scan", hot: true },
      ],
      loop: { from: 5, to: 4, label: "regressed · < 3 tries" },
      note: "Puppeteer and axe are called directly — deterministic tools don't need an agent wrapper.",
    },
    shots: [
      {
        src: "/work/contrast-overview.webp",
        w: 1280,
        h: 820,
        alt: "Contrast audit overview: a run listing 75 findings across 3 pages, with a severity breakdown of 36 critical, 12 serious and 27 moderate, and a banner stating that automated testing detects roughly 30-40% of WCAG issues.",
        caption: "Run overview — measured findings separated from model judgments",
      },
      {
        src: "/work/contrast-findings.webp",
        w: 1280,
        h: 820,
        alt: "Contrast findings view, listing individual accessibility violations with their severity and location.",
        caption: "Findings, filterable by certainty and severity",
      },
      {
        src: "/work/contrast-composer.webp",
        w: 1280,
        h: 820,
        alt: "Contrast remediation composer in its light theme, showing a proposed code fix for an accessibility issue.",
        caption: "Remediation composer, light theme",
      },
    ],
    limits: [
      "Automated testing catches roughly 30–40% of WCAG issues. Nothing it produces is a conformance claim.",
      "A fix that couldn't be verified is labelled a suggestion, never a fix.",
      "Source-available rather than open source: viewing is open, using it isn't.",
    ],
    url: repo("Contrast"),
  },
  {
    slug: "clauseguard",
    code: "CLGD",
    name: "ClauseGuard",
    kind: "Multi-agent contract & policy review pipeline",
    year: "2026",
    status: "23 TESTS PASSING",
    tier: "featured",
    hook: "Upload a contract, get back a risk verdict — so a human reviewer starts from a report instead of a blank document.",
    problem:
      "Legal, procurement and compliance teams read long contracts by hand to spot auto-renewal traps, low liability caps and one-sided indemnity. It's slow, inconsistent between reviewers, and doesn't scale.",
    approach:
      "Three LangGraph agents automate the first pass: the Extractor segments the document into labeled clauses, the Risk Analyzer checks each against a configurable rule set, and the Summarizer writes a plain-English verdict.",
    perks: [
      {
        icon: "shield",
        title: "Validated hand-offs",
        text: "Every hand-off between agents is checked against a Pydantic schema, so a malformed step fails loudly instead of flowing downstream.",
      },
      {
        icon: "search",
        title: "Hybrid retrieval that degrades",
        text: "BM25 keyword search fused with local Ollama embeddings by reciprocal rank fusion — and keyword-only, automatically, when no embedding model is present.",
      },
      {
        icon: "bolt",
        title: "Two backends, chosen per run",
        text: "Local Ollama for free offline runs, the Anthropic API for higher-quality paid ones. One LLM seam, so tests mock exactly one thing.",
      },
      {
        icon: "check",
        title: "Evals, not vibes",
        text: "An eval harness scores the model on labeled documents — recall, precision, latency, tokens and cost per case — separate from the 23 offline unit tests.",
      },
    ],
    tech: [
      { name: "Python", role: "Pipeline and rules" },
      { name: "LangGraph", role: "Three-agent state graph" },
      { name: "FastAPI", role: "POST /review, history, web UI" },
      { name: "Pydantic", role: "Schema on every hand-off" },
      { name: "Ollama", role: "qwen2.5:7b + nomic-embed-text, local" },
      { name: "Anthropic API", role: "Paid, higher-quality backend" },
      { name: "SQLite", role: "Review audit history" },
      { name: "pytest", role: "23 tests, every LLM call mocked" },
    ],
    metrics: [
      { k: "Specialised agents", v: "3", count: 3 },
      { k: "Test suite", v: "23", count: 23 },
      { k: "LLM backends", v: "2", count: 2 },
    ],
    flow: {
      nodes: [
        { label: "Upload", sub: "PDF or text" },
        { label: "Extractor", sub: "labeled clauses" },
        { label: "Risk Analyzer", sub: "rules × BM25 + embeddings", hot: true },
        { label: "Summarizer", sub: "plain-English summary" },
        { label: "Verdict", sub: "e.g. HIGH_RISK", hot: true },
      ],
      note: "Every arrow here is a Pydantic-validated hand-off.",
    },
    shots: [],
    limits: [
      "No retry yet when the model returns malformed JSON.",
      "No OCR — scanned PDFs aren't readable.",
      "No human-review queue for low-confidence extractions.",
    ],
    url: repo("ClauseGuard"),
  },
  {
    slug: "tablefox",
    code: "TBFX",
    name: "TableFox",
    kind: "PostgreSQL schema intelligence for AI agents (MCP server)",
    year: "2026",
    status: "67 / 67 ANSWERS MATCH",
    tier: "featured",
    hook: "An agent pointed at a database doesn't know the schema. Pasting the whole dump into every prompt is the usual fix — this is the better one.",
    problem:
      "A schema dump in the prompt grows with the database, costs tokens on every turn, and still produces hallucinated table names.",
    approach:
      "Map the database into a searchable graph of tables, columns and relationships. The agent retrieves the few relations a question needs, drafts bounded SQL, and runs it through a read-only guard. Two MCP calls per task, one connection checkout.",
    perks: [
      {
        icon: "graph",
        title: "Bounded context",
        text: "BM25F ranks relations over schema text, declared foreign-key joins are added, and the result is packed into a byte-bounded context — not the whole dump.",
      },
      {
        icon: "gate",
        title: "Guarded execution",
        text: "Every batch runs in one pooled, read-only transaction: EXPLAIN plan and cost-ceiling policy first, then execute, on a minimal-privilege role.",
      },
      {
        icon: "db",
        title: "Never indexes your rows",
        text: "Only schema is indexed. Nothing about application rows is ever stored or cached.",
      },
      {
        icon: "check",
        title: "Honest benchmark",
        text: "70 questions × 3 runs against a deliberately messy 71-table, 25-million-row database — with the places it is still weak printed next to the places it wins.",
      },
    ],
    tech: [
      { name: "Python 3.11", role: "Server and retrieval" },
      { name: "MCP", role: "database_task_context · database_readonly_batch" },
      { name: "PostgreSQL", role: "Read-only, connection-pooled role" },
      { name: "BM25F", role: "Ranks relations over schema text" },
      { name: "FastAPI", role: "Backend for the UI" },
      { name: "Next.js", role: "Schema explorer UI" },
      { name: "pytest", role: "67 tests" },
    ],
    metrics: [
      { k: "Warm median per question", v: "80ms" },
      { k: "Needed tables in top 6", v: "96.9%" },
      { k: "Answers identical to direct SQL", v: "67/67", count: 67 },
      { k: "Write attempts refused", v: "17/17", count: 17 },
    ],
    flow: {
      nodes: [
        { label: "Question", sub: "from the agent" },
        { label: "Rank", sub: "BM25F over schema text", hot: true },
        { label: "Join", sub: "declared FK edges" },
        { label: "Pack", sub: "byte-bounded context" },
        { label: "Guard", sub: "EXPLAIN · policy · read-only", hot: true },
        { label: "Rows", sub: "compact columnar" },
      ],
      note: "Two MCP calls per task. One database connection checkout.",
    },
    bench: {
      caption:
        "A deliberately messy 71-table, 25-million-row PostgreSQL database (10 schemas, 748 columns, 147 foreign keys, 3.9 GB), 70 questions in 10 categories, each run 3 times. The comparison is what a careful developer does without it: catalog searches, then hand-written SQL on a fresh connection. One machine; yours will vary.",
      legend: { a: "TableFox", b: "Catalog search + direct SQL" },
      rows: [
        { k: "Warm median per question", a: 80, b: 282, unit: "ms", lowerIsBetter: true },
        { k: "95th percentile", a: 482, b: 690, unit: "ms", lowerIsBetter: true },
        { k: "Estimated tokens per question", a: 2395, b: 2493, unit: "", lowerIsBetter: true },
      ],
    },
    shots: [],
    limits: [
      "The token saving is now small — 2,395 against 2,493 — because the packs carry types, dates, amounts and status values. The win is speed and retrieval accuracy, not tokens.",
      "Cold start is 2.5 s from a new process to the first answer; it only pulls ahead from the second question on.",
      "The personal-data check recognises columns by name, so a value kept in a generically named column (an audit table's `old_value`) is not detected. Keep such tables out of the read-only user's grants.",
      "Vague questions written by someone else reach 81% — below the 96.9% on the main set.",
    ],
    url: repo("TableFox"),
  },
  {
    slug: "lookout",
    code: "LKOT",
    name: "LookOut",
    kind: "Consent-based presence for two Android phones",
    year: "2026",
    status: "PUBLISHED v1.9",
    tier: "featured",
    hook: "Two paired phones sharing live status, where every sensitive request needs the other person to tap accept — and the server can't open your photos or camera.",
    problem:
      "Apps in this category are built the easy way: one phone reads the other's data on a schedule, the vendor holds the photos, and nobody is asked. That is the stalkerware pattern, and it is also a design failure — the interesting version is the one where consent is structural and the server is untrusted.",
    approach:
      "Both phones install, both grant, and every camera, call-log or live request raises a prompt the partner must accept before anything is captured. Media is encrypted on the phone that made it and decrypted only on the other one, so for media Firestore and Cloudflare are only a relay. Built entirely on free tiers — no paid plan, no server to run.",
    perks: [
      {
        icon: "lock",
        title: "The server can't open your media",
        text: "Each phone generates an EC P-256 pair whose private key is wrapped by an Android Keystore AES key. Both derive the same AES-256-GCM key over ECDH + HKDF-SHA256. Google and Cloudflare carry photos, call lists and camera frames they cannot read. Status such as battery and places is access-controlled, not end-to-end encrypted.",
      },
      {
        icon: "gate",
        title: "Consent is structural, not a setting",
        text: "Camera and call-log requests exist only as a prompt the partner answers. Android 11+ blocks background camera anyway, so capture physically cannot start before the accept tap — the platform enforces what the design promises.",
      },
      {
        icon: "bolt",
        title: "Rings a phone that is on silent",
        text: "A high-priority FCM data message raises a full-screen intent and plays on the alarm stream. The push server is a Cloudflare Worker, because Firebase Cloud Functions needs a paid plan and this had to cost nothing.",
      },
      {
        icon: "cam",
        title: "Live camera without a TURN server",
        text: "WebRTC needs TURN, and free TURN does not exist. Instead a Durable Object relays encrypted WebP frames at about 6 fps, skipping frames that did not change — worse than WebRTC, and the only version that ships on a free tier.",
      },
      {
        icon: "eye",
        title: "Geofences that help rather than watch",
        text: "Places read as “At Home since 7:40 PM”, not coordinates. Arrival needs a 2-minute dwell, leaving needs a clearly-outside fix, and the same alert never repeats within 20 minutes — tuned so it cannot become a surveillance feed.",
      },
    ],
    tech: [
      { name: "Kotlin + Jetpack Compose", role: "The whole app, no image assets" },
      { name: "Firebase Auth + Firestore", role: "Pairing and realtime sync" },
      { name: "Cloudflare Workers", role: "Push and the live-frame Durable Object" },
      { name: "Android Keystore", role: "Wraps each phone's private key" },
      { name: "ECDH P-256 + HKDF", role: "Shared AES-256-GCM key" },
      { name: "WorkManager", role: "Periodic status upload" },
      { name: "Play services geofencing", role: "Places, arrival and leaving" },
      { name: "JUnit", role: "Crypto and usage unit tests" },
    ],
    metrics: [
      { k: "Published version", v: "v1.9" },
      { k: "Kotlin source files", v: "22", count: 22 },
      { k: "Monthly server cost", v: "₹0" },
      { k: "Live relay", v: "~6 fps" },
    ],
    flow: {
      nodes: [
        { label: "Ask", sub: "a request doc is written" },
        { label: "Push", sub: "Cloudflare Worker · high-priority FCM" },
        { label: "Consent", sub: "partner taps accept, every time", hot: true },
        { label: "Capture", sub: "foreground service · CameraX" },
        { label: "Encrypt", sub: "AES-256-GCM on the phone", hot: true },
        { label: "Relay", sub: "deleted once both phones have it" },
      ],
      note: "Nothing is captured before the accept, and captured media never reaches a server in readable form.",
    },
    shots: [],
    limits: [
      "Android only. None of the ringing, call-log, camera or wallpaper features are possible on iOS.",
      "Reading the call log puts it under Google's restricted-permission and stalkerware policies, so it is distributed as a signed APK rather than through the Play Store.",
      "The vault has no cloud backup by design — a reinstalled phone starts empty with new keys, and undelivered moments can no longer be decrypted.",
      "OEM battery managers (Xiaomi, Oppo, Vivo, Samsung) stop background sync unless the user grants a battery-optimization exemption; the app has to ask, and can only ask.",
      "Not yet seen live: a real geofence enter/exit, and end-to-end encryption running between two phones both on the latest build.",
    ],
    url: "https://lookoutapp.pages.dev",
  },
  {
    slug: "gdc",
    code: "GDC",
    name: "Gradient Dense Code",
    kind: "A QR code whose modules hold levels, not bits",
    year: "2025–26",
    status: "FORMAT v11",
    tier: "recovered",
    hook: "Standard QR geometry, but every data module is printed at one of 4, 8 or 16 gray levels — 2 to 3× the data in the same area.",
    problem:
      "A QR module stores exactly one bit: black or white. The largest QR code tops out at 2,953 bytes, however good the printer and camera are.",
    approach:
      "Keep everything that makes QR frameable — finders, timing lines, alignment and format areas, quiet zone — and let each data module carry 2–4 bits as calibrated gray (or RGB) levels, with a decoder built to survive real cameras.",
    perks: [
      {
        icon: "grid",
        title: "2–4 bits per module",
        text: "4, 8 or 16 levels per module; zlib is applied automatically when the payload compresses.",
      },
      {
        icon: "key",
        title: "Self-describing",
        text: "The profile — levels, gray or RGB, ECC — is BCH-coded into QR's own format modules, so the decoder needs no settings.",
      },
      {
        icon: "cam",
        title: "Built for real cameras",
        text: "Homography plus a moving-least-squares residual field for lens and paper curl, lighting correction from known modules, per-channel k-means, and decision-feedback deblurring.",
      },
      {
        icon: "eye",
        title: "Still frames like QR",
        text: "OpenCV's standard QR detector locates the symbol — a test checks it.",
      },
    ],
    tech: [
      { name: "Python 3.12", role: "Encoder, decoder, CLI" },
      { name: "Reed-Solomon", role: "QR-matched L/M/Q/H parity" },
      { name: "BCH + CRC-16", role: "Profile and payload integrity" },
      { name: "OpenCV", role: "Finder detection, webcam scan" },
      { name: "k-means (1-D)", role: "Level clustering per channel" },
      { name: "zlib", role: "Automatic compression" },
    ],
    metrics: [
      { k: "Bits per module", v: "2–4" },
      { k: "40-L capacity, 8 gray", v: "8,883B" },
      { k: "Format revisions", v: "11", count: 11 },
      { k: "Tests", v: "7", count: 7 },
    ],
    flow: {
      nodes: [
        { label: "Payload", sub: "zlib if smaller" },
        { label: "Header", sub: "format · length · CRC-16" },
        { label: "Reed-Solomon", sub: "QR L/M/Q/H shares", hot: true },
        { label: "Interleave", sub: "then whitening" },
        { label: "Levels", sub: "Gray-coded, 4 / 8 / 16", hot: true },
        { label: "Place", sub: "QR's zigzag order" },
      ],
      note: "Decoding runs it backwards through lighting correction, k-means and deblur.",
    },
    bench: {
      caption: "Incompressible bytes at error-correction level M, same symbol version. From the repo's capacity table.",
      legend: { a: "GDC · 4 gray", b: "Standard QR" },
      rows: [
        { k: "Version 10 (57×57)", a: 421, b: 213, unit: "B" },
        { k: "Version 40 (177×177)", a: 4585, b: 2331, unit: "B" },
      ],
    },
    shots: [
      {
        src: "/work/gdc-vs-qr.webp",
        w: 1540,
        h: 450,
        alt: "A standard QR code beside a same-size Gradient Dense Code whose modules are drawn in several gray levels.",
        caption: "Same size, same geometry — modules hold levels",
      },
      {
        src: "/work/gdc-camera.webp",
        w: 1160,
        h: 450,
        alt: "A simulated camera capture of a GDC symbol with perspective, blur and a warm cast, next to the recovered module grid.",
        caption: "Recovery from a simulated phone capture",
      },
    ],
    limits: [
      "Only the GDC decoder reads the payload. Phone QR apps recognise the shape but not the levels.",
      "Robustness numbers come from simulation; real printer and phone validation is the next step.",
      "16 levels and RGB need sharp, high-resolution captures — JPEG chroma subsampling hurts RGB in particular.",
    ],
    url: repo("GDC"),
  },
  {
    slug: "tasx",
    code: "TASX",
    name: "Self-Extending Agents",
    kind: "Two-agent system that grows reviewable skills",
    year: "2026",
    status: "REFERENCE BUILD",
    tier: "recovered",
    hook: "A User Agent answers requests; a Builder Agent writes a new skill when none exists — sandboxed and approved before it can ever be invoked.",
    problem:
      "An agent that can write its own tools is only safe if new capability can't run the moment it's generated.",
    approach:
      "Split the roles. The User Agent only invokes skills from an approved registry. When one is missing, the Builder Agent produces an isolated skill package that must pass sandbox checks and an explicit approval before it can be called.",
    perks: [
      {
        icon: "gate",
        title: "Approval gate",
        text: "Nothing generated is invocable until it has been tested in the sandbox and explicitly approved.",
      },
      {
        icon: "box",
        title: "Isolated packages",
        text: "Each new capability is a reviewable package, inspectable over the API before anyone approves it.",
      },
      {
        icon: "check",
        title: "Standard-library core",
        text: "The core logic uses only Python's standard library, so it's testable without installing anything.",
      },
    ],
    tech: [
      { name: "Python", role: "Agents, registry, sandbox — stdlib only" },
      { name: "FastAPI", role: "Chat, builder and skill endpoints" },
      { name: "unittest", role: "Test discovery, no dependencies" },
    ],
    metrics: [
      { k: "Agents", v: "2", count: 2 },
      { k: "API endpoints", v: "6", count: 6 },
    ],
    flow: {
      nodes: [
        { label: "Request", sub: "POST /chat" },
        { label: "User Agent", sub: "checks the registry" },
        { label: "Builder Agent", sub: "writes a skill package", hot: true },
        { label: "Sandbox", sub: "POST /skills/{id}/test" },
        { label: "Approve", sub: "explicit, by a human", hot: true },
        { label: "Invoke", sub: "only approved skills" },
      ],
      note: "If a skill already exists and is approved, the request goes straight to Invoke.",
    },
    shots: [],
    limits: [],
    url: repo("two-agent-self-extending-ai-system"),
  },
];

export const featured = projects.filter((p) => p.tier === "featured");
export const recovered = projects.filter((p) => p.tier === "recovered");
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
