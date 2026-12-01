import { TodoList, TodoItem } from "./classes.js";
class Command {
  name;
  args; // Array
  constructor(name, args) {
    this.name = name;
    this.args = args;
  }
}

const Commands = {
  ADD: "add",
  DELETE: "delete",
};

const CommandFactory = {
  excute(command) {
    const todoList = TodoList.getInstance();
    switch (command.name) {
      case Commands.ADD:
        const todoInput = globalThis.DOM.todoInput;
        const todoText = todoInput.value.trim();
        const itmeToAdd = todoList.find(todoText);

        if (todoText !== "" && itmeToAdd == undefined) {
          todoInput.value = "";
          todoList.add(new TodoItem(todoText));
        }
      case Commands.DELETE:
        const [textToDelete] = command.args;
        todoList.delete(textToDelete);
        break;
      default:
        throw new Error("Unknown command");
    }
  },
};
