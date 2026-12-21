<script>
  import { PaletteComponent } from '@visuallyjs/browser-ui-svelte';
  import { NODE_TYPES } from './node-types';
  import NodeIcon from './NodeIcon.svelte';
  function dataGenerator(el) {
    const type = el.getAttribute('data-vjs-type');
    const nodeType = NODE_TYPES.find((nt) => nt.type === type);
    const base = Object.assign(
      {
        type,
      },
      Object.assign({}, nodeType?.payload || {}),
    );
    return base;
  }
</script>

<div class="vjs-callflow-palette-panel">
  <div class="vjs-callflow-panel-header">
    <span class="vjs-callflow-panel-title">Components</span>
    <span class="vjs-callflow-panel-hint">Drag to canvas</span>
  </div>
  <PaletteComponent className="vjs-callflow-palette" {dataGenerator}>
    {#each NODE_TYPES as nt}<div
        data-vjs-type={nt.type}
        data-category={nt.category}
        title={`Drag to add ${nt.label}`}
        class="vjs-callflow-palette-item"
      >
        <div class="vjs-callflow-node-icon"><NodeIcon type={nt.type} size={13}></NodeIcon></div>
        <span class="vjs-callflow-palette-label">{nt.label}</span>
      </div>{/each}
  </PaletteComponent>
</div>
