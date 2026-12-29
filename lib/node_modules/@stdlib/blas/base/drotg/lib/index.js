/**
* @license Apache-2.0
*
* Copyright (c) 2023 The Stdlib Authors.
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
* Construct a Givens plane rotation.
*
* @module @stdlib/blas/base/drotg
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
* var drotg = require( '@stdlib/blas/base/drotg' );
*
* var A = new Float64Array( [ 6.0 ] );
* var B = new Float64Array( [ -8.0 ] );
* var C = new Float64Array( 1 );
* var S = new Float64Array( 1 );
*
* drotg( A, B, C, S );
* // A => <Float64Array>[ ~-10.0 ]
* // B => <Float64Array>[ ~-1.667 ]
* // C => <Float64Array>[ ~-0.6 ]
* // S => <Float64Array>[ ~0.8 ]
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
* var drotg = require( '@stdlib/blas/base/drotg' );
*
* var A = new Float64Array( [ 0.0, 0.0 ] );
* var B = new Float64Array( [ 0.0, 2.0 ] );
* var C = new Float64Array( 2 );
* var S = new Float64Array( 2 );
*
* drotg.ndarray( A, 1, B, 1, C, 1, S, 1 );
* // A => <Float64Array>[ 0.0, 2.0 ]
* // B => <Float64Array>[ 0.0, 1.0 ]
* // C => <Float64Array>[ 0.0, 0.0 ]
* // S => <Float64Array>[ 0.0, 1.0 ]
*/

// MODULES //

var setReadOnly = require( '@stdlib/utils/define-nonenumerable-read-only-property' );
var main = require( './main.js' );
var ndarray = require( './ndarray.js' );


// MAIN //

setReadOnly( main, 'ndarray', ndarray );


// EXPORTS //

module.exports = main;

// exports: { "ndarray": "main.ndarray" }
