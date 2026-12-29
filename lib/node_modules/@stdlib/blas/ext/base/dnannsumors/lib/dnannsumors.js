/**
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

'use strict';

// MODULES //

var stride2offset = require( '@stdlib/strided/base/stride2offset' );
var ndarray = require( './ndarray.js' );


// MAIN //

/**
* Computes the sum of double-precision floating-point strided array elements, ignoring `NaN` values and using ordinary recursive summation.
*
* @param {PositiveInteger} N - number of indexed elements
* @param {Float64Array} x - input array
* @param {integer} strideX - stride length for `x`
* @param {Float64Array} sum - array containing a single element which is overwritten by the sum
* @param {Int32Array} count - array containing a single element which is overwritten by the number of non-NaN elements
* @returns {void}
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
function dnannsumors( N, x, strideX, sum, count ) {
	ndarray( N, x, strideX, stride2offset( N, strideX ), sum, 0, count, 0 );
}


// EXPORTS //

module.exports = dnannsumors;
