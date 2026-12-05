#!/usr/bin/env node
/**
 * FTP deploy script for Plesk hosting.
 *
 * Usage:
 *   npm run deploy            # incremental upload (skip unchanged files)
 *   npm run deploy -- --clean # wipe remote target first, then upload everything
 *   npm run deploy -- --full  # force re-upload every file (no wipe)
 *
 * Required .env vars:
 *   FTP_HOST         e.g. motionsixstudio.com  (or the server IP shown in Plesk)
 *   FTP_USER         e.g. myuser               (System user shown in Plesk)
 *   FTP_PASSWORD     the FTP password
 *   FTP_REMOTE_DIR   e.g. /httpdocs            (default: /httpdocs)
 *   FTP_SECURE       true|false                (default: true — FTPS explicit)
 *   FTP_PORT         default: 21
 */

import { Client } from 'basic-ftp';
import { config as loadEnv } from 'dotenv';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join, posix, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

loadEnv();

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(__dirname, '..');
const distDir = resolve(projectRoot, 'dist');
const manifestPath = resolve(projectRoot, '.deploy-manifest.json');

const args = new Set(process.argv.slice(2));
const CLEAN = args.has('--clean');
const FULL = args.has('--full');

const {
  FTP_HOST,
  FTP_USER,
  FTP_PASSWORD,
  FTP_REMOTE_DIR = '/httpdocs',
  FTP_SECURE = 'true',
  FTP_PORT = '21',
} = process.env;

function die(msg) {
  console.error(`\n[deploy] ERROR: ${msg}\n`);
  process.exit(1);
}

if (!FTP_HOST || !FTP_USER || !FTP_PASSWORD) {
  die('Missing FTP_HOST / FTP_USER / FTP_PASSWORD in .env');
}
if (!existsSync(distDir)) {
  die(`dist/ folder not found at ${distDir}. Run "npm run build" first.`);
}

async function walk(dir, acc = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, acc);
    else if (entry.isFile()) acc.push(full);
  }
  return acc;
}

async function hashFile(path) {
  const buf = await readFile(path);
  return createHash('sha1').update(buf).digest('hex');
}

async function loadManifest() {
  if (FULL || CLEAN || !existsSync(manifestPath)) return {};
  try {
    return JSON.parse(await readFile(manifestPath, 'utf8'));
  } catch {
    return {};
  }
}

function fmtBytes(n) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

async function main() {
  const startedAt = Date.now();
  let client = new Client(30_000);

  const files = await walk(distDir);
  const prevManifest = await loadManifest();
  const nextManifest = {};

  const plan = [];
  let totalBytes = 0;
  for (const abs of files) {
    const rel = relative(distDir, abs).split(/[\\/]/).join('/');
    const hash = await hashFile(abs);
    nextManifest[rel] = hash;
    if (prevManifest[rel] === hash) continue;
    const s = await stat(abs);
    plan.push({ abs, rel, size: s.size });
    totalBytes += s.size;
  }

  console.log(`[deploy] Target : ftp${FTP_SECURE === 'true' ? 's' : ''}://${FTP_USER}@${FTP_HOST}${FTP_REMOTE_DIR}`);
  console.log(`[deploy] Files  : ${files.length} total, ${plan.length} to upload (${fmtBytes(totalBytes)})`);
  if (CLEAN) console.log('[deploy] Mode   : --clean (wipe remote directory first)');
  else if (FULL) console.log('[deploy] Mode   : --full (re-upload everything)');
  else console.log('[deploy] Mode   : incremental (skip unchanged)');

  if (plan.length === 0 && !CLEAN) {
    console.log('[deploy] Nothing to do — remote is already up to date.');
    return;
  }

  // Some hosts reset the idle control socket during long uploads (ECONNRESET).
  // connect() opens a fresh session so the upload loop can recover.
  async function connect() {
    client.close();
    client = new Client(30_000);
    client.ftp.verbose = false;
    await client.access({
      host: FTP_HOST,
      user: FTP_USER,
      password: FTP_PASSWORD,
      port: Number(FTP_PORT),
      secure: FTP_SECURE === 'true',
      secureOptions: { rejectUnauthorized: false },
    });
  }

  // Progress manifest: saved after every file, so a failed run can resume.
  const progress = { ...prevManifest };
  const saveProgress = () => writeFile(manifestPath, JSON.stringify(progress, null, 2));

  try {
    await connect();
    console.log('[deploy] Connected.');

    await client.ensureDir(FTP_REMOTE_DIR);

    if (CLEAN) {
      console.log('[deploy] Clearing remote directory...');
      await client.clearWorkingDir();
      console.log('[deploy] Uploading full dist/ ...');
      await client.uploadFromDir(distDir);
    } else {
      let uploaded = 0;
      let bytesDone = 0;
      for (const item of plan) {
        const remotePath = posix.join(FTP_REMOTE_DIR, item.rel);
        const remoteDir = posix.dirname(remotePath);
        for (let attempt = 1; ; attempt++) {
          try {
            await client.ensureDir(remoteDir);
            await client.cd(FTP_REMOTE_DIR);
            await client.uploadFrom(item.abs, item.rel);
            break;
          } catch (err) {
            if (attempt >= 4) throw err;
            console.log(`[deploy] ${err?.message ?? err} on ${item.rel} — reconnecting (try ${attempt + 1}/4)`);
            await new Promise((r) => setTimeout(r, 2000 * attempt));
            await connect();
          }
        }
        progress[item.rel] = nextManifest[item.rel];
        await saveProgress();
        uploaded++;
        bytesDone += item.size;
        const pct = totalBytes ? Math.round((bytesDone / totalBytes) * 100) : 100;
        console.log(`[deploy] (${uploaded}/${plan.length}) ${pct}%  ${item.rel}`);
      }
    }

    await writeFile(manifestPath, JSON.stringify(nextManifest, null, 2));
    const secs = ((Date.now() - startedAt) / 1000).toFixed(1);
    console.log(`\n[deploy] Done in ${secs}s. https://www.motionsixstudio.com`);
  } catch (err) {
    die(err?.message ?? String(err));
  } finally {
    client.close();
  }
}

main();
