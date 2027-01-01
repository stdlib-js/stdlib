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

var Complex64Vector = require( '@stdlib/ndarray/vector/complex64' );
var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
var Complex64Tensor0D = require( '@stdlib/ndarray/tensor0d/complex64' );
var BooleanTensor0D = require( '@stdlib/ndarray/tensor0d/bool' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var ndarraylike2scalar = require( '@stdlib/ndarray/ndarraylike2scalar' );
var clogspace = require( './../lib' );

var x = new Complex64Vector( 10 );
console.log( ndarray2array( x ) );

var base = new Float32Tensor0D( 10.0 );
console.log( 'Base: %d', ndarraylike2scalar( base ) );

var strt = new Complex64Tensor0D( 0.0, 0.0 );
console.log( 'Start: %s', ndarraylike2scalar( strt ) );

var stp = new Complex64Tensor0D( 9.0, 1.0 );
console.log( 'Stop: %s', ndarraylike2scalar( stp ) );

var endpoint = new BooleanTensor0D( true );
console.log( 'Endpoint: %s', ndarraylike2scalar( endpoint ) );

clogspace( [ x, base, strt, stp, endpoint ] );
console.log( ndarray2array( x ) );
