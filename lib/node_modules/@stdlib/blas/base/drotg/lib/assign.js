/**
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

'use strict';

// MODULES //

var abs = require( '@stdlib/math/base/special/abs' );
var sqrt = require( '@stdlib/math/base/special/sqrt' );
var abs2 = require( '@stdlib/math/base/special/abs2' );
var copysign = require( '@stdlib/math/base/special/copysign' );


// MAIN //

/**
* Constructs a Givens plane rotation and assigns results to output arrays.
*
* @param {Float64Array} A - array containing an element which specifies the first rotational elimination parameter and is overwritten by `r`
* @param {NonNegativeInteger} offsetA - index of the element in `A`
* @param {Float64Array} B - array containing an element which specifies the second rotational elimination parameter and is overwritten by `z`
* @param {NonNegativeInteger} offsetB - index of the element in `B`
* @param {Float64Array} C - array containing an element which is overwritten by the cosine of the rotation
* @param {NonNegativeInteger} offsetC - index of the element in `C`
* @param {Float64Array} S - array containing an element which is overwritten by the sine of the rotation
* @param {NonNegativeInteger} offsetS - index of the element in `S`
* @returns {void}
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
*
* var A = new Float64Array( [ 0.0 ] );
* var B = new Float64Array( [ 2.0 ] );
* var C = new Float64Array( 1 );
* var S = new Float64Array( 1 );
*
* drotg( A, 0, B, 0, C, 0, S, 0 );
* // A => <Float64Array>[ 2.0 ]
* // B => <Float64Array>[ 1.0 ]
* // C => <Float64Array>[ 0.0 ]
* // S => <Float64Array>[ 1.0 ]
*/
function drotg( A, offsetA, B, offsetB, C, offsetC, S, offsetS ) {
	var scale;
	var sign;
	var aa;
	var ab;
	var a;
	var b;
	var r;
	var c;
	var s;
	var z;

	a = A[ offsetA ];
	b = B[ offsetB ];
	aa = abs( a );
	ab = abs( b );
	if ( aa > ab ) {
		sign = copysign( 1.0, a );
	} else {
		sign = copysign( 1.0, b );
	}
	scale = aa + ab;
	if ( scale === 0.0 ) {
		c = 1.0;
		s = 0.0;
		r = 0.0;
		z = 0.0;
	} else {
		r = scale * sqrt( abs2( a/scale ) + abs2( b/scale ) );
		r *= sign;
		c = a / r;
		s = b / r;
		z = 1.0;
		if ( aa > ab ) {
			z = s;
		} else if ( c !== 0.0 ) {
			z = 1.0 / c;
		}
	}
	A[ offsetA ] = r;
	B[ offsetB ] = z;
	C[ offsetC ] = c;
	S[ offsetS ] = s;
}


// EXPORTS //

module.exports = drotg;
