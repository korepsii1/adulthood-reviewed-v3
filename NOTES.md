# NOTES — Adulthood, Reviewed in One Sentence (v3)

## Entry
Adulthood is realizing treat yourself means buying the good toilet paper.

## Why this line
Chosen by a six-advisor vote over the finalists. Groq ranked E #1, C #2, B #3;
Cloudflare ranked A #1, C #2, B #3; Cohere ranked H #1, E #2, A #3;
OVHcloud (DeepSeek fallback) ranked K #1, E #2. Nvidia's z-ai/glm-5.3-flash —
the judge model itself — decided the head-to-head among the four finalists
(A, C, E, B) and picked **B**: a joke built on a widely recognized adult truth,
and the shortest/sharpest of the finalists. OpenRouter cast no clean vote
(ernie hit 429 twice, nemotron returned empty content). Winner: **B**.

## Gates met
- 73 characters (gate: 1–160)
- 11 words
- Exactly 1 sentence, 1 line
- No quotation marks around "treat yourself" — text is exactly as voted

## Validation
- `node --check main.ts` passes
- Run with `MAKEFUN_OUTPUT_DIR=<tmpdir>`; `cmp <tmpdir>/entry.txt entry.txt`
  must be byte-identical
- main.ts resolves paths from its own file location (never cwd) and writes
  only to the absolute output dir (never `./out` inside the repo)
