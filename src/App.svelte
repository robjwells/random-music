<script lang="ts">
  import Counter from './lib/Counter.svelte'
  import Scale from './lib/Scale.svelte'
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
    <summary>Scale</summary>
    <div class="card">
      <Scale />
    </div>
  </details>

</main>
<style>
  details {
    margin: 2rem 0;
  }
  summary {
    text-align: left;
  }
</style>
