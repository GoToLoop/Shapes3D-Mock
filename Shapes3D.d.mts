/// <reference path="./types/p5-global.d.ts" />

declare global {
  const _shapes3dReady: Promise<typeof import("./Shapes3D.mjs")>;

  const S3D: typeof import("./dist_js/shapes3d/S3D.mjs").default;
  const Shape3D: typeof import("./dist_js/shapes3d/Shape3D.mjs").default;
  const Picked: typeof import("./dist_js/shapes3d/utils/Picked.mjs").default;

  type S3D = InstanceType<typeof S3D>;
  type Shape3D = InstanceType<typeof Shape3D>;
  type Picked = InstanceType<typeof Picked>;
}

export * from "./Shapes3D.mjs"
