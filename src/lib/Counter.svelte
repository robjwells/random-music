<script lang="ts">
  let natural_notes = ["A", "B", "C", "D", "E", "F", "G"];
  let flats = natural_notes.map((n) => `${n}♭`);
  let sharps = natural_notes.map((n) => `${n}♯`);
  let chosen = [];

  let enable_naturals = true;
  let enable_flats = true;
  let enable_sharps = true;
  let number = 1;

  /** Fisher-Yates array shuffle*/
  function shuffleArray(source: string[]): string[] {
    const array = [...source];
    for (let idx = array.length - 1; idx > 0; idx -= 1) {
      const swap_idx = Math.floor(Math.random() * (idx + 1));
      const temp_item = array[idx];
      array[idx] = array[swap_idx];
      array[swap_idx] = temp_item;
    }
    return array;
  }

  $: {
    let collected = [
      ...(enable_naturals ? natural_notes : []),
      ...(enable_flats ? flats : []),
      ...(enable_sharps ? sharps : []),
    ];
    collected = [...collected, ...collected, ...collected, ...collected];
    chosen = shuffleArray(collected).slice(0, number);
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

<div class="note-container">
  {#each chosen as note}
    <div class="note">{note}</div>
  {/each}
</div>

<style>
  .note-container {
    display: flex;
    flex-wrap: wrap;
    max-width: 400px;
    margin-top: 1rem;
    /* border: 1px solid rebeccapurple; */
  }
  .note {
    font-size: 2rem;
    flex-basis: 3rem;
    margin-right: 0.5rem;
    /* border: 1px solid grey; */
  }
</style>
