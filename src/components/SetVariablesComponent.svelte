<script>
  import { TYPE_SET_VARIABLES } from '../constants';
  import NodeIcon from '../NodeIcon.svelte';
  let props = $props();
  let { vertex: obj, model } = $derived(props);
  let variables = $derived(props.data.variables || []);
</script>

<div class="vjs-callflow-node" data-category="logic" data-vjs-target="true">
  <div
    class="vjs-callflow-delete"
    title="Delete node"
    onclick={(e) => {
      e.stopPropagation();
      model.removeNode(obj);
    }}
  ></div>
  <div class="vjs-callflow-label">
    <div class="vjs-callflow-node-icon"><NodeIcon type={TYPE_SET_VARIABLES}></NodeIcon></div>
    <div class="vjs-callflow-label-text"><span>Set Variables</span></div>
  </div>
  <div class="vjs-callflow-variables-list">
    {#if variables.length === 0}<div class="vjs-callflow-empty-hint">
        Click to add variables…
      </div>{/if}{#each variables as variable}<div class="vjs-callflow-variable">
        <span class="vjs-callflow-variable-name">{variable.name}</span>
        <span class="vjs-callflow-variable-value" title={String(variable.value)}>{variable.value}</span>
      </div>{/each}
  </div>
  <div class="vjs-callflow-connect" data-vjs-source="true"></div>
</div>
