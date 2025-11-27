// 02-node-debugger/index.js

const { simulateUserFlow } = require("./async-bug");
const { runStateScenario } = require("./state-bug");

async function main() {
  console.log("--- Node Debugger Demo ---");

  // 👇 Set a breakpoint here and "step into" simulateUserFlow
  await simulateUserFlow();

  // 👇 Then set another breakpoint here and "step into" runStateScenario
  runStateScenario();

  console.log("--- Demo complete ---");
}

main().catch((err) => {
  console.error("Unexpected error in main:", err);
});
