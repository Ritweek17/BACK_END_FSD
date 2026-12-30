// 01_custom_event_emitter.js
// Experiment 1A: Custom EventEmitter triggering `greet` and `exit` events.
// Demonstrates Node.js event-driven architecture using the built-in `events` module.

const EventEmitter = require("events");

// Extending EventEmitter lets you build domain-specific event-driven classes
class SessionEmitter extends EventEmitter {
  startSession(userName) {
    // Emit a custom event with payload data
    this.emit("greet", userName);
  }

  endSession(userName, reason = "User logged out") {
    // Emit exit event with multiple arguments
    this.emit("exit", userName, reason);
  }
}

const session = new SessionEmitter();

// 1. Register an `error` listener so emitted errors do not crash the process
session.on("error", (err) => {
  console.error("[ERROR EVENT]", err.message);
});

// 2. Register a one-time listener using .once() (runs only on the first emit)
session.once("greet", (name) => {
  console.log(`[ONCE] First greeting recorded for ${name}.`);
});

// 3. Register a persistent listener for `greet`
const greetHandler = (name) => {
  console.log(`[GREET] Hello, ${name}! Welcome to FSD Workshop-I.`);
};
session.on("greet", greetHandler);

// 4. Register a persistent listener for `exit`
session.on("exit", (name, reason) => {
  console.log(`[EXIT] Goodbye, ${name}. Reason: ${reason}.`);
});

console.log("=== Custom EventEmitter Demo ===");
session.startSession("Aarav");
session.startSession("Riya"); // Notice the .once() listener does NOT fire again

// Listeners can also be inspected and removed dynamically
console.log("Active 'greet' listeners:", session.listenerCount("greet"));
session.off("greet", greetHandler);
console.log("After removing greetHandler:", session.listenerCount("greet"));

session.endSession("Aarav", "Session completed");
session.emit("greet", "Ignored User"); // No listeners remain for `greet`
console.log("=== Demo Finished ===");
