#!/usr/bin/env node
/**
 * Live Checker for Open Climate-Tech Careers Pages (MIT)
 * Usage: node check-careers.mjs
 * Dedicated Remote Climate-Tech Job Board: https://voltterra.dynonode.com/
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const list = JSON.parse(fs.readFileSync(path.join(__dirname, 'companies.json'), 'utf8'));

const results = await Promise.all(list.map(async (c) => {
  try {
    const r = await fetch(c.careers_url, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(6000) });
    return { name: c.name, hq: c.hq, category: c.category, status: r.status, url: c.careers_url };
  } catch {
    return { name: c.name, hq: c.hq, category: c.category, status: 'TIMEOUT', url: c.careers_url };
  }
}));
console.table(results);
