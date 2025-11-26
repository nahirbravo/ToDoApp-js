import { Todo } from "../models/todo.models";

/**
 *
 * @param {Todo} todo
 */
export const createTodoHTML = (todo) => {
  if (!todo) throw new Error("todo is required");

  //desesstructurar el todo, para que cuando lo tengo que llmar
  //me ahorro poner todo. done por ej
  const { done, description, id } = todo;

  const html = `
        <div class="view">
          <input class="toggle" type="checkbox" ${done ? "checked" : ""} />
          <label>${description}</label>
          <button class="destroy"></button>
        </div>
        <input class="edit" value="Create a TodoMVC template" />
      `;
  const liElement = document.createElement("li");
  liElement.innerHTML = html;
  liElement.setAttribute("data-id", id);
  if (todo.done) liElement.classList.add("completed");

  return liElement;
};
//antes tenia todo.id , ahora solo necesito llamar al id porq
//desestructure el elemento del todo
