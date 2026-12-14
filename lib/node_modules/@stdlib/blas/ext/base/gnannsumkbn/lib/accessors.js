/**
* @license Apache-2.0
*
* Copyright (c) 2025 The Stdlib Authors.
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
var abs = require( '@stdlib/math/base/special/abs' );


// MAIN //

/**
* Computes the sum of strided array elements, ignoring `NaN` values and using an improved Kahan–Babuška algorithm.
*
* ## Method
*
* -   This implementation uses an "improved Kahan–Babuška algorithm", as described by Neumaier (1974).
*
* ## References
*
* -   Neumaier, Arnold. 1974. "Rounding Error Analysis of Some Methods for Summing Finite Sums." _Zeitschrift Für Angewandte Mathematik Und Mechanik_ 54 (1): 39–51. doi:[10.1002/zamm.19740540106](https://doi.org/10.1002/zamm.19740540106).
*
* @private
* @param {PositiveInteger} N - number of indexed elements
* @param {Object} x - input array object
* @param {Collection} x.data - input array data
* @param {Array<Function>} x.accessors - array element accessors
* @param {integer} strideX - stride length for `x`
* @param {NonNegativeInteger} offsetX - starting index for `x`
* @param {Object} sum - output array object for the sum
* @param {Collection} sum.data - output array data
* @param {Array<Function>} sum.accessors - array element accessors
* @param {NonNegativeInteger} offsetSum - index of the element in `sum`
* @param {Object} count - output array object for the number of non-NaN elements
* @param {Collection} count.data - output array data
* @param {Array<Function>} count.accessors - array element accessors
* @param {NonNegativeInteger} offsetCount - index of the element in `count`
* @returns {void}
*
* @example
* var toAccessorArray = require( '@stdlib/array/base/to-accessor-array' );
* var arraylike2object = require( '@stdlib/array/base/arraylike2object' );
*
* var x = toAccessorArray( [ 2.0, 1.0, 2.0, -2.0, -2.0, 2.0, 3.0, 4.0, NaN, NaN ] );
* var sum = toAccessorArray( [ 0.0 ] );
* var count = toAccessorArray( [ 0 ] );
*
* gnannsumkbn( 5, arraylike2object( x ), 2, 1, arraylike2object( sum ), 0, arraylike2object( count ), 0 );
*/
function gnannsumkbn( N, x, strideX, offsetX, sum, offsetSum, count, offsetCount ) { // eslint-disable-line max-len
	var sbuf;
	var cbuf;
	var xbuf;
	var xget;
	var sset;
	var cset;
	var ix;
	var s;
	var v;
	var t;
	var c;
	var n;
	var i;

	// Cache references to array data:
	xbuf = x.data;
	sbuf = sum.data;
	cbuf = count.data;

	// Cache references to element accessors:
	xget = x.accessors[ 0 ];
	sset = sum.accessors[ 1 ];
	cset = count.accessors[ 1 ];

	s = 0.0;
	ix = offsetX;
	if ( strideX === 0 ) {
		v = xget( xbuf, ix );
		if ( isnan( v ) ) {
			sset( sbuf, offsetSum, s );
			cset( cbuf, offsetCount, 0 );
			return;
		}
		sset( sbuf, offsetSum, v * N );
		cset( cbuf, offsetCount, N );
		return;
	}
	c = 0.0;
	n = 0;
	for ( i = 0; i < N; i++ ) {
		v = xget( xbuf, ix );
		if ( isnan( v ) === false ) {
			t = s + v;
			if ( abs( s ) >= abs( v ) ) {
				c += (s-t) + v;
			} else {
				c += (v-t) + s;
			}
			s = t;
			n += 1;
		}
		ix += strideX;
	}
	sset( sbuf, offsetSum, s + c );
	cset( cbuf, offsetCount, n );
}


// EXPORTS //

module.exports = gnannsumkbn;
