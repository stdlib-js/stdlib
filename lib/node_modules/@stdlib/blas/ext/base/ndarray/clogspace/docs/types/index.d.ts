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

import { complex64ndarray, typedndarray } from '@stdlib/types/ndarray';

/**
* Fills a one-dimensional single-precision complex floating-point ndarray with logarithmically spaced values over a specified interval.
*
* ## Notes
*
* -   The function expects the following ndarrays:
*
*     -   a one-dimensional input ndarray.
*     -   a zero-dimensional ndarray specifying the base of the logarithmic scale.
*     -   a zero-dimensional ndarray specifying the exponent of the starting value.
*     -   a zero-dimensional ndarray specifying the exponent of the final value.
*     -   a zero-dimensional ndarray specifying whether to include the `base^stop` value when writing values to the input ndarray.
*
* @param arrays - array-like object containing ndarrays
* @returns input ndarray
*
* @example
* var Complex64Vector = require( '@stdlib/ndarray/vector/complex64' );
* var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
* var Complex64Tensor0D = require( '@stdlib/ndarray/tensor0d/complex64' );
* var BooleanTensor0D = require( '@stdlib/ndarray/tensor0d/bool' );
*
* var x = new Complex64Vector( [ 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0, 0.0 ] );
*
* var base = new Float32Tensor0D( 10.0 );
* var strt = new Complex64Tensor0D( 0.0, 0.0 );
* var stp = new Complex64Tensor0D( 3.0, 0.0 );
* var endpoint = new BooleanTensor0D( true );
*
* var out = clogspace( [ x, base, strt, stp, endpoint ] );
* // returns <ndarray>[ <Complex64>[ 1.0, 0.0 ], <Complex64>[ 10.0, 0.0 ], <Complex64>[ 100.0, 0.0 ], <Complex64>[ 1000.0, 0.0 ] ]
*/
declare function clogspace( arrays: [ complex64ndarray, typedndarray<number>, complex64ndarray, complex64ndarray, typedndarray<boolean> ] ): complex64ndarray;


// EXPORTS //

export = clogspace;
