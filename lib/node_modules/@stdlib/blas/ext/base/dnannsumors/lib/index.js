/**
* @license Apache-2.0
*
* Copyright (c) 2020 The Stdlib Authors.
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
* Compute the sum of double-precision floating-point strided array elements, ignoring `NaN` values and using ordinary recursive summation.
*
* @module @stdlib/blas/ext/base/dnannsumors
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
* var Int32Array = require( '@stdlib/array/int32' );
* var dnannsumors = require( '@stdlib/blas/ext/base/dnannsumors' );
*
* var x = new Float64Array( [ 1.0, -2.0, NaN, 2.0 ] );
* var sum = new Float64Array( 1 );
* var count = new Int32Array( 1 );
*
* dnannsumors( x.length, x, 1, sum, count );
* // sum => <Float64Array>[ 1.0 ]
* // count => <Int32Array>[ 3 ]
*
* @example
* var Float64Array = require( '@stdlib/array/float64' );
* var Int32Array = require( '@stdlib/array/int32' );
* var dnannsumors = require( '@stdlib/blas/ext/base/dnannsumors' );
*
* var x = new Float64Array( [ 2.0, 1.0, 2.0, -2.0, -2.0, 2.0, 3.0, 4.0, NaN, NaN ] );
* var sum = new Float64Array( 1 );
* var count = new Int32Array( 1 );
*
* dnannsumors.ndarray( 5, x, 2, 1, sum, 0, count, 0 );
* // sum => <Float64Array>[ 5.0 ]
* // count => <Int32Array>[ 4 ]
*/

// MODULES //

var join = require( 'path' ).join;
var tryRequire = require( '@stdlib/utils/try-require' );
var isError = require( '@stdlib/assert/is-error' );
var main = require( './main.js' );


// MAIN //

var dnannsumors;
var tmp = tryRequire( join( __dirname, './native.js' ) );
if ( isError( tmp ) ) {
	dnannsumors = main;
} else {
	dnannsumors = tmp;
}


// EXPORTS //

module.exports = dnannsumors;

// exports: { "ndarray": "dnannsumors.ndarray" }
