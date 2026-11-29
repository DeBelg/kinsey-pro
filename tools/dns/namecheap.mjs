#!/usr/bin/env node
// kinsey.pro → GitHub Pages via the Namecheap API. The key is read from the macOS Keychain
// (service "namecheap-api", stored by tools/dns/namecheap-key.sh) and never printed.
//
//   node tools/dns/namecheap.mjs check   read-only: is the domain in the account, which DNS, current hosts
//   node tools/dns/namecheap.mjs plan    print the records that `apply` would set
//   node tools/dns/namecheap.mjs apply   back up, set the records on Namecheap DNS, switch nameservers to Namecheap
//
// Namecheap requires this machine's public IP on the API whitelist (Profile → Tools → API Access).
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const SLD = 'kinsey';
const TLD = 'pro';
const API = 'https://api.namecheap.com/xml.response';

// Everything kinsey.pro needs after the move. Web → GitHub Pages; mail stays on Namecheap Private Email
// exactly as it is today on Cargo DNS (MX, SPF, mail CNAME); the Google verification TXT is kept.
export const RECORDS = [
  ...['185.199.108.153', '185.199.109.153', '185.199.110.153', '185.199.111.153'].map((a) => ({ host: '@', type: 'A', address: a })),
  ...['2606:50c0:8000::153', '2606:50c0:8001::153', '2606:50c0:8002::153', '2606:50c0:8003::153'].map((a) => ({ host: '@', type: 'AAAA', address: a })),
  { host: 'www', type: 'CNAME', address: 'debelg.github.io.' },
  { host: '@', type: 'MX', address: 'mx1.privateemail.com.', mxPref: 10 },
  { host: '@', type: 'MX', address: 'mx2.privateemail.com.', mxPref: 10 },
  { host: '@', type: 'TXT', address: 'v=spf1 include:spf.privateemail.com ~all' },
  { host: '@', type: 'TXT', address: 'google-site-verification=17U5CUUb6ezQ4DEDHbNB3Js3pC-rVz9PIjALc1Yuu0w' },
  { host: 'mail', type: 'CNAME', address: 'privateemail.com.' },
];

export function hostParams(records, ttl = 1800) {
  const p = { EmailType: 'MX' };
  records.forEach((r, i) => {
    const n = i + 1;
    p[`HostName${n}`] = r.host;
    p[`RecordType${n}`] = r.type;
    p[`Address${n}`] = r.address;
    p[`TTL${n}`] = String(ttl);
    if (r.type === 'MX') p[`MXPref${n}`] = String(r.mxPref ?? 10);
  });
  return p;
}

// Minimal XML helpers for Namecheap's flat responses.
export const attrs = (tag) => Object.fromEntries([...tag.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
export function parse(xml) {
  const ok = /<ApiResponse[^>]*Status="OK"/.test(xml);
  const errors = [...xml.matchAll(/<Error Number="(\d+)">([^<]*)<\/Error>/g)].map((m) => `${m[1]} ${m[2]}`);
  return { ok, errors, xml };
}

function credentials() {
  const meta = execFileSync('security', ['find-generic-password', '-s', 'namecheap-api'], { encoding: 'utf8' });
  const user = (meta.match(/"acct"<blob>="([^"]+)"/) || [])[1];
  if (!user) throw new Error('No Namecheap key in the Keychain yet (run tools/dns/namecheap-key.sh).');
  const key = execFileSync('security', ['find-generic-password', '-s', 'namecheap-api', '-a', user, '-w'], { encoding: 'utf8' }).trim();
  return { user, key };
}

async function call(command, extra = {}) {
  const { user, key } = credentials();
  const ip = (await (await fetch('https://api.ipify.org')).text()).trim();
  const body = new URLSearchParams({ ApiUser: user, ApiKey: key, UserName: user, ClientIp: ip, Command: command, ...extra });
  const res = await fetch(API, { method: 'POST', body }); // POST: the key never sits in a URL
  const r = parse(await res.text());
  if (!r.ok) throw new Error(`${command}: ${r.errors.join('; ') || 'failed'}${r.errors.some((e) => e.startsWith('1011150')) ? ` (whitelist ${ip} under API Access)` : ''}`);
  return r.xml;
}

async function check() {
  const list = await call('namecheap.domains.getList', { SearchTerm: SLD, PageSize: '100' });
  const mine = [...list.matchAll(/<Domain [^>]*>/g)].map((m) => attrs(m[0])).find((d) => d.Name?.toLowerCase() === `${SLD}.${TLD}`);
  if (!mine) throw new Error(`${SLD}.${TLD} is not in this Namecheap account.`);
  console.log(`${SLD}.${TLD}: in account, expires ${mine.Expires}, auto-renew ${mine.AutoRenew}`);
  const dns = await call('namecheap.domains.dns.getList', { SLD, TLD });
  const info = attrs((dns.match(/<DomainDNSGetListResult[^>]*>/) || [''])[0]);
  const ns = [...dns.matchAll(/<Nameserver>([^<]+)<\/Nameserver>/g)].map((m) => m[1]);
  console.log(`nameservers: ${ns.join(', ')} (Namecheap DNS: ${info.IsUsingOurDNS})`);
  try {
    const hosts = await call('namecheap.domains.dns.getHosts', { SLD, TLD });
    const rows = [...hosts.matchAll(/<host [^>]*\/>/g)].map((m) => attrs(m[0]));
    console.log(`Namecheap host records stored: ${rows.length}`);
    for (const h of rows) console.log(`  ${h.Name.padEnd(6)} ${h.Type.padEnd(5)} ${h.Address}${h.Type === 'MX' ? ` (${h.MXPref})` : ''}`);
  } catch (e) {
    console.log(`host records: ${e.message}`);
  }
}

function plan() {
  console.log(`Records for ${SLD}.${TLD} on Namecheap DNS (EmailType MX):`);
  for (const r of RECORDS) console.log(`  ${r.host.padEnd(5)} ${r.type.padEnd(5)} ${r.address}${r.mxPref ? ` (pref ${r.mxPref})` : ''}`);
}

async function apply() {
  const dir = path.join(process.env.HOME, '.kinsey-dns-backups');
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backup = path.join(dir, `kinsey.pro-${stamp}.xml`);
  const before = [await call('namecheap.domains.dns.getList', { SLD, TLD })];
  try { before.push(await call('namecheap.domains.dns.getHosts', { SLD, TLD })); } catch { /* not on Namecheap DNS yet */ }
  fs.writeFileSync(backup, before.join('\n'), { mode: 0o600 });
  console.log(`backup: ${backup}`);
  // Namecheap only stores host records for domains on its own DNS (error 2030288 otherwise),
  // so switch nameservers first and write the full record set right after. Resolvers keep serving
  // the old (Cargo) answers until the NS change propagates, so the seconds in between are not visible.
  await call('namecheap.domains.dns.setDefault', { SLD, TLD });
  console.log('nameservers switched to Namecheap BasicDNS');
  await call('namecheap.domains.dns.setHosts', { SLD, TLD, ...hostParams(RECORDS) });
  console.log(`set ${RECORDS.length} host records`);
  await check();
}

const cmd = process.argv[2];
if (import.meta.url === `file://${process.argv[1]}`) {
  const run = { check, plan: async () => plan(), apply }[cmd];
  if (!run) { console.log('usage: namecheap.mjs check | plan | apply'); process.exit(1); }
  run().catch((e) => { console.error(e.message); process.exit(1); });
}
