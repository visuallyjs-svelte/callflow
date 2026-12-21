<script>
  import { ALL_KEYS, TYPE_KEYPAD_ENTRY } from '../constants';
  import NodeIcon from '../NodeIcon.svelte';
  let props = $props();
  let keys = $derived(props.keys || ALL_KEYS);
  let { vertex: obj, model } = $derived(props);
</script>

<div class="vjs-callflow-node" data-category="audio" data-vjs-target="true">
  <div
    class="vjs-callflow-delete"
    title="Delete node"
    onclick={(e) => {
      e.stopPropagation();
      model.removeNode(obj);
    }}
  ></div>
  <div class="vjs-callflow-label">
    <div class="vjs-callflow-node-icon"><NodeIcon type={TYPE_KEYPAD_ENTRY}></NodeIcon></div>
    <div class="vjs-callflow-label-text"><span>Keypad Entry</span></div>
    <span class="vjs-callflow-badge">DTMF</span>
  </div>
  <div class="vjs-callflow-keypad">
    {#each keys as key}<div class="vjs-callflow-keypad-key" data-vjs-port={key}>
        <span class="vjs-callflow-keycap">{key}</span>
        <div class="vjs-callflow-connect" data-vjs-source="true"></div>
      </div>{/each}
  </div>
</div>
