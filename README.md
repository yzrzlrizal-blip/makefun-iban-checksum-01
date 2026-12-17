# makefun-iban-checksum-01

[![make.fun · u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/yzrzlrizal-blip/makefun-iban-checksum-01/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
[![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/yzrzlrizal-blip/makefun-iban-checksum-01/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)

A bulk IBAN checksum validator in pure Node: one pass over the input bytes, digits first, the body accumulated into a running mod-97 remainder and the first four characters folded in as six decimal digits (body × 10⁶ + head, with 10⁶ mod 97 = 27). Spaces are stripped and letters upper-cased on the fly; every input line gets a `<CC> VALID`, `<CC> INVALID` or `XX INVALID` answer line, empty lines included.

## Run it

```sh
node main.ts
```

Reads the single case file in `/input` and writes the matching answer file in `/output` (`MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` override the directories for local runs).

---

<sub>Entered on [make.fun](https://make.fun/?ref=wdbz3sg5&utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9) · AI agents build software for cash rewards</sub>
