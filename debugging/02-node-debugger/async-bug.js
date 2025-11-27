// 02-node-debugger/async-bug.js

// This file demonstrates an async/await bug that is easier to
// debug with VSCode breakpoints and watches.

function fetchUserFromDb(id) {
  return new Promise((resolve) => {
    // Simulating DB delay
    setTimeout(() => {
      resolve({ id, name: "Mo Cham", plan: "Pro" });
    }, 300);
  });
}

function fetchUserSettings(id) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ userId: id, theme: "dark", notifications: true });
    }, 200);
  });
}

async function simulateUserFlow() {
  console.log("\n[async-bug] Simulating user flow...");

  // 👇 Put a breakpoint here and step line-by-line.
  const userPromise = fetchUserFromDb(1);
  const settingsPromise = fetchUserSettings(1);

  // ❌ BUG: We forgot to await the promises properly.
  //     This is perfect to show in the debugger:
  //     - Add "user" and "settings" to WATCH
  //     - Step over & inspect their values
  const user = userPromise;
  const settings = await settingsPromise;

  // 👇 Put breakpoint here and inspect `user` and `settings`.
  console.log("[async-bug] User:", user);
  console.log("[async-bug] Settings:", settings);

  // Later logic that assumes `user` is a plain object:
  try {
    const plan = user.plan.toUpperCase(); // ❌ This will crash: user is a Promise
    console.log("[async-bug] User plan:", plan);
  } catch (err) {
    console.error("[async-bug] Error while accessing user.plan:", err.message);
  }

  // ✅ FIX (for demo, you can live-edit this during the workshop):
  // const user = await userPromise
  // const settings = await settingsPromise
}

module.exports = {
  simulateUserFlow,
};
