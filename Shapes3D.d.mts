/// <reference path="./types/p5-global.d.ts" />

declare global {
  const S3D: typeof import("./dist_js/shapes3d/S3D.mjs").default;
  const Shape3D: typeof import("./dist_js/shapes3d/Shape3D.mjs").default;
  const Picked: typeof import("./dist_js/shapes3d/utils/Picked.mjs").default;

  type S3D = InstanceType<typeof S3D>;
  type Shape3D = InstanceType<typeof Shape3D>;
  type Picked = InstanceType<typeof Picked>;
}

export { default as S3D } from "./dist_js/shapes3d/S3D.mjs";
export { default as Shape3D } from "./dist_js/shapes3d/Shape3D.mjs";
export { default as Picked } from "./dist_js/shapes3d/utils/Picked.mjs";
