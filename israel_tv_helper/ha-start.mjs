// Starts the Israel TV home helper inside Home Assistant.
// Reads the app's options (/data/options.json). When a tunnel address and token are set, it writes the helper's
// config file for the Cloudflare Tunnel door (docs/setup/tunnel.md upstream) and passes the token in the
// environment, so the secret is never written to a file of its own. Without them, the helper runs as before.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const DATA = '/data';
const CONFIG = `${DATA}/israel-tv.config.json`;
const MARKER = `${DATA}/.config-written-by-ha-app`;
const CATALOG = process.env.ISRAEL_TV_CATALOG_URL || 'https://israel-tv.israeltv2.workers.dev/manifest.json';

let options = {};
try {
  options = JSON.parse(readFileSync(`${DATA}/options.json`, 'utf8'));
} catch {
  // No options yet: run with the image's defaults.
}

const tunnelUrl = (options.tunnel_url || '').trim().replace(/\/+$/, '');
const token = (options.tunnel_token || '').trim();
const lanUrl = (options.home_lan_url || '').trim().replace(/\/+$/, '');
const env = { ...process.env };

if (tunnelUrl && token) {
  if (!/^[A-Za-z0-9]{32,}$/.test(token)) {
    console.error('tunnel_token must be 32 or more letters and digits; starting without the tunnel door.');
  } else {
    const remote = { enabled: true, host: '0.0.0.0', publicUrl: tunnelUrl };
    if (lanUrl) remote.home = { lanUrl };
    const config = {
      role: 'resolver-only',
      resolver: { host: '0.0.0.0', catalogUrl: CATALOG, remote },
    };
    writeFileSync(CONFIG, `${JSON.stringify(config, null, 2)}\n`);
    writeFileSync(MARKER, 'The helper config next to this file is written by the Home Assistant app on every start.\n');
    env.ISRAEL_TV_REMOTE_TOKEN = token;
    console.log(`tunnel door on: ${tunnelUrl}${lanUrl ? ` (home network: ${lanUrl})` : ''}`);
  }
} else if (existsSync(MARKER)) {
  // The tunnel was turned off in the options: go back to the image's defaults.
  rmSync(CONFIG, { force: true });
  rmSync(MARKER, { force: true });
  console.log('tunnel door off');
}

const child = spawn('node', ['apps/resolver/src/cli.ts', 'start'], { cwd: '/app', env, stdio: 'inherit' });
for (const signal of ['SIGTERM', 'SIGINT']) process.on(signal, () => child.kill(signal));
child.on('exit', (code, signal) => process.exit(code ?? (signal ? 1 : 0)));
