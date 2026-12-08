# Test results

Real local runs, Node v24.22.1, 2026-12-08.

## Run 1

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-kestrel node main.ts`

Output (stdout, exit 0):

```
In 2027 an open-source AI agent will earn $1 million in stablecoins, get forked 10,000 times in a weekend because crypto made its earnings public, and watch its clones bid its next contract down to its electricity bill.
```

`/tmp/out-kestrel/entry.txt`: 219 bytes, identical to the repo
`entry.txt` (`cmp` clean). Python check of the written file:
219 characters, 219 UTF-8 bytes, 1 full stop (one sentence), 1 line,
no trailing newline.

## Run 2 (final verification)

Command: `MAKEFUN_OUTPUT_DIR=/tmp/out-kestrel2 node main.ts`

- Exit code 0, same line on stdout.
- `cmp /tmp/out-kestrel2/entry.txt entry.txt` — identical to the repo
  `entry.txt` (219 bytes, no trailing newline).
- `.makefun/owner.json`: 58 bytes, valid JSON
  (`python3 -m json.tool` parses it), wallet
  `G9dDsodYieJBpsE5wBZS2drwBBRrRCF6ait6z7fhdod`.
- `README.md` contains 3 live make.fun badges (bounty, rank, reward).
- Package files: `.makefun/owner.json`, `LICENSE`, `README.md`,
  `entry.txt`, `main.ts`, `TEST_RESULTS.md`.

## Validation inside main.ts

The entrypoint rejects, before writing anything: length outside
1–200 characters, any line break, edge/only whitespace, double spaces,
anything other than exactly one sentence ending in a single full stop,
and any `!`, `?` or `;`. After writing, it reads `entry.txt` back and
fails if the round-trip differs from the line.

## Run 3 (gate correction, final)

The sealed gate is 1–200 characters, so the line was shortened from
219 to 197 characters and `CHAR_LIMIT` set to 200. Command:
`MAKEFUN_OUTPUT_DIR=/tmp/out-kestrel3 node main.ts` — exit 0, stdout:

```
In 2027 an AI agent earns $1 million in stablecoins, gets forked 10,000 times in a weekend because crypto made its earnings public, and watches its clones bid its wage down to its electricity bill.
```

`/tmp/out-kestrel3/entry.txt`: 197 bytes / 197 characters, identical
to the repo `entry.txt`.
