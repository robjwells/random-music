<script lang="ts">
  let natural_notes = ["A", "B", "C", "D", "E", "F", "G"];
  let flats = natural_notes.map((n) => `${n}♭`);
  let sharps = natural_notes.map((n) => `${n}♯`);
  let chosen = [];

  let enable_naturals = true;
  let enable_flats = true;
  let enable_sharps = true;
  let number = 1;

  function getRandomInt(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min) + min); // The maximum is exclusive and the minimum is inclusive
  }

  $: noneEnabled = [
    enable_naturals, enable_flats, enable_sharps,
  ].every(v => !v)

  $: {
    let collected = [
      ...(enable_naturals ? natural_notes : []),
      ...(enable_flats ? flats : []),
      ...(enable_sharps ? sharps : []),
    ];
    let temp = [];
    for (let i = 0; i < number; i += 1) {
      let index = getRandomInt(0, collected.length);
      temp.push(collected[index]);
    }
    chosen = temp;
  }
</script>

<div>
  <label for="count">Count</label>
  <input
    type="number"
    inputmode="numeric"
    min="1"
    id="count"
    name="count"
    bind:value={number}
  />
</div>
<div>
  <input
    type="checkbox"
    id="naturals"
    name="naturals"
    bind:checked={enable_naturals}
  />
  <label for="naturals">Naturals</label>

  <input
    type="checkbox"
    id="sharps"
    name="Sharps"
    bind:checked={enable_sharps}
  />
  <label for="sharps">Sharps</label>

  <input type="checkbox" id="flats" name="Flats" bind:checked={enable_flats} />
  <label for="flats">Flats</label>
</div>

{#if noneEnabled}
  <p class="warning">No note types are enabled.</p>
{:else}
<div class="note-container">
  {#each chosen as note}
    <div class="note">{note}</div>
  {/each}
</div>
{/if}

<style>
  .note-container {
    display: flex;
    flex-wrap: wrap;
    max-width: 400px;
    margin-top: 1rem;
  }
  .note {
    font-size: 2rem;
    flex-basis: 3rem;
    margin-right: 0.5rem;
  }
  .warning {
    color: darkred;
    border: 1px solid darkred;
    border-radius: 10px;
    padding: 0.25rem;
  }
</style>
