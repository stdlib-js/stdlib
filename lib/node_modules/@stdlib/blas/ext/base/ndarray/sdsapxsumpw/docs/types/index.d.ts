/*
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

// TypeScript Version: 4.1

/// <reference types="@stdlib/types"/>

import { float32ndarray, typedndarray } from '@stdlib/types/ndarray';

/**
* Adds a scalar constant to each element in a one-dimensional single-precision floating-point ndarray and computes the sum using pairwise summation with extended accumulation.
*
* ## Notes
*
* -   The function expects the following ndarrays:
*
*     -   a one-dimensional input ndarray.
*     -   a zero-dimensional ndarray containing the scalar constant to add.
*
* @param arrays - array-like object containing ndarrays
* @returns sum
*
* @example
* var Float32Vector = require( '@stdlib/ndarray/vector/float32' );
* var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
*
* var x = new Float32Vector( [ 1.0, -2.0, 2.0 ] );
*
* var alpha = new Float32Tensor0D( 5.0 );
*
* var v = sdsapxsumpw( [ x, alpha ] );
* // returns 16.0
*/
declare function sdsapxsumpw( arrays: [ float32ndarray, typedndarray<number> ] ): number;


// EXPORTS //

export = sdsapxsumpw;
