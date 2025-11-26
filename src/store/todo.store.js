import { Todo } from "../todo/models/todo.models";

export const Filters = {
  All: "all",
  Completed: "completed",
  Pending: "pending",
};
//como comienza mi app de todo
const state = {
  todos: [
    new Todo("Piedra del alma"),
    new Todo("Piedra del infinito"),
    new Todo("Piedra del tiempo"),
    new Todo("Piedra del poder"),
    new Todo("Piedra de la realidad"),
  ],
  filter: Filters.All,
};

// Inicializa el store cargando desde localStorage si existe
const initStore = () => {
  loadStore();
  console.log("initStore🐱");
};

// Cargar estado desde localStorage
const loadStore = () => {
  const stateStr = localStorage.getItem("state");
  if (!stateStr) return;

  const { todos = [], filter = Filters.All } = JSON.parse(stateStr);

  state.todos = todos;
  state.filter = filter;
};

// Guardar estado en localStorage
const saveStateToLocalStorage = () => {
  localStorage.setItem("state", JSON.stringify(state));
};

// Obtener todos según el filtro actual
const getTodo = (filter = Filters.All) => {
  switch (filter) {
    case Filters.All:
      return [...state.todos];
    case Filters.Completed:
      return state.todos.filter((todo) => todo.done);
    case Filters.Pending:
      return state.todos.filter((todo) => !todo.done);
    default:
      throw new Error(`Option ${filter} is not valid`);
  }
};

// Agregar un nuevo todo
const addTodo = (description) => {
  if (!description) throw new Error("Description is required");
  state.todos.push(new Todo(description));
  saveStateToLocalStorage();
};

// Cambiar estado de completado de un todo
const toggleTodo = (todoId) => {
  state.todos = state.todos.map((todo) => {
    if (todo.id === todoId) {
      todo.done = !todo.done;
    }
    return todo;
  });
  saveStateToLocalStorage();
};

// Eliminar un todo por id
const deleteTodo = (todoId) => {
  console.log("se ejuvuto el delete todo");

  state.todos = state.todos.filter((todo) => todo.id !== todoId);
  saveStateToLocalStorage();
};

// Eliminar todos los completados
const deleteCompleted = () => {
  console.log("se ejuvuto el delete completed");

  state.todos = state.todos.filter((todo) => !todo.done);
  saveStateToLocalStorage();
};

// Cambiar filtro actual
const setFilter = (newFilter = Filters.All) => {
  state.filter = newFilter;
  saveStateToLocalStorage();
};

// Obtener filtro actual
const getCurrentFilter = () => {
  return state.filter;
};

export default {
  initStore,
  loadStore,
  getCurrentFilter,
  setFilter,
  deleteCompleted,
  deleteTodo,
  toggleTodo,
  addTodo,
  getTodo,
};
