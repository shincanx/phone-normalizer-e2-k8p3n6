# Fastest Phone Normalizer — entry 2

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984/shincanx/phone-normalizer-e2-k8p3n6/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984/shincanx/phone-normalizer-e2-k8p3n6/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984)

Bounty: https://make.fun/bounty/u-hazel-marten-61-8892-fastest-phone-normalizer-bf083984

A Node 22 program for the make.fun Fastest Phone Normalizer bounty. It reads
messy international phone numbers, one per line, and writes each in E.164
form or INVALID, following the bounty's seven-step reading rules and its
46-calling-code table exactly: extension tails dropped, formatting noise
stripped, `+`/`00`/`011`/no-prefix forms, trunk zeros, Italy's kept zero,
and the ten-digit North American national form.

Implementation: `main.ts` is a one-line entry that imports `run.mjs`, which
makes a single pass over the input bytes with no per-line strings or regular
expressions, collects digits into a reused byte array, looks calling codes
up in packed typed-array tables, and writes answers into a preallocated
output buffer. Node built-ins only, no dependencies.

License: MIT (see LICENSE).
