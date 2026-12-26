/**
 * A simple immutable class to record the shape and part number returned by
 * the Shape3D.pick(...) method.<br>
 * It has 3 public attributes:<br>
 * - shape - the object reference for the picked shape<br>
 * - part - the picked part number i.e. 0,1,2,3,..,7 depending on number of
 * 					shape parts<br>
 * - partFlag - the bit flag for the picked part 1,2,4,8,..,128<br>
 * Note: partFlag = 1 &lt;&lt; part<br><br>
 *
 * Objects of this class have natural ordering so when sorting the results of a
 * marquee selection Picked objects are grouped by shape and then ordered by
 * part number.<br>
 *
 * @author Peter Lager
 */
export default class Picked {
    shape;
    part;
    partFlag;
    /**
     * Create an instance of Picked that can be returned to the user
     * @param shape the picked shape (retained by this instance)
     * @param part the part picked (0,1,2,3,..,7 depending on number of shape
     * 						 parts)
     * @param partFlag the bit mask used to identify the picked part
     * 								 (1,2,4,8,..,128 depending on number of shape parts)
     */
    constructor(shape, part, partFlag) {
        this.shape = shape;
        this.part = part;
        this.partFlag = partFlag;
    }
    equals(other) {
        if (other == this)
            return true;
        if (!(other instanceof Picked))
            return false;
        return other.shape == this.shape && other.part == this.part;
    }
    compareTo(other) {
        const shc = getShapeHashCode(this.shape);
        const oshc = getShapeHashCode(other.shape);
        // Different shapes
        if (shc != oshc)
            return shc < oshc ? -1 : 1;
        // Same shapes so compare part numbers
        if (this.part == other.part)
            return 0;
        // Same shape, different parts
        return this.part < other.part ? -1 : 1;
    }
}
const shapeHashCodes = new WeakMap;
var shapeHashCount = 0;
function getShapeHashCode(shape) {
    var hash = shapeHashCodes.get(shape);
    if (hash == null)
        shapeHashCodes.set(shape, hash = ++shapeHashCount);
    return hash;
}
