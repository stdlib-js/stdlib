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
* Convert a list of values (scalars and/or ndarrays) to ndarrays having at least three dimensions.
*
* @module @stdlib/ndarray/base/atleast3d
*
* @example
* var array = require( '@stdlib/ndarray/array' );
* var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
* var atleast3d = require( '@stdlib/ndarray/base/atleast3d' );
*
* var x = array( [ [ [ 1.0, 2.0 ] ], [ [ 3.0, 4.0 ] ] ] );
* // returns <ndarray>[ [ [ 1.0, 2.0 ] ], [ [ 3.0, 4.0 ] ] ]
*
* var y = new Float64Tensor0D( 3.14 );
* // returns <ndarray>[ 3.14 ]
*
* var out = atleast3d( [ x, y ] );
* // returns [ <ndarray>, <ndarray> ]
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
