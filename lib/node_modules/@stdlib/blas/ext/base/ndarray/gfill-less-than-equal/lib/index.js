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
* Replace elements in a one-dimensional ndarray less than or equal to a provided search element with a specified scalar constant.
*
* @module @stdlib/blas/ext/base/ndarray/gfill-less-than-equal
*
* @example
* var vector = require( '@stdlib/ndarray/vector/ctor' );
* var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
* var gfillLessThanEqual = require( '@stdlib/blas/ext/base/ndarray/gfill-less-than-equal' );
*
* var x = vector( [ 0.0, 0.0, 1.0, 0.0, 4.0, -6.0 ], 'generic' );
*
* var searchElement = new GenericTensor0D( 0.0 );
* var alpha = new GenericTensor0D( 5.0 );
* var start = new GenericTensor0D( 0 );
* var end = new GenericTensor0D( 3 );
*
* var out = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
* // returns <ndarray>[ 5.0, 5.0, 1.0, 0.0, 4.0, -6.0 ]
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
