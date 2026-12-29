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
* BLAS level 3 routine to perform the matrix-matrix operation `C = alpha*op(A)*op(B) + beta*C`.
*
* @module @stdlib/blas/base/ndarray/sgemm
*
* @example
* var Float32Matrix = require( '@stdlib/ndarray/matrix/float32' );
* var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
* var Int32Tensor0D = require( '@stdlib/ndarray/tensor0d/int32' );
* var resolveEnum = require( '@stdlib/blas/base/transpose-operation-resolve-enum' );
* var sgemm = require( '@stdlib/blas/base/ndarray/sgemm' );
*
* var A = new Float32Matrix( [ [ 1.0, 2.0 ], [ 3.0, 4.0 ] ] );
* var B = new Float32Matrix( [ [ 1.0, 1.0 ], [ 0.0, 1.0 ] ] );
* var C = new Float32Matrix( [ [ 1.0, 2.0 ], [ 3.0, 4.0 ] ] );
*
* var transA = new Int32Tensor0D( resolveEnum( 'no-transpose' ) );
* var transB = new Int32Tensor0D( resolveEnum( 'no-transpose' ) );
* var alpha = new Float32Tensor0D( 1.0 );
* var beta = new Float32Tensor0D( 1.0 );
*
* var out = sgemm( [ A, B, C, transA, transB, alpha, beta ] );
* // returns <ndarray>[ [ 2.0, 5.0 ], [ 6.0, 11.0 ] ]
*
* var bool = ( out === C );
* // returns true
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
