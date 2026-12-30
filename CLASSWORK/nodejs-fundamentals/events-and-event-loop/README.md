# Events & Event Loop (Experiment 1)

## Objective
Demonstrate Node.js event-driven programming with a custom `EventEmitter` (`greet` and `exit` events), DOM-like event handling using the `events` module, and event loop phase visualization.

## Technologies
- Node.js (built-in `events` and `fs` modules; no external dependencies)

## File Structure
- `01_custom_event_emitter.js` — `SessionEmitter` subclass triggering `greet`, `exit`, and `error` events, plus `.once()`, `.off()`, and `.listenerCount()`
- `02_dom_like_events.js` — `VirtualElement` simulating `addEventListener`, `removeEventListener`, and `dispatchEvent` (`input`, `click`, `submit`)
- `03_event_loop_visualization.js` — Visualizes execution order across sync stack, `process.nextTick`, `Promise.then`, `setTimeout(0)`, `setImmediate`, and I/O callbacks

## Installation
No external dependencies required.

## Execution
```bash
node 01_custom_event_emitter.js
node 02_dom_like_events.js
node 03_event_loop_visualization.js
```

## Expected Output
- `01_custom_event_emitter.js`: Prints `[ONCE]`, `[GREET]` for Aarav and Riya, listener counts (`1` → `0`), and `[EXIT]`
- `02_dom_like_events.js`: Prints `[INPUT]`, `[CLICK]`, `[SUBMIT]`, and confirms no handler runs after `removeEventListener`
- `03_event_loop_visualization.js`: Runs sync logs first, then `process.nextTick`, then `Promise.then`, and inside `fs.readFile` executes `nextTick` → `Promise` → `setImmediate` → `setTimeout(0)`
