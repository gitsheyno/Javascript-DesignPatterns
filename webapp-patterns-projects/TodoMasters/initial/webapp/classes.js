import { observerMixin } from "./mixin.js";

export class TodoItem {
  constructor(text) {
    this.text = text;
  }
  eqals(other) {
    // Value Object Pattern --> similar
    return this.text === other.text;
  }
}

export class TodoList {
  // candidate for Singleton
  #data = new Set();

  get items() {
    return this.#data;
  }

  // Singelton
  constructor() {
    if (TodoList.instance) {
      throw new Error("Use TodoList.getInstance() instead of new.");
    }
  }
  static instance = null;
  static {
    this.instance = new TodoList();
  }

  static getInstance() {
    return this.instance;
  }
  add(item) {
    const arr = Array.from(this.#data);

    const existingItem = arr.filter((t) => t.eqals(item)).length > 0;
    if (existingItem) {
      throw new Error("Item already exists");
    }
    this.#data.add(item);
    this.notify();
  }
  delete(todo_text) {
    const arr = Array.from(this.#data);
    const existingItem = arr.filter((t) => t.text == todo_text);
    if (existingItem.length === 0) {
      throw new Error("Item does not exist");
    }
    this.#data.delete(existingItem[0]);
    this.notify();
  }
  find(todo_text) {
    const arr = Array.from(this.#data);
    return arr.find((t) => t.text == todo_text);
  }
  replaceList(list) {
    this.#data = list;
    this.notify();
  }
}

Object.assign(TodoList.prototype, observerMixin);
