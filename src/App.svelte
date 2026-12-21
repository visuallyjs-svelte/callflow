<script>
  import {
    SurfaceProvider,
    SurfaceComponent,
    ControlsComponent,
    MiniviewComponent,
    GridBackgroundComponent,
  } from '@visuallyjs/browser-ui-svelte';
  import renderOptions from './render-options';
  import modelOptions from './model-options';
  import CallFlowPalette from './CallFlowPalette.svelte';
  import CallflowInspector from './Inspector.svelte';
  let props = $props();
</script>

<div class="vjs-callflow">
  <SurfaceProvider>
    <SurfaceComponent className="vjs-callflow-canvas" options={renderOptions} {modelOptions} url={props.url}>
      <ControlsComponent></ControlsComponent><MiniviewComponent></MiniviewComponent><GridBackgroundComponent
      ></GridBackgroundComponent>
    </SurfaceComponent>{#if props.hidePaletteAndInspector !== true}<aside class="vjs-callflow-rhs">
        <CallFlowPalette></CallFlowPalette><CallflowInspector></CallflowInspector>
      </aside>{/if}
  </SurfaceProvider>
</div>
