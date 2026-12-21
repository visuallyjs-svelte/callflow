import {AnchorLocations, CONNECTOR_TYPE_ORTHOGONAL, PLUGIN_TYPE_LINE_CROSSINGS} from "@visuallyjs/browser-ui";

import viewOptions, { edgeTypes } from './view-options'

const renderOptions = {
    // mappings of node types to components, events etc.
    vertices:viewOptions,
    // zoom content to fit on load
    zoomToFit:true,
    // allow user to right-click to inspect (in prod you probably want to leave this out)
    consumeRightClick:false,
    edges: {
        types: edgeTypes,
        // paint a transparent outline around connectors, to make it easier to hover
        // to see the delete button.
        paintOutline:true,
        // anchors are always on the right edge of the source and the left edge of the target
        anchors:[AnchorLocations.Right, AnchorLocations.Left],
        // use an orthogonal connector with a 5px corner radius
        connector:{
            type:CONNECTOR_TYPE_ORTHOGONAL,
            options:{
                cornerRadius:5
            }
        }
    },
    plugins:[
        PLUGIN_TYPE_LINE_CROSSINGS
    ]
}

export default renderOptions
