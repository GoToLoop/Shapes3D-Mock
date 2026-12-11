import S3D from "./S3D.mjs";
import Picked from "./utils/Picked.mjs";
export default class Shape3D {
    /** @hidden */ static _mapColor2Shape = new Map;
    /** @hidden */ static _mapCanvas2ColorBuffer = new Map;
    /** @hidden */ static _shapesMade = Array();
    /** @hidden */ static _marqueeSelection = new Set;
    /** @hidden */ static _nextShapeNo = 0;
    /** @hidden */ static _show_normals = false;
    /** @hidden */ static _normal_color = 0xFFFF00FF;
    /** @hidden */ static _normal_weight = 1;
    /** @hidden */ static _normal_length = 10;
    /** @hidden */ static _nextPickColor = 0xFF000000;
    /** @hidden */ static _keepCopy = false;
    /** @hidden */ static _pbImage = null;
    static showSurfaceNormals(color, weight, length) {
        this._show_normals = true;
        if (arguments.length) {
            this._normal_color = color;
            this._normal_weight = weight;
            this._normal_length = length;
        }
    }
    static hideSurfaceNormals() { this._show_normals = false; }
    static nextPickColor() { return this._nextPickColor += 8; }
    /**
     * Shapes3D can keep an image of the last pick buffer. This is useful for
     * debugging but should not be used otherwise because it use significant
     * processor time.
     * @param keep true if we want to keep a copy of the buffer
     */
    static keepPickBufferImage(keep) { this._keepCopy = keep; }
    /**
     * Get a copy of the last pick buffer used. If you want to use this
     * facility then enable it with the keepPickBufferImage(boolean) method.
     * @return null if no image exists else a copy of the pickbuffer
     */
    static pickBufferImage() { return this._pbImage; }
    /**
     * Return the number of shapes created so far.
     * @return the next shape number to use
     */
    static nbrShapes3D() { return this._nextShapeNo; }
    // ###########################################################################
    //                    Instance attributes and methods
    // ###########################################################################
    // This is the last surface this shape was drawn to.
    // A single shape can be drawn to multiple canvases.
    /** @hidden */ _on_canvas = null;
    // This is  a copy of the matrix when the shape was drawn
    /** @hidden */ _on_canvas_matrix = null;
    // Current position, rotation and velocity for this shape.
    /** @hidden */ _pos = new p5.Vector;
    /** @hidden */ _rot = new p5.Vector;
    // Up vector (starts along positive Y axis)
    /** @hidden */ _up = new p5.Vector(0, 1, 0);
    // Centre of rotation (starts as [0,0,0] )
    /** @hidden */ _centreRot = new p5.Vector;
    // Shape scale factor
    /** @hidden */ _shapeScale = 1;
    /** @hidden */ _pickColor;
    /** @hidden */ _pickable = true;
    /**
     * User defined tag for this shape. <br>
     * This can be any text the user likes or finds useful. When a shape is
     * created this is initialised to the name of the class e.g. Toroid, Cone etc.
     */
    tag;
    /**
     * User defined tag number. <br>
     * This can be any number the user likes or finds useful.
     */
    tagNo;
    /**
     * All child classes should call this constructor.
     */
    constructor() {
        S3D.announceShapes3D();
        // Get the pickcolor for this shape. 
        // Each shape can have 1 to 8 pick colors
        this._pickColor = Shape3D.nextPickColor();
        for (var i = 0; i < 8; ++i)
            Shape3D._mapColor2Shape.set(this._pickColor + i, this);
        this.tagNo = ++Shape3D._nextShapeNo;
        this.tag = `${this._getDefaultTypeName()} (${this.tagNo})`;
        Shape3D._shapesMade.push(this);
    }
    _getDefaultTypeName() { return this.constructor.name || "Shape3D"; }
    pickable(pickable) {
        if (!arguments.length)
            return this._pickable;
        this._pickable = pickable;
        return this.getThis();
    }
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
    static pick(app, canvas, x, y) {
        var colorBuffer = this._mapCanvas2ColorBuffer.get(canvas);
        if (colorBuffer == null ||
            colorBuffer.width != canvas.width ||
            colorBuffer.height != canvas.height) {
            colorBuffer = app.createGraphics(canvas.width, canvas.height, app.WEBGL);
            // The next four lines are required to initialise the pick buffer. If they
            // are not included the first call to this method from Processing fails.
            colorBuffer.noSmooth();
            colorBuffer.background("white");
            // Store the link between draw surface and buffer
            this._mapCanvas2ColorBuffer.set(canvas, colorBuffer);
        }
        colorBuffer.noLights();
        colorBuffer.noStroke();
        colorBuffer.background("white");
        // Iterate all shapes made and draw those on this canvas to the pick-buffer
        for (const shape of this._shapesMade)
            if (shape._on_canvas == canvas && shape._pickable)
                shape.drawPickBuffer(colorBuffer);
        if (this._keepCopy)
            this._pbImage = colorBuffer.get();
        const c = colorBuffer.get(x, y)[0], shapePicked = this._mapColor2Shape.get(c), shapePart = c & 0x07, shapeFlag = 1 << (c & 0x07);
        if (shapePicked != null) {
            // shapePicked.fireEvent(shapePicked, shapePart, shapeFlag);
            return new Picked(shapePicked, shapePart, shapeFlag);
        }
        return null;
    }
    drawPickBuffer(pg) {
        pg.push();
        pg.pop();
    }
}
