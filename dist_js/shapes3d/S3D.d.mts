import Shape3D from "./Shape3D.mjs";
export default class S3D {
    /** @hidden @retain */ protected readonly _uid: string;
    /** @hidden @retain */ protected readonly _p: p5;
    /** @hidden */ protected readonly _children: Shape3D[];
    /** @hidden */ private static _announced;
    /**
     * @param {string} name - a unique string identifier kept for this controller
     *
     * @param p - reference to the p5 `instance` and where its main canvas is
     *            obtained via property `_renderer` (defaults to global instance);
     *            also the reference is kept by the S3D instance
     */
    constructor(name: string, p?: import("p5") | null);
    /**
     * @return the pretty version of the library.
     */
    static getPrettyVersion(): string;
    /**
     * @return the version of the library used by Processing
     */
    static getVersion(): string;
    /**
     * Display the library version in the ProcessingIDE
     */
    static announceShapes3D(): void;
    static pick(app: p5, pg: p5.Graphics, x: number, y: number): import("./utils/Picked.mjs").default | null;
}
