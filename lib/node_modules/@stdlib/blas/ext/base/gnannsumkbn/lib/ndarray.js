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

var arraylike2object = require( '@stdlib/array/base/arraylike2object' );
var isnan = require( '@stdlib/math/base/assert/is-nan' );
var abs = require( '@stdlib/math/base/special/abs' );
var accessors = require( './accessors.js' );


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
* @param {PositiveInteger} N - number of indexed elements
* @param {NumericArray} x - input array
* @param {integer} strideX - stride length for `x`
* @param {NonNegativeInteger} offsetX - starting index for `x`
* @param {NumericArray} sum - array containing an element which is overwritten by the sum
* @param {NonNegativeInteger} offsetSum - index of the element in `sum`
* @param {NumericArray} count - array containing an element which is overwritten by the number of non-NaN elements
* @param {NonNegativeInteger} offsetCount - index of the element in `count`
* @returns {void}
*
* @example
* var x = [ 2.0, 1.0, 2.0, -2.0, -2.0, 2.0, 3.0, 4.0, NaN, NaN ];
* var sum = [ 0.0 ];
* var count = [ 0 ];
*
* gnannsumkbn( 5, x, 2, 1, sum, 0, count, 0 );
* // sum => [ 5.0 ]
* // count => [ 4 ]
*/
function gnannsumkbn( N, x, strideX, offsetX, sum, offsetSum, count, offsetCount ) { // eslint-disable-line max-len
	var ix;
	var ox;
	var os;
	var oc;
	var s;
	var v;
	var t;
	var c;
	var n;
	var i;

	s = 0.0;
	if ( N <= 0 ) {
		sum[ offsetSum ] = s;
		count[ offsetCount ] = 0;
		return;
	}
	ox = arraylike2object( x );
	os = arraylike2object( sum );
	oc = arraylike2object( count );
	if ( ox.accessorProtocol || os.accessorProtocol || oc.accessorProtocol ) {
		accessors( N, ox, strideX, offsetX, os, offsetSum, oc, offsetCount );
		return;
	}
	ix = offsetX;
	if ( strideX === 0 ) {
		if ( isnan( x[ ix ] ) ) {
			sum[ offsetSum ] = s;
			count[ offsetCount ] = 0;
			return;
		}
		sum[ offsetSum ] = x[ ix ] * N;
		count[ offsetCount ] = N;
		return;
	}
	c = 0.0;
	n = 0;
	for ( i = 0; i < N; i++ ) {
		v = x[ ix ];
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
	sum[ offsetSum ] = s + c;
	count[ offsetCount ] = n;
}


// EXPORTS //

module.exports = gnannsumkbn;
