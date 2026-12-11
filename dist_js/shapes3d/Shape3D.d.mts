import Picked from "./utils/Picked.mjs";
export default abstract class Shape3D {
    /** @hidden */ protected static _mapColor2Shape: Map<number, Shape3D>;
    /** @hidden */ protected static _mapCanvas2ColorBuffer: Map<import("p5").default.Graphics, import("p5").default.Graphics>;
    /** @hidden */ protected static _shapesMade: Shape3D[];
    /** @hidden */ protected static _marqueeSelection: Set<Picked>;
    /** @hidden */ private static _nextShapeNo;
    /** @hidden */ protected static _show_normals: boolean;
    /** @hidden */ protected static _normal_color: number;
    /** @hidden */ protected static _normal_weight: number;
    /** @hidden */ protected static _normal_length: number;
    /** @hidden */ protected static _nextPickColor: number;
    /** @hidden */ protected static _keepCopy: boolean;
    /** @hidden */ protected static _pbImage: p5.Image | null;
    static showSurfaceNormals(): void;
    static showSurfaceNormals(color: number, weight: number, len: number): void;
    static hideSurfaceNormals(): void;
    static nextPickColor(): number;
    /**
     * Shapes3D can keep an image of the last pick buffer. This is useful for
     * debugging but should not be used otherwise because it use significant
     * processor time.
     * @param keep true if we want to keep a copy of the buffer
     */
    static keepPickBufferImage(keep: boolean): void;
    /**
     * Get a copy of the last pick buffer used. If you want to use this
     * facility then enable it with the keepPickBufferImage(boolean) method.
     * @return null if no image exists else a copy of the pickbuffer
     */
    static pickBufferImage(): import("p5").default.Image | null;
    /**
     * Return the number of shapes created so far.
     * @return the next shape number to use
     */
    static nbrShapes3D(): number;
    /** @hidden */ protected _on_canvas: p5.Graphics | null;
    /** @hidden */ protected _on_canvas_matrix: p5.Geometry | null;
    /** @hidden */ protected _pos: import("p5").default.Vector;
    /** @hidden */ protected _rot: import("p5").default.Vector;
    /** @hidden */ protected _up: import("p5").default.Vector;
    /** @hidden */ protected _centreRot: import("p5").default.Vector;
    /** @hidden */ protected _shapeScale: number;
    /** @hidden */ protected _pickColor: number;
    /** @hidden */ protected _pickable: boolean;
    /**
     * User defined tag for this shape. <br>
     * This can be any text the user likes or finds useful. When a shape is
     * created this is initialised to the name of the class e.g. Toroid, Cone etc.
     */
    tag: string;
    /**
     * User defined tag number. <br>
     * This can be any number the user likes or finds useful.
     */
    tagNo: number;
    /**
     * All child classes should call this constructor.
     */
    constructor();
    protected _getDefaultTypeName(): string;
    abstract getThis(): this;
    protected abstract _calcShape(): void;
    protected abstract _makeParts(): void;
    protected abstract _releaseMemory(): void;
    /**
     * Determines whether this shape can be picked.
     * If false then shapes behind this shape can be picked instead.
     * @param pickable if true this shape can be picked
     * @return this shape
     */
    pickable(pickable: boolean): this;
    /**
     * Is this shape pickable
     * @return true if this shape is pickable
     */
    pickable(): boolean;
    /**
     * Will find the shape nearest to the viewer that is drawn at the given pixel
     * position. <br> The user must specify the drawing canvas to use.
     * @param app allows access to Processing methods / functions
     * @param canvas the canvas to use
     * @param x x position to test
     * @param y y position to test
     * @return a Picked object with details of the shape picked or null if
     * 				 no shape is drawn at the given position.
     */
    static pick(app: p5, canvas: p5.Graphics, x: number, y: number): Picked | null;
    drawPickBuffer(pg: p5.Graphics): void;
}
