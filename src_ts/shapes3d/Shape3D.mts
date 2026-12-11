import S3D from "./S3D.mjs";
import Picked from "./utils/Picked.mjs";

export default abstract class Shape3D {
  /** @hidden */ protected static _mapColor2Shape = new Map<number, Shape3D>;
  /** @hidden */ protected static _mapCanvas2ColorBuffer =
    new Map<p5.Graphics, p5.Graphics>;
  /** @hidden */ protected static _shapesMade = Array<Shape3D>();
  /** @hidden */ protected static _marqueeSelection = new Set<Picked>;
  /** @hidden */ private static _nextShapeNo = 0;

  /** @hidden */ protected static _show_normals = false;
  /** @hidden */ protected static _normal_color = 0xFFFF00FF;
  /** @hidden */ protected static _normal_weight = 1;
  /** @hidden */ protected static _normal_length = 10;

  /** @hidden */ protected static _nextPickColor = 0xFF000000;
  /** @hidden */ protected static _keepCopy = false;
  /** @hidden */ protected static _pbImage: p5.Image | null = null;

  static showSurfaceNormals(): void;
  static showSurfaceNormals(color: number, weight: number, len: number): void;
  static showSurfaceNormals(color?: number, weight?: number, length?: number) {
    this._show_normals = true;

    if (arguments.length) {
      this._normal_color = color!;
      this._normal_weight = weight!;
      this._normal_length = length!;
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
  static keepPickBufferImage(keep: boolean) { this._keepCopy = keep; }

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
  public static nbrShapes3D() { return this._nextShapeNo; }

  // ###########################################################################
  //                    Instance attributes and methods
  // ###########################################################################
  // This is the last surface this shape was drawn to.
  // A single shape can be drawn to multiple canvases.
  /** @hidden */ protected _on_canvas: p5.Graphics | null = null;
  // This is  a copy of the matrix when the shape was drawn
  /** @hidden */ protected _on_canvas_matrix: p5.Geometry | null = null;

  // Current position, rotation and velocity for this shape.
  /** @hidden */ protected _pos = new p5.Vector;	
  /** @hidden */ protected _rot = new p5.Vector;
  // Up vector (starts along positive Y axis)
  /** @hidden */ protected _up = new p5.Vector(0, 1, 0);
  // Centre of rotation (starts as [0,0,0] )
  /** @hidden */ protected _centreRot = new p5.Vector;
  // Shape scale factor
  /** @hidden */ protected _shapeScale = 1;

  /** @hidden */ protected _pickColor: number;
  /** @hidden */ protected _pickable = true;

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

  protected _getDefaultTypeName() { return this.constructor.name || "Shape3D"; }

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

  pickable(pickable?: boolean) {
    if (!arguments.length) return this._pickable;
    this._pickable = pickable!;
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
  static pick(app: p5, canvas: p5.Graphics, x: number, y: number) {
    var colorBuffer = this._mapCanvas2ColorBuffer.get(canvas);

    if (colorBuffer == null ||
        colorBuffer.width  != canvas.width ||
        colorBuffer.height != canvas.height)
    {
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
    for(const shape of this._shapesMade)
      if (shape._on_canvas == canvas && shape._pickable)
        shape.drawPickBuffer(colorBuffer);

    if (this._keepCopy) this._pbImage = colorBuffer.get()

    const
      c = colorBuffer.get(x,y)[0],
      shapePicked = this._mapColor2Shape.get(c),
      shapePart = c & 0x07,
      shapeFlag = 1 << (c & 0x07);

    if (shapePicked != null) {
      // shapePicked.fireEvent(shapePicked, shapePart, shapeFlag);
      return new Picked(shapePicked, shapePart, shapeFlag );
    }

    return null;
  }

  drawPickBuffer(pg: p5.Graphics) {
    pg.push();
    pg.pop();
  }
}
