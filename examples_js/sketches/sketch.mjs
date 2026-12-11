/// <reference path="../../types/p5-global.d.ts" />
// @ts-check

import S3D from "../../dist_js/shapes3d/S3D.mjs";
import Shape3D from "../../dist_js/shapes3d/Shape3D.mjs";

/** @type {S3D} */ var s3d;

new p5(p => {
  p.setup = setup;
  p.draw = draw;
});

/** @this {p5} */ function setup() {
  this.createCanvas(400, 300, this.WEBGL);
  s3d = new S3D("instance-mode", this);
  console.log(s3d);
  Shape3D.showSurfaceNormals();
}

/** @this {p5} */ function draw() {
  this.background(30);
  this.orbitControl();
  this.rotateY(this.frameCount * .01);
  this.normalMaterial();
  this.box(120);
}
