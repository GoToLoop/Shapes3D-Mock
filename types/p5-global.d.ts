/// <reference path="../node_modules/p5/types/global.d.ts" />

import P5Class from "p5";

declare global {
  namespace p5 {
    /** The global-mode `p5` sketch instance, or `null` otherwise. */
    var instance: p5 | null;
  }

  class p5 extends P5Class {
    /** The main canvas instance */
    _renderer: p5.Renderer;

    /** The main canvas instance */
    _curElement: p5.Renderer;
  }
}
