# Testing & Debugging Beyond Print Statements — Speaker Script

> Duration: 90 minutes (debugging first ~45 min, testing second ~45 min)  
> Audience: Intermediate JS/TS engineers who still lean on `console.log`  
> Repo reference: `/Users/mo/Documents/Speeches/testing and debugging like a pro`

---

## Run Sheet at a Glance

| Time      | Segment             | Goal                                               | Repo anchors                        |
| --------- | ------------------- | -------------------------------------------------- | ----------------------------------- |
| 0:00-0:05 | Welcome & framing   | Set expectations, define “beyond print statements” | `README.md` overview                |
| 0:05-0:25 | Browser debugging   | Showcase Chrome DevTools on real bugs              | `debugging/01-browser-tools/app.js` |
| 0:25-0:40 | VS Code debugger    | Highlight async + state bugs in Node               | `debugging/02-node-debugger/*.js`   |
| 0:40-0:45 | Debrief + pivot     | Tie debugging to testing mindset                   | transition                          |
| 0:45-1:05 | Testing foundations | Build shared language, run Vitest basics           | `testing/src/01_basics`             |
| 1:05-1:20 | Layered exercises   | Unit tests, mocking, real-world config             | `testing/src/02-05_*`               |
| 1:20-1:30 | Wrap & challenges   | Reinforce habits, give next steps                  | repo-wide                           |

---

## 0:00 – 0:05 · Welcome, Context, Safety Net Metaphor

**Slide cue:** Title slide “Testing & Debugging Beyond Print Statements”.

- “Hi everyone, I’m Mo. Today is a 90-minute sprint where we upgrade from ‘console.log archaeologists’ to engineers who can surgically debug and design tests that warn us before prod does.”
- “Log statements are like postcards from the past; debuggers and tests are live video calls with the present. Let’s promise to reach for the live call first.”
- “Repo is already on your machines. If you haven’t cloned yet, grab it from `testing and debugging like a pro`—the folders `debugging/` and `testing/` mirror the flow for today.”
- “We’ll stay interactive: I’ll show each technique, then you’ll get a minute or two to try it. Ask questions anytime.”

**Transition line:** “Let’s start with debugging because visibility unlocks insight before we even touch tests.”

---

## 0:05 – 0:25 · Chrome DevTools Deep Dive (Debugging Part 1)

**Objective:** Replace print-driven debugging with breakpoints, watches, call stacks.

### 0:05 – 0:07 · Setup & Stakes

- “Open `/debugging/01-browser-tools/index.html` in Chrome, pop DevTools (Cmd+Opt+I).”
- “Inside `app.js` I planted three bugs we’ll hunt: wrong Average Order Value, an async promise mix-up, and a quirky counter.”
- “As we debug I’ll narrate the mental stack: Observe → Instrument → Inspect → Iterate.”

### 0:07 – 0:15 · Bug #1: Average Order Value loop

- “Click _Calculate AOV_. You’ll see `30.00` but the true average should be 40.”
- “Set a breakpoint on the `for` loop line in `calculateAverageOrderValue` (`app.js`, lines ~20-30). Step over and watch `i`, `order`, `total`.”
- “Ask the room: _‘Why is there a `<=` here? What happens when `i` equals `orderList.length`?’_ Wait for them to notice the undefined order.”
- “Highlight second bug: denominator uses `orderList.length + 1`. Say: ‘Breakpoints expose silent math errors faster than guess-and-check logging.’”
- “Fix live: change loop to `<` and divisor to `orderList.length`. Re-run to show `40.00` and emphasize verifying after change.”

### 0:15 – 0:20 · Bug #2: Async promise misuse

- “Move to `loadUser`. Set breakpoint where `profile` gets assigned.”
- “Click _Load User_, step through: show `rawPromise` in Watch panel, show that `profile` stays a Promise.”
- “Ask: _‘What’s the smallest change to get actual data here?’_ Audience should suggest `await rawPromise`.”
- “Patch: `const profile = await rawPromise;`. Re-run, highlight call stack showing async boundary.”
- “Take 60 seconds for attendees to replicate; walk the room.”

### 0:20 – 0:25 · Bug #3: Counter state mutation

- “Breakpoint inside `handleCounterClick`. Click button multiple times; show that `counterState` always references the same object, so downstream frameworks would skip renders.”
- “Prompt: _‘How do we avoid invisible shared state?’_ Answer: return new objects (`{ ...state, count: state.count + 1 }`).”
- “Key takeaway line: ‘DevTools let us reason about time and references, not just values.’”

**Transition:** “Now that we’ve warmed up in the browser, let’s hop into VS Code to debug Node workflows.”

---

## 0:25 – 0:40 · VS Code Debugger (Debugging Part 2)

**Objective:** Show async inspection and state mutation issues in Node context.

### 0:25 – 0:28 · Launch config + mindset

- “Open `/debugging/02-node-debugger`. Launch configuration is pre-baked in `.vscode/launch.json` named ‘Run Node Debug Examples’.”
- “Set breakpoints in `index.js` on the `simulateUserFlow` call and inside both `async-bug.js` and `state-bug.js`.”
- “Reiterate: use the debugger whenever code paths branch or rely on timing.”

### 0:28 – 0:34 · Async bug walkthrough (`async-bug.js`)

