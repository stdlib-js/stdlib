/*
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

// TypeScript Version: 4.1

/// <reference types="@stdlib/types"/>

import { Collection, AccessorArrayLike } from '@stdlib/types/array';

/**
* Input array.
*/
type InputArray<T> = Collection<T> | AccessorArrayLike<T>;

/**
* Output array.
*/
type OutputArray<T> = Collection<T> | AccessorArrayLike<T>;

/**
* Interface describing `gnannsumpw`.
*/
interface Routine {
	/**
	* Computes the sum of strided array elements, ignoring `NaN` values and using pairwise summation.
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
	* gnannsumpw( x.length, x, 1, sum, count );
	* // sum => [ 1.0 ]
	* // count => [ 3 ]
	*/
	( N: number, x: InputArray<number>, strideX: number, sum: OutputArray<number>, count: OutputArray<number> ): void;

	/**
	* Computes the sum of strided array elements, ignoring `NaN` values and using pairwise summation and alternative indexing semantics.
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
	* gnannsumpw.ndarray( x.length, x, 1, 0, sum, 0, count, 0 );
	* // sum => [ 1.0 ]
	* // count => [ 3 ]
	*/
	ndarray( N: number, x: InputArray<number>, strideX: number, offsetX: number, sum: OutputArray<number>, offsetSum: number, count: OutputArray<number>, offsetCount: number ): void;
}

/**
* Computes the sum of strided array elements, ignoring `NaN` values and using pairwise summation.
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
* gnannsumpw( x.length, x, 1, sum, count );
* // sum => [ 1.0 ]
* // count => [ 3 ]
*
* @example
* var x = [ 1.0, -2.0, NaN, 2.0 ];
* var sum = [ 0.0 ];
* var count = [ 0 ];
*
* gnannsumpw.ndarray( x.length, x, 1, 0, sum, 0, count, 0 );
* // sum => [ 1.0 ]
* // count => [ 3 ]
*/
declare var gnannsumpw: Routine;


// EXPORTS //

export = gnannsumpw;
