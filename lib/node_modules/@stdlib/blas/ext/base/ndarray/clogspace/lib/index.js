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

/**
* Fill a one-dimensional single-precision complex floating-point ndarray with logarithmically spaced values over a specified interval.
*
* @module @stdlib/blas/ext/base/ndarray/clogspace
*
* @example
* var Complex64Vector = require( '@stdlib/ndarray/vector/complex64' );
* var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
* var Complex64Tensor0D = require( '@stdlib/ndarray/tensor0d/complex64' );
* var BooleanTensor0D = require( '@stdlib/ndarray/tensor0d/bool' );
* var clogspace = require( '@stdlib/blas/ext/base/ndarray/clogspace' );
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

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
