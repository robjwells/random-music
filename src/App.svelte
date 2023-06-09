<script lang="ts">
  import Counter from './lib/Counter.svelte'
</script>

<main>
  <h1>Random music</h1>

  <details open>
    <summary>Notes</summary>
    <div class="card">
      <Counter />
    </div>
  </details>
  <details >
    <summary>Numbers</summary>
  </details>

</main>
<style>
  summary {
    text-align: left;
  }
</style>
