// 03_event_loop_visualization.js
// Experiment 1C: Node.js Event Loop Visualization
// Demonstrates execution priority across:
//   1. Synchronous call stack
//   2. process.nextTick queue (runs before Promise microtasks & before every event loop phase)
//   3. Promise microtask queue (runs right after nextTick queue)
//   4. Timers phase (setTimeout(..., 0))
//   5. Check phase (setImmediate(...))
//   6. Inside an I/O callback (fs.readFile), setImmediate ALWAYS runs before setTimeout(0)

const fs = require("fs");

console.log("1. [SYNC] Script start");

// Scheduled in the Timers phase (at top level, order vs setImmediate depends on timer precision)
setTimeout(() => {
  console.log("[TIMERS] setTimeout(0) - top level (order vs setImmediate varies)");
}, 0);

// Scheduled in the Check phase
setImmediate(() => {
  console.log("[CHECK] setImmediate - top level (order vs setTimeout(0) varies)");
});

// Promise microtask (runs after process.nextTick, before macrotask phases)
Promise.resolve().then(() => {
  console.log("4. [MICROTASK] Promise.then callback");
});

// Highest-priority asynchronous callback queue in Node.js
process.nextTick(() => {
  console.log("3. [NEXT_TICK] process.nextTick callback");
});

// Inside an I/O callback, the event loop moves from Poll -> Check -> Timers,
// so setImmediate deterministically executes BEFORE setTimeout(0).
fs.readFile(__filename, () => {
  console.log("\n--- Inside I/O Callback (Poll phase complete) ---");

  setTimeout(() => {
    console.log("D. [I/O -> TIMERS] setTimeout(0) inside fs.readFile");
  }, 0);

  setImmediate(() => {
    console.log("C. [I/O -> CHECK] setImmediate inside fs.readFile (always before setTimeout)");
  });

  Promise.resolve().then(() => {
    console.log("B. [I/O -> MICROTASK] Promise.then inside fs.readFile");
  });

  process.nextTick(() => {
    console.log("A. [I/O -> NEXT_TICK] process.nextTick inside fs.readFile");
  });
});

console.log("2. [SYNC] Script end (call stack is now clear)");
