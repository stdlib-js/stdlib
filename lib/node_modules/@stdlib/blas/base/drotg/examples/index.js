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

var discreteUniform = require( '@stdlib/random/base/discrete-uniform' );
var Float64Array = require( '@stdlib/array/float64' );
var drotg = require( './../lib' );

var A = new Float64Array( 1 );
var B = new Float64Array( 1 );
var C = new Float64Array( 1 );
var S = new Float64Array( 1 );

var i;
for ( i = 0; i < 100; i++ ) {
	A[ 0 ] = discreteUniform( -5, 5 );
	B[ 0 ] = discreteUniform( -5, 5 );
	drotg( A, B, C, S );
	console.log( 'r:', A[ 0 ], 'z:', B[ 0 ], 'c:', C[ 0 ], 's:', S[ 0 ] );
}
