# Inside the abdomen · Anatomie abdominale

I built this interactive model to let learners switch between a structure's English and French names while following a guided digestive sequence.

## Explore the model

Download the project and open `index.html` in a desktop browser. The 3D geometry, labels, rendering code and guide are bundled together. The viewer works offline. The medical references in the notes open external websites.

1. Pick an organ from the guide and read its matching French label.
2. Rotate the model with the arrow keys to see what sits behind it.
3. Start the guided sequence and pause to inspect each stage.

| English | Français |
| --- | --- |
| Esophagus | Œsophage |
| Stomach | Estomac |
| Liver | Foie |
| Small intestine | Intestin grêle |
| Kidneys | Reins |

## Inspect the implementation

The viewer projects packed three-dimensional geometry onto a canvas. Look for `org(` entries and the `french` dictionary in the HTML to edit labels. Run `node check_model.mjs` with Node.js 20+ to check script syntax, verify all 39 label pairs and compare the packed byte length with the model metadata.

The shapes, distances and movements are schematic. This is a language and anatomy learning aid. It cannot provide clinical guidance.

Author · Cedric Singa
