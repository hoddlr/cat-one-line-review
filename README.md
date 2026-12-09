# Cat One-Line Review

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Node >= 22.18](https://img.shields.io/badge/Node-%3E%3D%2022.18-brightgreen.svg)](https://nodejs.org/)
[![make.fun](https://img.shields.io/badge/make.fun-entry-blue.svg)](https://make.fun/competitions/u-azazex-your-cat-s-one-line-review-of-your-life-101bca70)

A [make.fun](https://make.fun) program/v1 entry for
**Your Cat's One-Line Review of Your Life Choices**
(`u-azazex-your-cat-s-one-line-review-of-your-life-101bca70`).

The program writes exactly one line — the review a cat would write about
its human's life choices — to `entry.txt` in the kit-provided output
directory (`MAKEFUN_OUTPUT_DIR`, default `/output`).

## Run

```sh
node main.ts
```

Requires Node 22.18 or later (the grader runs Node 22.23.4), nothing to
install. The output directory is read from `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The entry line (101 characters):

> He got promoted, so now he misses my 6 p.m. dinner and my 3 a.m. zoomies. My complaint is on the rug.

The program guards the gate itself (1–199 characters, not only whitespace)
and reads the file back to confirm it holds the line byte for byte.

## License

MIT — see [LICENSE](LICENSE).

SPDX-License-Identifier: MIT
