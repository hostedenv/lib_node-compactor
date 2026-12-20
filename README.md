# @hostedenv/lib_node-compactor

Gzip helper that compresses JSON to base64 and back.

Prefer Node `zlib.gzip` / `zlib.gunzip` for new code. Decompression is capped at 1 MiB.

## Install

```bash
npm install @hostedenv/lib_node-compactor --registry=https://npm.pkg.github.com
```

## Usage

```ts
import { GzipCompactor } from '@hostedenv/lib_node-compactor';

const compressed = await compactor.compress({ ok: true });
const value = await compactor.decompress(compressed);
```

## License

MIT. See [LICENSE](LICENSE).
