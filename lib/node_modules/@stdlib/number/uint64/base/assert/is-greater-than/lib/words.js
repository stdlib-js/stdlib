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

// MAIN //

/**
* Tests whether a 64-bit unsigned integer is greater than another 64-bit unsigned integer using word comparison.
*
* @param {uinteger} ah - high 32-bit word of the first 64-bit unsigned integer
* @param {uinteger} al - low 32-bit word of the first 64-bit unsigned integer
* @param {uinteger} bh - high 32-bit word of the second 64-bit unsigned integer
* @param {uinteger} bl - low 32-bit word of the second 64-bit unsigned integer
* @returns {boolean} boolean indicating if the first 64-bit unsigned integer is greater than the second
*
* @example
* var bool = words( 0, 10, 0, 5 );
* // returns true
*
* bool = words( 0, 5, 0, 10 );
* // returns false
*/
function words( ah, al, bh, bl ) {
	return ( ah > bh || ( ah === bh && al > bl ) );
}


// EXPORTS //

module.exports = words;
