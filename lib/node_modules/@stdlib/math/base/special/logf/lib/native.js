/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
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

var addon = require( './../src/addon.node' );


// MAIN //

/**
* Computes the base `b` logarithm of a single-precision floating-point number.
*
* @private
* @param {NonNegativeNumber} x - input value
* @param {NonNegativeNumber} b - input value
* @returns {number} function value
*
* @example
* var v = logf( 100.0, 10.0 );
* // returns 2.0
*
* @example
* var v = logf( 16.0, 2.0 );
* // returns 4.0
*
* @example
* var v = logf( -4.0, 1.0 );
* // returns NaN
*/
function logf( x, b ) {
	return addon( x, b );
}


// EXPORTS //

module.exports = logf;
