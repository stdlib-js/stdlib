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

var words = require( './words.js' );


// MAIN //

/**
* Tests whether a 64-bit unsigned integer is greater than another 64-bit unsigned integer stored in integer-valued strided array views.
*
* @param {Collection} a - first 64-bit unsigned integer strided array view containing interleaved 32-bit unsigned integer high and low order words
* @param {integer} strideA - stride length for `a`
* @param {NonNegativeInteger} offsetA - starting index for `a`
* @param {Collection} b - second 64-bit unsigned integer strided array view containing interleaved 32-bit unsigned integer high and low order words
* @param {integer} strideB - stride length for `b`
* @param {NonNegativeInteger} offsetB - starting index for `b`
* @returns {boolean} boolean indicating if the first 64-bit unsigned integer is greater than the second
*
* @example
* var Uint32Array = require( '@stdlib/array/uint32' );
*
* var a = new Uint32Array( [ 0, 10 ] );
* var b = new Uint32Array( [ 0, 5 ] );
*
* var bool = strided( a, 1, 0, b, 1, 0 );
* // returns true
*/
function strided( a, strideA, offsetA, b, strideB, offsetB ) {
	return words( a[ offsetA ], a[ offsetA+strideA ], b[ offsetB ], b[ offsetB+strideB ] ); // eslint-disable-line max-len
}


// EXPORTS //

module.exports = strided;
