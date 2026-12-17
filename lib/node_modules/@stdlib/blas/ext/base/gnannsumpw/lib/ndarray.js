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

var sumpw = require( './sumpw.js' );


// MAIN //

/**
* Computes the sum of strided array elements, ignoring `NaN` values and using pairwise summation.
*
* ## Method
*
* -   This implementation uses pairwise summation, which accrues rounding error `O(log2 N)` instead of `O(N)`. The recursion depth is also `O(log2 N)`.
*
* ## References
*
* -   Higham, Nicholas J. 1993. "The Accuracy of Floating Point Summation." _SIAM Journal on Scientific Computing_ 14 (4): 783–99. doi:[10.1137/0914050](https://doi.org/10.1137/0914050).
*
* @param {PositiveInteger} N - number of indexed elements
* @param {Collection} x - input array
* @param {integer} strideX - stride length for `x`
* @param {NonNegativeInteger} offsetX - starting index for `x`
* @param {Collection} sum - array containing an element which is overwritten by the sum
* @param {NonNegativeInteger} offsetSum - index of the element in `sum`
* @param {Collection} count - array containing an element which is overwritten by the number of non-NaN elements
* @param {NonNegativeInteger} offsetCount - index of the element in `count`
* @returns {void}
*
* @example
* var x = [ 2.0, 1.0, 2.0, -2.0, -2.0, 2.0, 3.0, 4.0, NaN, NaN ];
* var sum = [ 0.0 ];
* var count = [ 0 ];
*
* gnannsumpw( 5, x, 2, 1, sum, 0, count, 0 );
* // sum => [ 5.0 ]
* // count => [ 4 ]
*/
function gnannsumpw( N, x, strideX, offsetX, sum, offsetSum, count, offsetCount ) { // eslint-disable-line max-len
	// Initialize output values:
	sum[ offsetSum ] = -0.0; // note: initialize to negative zero to allow preservation of negative zero for the edge case of an input array containing only negative zeros
	count[ offsetCount ] = 0;

	// Perform pairwise summation:
	sumpw( N, x, strideX, offsetX, sum, offsetSum, count, offsetCount );

	// If all elements were `NaN`, the default sum is positive zero...
	if ( count[ offsetCount ] === 0 ) {
		sum[ offsetSum ] = 0.0;
	}
}


// EXPORTS //

module.exports = gnannsumpw;
