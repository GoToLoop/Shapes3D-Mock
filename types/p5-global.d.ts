/// <reference path="../node_modules/p5/types/global.d.ts" />

import P5Class from "p5";

declare global {
  class p5 extends P5Class {
    /** The global-mode `p5` sketch instance, or `null` otherwise. */
    static instance: p5 | null;

    /** The main canvas instance */
    _renderer: p5.Renderer;

    /** The main canvas instance */
    _curElement: p5.Renderer;
  }
}
