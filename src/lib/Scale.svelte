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

  function refreshScale() {
    let note = getRandomElement(notes);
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

<p class="scale">{scale}</p>
<button on:click={refreshScale}>Pick another</button>

<style>
  .scale {
    font-size: 2rem;
  }
</style>
