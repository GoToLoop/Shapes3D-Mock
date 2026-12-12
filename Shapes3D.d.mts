/// <reference path="./types/p5-global.d.ts" />

declare global {
  var _shapes3dReady: Promise<typeof import("./Shapes3D.mjs")>;

  var S3D: typeof import("./dist_js/shapes3d/S3D.mjs").default;
  var Shape3D: typeof import("./dist_js/shapes3d/Shape3D.mjs").default;
  var Picked: typeof import("./dist_js/shapes3d/utils/Picked.mjs").default;

  type S3D = InstanceType<typeof S3D>;
  type Shape3D = InstanceType<typeof Shape3D>;
  type Picked = InstanceType<typeof Picked>;
}

export * from "./Shapes3D.mjs"
