<script>
  import { TYPE_HANDLE_CALL, TYPE_HANGUP_CALL } from '../constants';
  import { getNodeTypeDef } from '../node-types';
  import NodeIcon from '../NodeIcon.svelte';
  let props = $props();
  let vertex = $derived(props.vertex);
  let typeDef = $derived(getNodeTypeDef(vertex.type));
  let label = $derived(typeDef?.label || 'Unknown');
  let category = $derived(typeDef?.category || 'call');
  let data = $derived(props.data);
  let model = $derived(props.model);
  let isTrigger = $derived(vertex.type === TYPE_HANDLE_CALL);
  let isTerminal = $derived(vertex.type === TYPE_HANGUP_CALL);
</script>

<div
  class={`vjs-callflow-node${isTrigger ? ' vjs-callflow-node-trigger' : ''}`}
  data-category={category}
  data-vjs-target={isTrigger ? undefined : 'true'}
>
  <div
    class="vjs-callflow-delete"
    title="Delete node"
    onclick={(e) => {
      e.stopPropagation();
      model.removeNode(vertex);
    }}
  ></div>
  <div class="vjs-callflow-label">
    <div class="vjs-callflow-node-icon"><NodeIcon type={vertex.type}></NodeIcon></div>
    <div class="vjs-callflow-label-text">
      <span>{label}</span>
      {#if !data.text && typeDef?.subtitle}<span class="vjs-callflow-subtitle">{typeDef.subtitle}</span>{/if}
    </div>
    {#if typeDef?.badge}<span class="vjs-callflow-badge">{typeDef.badge}</span>{/if}
  </div>
  {#if data.text}<div class="vjs-callflow-node-text">{data.text}</div>{/if}{#if !isTerminal}<div
      class="vjs-callflow-connect"
      data-vjs-source="true"
    ></div>{/if}
</div>
