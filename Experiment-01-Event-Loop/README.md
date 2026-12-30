# Experiment 01: Node.js Event-Driven Programming and Event Loop

**Course Outcome:** CO1 | **Knowledge Level:** K2

## Aim
Create a custom `EventEmitter` that triggers `"greet"` or `"exit"`, simulate DOM-like event handling in Node.js using the `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Steps to Run
1. Open a terminal in `Experiment-01-Event-Loop/`.
2. Run:
   ```bash
   node event-demo.js
   ```
3. Run the command multiple times and observe which ordering is guaranteed (`sync` → `process.nextTick`) and which may vary (`setTimeout(0)` vs `setImmediate()` in the main module).

## Result
Custom `greet`, `exit`, and DOM-like `click` events were registered and emitted using `EventEmitter`, and the event loop execution order was observed in the terminal.
