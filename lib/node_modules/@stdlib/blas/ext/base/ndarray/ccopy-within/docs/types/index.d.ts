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

import { typedndarray, complex64ndarray } from '@stdlib/types/ndarray';

/**
* Performs an in-place copy of elements within a one-dimensional single-precision complex floating-point ndarray.
*
* ## Notes
*
* -   The function expects the following ndarrays:
*
*     -   a one-dimensional input ndarray.
*     -   a zero-dimensional ndarray specifying a target index.
*     -   a zero-dimensional ndarray specifying a source start index (inclusive).
*     -   a zero-dimensional ndarray specifying a source end index (exclusive).
*     -   a one-dimensional workspace ndarray.
*
* -   If the `start` and `target` index ranges do not overlap, the `workspace` ndarray is unused and thus ignored.
*
* @param arrays - array-like object containing ndarrays
* @returns input ndarray
*
* @example
* var Complex64Vector = require( '@stdlib/ndarray/vector/complex64' );
* var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
* var zeros = require( '@stdlib/ndarray/zeros' );
*
* var x = new Complex64Vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ] );
* var target = new GenericTensor0D( 1 );
* var start = new GenericTensor0D( 0 );
* var end = new GenericTensor0D( 2 );
*
* var w = zeros( [ 3 ], {
*     'dtype': 'complex64'
* });
*
* var out = ccopyWithin( [ x, target, start, end, w ] );
* // returns <ndarray>[ <Complex64>[ 1.0, 2.0 ], <Complex64>[ 1.0, 2.0 ], <Complex64>[ 3.0, 4.0 ] ]
*/
declare function ccopyWithin( arrays: [ complex64ndarray, typedndarray<number>, typedndarray<number>, typedndarray<number>, complex64ndarray ] ): complex64ndarray;


// EXPORTS //

export = ccopyWithin;
