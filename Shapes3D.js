"use strict";

import("./Shapes3D.mjs").then(classes => {
  for (const k in classes) globalThis[k] = classes[k];
});
