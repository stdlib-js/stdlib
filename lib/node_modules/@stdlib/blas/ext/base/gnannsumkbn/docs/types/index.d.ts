/*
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

// TypeScript Version: 4.1

/// <reference types="@stdlib/types"/>

import { NumericArray, Collection, AccessorArrayLike } from '@stdlib/types/array';

/**
* Input array.
*/
type InputArray = NumericArray | Collection<number> | AccessorArrayLike<number>;

/**
* Output array.
*/
type OutputArray = NumericArray | Collection<number> | AccessorArrayLike<number>;

/**
* Interface describing `gnannsumkbn`.
*/
interface Routine {
	/**
	* Computes the sum of strided array elements, ignoring `NaN` values and using an improved Kahan–Babuška algorithm.
	*
	* @param N - number of indexed elements
	* @param x - input array
	* @param strideX - stride length for `x`
	* @param sum - array containing a single element which is overwritten by the sum
	* @param count - array containing a single element which is overwritten by the number of non-NaN elements
	* @returns void
	*
	* @example
	* var x = [ 1.0, -2.0, NaN, 2.0 ];
	* var sum = [ 0.0 ];
	* var count = [ 0 ];
	*
	* gnannsumkbn( x.length, x, 1, sum, count );
	* // sum => [ 1.0 ]
	* // count => [ 3 ]
	*/
	( N: number, x: InputArray, strideX: number, sum: OutputArray, count: OutputArray ): void;

	/**
	* Computes the sum of strided array elements, ignoring `NaN` values and using an improved Kahan–Babuška algorithm and alternative indexing semantics.
	*
	* @param N - number of indexed elements
	* @param x - input array
	* @param strideX - stride length for `x`
	* @param offsetX - starting index for `x`
	* @param sum - array containing an element which is overwritten by the sum
	* @param offsetSum - index of the element in `sum`
	* @param count - array containing an element which is overwritten by the number of non-NaN elements
	* @param offsetCount - index of the element in `count`
	* @returns void
	*
	* @example
	* var x = [ 1.0, -2.0, NaN, 2.0 ];
	* var sum = [ 0.0 ];
	* var count = [ 0 ];
	*
	* gnannsumkbn.ndarray( x.length, x, 1, 0, sum, 0, count, 0 );
	* // sum => [ 1.0 ]
	* // count => [ 3 ]
	*/
	ndarray( N: number, x: InputArray, strideX: number, offsetX: number, sum: OutputArray, offsetSum: number, count: OutputArray, offsetCount: number ): void;
}

/**
* Computes the sum of strided array elements, ignoring `NaN` values and using an improved Kahan–Babuška algorithm.
*
* @param N - number of indexed elements
* @param x - input array
* @param strideX - stride length for `x`
* @param sum - array containing a single element which is overwritten by the sum
* @param count - array containing a single element which is overwritten by the number of non-NaN elements
* @returns void
*
* @example
* var x = [ 1.0, -2.0, NaN, 2.0 ];
* var sum = [ 0.0 ];
* var count = [ 0 ];
*
* gnannsumkbn( x.length, x, 1, sum, count );
* // sum => [ 1.0 ]
* // count => [ 3 ]
*
* @example
* var x = [ 1.0, -2.0, NaN, 2.0 ];
* var sum = [ 0.0 ];
* var count = [ 0 ];
*
* gnannsumkbn.ndarray( x.length, x, 1, 0, sum, 0, count, 0 );
* // sum => [ 1.0 ]
* // count => [ 3 ]
*/
declare var gnannsumkbn: Routine;


// EXPORTS //

export = gnannsumkbn;
