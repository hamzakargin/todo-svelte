<script>
  import { flip } from 'svelte/animate';
  import { add, left, remove, todos } from './todos';

  let text = '';
  $: sorted = [...$todos].sort((a, b) => a.done - b.done);

  function submit() {
    if (!text.trim()) return;
    add(text.trim());
    text = '';
  }
</script>

<main>
  <h1>Todos</h1>
  <form on:submit|preventDefault={submit}>
    <input id="inp" bind:value={text} placeholder="New task" aria-label="New task" />
    <button>Add</button>
  </form>
  <ul id="list">
    {#each sorted as todo (todo.id)}
      <li class:done={todo.done} animate:flip={{ duration: 200 }}>
        <label>
          <input type="checkbox" bind:checked={todo.done} on:change={() => ($todos = $todos)} />
          <span>{todo.text}</span>
        </label>
        <button aria-label="Delete {todo.text}" on:click={() => remove(todo.id)}>×</button>
      </li>
    {/each}
  </ul>
  <p class="left"><span id="left">{$left}</span> left</p>
</main>
