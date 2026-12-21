<script>
  import { EDGE_TYPE_FAILURE, EDGE_TYPE_SUCCESS, TYPE_CALL_FORWARD } from '../constants';
  import NodeIcon from '../NodeIcon.svelte';
  let props = $props();
  let { data, model, vertex: obj } = $derived(props);
</script>

<div class="vjs-callflow-node" data-category="call" data-vjs-target="true">
  <div
    class="vjs-callflow-delete"
    title="Delete node"
    onclick={(e) => {
      e.stopPropagation();
      model.removeNode(obj);
    }}
  ></div>
  <div class="vjs-callflow-label">
    <div class="vjs-callflow-node-icon"><NodeIcon type={TYPE_CALL_FORWARD}></NodeIcon></div>
    <div class="vjs-callflow-label-text"><span>Forward to Phone</span></div>
  </div>
  {#if data.number != null}<div class="vjs-callflow-phone-number">{data.number}</div>{/if}
  <div class="vjs-callflow-ports">
    <div class="vjs-callflow-condition vjs-callflow-success-path" data-vjs-port="success">
      <span>Success</span>
      <div
        class="vjs-callflow-connect vjs-callflow-success-path"
        data-vjs-source="true"
        data-vjs-edge-type={EDGE_TYPE_SUCCESS}
      ></div>
    </div>
    <div class="vjs-callflow-condition vjs-callflow-fail-path" data-vjs-port="no-answer">
      <span>No Answer</span>
      <div
        class="vjs-callflow-connect vjs-callflow-fail-path"
        data-vjs-source="true"
        data-vjs-edge-type={EDGE_TYPE_FAILURE}
      ></div>
    </div>
    <div class="vjs-callflow-condition vjs-callflow-fail-path" data-vjs-port="busy">
      <span>Busy</span>
      <div
        class="vjs-callflow-connect vjs-callflow-fail-path"
        data-vjs-source="true"
        data-vjs-edge-type={EDGE_TYPE_FAILURE}
      ></div>
    </div>
    <div class="vjs-callflow-condition vjs-callflow-fail-path" data-vjs-port="decline">
      <span>Decline</span>
      <div
        class="vjs-callflow-connect vjs-callflow-fail-path"
        data-vjs-source="true"
        data-vjs-edge-type={EDGE_TYPE_FAILURE}
      ></div>
    </div>
    <div class="vjs-callflow-condition vjs-callflow-fail-path" data-vjs-port="error">
      <span>Error</span>
      <div
        class="vjs-callflow-connect vjs-callflow-fail-path"
        data-vjs-source="true"
        data-vjs-edge-type={EDGE_TYPE_FAILURE}
      ></div>
    </div>
  </div>
</div>
