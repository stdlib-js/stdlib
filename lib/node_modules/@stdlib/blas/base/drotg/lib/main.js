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

var fcn = require( './ndarray.js' );


// MAIN //

/**
* Constructs a Givens plane rotation.
*
* @param {Float64Array} A - array containing a single element which specifies the first rotational elimination parameter and is overwritten by `r`
* @param {Float64Array} B - array containing a single element which specifies the second rotational elimination parameter and is overwritten by `z`
* @param {Float64Array} C - array containing a single element which is overwritten by the cosine of the rotation
* @param {Float64Array} S - array containing a single element which is overwritten by the sine of the rotation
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
* drotg( A, B, C, S );
* // A => <Float64Array>[ 2.0 ]
* // B => <Float64Array>[ 1.0 ]
* // C => <Float64Array>[ 0.0 ]
* // S => <Float64Array>[ 1.0 ]
*/
function drotg( A, B, C, S ) {
	return fcn( A, 0, B, 0, C, 0, S, 0 );
}


// EXPORTS //

module.exports = drotg;
