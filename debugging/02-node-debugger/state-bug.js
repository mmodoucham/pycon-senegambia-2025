// 02-node-debugger/state-bug.js

// This demonstrates a subtle state mutation bug that is easier
// to understand by stepping through with a debugger.

const initialState = {
  cart: [],
  total: 0,
};

function addItemToCart(state, item) {
  // ❌ BUG: We're mutating the incoming state instead of
  // creating a new copy. This can cause confusing behavior in
  // more complex apps.
  state.cart.push(item);
  state.total += item.price;
  return state;
}

function runStateScenario() {
  console.log("\n[state-bug] Running state scenario...");

  // 👇 Put a breakpoint here. Watch: state, nextState1, nextState2.
  let state = initialState;

  const nextState1 = addItemToCart(state, { id: 1, name: "Book", price: 10 });
  const nextState2 = addItemToCart(state, { id: 2, name: "Pen", price: 2 });

  console.log("[state-bug] initialState:", initialState);
  console.log("[state-bug] nextState1:", nextState1);
  console.log("[state-bug] nextState2:", nextState2);

  // Participant exercise:
  // - Explain why initialState.total is 12 instead of 0.
  // - Show that all references point to the same object.
  // - Demonstrate fixing it using a copy:
  //
  //   function addItemToCart(state, item) {
  //     const newState = {
  //       cart: [...state.cart, item],
  //       total: state.total + item.price
  //     }
  //     return newState
  //   }
}

module.exports = {
  runStateScenario,
};
