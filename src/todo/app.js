import todoStore, { Filters } from "../store/todo.store";
import html from "./app.html?raw";
import { renderTodos, renderPending } from "./use-cases";

const ElementsIDs = {
  todoList: ".todo-list",
  newTodoInput: "#new-todo-input",
  clearCompletedButton: ".clear-completed",
  TodoFilters: ".filtro",
  PendingCountLabel: "#pending-count",
};

export const App = (elementId) => {
  const displayTodos = () => {
    const todos = todoStore.getTodo(todoStore.getCurrentFilter());
    renderTodos(ElementsIDs.todoList, todos);
    updadatePendingCount();
  };
  const updadatePendingCount = () => {
    renderPending(ElementsIDs.PendingCountLabel);
  };
  (() => {
    const app = document.createElement("div");
    app.innerHTML = html;
    document.querySelector(elementId).append(app);
    displayTodos(ElementsIDs.todoList);
  })();

  //referencias HTML
  const newDescriptionInput = document.querySelector(ElementsIDs.newTodoInput);
  const todoListUL = document.querySelector(ElementsIDs.todoList);
  const clearCompletedButton = document.querySelector(
    ElementsIDs.clearCompletedButton
  );
  const filtersLIs = document.querySelectorAll(ElementsIDs.TodoFilters);

  //listeners
  newDescriptionInput.addEventListener("keyup", (event) => {
    if (event.key !== "Enter") return;
    if (event.target.value.trim().length === 0) return;
    //agrega al store
    todoStore.addTodo(event.target.value);
    // limpia el input
    event.target.value = "";
    // vuelve a renderizar
    displayTodos();
  }); // es cuando se peresiona una tecla

  todoListUL.addEventListener("click", (event) => {
    const element = event.target.closest("[data-id]");
    const todoId = element.getAttribute("data-id");
    todoStore.toggleTodo(todoId);
    displayTodos();
  });

  todoListUL.addEventListener("click", (event) => {
    console.log("2do listener");
    console.log(event.target.closest("[data-id]"));
    console.log(event.target.classList);

    if (!event.target.classList.contains("destroy")) return;
    console.log("2do listener - 1 if ");
    const todoElement = event.target.closest("[data-id]");
    if (!todoElement) return;
    console.log("2do listener - 2 if ");

    const todoId = todoElement.getAttribute("data-id");
    todoStore.deleteTodo(todoId);
    displayTodos();
  });

  clearCompletedButton.addEventListener("click", () => {
    todoStore.deleteCompleted();
    displayTodos();
  });

  filtersLIs.forEach((element) => {
    element.addEventListener("click", (element) => {
      filtersLIs.forEach((el) => el.classList.remove("selected"));
      element.target.classList.add("selected");
      switch (element.target.text) {
        case "Todos":
          todoStore.setFilter(Filters.All);
          break;
        case "Pendientes":
          todoStore.setFilter(Filters.Pending);
          break;
        case "Completados":
          todoStore.setFilter(Filters.Completed);
          break;
      }
      displayTodos();
    });
  });
};
