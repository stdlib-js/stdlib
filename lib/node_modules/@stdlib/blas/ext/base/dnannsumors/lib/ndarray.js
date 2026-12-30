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

var isnan = require( '@stdlib/math/base/assert/is-nan' );


// MAIN //

/**
* Computes the sum of double-precision floating-point strided array elements, ignoring `NaN` values and using ordinary recursive summation.
*
* @param {PositiveInteger} N - number of indexed elements
* @param {Float64Array} x - input array
* @param {integer} strideX - stride length for `x`
* @param {NonNegativeInteger} offsetX - starting index for `x`
* @param {Float64Array} sum - array containing an element which is overwritten by the sum
* @param {NonNegativeInteger} offsetSum - index of the element in `sum`
* @param {Int32Array} count - array containing an element which is overwritten by the number of non-NaN elements
* @param {NonNegativeInteger} offsetCount - index of the element in `count`
* @returns {void}
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
* var Int32Array = require( '@stdlib/array/int32' );
*
* var x = new Float64Array( [ 2.0, 1.0, 2.0, -2.0, -2.0, 2.0, 3.0, 4.0, NaN, NaN ] );
* var sum = new Float64Array( 1 );
* var count = new Int32Array( 1 );
*
* dnannsumors( 5, x, 2, 1, sum, 0, count, 0 );
* // sum => <Float64Array>[ 5.0 ]
* // count => <Int32Array>[ 4 ]
*/
function dnannsumors( N, x, strideX, offsetX, sum, offsetSum, count, offsetCount ) { // eslint-disable-line max-len
	var ix;
	var s;
	var n;
	var v;
	var i;

	if ( N <= 0 ) {
		sum[ offsetSum ] = 0.0;
		count[ offsetCount ] = 0;
		return;
	}
	ix = offsetX;
	if ( strideX === 0 ) {
		if ( isnan( x[ ix ] ) ) {
			sum[ offsetSum ] = 0.0;
			count[ offsetCount ] = 0;
			return;
		}
		sum[ offsetSum ] = x[ ix ] * N;
		count[ offsetCount ] = N;
		return;
	}
	// Find the first non-NaN element...
	for ( i = 0; i < N; i++ ) {
		v = x[ ix ];
		if ( isnan( v ) === false ) {
			break;
		}
		ix += strideX;
	}
	if ( i === N ) {
		sum[ offsetSum ] = 0.0;
		count[ offsetCount ] = 0;
		return;
	}
	n = 1;
	s = v;
	ix += strideX;
	i += 1;
	for ( ; i < N; i++ ) {
		if ( isnan( x[ ix ] ) === false ) {
			s += x[ ix ];
			n += 1;
		}
		ix += strideX;
	}
	sum[ offsetSum ] = s;
	count[ offsetCount ] = n;
}


// EXPORTS //

module.exports = dnannsumors;
