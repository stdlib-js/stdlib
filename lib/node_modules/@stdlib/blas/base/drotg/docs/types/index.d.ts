/*
* @license Apache-2.0
*
* Copyright (c) 2023 The Stdlib Authors.
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*    http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/

// TypeScript Version: 4.1

/**
* Interface describing `drotg`.
*/
interface Routine {
	/**
	* Constructs a Givens plane rotation.
	*
	* @param A - array containing a single element which specifies the first rotational elimination parameter and is overwritten by `r`
	* @param B - array containing a single element which specifies the second rotational elimination parameter and is overwritten by `z`
	* @param C - array containing a single element which is overwritten by the cosine of the rotation
	* @param S - array containing a single element which is overwritten by the sine of the rotation
	* @returns void
	*
	* @example
	* var Float64Array = require( '@stdlib/array/float64' );
	*
	* var A = new Float64Array( [ 0.0 ] );
	* var B = new Float64Array( [ 2.0 ] );
	* var C = new Float64Array( 1 );
	* var S = new Float64Array( 1 );
	*
	* drotg( A, B, C, S );
	* // A => <Float64Array>[ 2.0 ]
	* // B => <Float64Array>[ 1.0 ]
	* // C => <Float64Array>[ 0.0 ]
	* // S => <Float64Array>[ 1.0 ]
	*/
	( A: Float64Array, B: Float64Array, C: Float64Array, S: Float64Array ): void;

	/**
	* Constructs a Givens plane rotation using alternative indexing semantics.
	*
	* @param A - array containing an element which specifies the first rotational elimination parameter and is overwritten by `r`
	* @param offsetA - index of the element in `A`
	* @param B - array containing an element which specifies the second rotational elimination parameter and is overwritten by `z`
	* @param offsetB - index of the element in `B`
	* @param C - array containing an element which is overwritten by the cosine of the rotation
	* @param offsetC - index of the element in `C`
	* @param S - array containing an element which is overwritten by the sine of the rotation
	* @param offsetS - index of the element in `S`
	* @returns void
	*
	* @example
	* var Float64Array = require( '@stdlib/array/float64' );
	*
	* var A = new Float64Array( [ 0.0, 0.0 ] );
	* var B = new Float64Array( [ 0.0, 2.0 ] );
	* var C = new Float64Array( 2 );
	* var S = new Float64Array( 2 );
	*
	* drotg.ndarray( A, 1, B, 1, C, 1, S, 1 );
	* // A => <Float64Array>[ 0.0, 2.0 ]
	* // B => <Float64Array>[ 0.0, 1.0 ]
	* // C => <Float64Array>[ 0.0, 0.0 ]
	* // S => <Float64Array>[ 0.0, 1.0 ]
	*/
	ndarray( A: Float64Array, offsetA: number, B: Float64Array, offsetB: number, C: Float64Array, offsetC: number, S: Float64Array, offsetS: number ): void;
}

/**
* Constructs a Givens plane rotation.
*
* @param A - array containing a single element which specifies the first rotational elimination parameter and is overwritten by `r`
* @param B - array containing a single element which specifies the second rotational elimination parameter and is overwritten by `z`
* @param C - array containing a single element which is overwritten by the cosine of the rotation
* @param S - array containing a single element which is overwritten by the sine of the rotation
* @returns void
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
*
* var A = new Float64Array( [ 0.0 ] );
* var B = new Float64Array( [ 2.0 ] );
* var C = new Float64Array( 1 );
* var S = new Float64Array( 1 );
*
* drotg( A, B, C, S );
* // A => <Float64Array>[ 2.0 ]
* // B => <Float64Array>[ 1.0 ]
* // C => <Float64Array>[ 0.0 ]
* // S => <Float64Array>[ 1.0 ]
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
*
* var A = new Float64Array( [ 0.0, 0.0 ] );
* var B = new Float64Array( [ 0.0, 2.0 ] );
* var C = new Float64Array( 2 );
* var S = new Float64Array( 2 );
*
* drotg.ndarray( A, 1, B, 1, C, 1, S, 1 );
* // A => <Float64Array>[ 0.0, 2.0 ]
* // B => <Float64Array>[ 0.0, 1.0 ]
* // C => <Float64Array>[ 0.0, 0.0 ]
* // S => <Float64Array>[ 0.0, 1.0 ]
*/
declare var drotg: Routine;


// EXPORTS //

export = drotg;
