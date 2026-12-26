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
* BLAS level 2 routine to solve one of the systems of equations `A*x = b` or `A^T*x = b` for a triangular matrix `A`.
*
* @module @stdlib/blas/base/ndarray/dtrsv
*
* @example
* var Float64Matrix = require( '@stdlib/ndarray/matrix/float64' );
* var Float64Vector = require( '@stdlib/ndarray/vector/float64' );
* var Int32Tensor0D = require( '@stdlib/ndarray/tensor0d/int32' );
* var resolveTriangle = require( '@stdlib/blas/base/matrix-triangle-resolve-enum' );
* var resolveTranspose = require( '@stdlib/blas/base/transpose-operation-resolve-enum' );
* var resolveDiagonal = require( '@stdlib/blas/base/diagonal-type-resolve-enum' );
* var dtrsv = require( '@stdlib/blas/base/ndarray/dtrsv' );
*
* var A = new Float64Matrix( [ [ 1.0, 2.0, 3.0 ], [ 0.0, 4.0, 5.0 ], [ 0.0, 0.0, 6.0 ] ] );
* var x = new Float64Vector( [ 1.0, 2.0, 3.0 ] );
*
* var uplo = new Int32Tensor0D( resolveTriangle( 'upper' ) );
* var trans = new Int32Tensor0D( resolveTranspose( 'no-transpose' ) );
* var diag = new Int32Tensor0D( resolveDiagonal( 'non-unit' ) );
*
* var out = dtrsv( [ A, x, uplo, trans, diag ] );
* // returns <ndarray>[ -0.25, -0.125, 0.5 ]
*
* var bool = ( out === x );
* // returns true
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
