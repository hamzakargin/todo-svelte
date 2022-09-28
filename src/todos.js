import { derived, writable } from 'svelte/store';

const saved = JSON.parse(localStorage.getItem('todos-svelte') || '[]');

export const todos = writable(saved);
export const left = derived(todos, ($todos) => $todos.filter((todo) => !todo.done).length);

todos.subscribe((value) => localStorage.setItem('todos-svelte', JSON.stringify(value)));

export function add(text) {
  todos.update((list) => [...list, { id: Date.now(), text, done: false }]);
}

export function remove(id) {
  todos.update((list) => list.filter((todo) => todo.id !== id));
}