- “Hit Run. When execution pauses at `const userPromise = fetchUserFromDb(1);`, add Watches for `userPromise`, `settingsPromise`, `user`, `settings`.”
- “Step until `console.log("[async-bug] User:", user);` executes; highlight that `user` is still a Promise, so `user.plan.toUpperCase()` throws.”
- “Ask: _‘What two ways can we fix this?’_ Answers: `await userPromise` or `await Promise.all`. Mention live-edit snippet to `const [user, settings] = await Promise.all([...])`.”
- “Emphasize debugger call stack + async frames panel.”

### 0:34 – 0:40 · Shared state bug (`state-bug.js`)

- “Continue execution into `runStateScenario`. On breakpoint, inspect `state`, `nextState1`, `nextState2`, `initialState`.”
- “Point to console output showing all three references mutated: `[state-bug] initialState: cart length 2`. Explain why React/Redux guidelines insist on immutability.”
- “Live fix: duplicate snippet from comments—create `newState` with spreads. Re-run, show `initialState.total` now 0.”
- “Wrap debugging section: ‘We just replaced guesswork with tools. Keep DevTools and VS Code debugger docked at all times.’”

**Transition:** “Debugging shows us what broke; testing makes sure it doesn’t break again. Let’s pivot to testing.”

---

## 0:40 – 0:45 · Pivot Discussion

- “Quick reflection: When did the debugger save us the most time? Capture 2-3 answers.”
- “Bridge quote: ‘A failing test is an automated breakpoint that future-you doesn’t have to set manually.’”
- “Invite everyone to `cd testing && npm install` if they haven’t already.”

---

## 0:45 – 1:05 · Testing Foundations with Vitest

### 0:45 – 0:50 · Why tests, why now

- “Slide: Testing pyramid + feedback loops.”
- “Say: ‘Debuggers fix the present; tests protect the future.’”
- “Introduce Vitest runner. Command to run: `npm test -- --watch`. Demonstrate once.”

### 0:50 – 0:58 · 01_basics warm-up (`src/01_basics`)

- “Open `sum.ts` / `sum.test.ts`. Show first passing test.”
- “Prompt: _‘What edge cases are missing?’_ Capture negative numbers, zero, large inputs; add one test live.”
- “Key lesson: start with extremely boring functions so syntax anxiety disappears.”
- “Give participants 3 minutes to add two more tests; encourage pair discussion.”

### 0:58 – 1:05 · Testing heuristics mini-talk

- “Share quick heuristics slide: Inputs vs outputs, happy vs unhappy path, boundaries, time/async, state.”
- “Tie back to debugging section: we fixed loop bounds earlier; now we encode that expectation in tests so regressions surface immediately.”

---

## 1:05 – 1:20 · Layered Testing Exercises

### 1:05 – 1:12 · 02_unit_tests `calculate`

- “Open `calculator.ts` and `calculator.test.ts`. Show intentional divide-by-zero bug.”
- “Ask: _‘What should happen if we divide by zero?’_ Let room decide; implement expectation in tests first (e.g., `toThrow`).”
- “Run tests, watch failure, then patch implementation. Emphasize red → green → refactor cadence.”

### 1:12 – 1:16 · 03_debugging tests integrate with debugger

- “Highlight `buggyApi.ts` plus tests. Run `npm test src/03_debugging/buggyApi.test.ts --runInBand`.”
- “Show failing case for user without email. Use Vitest’s `--inspect` to attach debugger and step through async code, mirroring earlier workflow.”
- “Message: tests + debugger aren’t rivals; they’re better together.”

### 1:16 – 1:20 · 04_mocking & 05_real_world

- “Open `src/04_mocking/userService.ts`. Explain `fetchExchangeRate` hits the network; tests should mock it. Show `userService.test.ts` stubbing fetch with Vitest’s `vi.mock` (reference solution file if short on time).”
- “Move to `src/05_real_world/paymentService.ts`. Focus on `getConfig()` and environment-driven behavior: show how to inject `process.env` in Vitest using `beforeEach`.”
- “Key narrative: as systems touch IO (network, config, time), tests need doubles (mocks, fakes) plus assertion on side effects like `finalAmount`.”

---

## 1:20 – 1:30 · Wrap-Up, Challenges, Q&A

- “Recap three takeaways:
  1. ‘Breakpoints before print statements.’
  2. ‘Every bug fix deserves a regression test.’
  3. ‘Mocks & configs let us test real workflows without real services.’”
- “Show slide with next actions:
  - Finish remaining TODOs in `sum.test.ts` and `calculator.test.ts`.
  - Add a failing test for `processPayment` without coupons.
  - Instrument your own project’s nastiest bug with a debugger this week.”
- “Offer office hours / Slack channel for follow-up.”
- “End line: ‘Let’s debug with intention and test with compassion for future us. Thanks!’”

---

## Appendix · On-the-fly Commands & Shortcuts

- `npm install && npm test -- --watch` inside `/testing`
- `⌘+⌥+I` (Chrome DevTools), `F5` (VS Code debugger)
- Vitest debug mode: `node --inspect-brk ./node_modules/vitest/vitest.mjs run src/03_debugging/buggyApi.test.ts`

Use this script as a literal run-of-show. Each bullet is phrased so you can read it verbatim or paraphrase while glancing at the repo sections in sync.
