/// <reference path="../../Shapes3D.d.mts" />
// @ts-check

"use strict";

/** @type {S3D} */ var s3d;

function setup() {
  createCanvas(400, 300, WEBGL);
  s3d = new S3D("global-mode");
  console.log(s3d);
  Shape3D.showSurfaceNormals();
}

function draw() {
  background(30);
  orbitControl();
  rotateY(frameCount * .01);
  normalMaterial();
  box(120);
}
