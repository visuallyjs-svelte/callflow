<script>
  import { useVisuallyJsUpdate } from '@visuallyjs/browser-ui-svelte';
  import { EDGE_TYPE_ELSE, TYPE_CONDITIONS } from '../constants';
  import NodeIcon from '../NodeIcon.svelte';
  import { untrack } from 'svelte';
  let props = $props();
  let conditions = $state.raw([]);
  useVisuallyJsUpdate(() =>
    untrack(() => {
      conditions = [...props.vertex.data.conditions];
    }),
  );
  let { vertex: obj, model } = $derived(props);
  function editCondition(id) {
    const port = obj.getPort(id);
    if (port != null) {
      model.setSelection(port);
    }
  }
  function removeCondition(id) {
    const port = obj.getPort(id);
    model.removePort(port);
  }
  function addCondition() {
    const order = props.data.conditions.length,
      id = `${order}`;
    model.addNewPort(obj, 'condition', {
      id,
      order,
      value: 'New Condition',
    });
    setTimeout(() => model.setSelection(obj.getPort(id)));
  }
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
    <div class="vjs-callflow-node-icon"><NodeIcon type={TYPE_CONDITIONS}></NodeIcon></div>
    <div class="vjs-callflow-label-text"><span>Conditions</span></div>
    <button
      type="button"
      class="vjs-callflow-add-condition"
      title="Add condition"
      onclick={(e) => {
        e.stopPropagation();
        addCondition();
      }}
    >
      +
    </button>
  </div>
  <div class="vjs-callflow-ports">
    {#each conditions as condition}{@const isElse = condition.id === 'else' || condition.value === 'Else'}
      <div
        class={`vjs-callflow-condition${isElse ? ' vjs-callflow-else-path' : ''}`}
        data-vjs-port={condition.id}
      >
        <span
          class={isElse ? 'vjs-callflow-condition-else' : 'vjs-callflow-condition-expr'}
          onclick={(e) => {
            e.stopPropagation();
            editCondition(condition.id);
          }}
          title={condition.value}
        >
          {condition.value}
        </span>
        <div
          class={`vjs-callflow-connect${isElse ? ' vjs-callflow-else-path' : ''}`}
          data-vjs-source="true"
          data-vjs-edge-type={isElse ? EDGE_TYPE_ELSE : undefined}
        ></div>
        {#if !isElse}<div
            class="vjs-edge-delete"
            title="Remove condition"
            onclick={(e) => {
              e.stopPropagation();
              removeCondition(condition.id);
            }}
          ></div>{/if}
      </div>{/each}
  </div>
</div>
