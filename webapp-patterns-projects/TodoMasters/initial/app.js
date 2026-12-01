globalThis.DOM = {}; // globalThis it is always the global object based on the context can be Window Object or Global object or self objects

function renderList() {
  const todos = TodoList.getInstance();
  DOM.todoList.innerHTML = "";
  for (let todo of todos.items) {
    const listItem = document.createElement("li");
    listItem.className = "todo-item";
    listItem.innerHTML = `${todo.text} 
                <button class="delete-btn">Delete</button>`;
    listItem.dataset.text = todo.text;
    DOM.todoList.appendChild(listItem);
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const DOM = globalThis.DOM;

  DOM.todoList = document.getElementById("todo-list");
  DOM.addBtn = document.getElementById("add-btn");
  DOM.todoList = document.getElementById("todo-list");

  DOM.addBtn.addEventListener("click", () => {
    const cmd = new Command(Commands.ADD);
    CommandExecutor.execute(cmd);
  });

  DOM.todoList.addEventListener("click", () => {
    if (event.target.classList.contains("delete-btn")) {
      const todo = event.target.parentNode.dataset.text;
      const cmd = new Command(Commands.DELETE, [todo]);
      CommandExecutor.execute(cmd);
    }
  });

  LocalStorage.load();

  // Rendering on DOM content loaded, and when the list changes
  renderList();
  TodoList.getInstance().addObserver(renderList);
});
