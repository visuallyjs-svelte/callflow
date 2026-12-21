<script>
  import { useSurface, InspectorComponent } from '@visuallyjs/browser-ui-svelte';
  import { isNode, isPort } from '@visuallyjs/browser-ui';
  import {
    PROPERTY_TEXT,
    PROPERTY_URL,
    TYPE_CONDITIONS,
    PROPERTY_NUMBER,
    TYPE_CALL_FORWARD,
    TYPE_PLAY_AUDIO,
    TYPE_REQUEST,
    TYPE_SET_VARIABLES,
  } from './constants';
  import { getNodeTypeDef } from './node-types';
  import NodeIcon from './NodeIcon.svelte';
  import SetValuesInspectorComponent from './SetValuesInspectorComponent.svelte';
  const portTypeMap = {
    [TYPE_CONDITIONS]: 'condition',
  };
  const surface = useSurface();
  function getType(obj) {
    if (isNode(obj)) {
      return obj.type;
    } else if (isPort(obj)) {
      return portTypeMap[obj.getParent().type];
    }
  }
  function updateVariables(obj, variables) {
    surface.current.model.updateNode(obj, {
      variables,
    });
    surface.current.model.clearSelection();
  }
  function cancel() {
    surface.current.model.clearSelection();
  }
  let selection = $state.raw(null);
</script>

{#snippet renderHeader(current)}
  {@const isCondPort = isPort(current)}{@const nodeType = isCondPort
    ? current.getParent().type
    : current.type}{@const typeDef = getNodeTypeDef(nodeType)}{@const category =
    typeDef?.category || 'call'}{@const title = isCondPort ? 'Condition Branch' : typeDef?.label || nodeType}
  <div class="vjs-inspector-header" data-category={category}>
    <div class="vjs-callflow-node-icon"><NodeIcon type={nodeType} size={14}></NodeIcon></div>
    <div class="vjs-inspector-header-text"><div class="vjs-inspector-title">{title}</div></div>
  </div>
{/snippet}
{#snippet renderSelection(current)}
  {@const currentType = getType(current)}{@const hasEditor =
    currentType === TYPE_PLAY_AUDIO ||
    currentType === TYPE_REQUEST ||
    currentType === TYPE_CALL_FORWARD ||
    currentType === TYPE_SET_VARIABLES ||
    currentType === 'condition'}
  <div class="vjs-inspector-body">
    {@render renderHeader(current)}{#if currentType === TYPE_PLAY_AUDIO}<div class="vjs-inspector-field">
        <label>Speech Text</label>
        <textarea
          rows={6}
          vjs-att={PROPERTY_TEXT}
          vjs-focus="true"
          placeholder="Enter text to speak…"
        ></textarea>
        <span class="vjs-inspector-help">
          Supports variable placeholders such as
          <code>{'%{time}'}</code>
          .
        </span>
      </div>{/if}{#if currentType === TYPE_REQUEST}<div class="vjs-inspector-field">
        <label>Endpoint URL</label>
        <input
          class="vjs-inspector-mono"
          type="text"
          vjs-att={PROPERTY_URL}
          vjs-focus="true"
          placeholder="https://api.example.com/endpoint"
        />
        <span class="vjs-inspector-help">
          Response fields are available via
          <code>{'%{request_response.*}'}</code>
          .
        </span>
      </div>{/if}{#if currentType === TYPE_CALL_FORWARD}<div class="vjs-inspector-field">
        <label>Phone Number</label>
        <input
          class="vjs-inspector-mono"
          type="text"
          vjs-att={PROPERTY_NUMBER}
          vjs-focus="true"
          placeholder="Enter phone number…"
        />
      </div>{/if}{#if currentType === TYPE_SET_VARIABLES}<SetValuesInspectorComponent
        obj={current}
        save={updateVariables}
        {cancel}
      ></SetValuesInspectorComponent>{/if}{#if currentType === 'condition'}<div class="vjs-inspector-field">
        <label>Condition Expression</label>
        <input
          class="vjs-inspector-mono"
          vjs-att="value"
          placeholder={'e.g. %{hour} < %{start_time}'}
          vjs-focus="true"
        />
      </div>{/if}{#if !hasEditor}<p class="vjs-inspector-readonly">
        This node has no configurable properties. Connect its ports to define call routing.
      </p>{/if}
  </div>
{/snippet}
<div class="vjs-callflow-inspector-panel">
  <InspectorComponent className="vjs-callflow-inspector" bind:current={selection}>
    {#if selection != null}{@render renderSelection(selection)}{/if}
  </InspectorComponent>
</div>
