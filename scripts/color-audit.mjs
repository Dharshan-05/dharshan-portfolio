import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Exact Allowed Color Palette per Master Contract
const ALLOWED_FAMILIES = {
  black: [
    '#000000', '#050505', '#090909', '#111111', '#191919'
  ],
  silver: [
    '#737373', '#777777', '#929292', '#B0B0B0', '#B8B8B8', '#C4C4C4', '#D8D8D8', '#E5E5E5', '#F0F0F0'
  ],
  crimson: [
    '#720018', '#8F001F', '#980020', '#B20D35', '#B30D35', '#DC143C', '#ED244D', '#F0204F'
  ]
};

const ALLOWED_HEX_NORMALIZED = new Set([
  ...ALLOWED_FAMILIES.black,
  ...ALLOWED_FAMILIES.silver,
  ...ALLOWED_FAMILIES.crimson,
  '#000', '#fff', '#ffffff' // pure white is allowed as specular highlight / silver-specular
].map(c => c.toLowerCase()));

const FORBIDDEN_COLOR_NAMES = [
  'blue', 'cyan', 'purple', 'violet', 'green', 'yellow', 'orange', 'gold',
  'indigo', 'pink', 'amber', 'emerald', 'teal', 'lime'
];

// Directories and files to audit
const TARGET_DIRS = ['src', 'public'];
const TARGET_FILES = ['index.html', 'tailwind.config.js'];

let violations = [];

function checkFile(filePath) {
  const content = readFileSync(filePath, 'utf-8');
  const lines = content.split('\n');

  lines.forEach((line, lineIdx) => {
    const trimmed = line.trim();
    // Skip comments or audit script itself
    if (filePath.includes('color-audit') || trimmed.startsWith('//') || trimmed.startsWith('/*')) {
      return;
    }

    // Check forbidden color names in class names or style values (e.g. text-blue-500, bg-green-500)
    for (const color of FORBIDDEN_COLOR_NAMES) {
      // Regex checking for tailwind class prefixes or css colors
      const regex = new RegExp(`\\b(?:text|bg|border|stroke|fill|shadow)-${color}\\b`, 'i');
      if (regex.test(line)) {
        violations.push({
          file: filePath,
          line: lineIdx + 1,
          issue: `Forbidden color class detected: "${color}" in line: ${trimmed.slice(0, 80)}`
        });
      }
    }

    // Check Hex colors
    const hexMatches = line.match(/#[0-9a-fA-F]{3,8}\b/g);
    if (hexMatches) {
      for (const hex of hexMatches) {
        const lower = hex.toLowerCase();
        // Ignore 8-digit hex if base 6-digit is allowed
        const base6 = lower.length === 9 ? lower.slice(0, 7) : lower;
        if (!ALLOWED_HEX_NORMALIZED.has(base6) && !ALLOWED_HEX_NORMALIZED.has(lower)) {
          violations.push({
            file: filePath,
            line: lineIdx + 1,
            issue: `Disallowed hex color "${hex}" found in line: ${trimmed.slice(0, 80)}`
          });
        }
      }
    }
  });
}

function walkDir(dir) {
  const files = readdirSync(dir);
  for (const file of files) {
    const fullPath = join(dir, file);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist') {
        walkDir(fullPath);
      }
    } else if (/\.(tsx|ts|js|jsx|css|html|svg)$/.test(file)) {
      checkFile(fullPath);
    }
  }
}

console.log('====================================================');
console.log('   DHARSHAN.SYS — ABSOLUTE THREE-COLOUR LAW AUDIT   ');
console.log('   ONLY BLACK, SILVER, AND CRIMSON FAMILIES ALLOWED  ');
console.log('====================================================');

TARGET_FILES.forEach(f => checkFile(f));
TARGET_DIRS.forEach(d => walkDir(d));

if (violations.length === 0) {
  console.log('\n✅ 100% PASS: Absolute Three-Colour Law Audit Passed.');
  console.log('   No forbidden blues, greens, purples, yellows, or foreign hex values found.');
  process.exit(0);
} else {
  console.error(`\n❌ FAIL: Found ${violations.length} color law violations:`);
  violations.forEach((v, i) => {
    console.error(`   ${i + 1}. [${v.file}:${v.line}] ${v.issue}`);
  });
  process.exit(1);
}
