#!/usr/bin/env bash
# Called in a disposable checkout of the released Rooms app.
set -euo pipefail

archive=$(cd "$(dirname "$1")" && pwd)/$(basename "$1")
node --input-type=module - "$archive" <<'JS'
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
const manifest = JSON.parse(readFileSync('package.json'));
assert.equal(manifest.name, 'dtelecom-rooms-example', 'Run in the released Rooms example directory');
const bridge = '@dtelecom/react-native-webrtc';
manifest.dependencies[bridge] = 'file:' + process.argv[2];
manifest.overrides = { ...manifest.overrides, '@dtelecom/react-native': { [bridge]: '$' + bridge } };
writeFileSync('package.json', JSON.stringify(manifest, null, 2) + '\n');
JS
npm install --package-lock-only --ignore-scripts --no-fund --no-audit
npm ci --no-fund --no-audit
node --input-type=module - "$archive" <<'JS'
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const bridge = '@dtelecom/react-native-webrtc';
const lock = JSON.parse(readFileSync('package-lock.json'));
const copies = Object.entries(lock.packages).filter(([path]) => path.endsWith('node_modules/' + bridge));
assert.equal(copies.length, 1, 'Only the candidate bridge may be installed');
const integrity = 'sha512-' + createHash('sha512').update(readFileSync(process.argv[2])).digest('base64');
assert.equal(copies[0][1].integrity, integrity, 'Expected the source tarball');
const sdk = createRequire(require.resolve('@dtelecom/react-native'));
assert.equal(sdk.resolve(bridge), require.resolve(bridge));
JS
