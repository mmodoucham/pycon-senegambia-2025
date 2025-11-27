# Debugging Beyond console.log – Workshop Repo

This repo is a playground for demonstrating:

- Chrome DevTools
- VSCode debugger
- Breakpoints
- Watches
- Stepping (into / over / out)

## Requirements

- Node.js 18+ (for the Node examples)
- VSCode (for debugger demo)
- A modern browser (Chrome recommended)

---

## Folder Guide

### 01-browser-devtools

Use this folder to demonstrate **Chrome DevTools**:

- Setting breakpoints in browser JS
- Watching variables
- Stepping through loops and async code
- Inspecting network & call stack

Files:

- `index.html` – simple UI
- `app.js` – contains several deliberate bugs and odd behaviors

### 02-node-debugger

Use this folder to demonstrate **VSCode Debugger**:

- Running code with the debugger instead of `node file.js`
- Setting breakpoints in Node scripts
- Stepping line-by-line
- Inspecting local variables & call stack

Files:

- `index.js` – entry point that calls other scripts
- `async-bug.js` – async/await & callback bug
- `state-bug.js` – mutable state bug

---

## VSCode Debugger Setup

The `.vscode/launch.json` is already configured.

1. Open this folder in VSCode.
2. Go to **Run and Debug** → choose **"Run Node Debug Examples"**.
3. Set breakpoints in:
   - `02-node-debugger/index.js`
   - `02-node-debugger/async-bug.js`
   - `02-node-debugger/state-bug.js`
4. Hit ▶️ Start Debugging.

---

## Chrome DevTools Demo Flow (Suggested)

1. Open `01-browser-devtools/index.html` in Chrome.
2. Open DevTools (**F12** or **Cmd+Option+I**).
3. Go to **Sources** tab.
4. Set breakpoints in `app.js` at:
   - The loop in `calculateAverageOrderValue`.
   - The `setTimeout` callback in `fetchUserProfile`.
   - The click handler for `"Load User"` button.
5. Demonstrate:
   - **Step over / into / out**
   - **Watch expressions**: add `total`, `orders.length`, `user`, `profile` to watch
   - **Call stack** panel
   - **Network** tab for `fetchUserProfile` (even though it uses `setTimeout`, you can still show async call stack)

---

## Suggested Live Demo Order

### 1. Browser – Chrome DevTools

- Start at the **"Calculate AOV"** button.
- Show the incorrect average due to a bug.
- Use breakpoints & stepping to find the off-by-one or logic error.

Then:

- Show the **"Load User"** button and the async bug.
- Show `undefined` / “Loading…” behavior.
- Fix by using `await` and re-running.

### 2. Node – VSCode Debugger

- Run `index.js` with debugger.
- Show:
  - Breakpoints in `async-bug.js`
  - Watching `user`, `profile`, etc.
  - Stepping into called functions.
- Then open `state-bug.js` to show the mutable state issue.

---

## How to Run Node Examples

From repo root:

```bash
cd 02-node-debugger
node index.js
