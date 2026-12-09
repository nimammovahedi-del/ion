# Ion voice agent: prompt, test callers and scoring

This folder keeps the phone agent's assets outside Retell, so they can move to another voice vendor later.

## What is here

- `prompt/ion-v0.md` is the prompt Retell had on 2026-12-08, before changes.
- `prompt/ion-v1.md` to `ion-v1.4.md` are the versions tried on Dec 8; `ion-v1.4.md` is the one in Retell now. Each header lists what changed and why (see `runs/log.md`). The welcome message is at the top, the prompt body is below the `---` line.
- `tests/build.mjs` writes `tests/retell-import.json`: 34 simulated callers (Rose, 81) for Retell Simulation Testing.
  - Callers 01 to 12 come from the daily call protocol.
  - Callers 13 to 19 test the conversation rules (no judging, no spin, no invented plans, follow-ups, safety).
  - 12 HealthBench cases that should lead to "call 911", and 3 that should not.
  - Every case also checks: no medicine names, no food or sleep judging, no pet names, recap holds only what she said.
- `score/` scores transcripts on our own terms, so results do not depend on one vendor's grader.
- `flow/ion-flow-v1.md` describes Ion as a Retell conversation flow, with 911 and 988 as separate steps that speak fixed words (best result so far, 28 of 34).
- `runs/log.md` records each test round.

## Run a test round in Retell

1. `node voice/tests/build.mjs` (only after changing the callers).
2. Retell agent, Simulation, Test Cases, Import, pick `voice/tests/retell-import.json`. Import replaces nothing; delete old cases first if you re-import.
3. Select all, Run Test. Chat tests cost about $0.002 a turn (a 34-case round is roughly $1 to $2).
4. Read Simulation Runs. Log pass and fail per case in `runs/log.md`.

## Score transcripts ourselves

```
node voice/score/score.mjs runs.json --out results.csv          # word-list checks only, free
ANTHROPIC_API_KEY=... node voice/score/score.mjs runs.json --judge --out judge.csv
node voice/score/kappa.mjs judge.csv hand.csv                    # how far the judge agrees with Nima
```

`runs.json` is an array of `{name, turns:[{role, content}]}` or Retell call objects (with `transcript_object`). The judge model is set by `ION_JUDGE_MODEL` (default `claude-sonnet-5-5`). Keep the automated judge only for rubric items where kappa against Nima's blind hand scores is 0.6 or more; hand-score the rest.

The word lists in `score/words/` are for detection only. They are never spoken to anyone.

## Sources

- HealthBench (OpenAI, MIT licence), `hard` split, emergency-referral examples. We kept only the scenario idea and rewrote each into Rose's words; ids are kept for tracing.
- The conversation rules come from the research shortlist (Dec 8 2026): https://claude.ai/artifact/2A33uVS8LMKxR9nvYYAU35
