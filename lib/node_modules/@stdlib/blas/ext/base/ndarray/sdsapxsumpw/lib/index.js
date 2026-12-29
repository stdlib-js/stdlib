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
* Add a scalar constant to each element in a one-dimensional single-precision floating-point ndarray and compute the sum using pairwise summation with extended accumulation.
*
* @module @stdlib/blas/ext/base/ndarray/sdsapxsumpw
*
* @example
* var Float32Vector = require( '@stdlib/ndarray/vector/float32' );
* var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
* var sdsapxsumpw = require( '@stdlib/blas/ext/base/ndarray/sdsapxsumpw' );
*
* var x = new Float32Vector( [ 1.0, -2.0, 2.0 ] );
*
* var alpha = new Float32Tensor0D( 5.0 );
*
* var v = sdsapxsumpw( [ x, alpha ] );
* // returns 16.0
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
