#!/usr/bin/env node
const { readdirSync, readFileSync, statSync } = require("node:fs");
const { extname, join } = require("node:path");

const TARGET_DIR = process.argv[2] || ".";
const EXTENSIONS = new Set([".html", ".css", ".js", ".mjs", ".ts", ".tsx", ".jsx"]);
const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next"]);

const RULES = [
  {
    name: "Purple/indigo AI-slop color",
    regex: /#(6366f1|8b5cf6|a855f7|7c3aed|4f46e5)\b/gi,
    exts: new Set([".html", ".css", ".js", ".ts", ".tsx", ".jsx"]),
  },
  {
    name: "Desperate AI buzzword / hype copy",
    regex: /\b(revolutionize|unleash|supercharge|game-changer|cutting-edge|empower|leverage|harness|redefine|holistic|seamlessly transform)\b/gi,
    exts: new Set([".html", ".tsx", ".jsx"]),
  },
  {
    name: "Vibe-coding emoji chrome in UI markup",
    regex: /[\u{1F300}-\u{1FAFF}]/gu,
    exts: new Set([".html", ".tsx", ".jsx"]),
  },
  {
    name: "Gradient-text, bounce, or pulse slop class",
    regex: /\b(bg-clip-text|animate-bounce|animate-pulse)\b/g,
    exts: new Set([".html", ".css", ".tsx", ".jsx"]),
  },
  {
    name: "Dead href='#' placeholder link",
    regex: /\bhref\s*=\s*["']#["']/gi,
    exts: new Set([".html", ".tsx", ".jsx"]),
  },
  {
    name: "Inaccessible clickable div (use button or a)",
    regex: /<div[^>]*\bonclick\s*=/gi,
    exts: new Set([".html", ".tsx", ".jsx"]),
  },
  {
    name: "Default generic title (Document / Vite App / React App)",
    regex: /<title>\s*(document|vite app|react app)\s*<\/title>/gi,
    exts: new Set([".html"]),
  },
  {
    name: "Inline style attribute",
    regex: /\sstyle\s*=\s*["'][^"']+["']/gi,
    exts: new Set([".html"]),
  },
  {
    name: "Inline script block",
    regex: /<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?<\/script>/gi,
    exts: new Set([".html"]),
  },
  {
    name: "Native browser dialog (alert/confirm/prompt)",
    regex: /\b(alert|confirm|prompt)\s*\(/g,
    exts: new Set([".js", ".mjs", ".ts", ".tsx", ".jsx"]),
  },
  {
    name: "Placeholder / fake social proof copy",
    regex: /\b(lorem ipsum|john doe|jane doe|sarah j\.|acme corp|techcorp|99\.99% uptime|10,000\+)\b/gi,
    exts: EXTENSIONS,
  },
  {
    name: "Image missing alt attribute",
    regex: /<img(?![^>]*\balt=)[^>]*>/gi,
    exts: new Set([".html", ".tsx", ".jsx"]),
  },
];

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (IGNORE_DIRS.has(entry)) continue;
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      walk(fullPath, files);
    } else if (EXTENSIONS.has(extname(entry))) {
      files.push(fullPath);
    }
  }
  return files;
}

let issueCount = 0;
const cssFiles = [];

for (const file of walk(TARGET_DIR)) {
  const ext = extname(file);
  const content = readFileSync(file, "utf8");
  if (ext === ".css") cssFiles.push({ file, content });

  for (const rule of RULES) {
    if (!rule.exts.has(ext)) continue;
    const matches = content.match(rule.regex);
    if (matches) {
      issueCount += matches.length;
      console.log(`[FAIL] ${file}: ${rule.name} (${matches.length}x)`);
    }
  }
}

if (cssFiles.length > 0 && !cssFiles.some((f) => /@media\s*\(/i.test(f.content))) {
  issueCount += 1;
  console.log("[FAIL] CSS: No @media responsive breakpoints found for mobile/tablet.");
}

if (issueCount === 0) {
  console.log("[PASS] Zero AI-slop, hype copy, or structural issues found.");
  process.exit(0);
} else {
  console.log(`\nTotal issues flagged: ${issueCount}`);
  process.exit(1);
}
