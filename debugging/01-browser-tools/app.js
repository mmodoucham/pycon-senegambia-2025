// 01-browser-devtools/app.js

// This file intentionally contains "bugs" and weird logic
// to demonstrate Chrome DevTools debugging.

const orders = [
  { id: 1, total: 20 },
  { id: 2, total: 40 },
  { id: 3, total: 60 },
];

// --- 1. Logic bug: Average Order Value ----------------------------------

// INTENDED: sum all totals and divide by number of orders
// ACTUAL: there's a subtle bug to debug with breakpoints & stepping
function calculateAverageOrderValue(orderList) {
  let total = 0;

  // 👇 Put a breakpoint here and step through the loop
  for (let i = 0; i <= orderList.length; i++) {
    const order = orderList[i];
    if (!order) {
      // We are silently skipping, which hides the bug
      continue;
    }
    total += order.total;
  }

  const avg = total / (orderList.length + 1); // ❌ Bug: wrong divisor
  return avg;
}

function handleCalculateAOV() {
  const aovOutput = document.getElementById("aov-output");
  const avg = calculateAverageOrderValue(orders);
  aovOutput.textContent = `Average order value: ${avg.toFixed(2)}`;
}

document
  .getElementById("btn-aov")
  .addEventListener("click", handleCalculateAOV);

// --- 2. Async bug: Load User Profile ------------------------------------

// Fake async function simulating a network request
function fetchUserProfile(userId) {
  return new Promise((resolve) => {
    // 👇 Put a breakpoint here to show async call stack
    setTimeout(() => {
      resolve({
        id: userId,
        name: "Mo Cham",
        role: "Software Engineer",
      });
    }, 500);
  });
}

async function loadUser() {
  const output = document.getElementById("user-output");
  output.textContent = "Loading user...";

  let profile;
  // ❌ Bug: we call fetchUserProfile but forget to await it
  // This is perfect for demonstrating:
  // - watches (profile, rawPromise)
  // - stepping into async calls
  const rawPromise = fetchUserProfile(1);
  profile = rawPromise; // should have been await rawPromise

  // 👇 Set a breakpoint here. profile will be a Promise, not an object.
  output.textContent = `User: ${profile.name ?? "Unknown"}`;
}

document.getElementById("btn-user").addEventListener("click", () => {
  // You can step into loadUser from here
  loadUser();
});

// --- 3. DOM + state bug: counter ----------------------------------------

let counterState = {
  count: 0,
};

// INTENDED: each click increases by 1
// ACTUAL: after some clicks it does not behave as expected
function incrementCounter(state) {
  // ❌ Bug: mutating the state object in place, then reusing it incorrectly
  state.count = state.count + 1;
  return state;
}

function handleCounterClick() {
  const output = document.getElementById("counter-output");

  // 👇 Put a breakpoint here and watch `counterState`.
  // Step over and see how the same object reference is mutated.
  const newState = incrementCounter(counterState);
  counterState = counterState; // ❌ Useless assignment, subtle but harmless

  output.textContent = `Counter: ${newState.count}`;
}

document
  .getElementById("btn-counter")
  .addEventListener("click", handleCounterClick);

// --- 4. Suggested DevTools Exercises ------------------------------------

/*
EXERCISES FOR PARTICIPANTS:

1. In calculateAverageOrderValue:
   - Add breakpoints inside the for-loop.
   - Use "Step over" to move line by line.
   - Watch: total, i, order.
   - Inspect why the average is not 40.

2. In loadUser:
   - Set a breakpoint before `output.textContent = 'Loading user...'`.
   - Step to see the Promise being assigned to profile.
   - Inspect profile in the Watch panel.
   - Fix by changing `profile = rawPromise` to `profile = await rawPromise`.

3. In handleCounterClick:
   - Set a breakpoint and inspect counterState on each click.
   - Explain why mutating state objects can cause surprise in larger apps.
*/
