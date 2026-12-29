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
* Perform an in-place copy of elements within a one-dimensional double-precision complex floating-point ndarray.
*
* @module @stdlib/blas/ext/base/ndarray/zcopy-within
*
* @example
* var Complex128Vector = require( '@stdlib/ndarray/vector/complex128' );
* var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
* var zeros = require( '@stdlib/ndarray/zeros' );
* var zcopyWithin = require( '@stdlib/blas/ext/base/ndarray/zcopy-within' );
*
* var x = new Complex128Vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ] );
* var target = new GenericTensor0D( 1 );
* var start = new GenericTensor0D( 0 );
* var end = new GenericTensor0D( 2 );
*
* var w = zeros( [ 3 ], {
*     'dtype': 'complex128'
* });
*
* var out = zcopyWithin( [ x, target, start, end, w ] );
* // returns <ndarray>[ <Complex128>[ 1.0, 2.0 ], <Complex128>[ 1.0, 2.0 ], <Complex128>[ 3.0, 4.0 ] ]
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
