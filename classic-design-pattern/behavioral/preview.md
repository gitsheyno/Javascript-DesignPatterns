**Definition**

# Behavioral Design Patterns

Deal with object interaction and responsibility distribution. They focus on how objects communicate and cooperate, ensuring that the system is flexible and easy to extend.

# Observer

- Problem to Solve: Allow an object (subject) to notify other objects (observers) about changes in its state without requiring them to be tightly coupled.
- Solution: Define a subject that maintains a list of observers and notifies them of any state changes, typically by calling one of their methods.
- Use Cases:
  - Event handlers
  - Real-time notifications
  - UI updates

**Observer**

app.js

```js
class Subject {
  observers = new Set();
  addObserver(observer) {
    this.observers.add(observer);
  }
  removeObserver(observer) {
    this.observers.delete(observer);
  }
  notifyObservers(message) {
    this.observers.forEach((observer) => observer(message));
  }
}
// Usage
subject1.addObserver((message) => console.log("Event fired"));
```

# Template Method

- Problem to Solve: Define the skeleton of an algorithm that will change on diﬀerent implementations.
- Solution: Create a class with a template method that outlines the algorithm and make subclasses to override specific steps of the algorithm.
- Use Cases:
  - Data Processing
  - Form Validation

**Template Method**

app.js

```js
class DataProcessor {
  process() {
    this.loadData();
    this.processData();
    this.saveData();
  }
}
class JSONDataProcessor extends DataProcessor {
  loadData() {
    /_ code _/;
  }
  processData() {
    /_ code _/;
  }
  saveData() {
    /_ code _/;
  }
}
```

# Memento

- Problem to Solve: Capture and externalize an object's internal state so that it can be restored later, without violating encapsulation.
- Solution: Create an object that stores the state of the original object and provide methods to save and restore the state.
- Use Cases:
  - Undo/Redo functionality
  - Saving a game or app session
  - Time-travel debugging

**Memento**

app.js

```js
class HistoryManager {
  history = [];
  push(state) {
    this.history.push(createMemento());
  }
  pop() {
    if (this.history.length === 0) return null;
    return this.history.pop();
  }
}
```

# Command

- Problem to Solve: How to avoid hard-wiring a request from its invoker.
- Solution: create an object that is used to encapsulate all information needed to perform an action or trigger an event at a later time
- Use Cases:
  - Manage the actions of your app (such as Add, Delete, print, save, load)
