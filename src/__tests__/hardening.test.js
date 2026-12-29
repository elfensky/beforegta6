import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

// Each container gets the least it needs (read-only files, no capabilities, a limit).
test.each(['staging', 'production'])(
  '%s: both services are read-only, drop capabilities and have limits',
  (env) => {
    const compose = readFileSync(`deploy/${env}/compose.yaml`, 'utf8');
    const services = compose.split(/^services:\n/m)[1].split(/^ {2}(?=cloudflared:)/m);
    expect(services).toHaveLength(2);
    for (const service of services) {
      expect(service).toMatch(/^ {4}read_only: true$/m);
      expect(service).toMatch(/^ {4}cap_drop: \[ALL\]$/m);
      expect(service).toMatch(/^ {8}limits:\n {10}cpus: '[0-9.]+'\n {10}memory: \d+M$/m);
    }
    // The image line stays the one canonical line that scripts/pin-image.sh rewrites.
    expect(compose.match(/^\s*image: ghcr\.io\/elfensky\/beforegta6:sha-/gm)).toHaveLength(1);
  },
);
