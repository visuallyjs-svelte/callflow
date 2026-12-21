<script>
  import { uuid } from '@visuallyjs/browser-ui';
  let props = $props();
  let variables = $state.raw((props.obj.data.variables || []).map((v) => Object.assign({}, v)));
  let newVariableName = $state.raw(null);
  let newVariableValue = $state.raw(null);
  function addVariable() {
    if (newVariableName.value.length > 0 && newVariableValue.value.length > 0) {
      const v = variables.slice();
      v.push({
        name: newVariableName.value,
        value: newVariableValue.value,
        id: uuid(),
      });
      variables = v;
      newVariableName.value = '';
      newVariableValue.value = '';
    }
  }
  function deleteVariable(id) {
    const v = variables.filter((v) => v.id !== id);
    variables = v;
  }
  function setName(id, el) {
    const v = variables.map((v) => ({
      id: v.id,
      name: v.id === id ? el.value : v.name,
      value: v.value,
    }));
    variables = v;
  }
  function setValue(id, el) {
    const v = variables.map((v) => ({
      id: v.id,
      value: v.id === id ? el.value : v.value,
      name: v.name,
    }));
    variables = v;
  }
  function commit() {
    props.save(props.obj, variables);
  }
</script>

<div class="vjs-callflow-vars-editor">
  <div class="vjs-callflow-vars-grid vjs-callflow-vars-header">
    <span>Name</span>
    <span>Value</span>
    <span></span>
  </div>
  {#each variables as variable}<div class="vjs-callflow-vars-grid">
      <input
        class="vjs-inspector-mono"
        defaultValue={variable.name}
        type="text"
        onblur={(e) => setName(variable.id, e.target)}
      />
      <input
        class="vjs-inspector-mono"
        defaultValue={variable.value}
        type="text"
        onblur={(e) => setValue(variable.id, e.target)}
      />
      <button
        type="button"
        class="vjs-callflow-icon-btn vjs-callflow-icon-btn-danger"
        title="Delete variable"
        onclick={() => deleteVariable(variable.id)}
      >
        ✕
      </button>
    </div>{/each}
  <div class="vjs-callflow-vars-divider"></div>
  <div class="vjs-callflow-vars-grid">
    <input class="vjs-inspector-mono" placeholder="variable_name" type="text" bind:this={newVariableName} />
    <input class="vjs-inspector-mono" placeholder="value" type="text" bind:this={newVariableValue} />
    <button
      type="button"
      class="vjs-callflow-icon-btn vjs-callflow-icon-btn-add"
      title="Add variable"
      onclick={() => addVariable()}
    >
      +
    </button>
  </div>
  <div class="vjs-callflow-set-variables-buttons">
    <button type="button" class="vjs-callflow-btn-primary" onclick={() => commit()}>Save Changes</button>
    <button type="button" class="vjs-callflow-btn-secondary" onclick={() => props.cancel()}>Cancel</button>
  </div>
</div>
