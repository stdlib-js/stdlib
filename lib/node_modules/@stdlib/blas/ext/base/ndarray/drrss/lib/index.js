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
* Calculate the square root of the residual sum of squares of two one-dimensional double-precision floating-point ndarrays.
*
* @module @stdlib/blas/ext/base/ndarray/drrss
*
* @example
* var Float64Vector = require( '@stdlib/ndarray/vector/float64' );
* var drrss = require( '@stdlib/blas/ext/base/ndarray/drrss' );
*
* var x = new Float64Vector( [ 1.0, 2.0, 2.0, -7.0 ] );
* var y = new Float64Vector( [ 2.0, 1.0, 2.0, 1.0 ] );
*
* var z = drrss( [ x, y ] );
* // returns ~8.124
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
