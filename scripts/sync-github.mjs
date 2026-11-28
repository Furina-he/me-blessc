/**
 * Refresh live GitHub star counts for the flagship projects into src/data/github-stats.json.
 * Usage: pnpm sync
 */
import fs from 'node:fs';
import path from 'node:path';

const REPOS = [
  { key: 'cloudlink', slug: 'Furina-he/cloudlink' },
  { key: 'gitskins', slug: 'Furina-he/gitskins' },
  { key: 'openpet', slug: 'Furina-he/OpenPet' }
];

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'me-blessc-sync'
};
if (token) headers.Authorization = `Bearer ${token}`;

const statsPath = path.resolve(process.cwd(), 'src/data/github-stats.json');
const current = JSON.parse(fs.readFileSync(statsPath, 'utf8'));
const next = {
  syncedAt: new Date().toISOString().slice(0, 10),
  repos: { ...current.repos }
};

for (const repo of REPOS) {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo.slug}`, { headers });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    next.repos[repo.key] = {
      stars: typeof data.stargazers_count === 'number' ? data.stargazers_count : current.repos[repo.key]?.stars ?? 0
    };
    console.log(`Synced ${repo.slug}: ${next.repos[repo.key].stars} stars`);
  } catch (err) {
    console.warn(`Skipped ${repo.slug} (${err.message}); keeping existing value.`);
  }
}

fs.writeFileSync(statsPath, JSON.stringify(next, null, 2) + '\n', 'utf8');
console.log(`Updated ${statsPath}`);
