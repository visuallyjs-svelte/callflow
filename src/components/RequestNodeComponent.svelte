<script>
  import { EDGE_TYPE_ELSE, EDGE_TYPE_FAILURE, EDGE_TYPE_SUCCESS, TYPE_REQUEST } from '../constants';
  import NodeIcon from '../NodeIcon.svelte';
  let props = $props();
  let { vertex: obj, model } = $derived(props);
</script>

<div class="vjs-callflow-node" data-category="api" data-vjs-target="true">
  <div
    class="vjs-callflow-delete"
    title="Delete node"
    onclick={(e) => {
      e.stopPropagation();
      model.removeNode(obj);
    }}
  ></div>
  <div class="vjs-callflow-label">
    <div class="vjs-callflow-node-icon"><NodeIcon type={TYPE_REQUEST}></NodeIcon></div>
    <div class="vjs-callflow-label-text"><span>Request</span></div>
    <span class="vjs-callflow-badge">HTTP</span>
  </div>
  <div class="vjs-callflow-request-url-wrap">
    <div class="vjs-callflow-request-url" title={props.data.url}>{props.data.url}</div>
  </div>
  <div class="vjs-callflow-ports">
    <div class="vjs-callflow-request-port vjs-callflow-success-path" data-vjs-port="condition">
      <span>Condition met</span>
      <div
        class="vjs-callflow-connect vjs-callflow-success-path"
        data-vjs-source="true"
        data-vjs-edge-type={EDGE_TYPE_SUCCESS}
      ></div>
    </div>
    <div class="vjs-callflow-request-port vjs-callflow-else-path" data-vjs-port="else">
      <span>Else</span>
      <div
        class="vjs-callflow-connect vjs-callflow-else-path"
        data-vjs-source="true"
        data-vjs-edge-type={EDGE_TYPE_ELSE}
      ></div>
    </div>
    <div class="vjs-callflow-request-port vjs-callflow-fail-path" data-vjs-port="failure">
      <span>Failure</span>
      <div
        class="vjs-callflow-connect vjs-callflow-fail-path"
        data-vjs-source="true"
        data-vjs-edge-type={EDGE_TYPE_FAILURE}
      ></div>
    </div>
  </div>
</div>
