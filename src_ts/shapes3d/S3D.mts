import Shape3D from "./Shape3D.mjs";

export default class S3D {
  /** @hidden @retain */ protected readonly _uid: string;
  /** @hidden @retain */ protected readonly _p: p5;
  /** @hidden */ protected readonly _children = Array<Shape3D>();

  /** @hidden */ private static _announced = false;

  /**
   * @param {string} name - a unique string identifier kept for this controller
   *
   * @param p - reference to the p5 `instance` and where its main canvas is
   *            obtained via property `_renderer` (defaults to global instance);
   *            also the reference is kept by the S3D instance
   */
  constructor(name: string, p = p5.instance) {
    if (!p) throw Error("No Processing instance provided!");

    this._uid = name;
    this._p = p;
  }

  /**
   * @return the pretty version of the library.
   */
  static getPrettyVersion() {	return "##library.prettyVersion##";	}

  /**
   * @return the version of the library used by Processing
   */
  static getVersion() {	return "##library.version##";	}

  /**
   * Display the library version in the ProcessingIDE
   */
  static announceShapes3D() {
    if (!this._announced) {
      console.info("===================================================");
      console.info("   ##project.name## V##library.prettyVersion## created" +
        " by ##author.name##");
      console.info("===================================================");
      this._announced = true;
    }
  }

  static pick(app: p5, pg: p5.Graphics, x: number, y: number) {
    return Shape3D.pick(app, pg, x, y);
  }
}
