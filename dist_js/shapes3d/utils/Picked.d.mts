import type Shape3D from "../Shape3D.mjs";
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
export default class Picked implements Comparable<Picked> {
    readonly shape: Shape3D;
    readonly part: number;
    readonly partFlag: number;
    /**
     * Create an instance of Picked that can be returned to the user
     * @param shape the picked shape (retained by this instance)
     * @param part the part picked (0,1,2,3,..,7 depending on number of shape
     * 						 parts)
     * @param partFlag the bit mask used to identify the picked part
     * 								 (1,2,4,8,..,128 depending on number of shape parts)
     */
    constructor(shape: Shape3D, part: number, partFlag: number);
    equals(other: unknown): boolean;
    compareTo(other: Picked): number;
}
export interface Comparable<T> {
    compareTo(other: T): number;
}
