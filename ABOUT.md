---
documentationVersion: 1
visuallyjsVersion: 2
ready: true
---

# Callflow in Svelte

Visually design interactive voice response (IVR) workflows with drag-and-drop call routing, audio prompts, keypad input, conditional branching, configurable call variables, call transfers, voicemail and a property inspector for editing individual steps.

> **For coding agents.** This guide explains how the starter works and where to make changes. If you already have it running, jump to [Architecture](#architecture).

## Architecture

A call step is a node and a selectable exit is a port. The inspector can therefore edit an individual condition independently of its parent step. The palette and inspector share the canvas model through `SurfaceProvider`.

[ConditionsComponent](src/components/ConditionsComponent.svelte) receives the vertex and model as props. `useVisuallyJsUpdate` copies the conditions into `$state.raw` and an each block renders the exits.

## Project structure

- [App](src/App.svelte) composes the views and binds their inputs.
- [Inspector.svelte](src/Inspector.svelte) — The inspector chooses fields using the action type or selected condition port.
- [Global styles](src/index.css) provide the entry point for the layout and theme.

## Initialisation

[main.js](src/main.js) imports the stylesheet and mounts `App` on the `root` element in [index.html](index.html). [Vite](vite.config.js) compiles Svelte components with the Svelte plugin. App receives `/dataset.json` as its URL. Serve the [sample](public/dataset.json) at the site root.

## Data model

The [sample dataset](public/dataset.json) includes these fields on its first node.

```json
{
  "id": "1",
  "type": "handle-call",
  "left": 0,
  "top": 0
}
```

The first node handles an incoming call. Branches on a conditions step carry a port id, order and editable value. Edges can refer to a particular exit, so a label change should leave the port id intact.

## Rendering

`InspectorComponent` exposes the selected object through `bind:current`. The inspector renders the matching controls and VisuallyJS commits changes to fields marked `vjs-att`.

The surface combines `renderOptions` and `modelOptions` with a grid and minimap. Ports represent individual exits.

## User interactions

Choose **Add condition**. `addCondition` assigns the next order and calls `addNewPort` on the conditions vertex. A deferred call looks up the new port and selects it. The inspector now edits that condition. Removing the exit uses `removePort` on the same vertex.

## Custom functionality

The inspector handles variables separately from branch properties. The keypad exposes twelve choices.

## Extending the application

Edit the default New Condition value in [ConditionsComponent](src/components/ConditionsComponent.svelte). Add two conditions. Both should start with the new text, and editing one should leave the other unchanged.

## Related documentation

See [Building a rich content app](https://visuallyjs.com/docs/apps/building-an-app?lib=svelte) for component setup and [Adding interactivity](https://visuallyjs.com/docs/apps/adding-interactivity?lib=svelte) for event handling.
