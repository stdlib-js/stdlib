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

var discreteUniform = require( '@stdlib/random/discrete-uniform' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var gger = require( './../lib' );

var opts = {
	'dtype': 'generic'
};

var x = discreteUniform( [ 3 ], 0, 10, opts );
var y = discreteUniform( [ 4 ], 0, 10, opts );
var A = discreteUniform( [ 3, 4 ], 0, 10, opts );

var alpha = new GenericTensor0D( 1.0 );

var out = gger( [ x, y, A, alpha ] );
console.log( ndarray2array( out ) );
