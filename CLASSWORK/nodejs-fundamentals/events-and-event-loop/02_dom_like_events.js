// 02_dom_like_events.js
// Experiment 1B: DOM-like event handling using Node.js `events` module.
// In browsers, elements emit events like `click`, `input`, and `submit`.
// Here we model a lightweight UI element class on top of EventEmitter.

const EventEmitter = require("events");

class VirtualElement extends EventEmitter {
  constructor(tagName, id) {
    super();
    this.tagName = tagName;
    this.id = id;
    this.value = "";
  }

  // Alias matching browser DOM API naming
  addEventListener(eventName, listener) {
    this.on(eventName, listener);
  }

  removeEventListener(eventName, listener) {
    this.off(eventName, listener);
  }

  dispatchEvent(eventName, detail = {}) {
    const eventObject = {
      type: eventName,
      target: { tagName: this.tagName, id: this.id, value: this.value },
      detail,
      timestamp: new Date().toISOString(),
    };
    this.emit(eventName, eventObject);
  }
}

// Create virtual DOM elements
const nameInput = new VirtualElement("input", "student-name");
const submitButton = new VirtualElement("button", "submit-btn");
const registrationForm = new VirtualElement("form", "student-form");

// Register DOM-like event listeners
nameInput.addEventListener("input", (event) => {
  nameInput.value = event.detail.newValue;
  console.log(`[INPUT] #${event.target.id} changed to "${nameInput.value}"`);
});

const handleClick = (event) => {
  console.log(
    `[CLICK] #${event.target.id} clicked at ${event.timestamp} (by ${event.detail.source})`
  );
  // Clicking submit button triggers form submission
  registrationForm.dispatchEvent("submit", { name: nameInput.value });
};

submitButton.addEventListener("click", handleClick);

registrationForm.addEventListener("submit", (event) => {
  const submittedName = (event.detail.name || "").trim();
  if (!submittedName) {
    console.log(`[SUBMIT] Validation failed on #${event.target.id}: name is required.`);
    return;
  }
  console.log(`[SUBMIT] #${event.target.id} submitted with student: "${submittedName}"`);
});

console.log("=== DOM-like Event Handling Demo ===");
nameInput.dispatchEvent("input", { newValue: "Sneha Gupta" });
submitButton.dispatchEvent("click", { source: "mouse" });

// Demonstrate removing a listener (like element.removeEventListener in browser JS)
submitButton.removeEventListener("click", handleClick);
console.log("\nAfter removing click listener, dispatching click again:");
submitButton.dispatchEvent("click", { source: "keyboard" });
console.log("(No handler executed because the listener was removed.)");
console.log("=== Demo Finished ===");
