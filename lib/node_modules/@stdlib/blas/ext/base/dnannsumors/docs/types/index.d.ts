/*
* @license Apache-2.0
*
* Copyright (c) 2020 The Stdlib Authors.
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
* Interface describing `dnannsumors`.
*/
interface Routine {
	/**
	* Computes the sum of double-precision floating-point strided array elements, ignoring `NaN` values and using ordinary recursive summation.
	*
	* @param N - number of indexed elements
	* @param x - input array
	* @param strideX - stride length for `x`
	* @param sum - array containing a single element which is overwritten by the sum
	* @param count - array containing a single element which is overwritten by the number of non-NaN elements
	* @returns void
	*
	* @example
	* var Float64Array = require( '@stdlib/array/float64' );
	* var Int32Array = require( '@stdlib/array/int32' );
	*
	* var x = new Float64Array( [ 1.0, -2.0, NaN, 2.0 ] );
	* var sum = new Float64Array( 1 );
	* var count = new Int32Array( 1 );
	*
	* dnannsumors( x.length, x, 1, sum, count );
	* // sum => <Float64Array>[ 1.0 ]
	* // count => <Int32Array>[ 3 ]
	*/
	( N: number, x: Float64Array, strideX: number, sum: Float64Array, count: Int32Array ): void;

	/**
	* Computes the sum of double-precision floating-point strided array elements, ignoring `NaN` values and using ordinary recursive summation and alternative indexing semantics.
	*
	* @param N - number of indexed elements
	* @param x - input array
	* @param strideX - stride length for `x`
	* @param offsetX - starting index for `x`
	* @param sum - array containing an element which is overwritten by the sum
	* @param offsetSum - index of the element in `sum`
	* @param count - array containing an element which is overwritten by the number of non-NaN elements
	* @param offsetCount - index of the element in `count`
	* @returns void
	*
	* @example
	* var Float64Array = require( '@stdlib/array/float64' );
	* var Int32Array = require( '@stdlib/array/int32' );
	*
	* var x = new Float64Array( [ 1.0, -2.0, NaN, 2.0 ] );
	* var sum = new Float64Array( 1 );
	* var count = new Int32Array( 1 );
	*
	* dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, 0 );
	* // sum => <Float64Array>[ 1.0 ]
	* // count => <Int32Array>[ 3 ]
	*/
	ndarray( N: number, x: Float64Array, strideX: number, offsetX: number, sum: Float64Array, offsetSum: number, count: Int32Array, offsetCount: number ): void;
}

/**
* Computes the sum of double-precision floating-point strided array elements, ignoring `NaN` values and using ordinary recursive summation.
*
* @param N - number of indexed elements
* @param x - input array
* @param strideX - stride length for `x`
* @param sum - array containing a single element which is overwritten by the sum
* @param count - array containing a single element which is overwritten by the number of non-NaN elements
* @returns void
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
* var Int32Array = require( '@stdlib/array/int32' );
*
* var x = new Float64Array( [ 1.0, -2.0, NaN, 2.0 ] );
* var sum = new Float64Array( 1 );
* var count = new Int32Array( 1 );
*
* dnannsumors( x.length, x, 1, sum, count );
* // sum => <Float64Array>[ 1.0 ]
* // count => <Int32Array>[ 3 ]
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
* var Int32Array = require( '@stdlib/array/int32' );
*
* var x = new Float64Array( [ 1.0, -2.0, NaN, 2.0 ] );
* var sum = new Float64Array( 1 );
* var count = new Int32Array( 1 );
*
* dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, 0 );
* // sum => <Float64Array>[ 1.0 ]
* // count => <Int32Array>[ 3 ]
*/
declare var dnannsumors: Routine;


// EXPORTS //

export = dnannsumors;
