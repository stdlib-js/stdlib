/**
* @license Apache-2.0
*
* Copyright (c) 2026 The Stdlib Authors.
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

var abs = require( '@stdlib/math/base/special/abs' );
var reinterpret = require( '@stdlib/strided/base/reinterpret-complex128' );


// MAIN //

/**
* Finds the index of the first element having the maximum |Re(.)| + |Im(.)|.
*
* @param {PositiveInteger} N - number of indexed elements
* @param {Complex128Array} x - input array
* @param {integer} strideX - stride length
* @param {NonNegativeInteger} offsetX - starting index
* @returns {integer} index value
*
* @example
* var Complex128Array = require( '@stdlib/array/complex128' );
*
* var x = new Complex128Array( [ -2.0, 1.0, 3.0, -5.0, 4.0, 0.0, -1.0, -3.0 ] );
*
* var idx = izamax( x.length, x, 1, 0 );
* // returns 1
*/
function izamax( N, x, strideX, offsetX ) {
	var viewX;
	var max;
	var idx;
	var ix;
	var sx;
	var v;
	var i;

	if ( N < 1 ) {
		return -1;
	}
	idx = 0;
	if ( N === 1 ) {
		return idx;
	}
	viewX = reinterpret( x, 0 );
	sx = strideX * 2;
	ix = offsetX * 2;
	max = abs( viewX[ ix ] ) + abs( viewX[ ix+1 ] );
	ix += sx;
	for ( i = 1; i < N; i++ ) {
		v = abs( viewX[ ix ] ) + abs( viewX[ ix+1 ] );
		if ( v > max ) {
			idx = i;
			max = v;
		}
		ix += sx;
	}
	return idx;
}


// EXPORTS //

module.exports = izamax;
