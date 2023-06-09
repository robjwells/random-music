<script lang="ts">
  import { getRandomElement } from "./util";
  let notes = ["A", "B", "C", "D", "E", "F", "G"];
  let types = [
    "major",
    "natural minor",
    "harmonic minor",
    "melodic minor",
    "pentatonic minor",
    "pentatonic major",
    "blues",
    "chromatic",
  ];
  let scale: string;
  let selectedNote: string = "Any";

  function refreshScale() {
    let note =
      selectedNote == "Any" ? getRandomElement(notes) : selectedNote;
    let type = getRandomElement(types);
    let newScale = `${note} ${type}`;
    if (newScale === scale) {
      refreshScale();
    } else {
      scale = newScale;
    }
  }

  refreshScale();
</script>

<label for="note">Note</label>
<select name="note" id="note" bind:value={selectedNote}
  on:change={refreshScale}>
  <option value="Any">Any</option>
  <option value="A">A</option>
  <option value="B">B</option>
  <option value="C">C</option>
  <option value="D">D</option>
  <option value="E">E</option>
  <option value="F">F</option>
</select>

<p class="scale">{scale}</p>
<button on:click={refreshScale}>Pick another</button>

<style>
  .scale {
    font-size: 2rem;
    background-color: #f2f2f2;
    border-radius: 10px;
  }
</style>
