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

// MODULES //

var bench = require( '@stdlib/bench' );
var pow = require( '@stdlib/math/base/special/pow' );
var format = require( '@stdlib/string/format' );
var Complex64Vector = require( '@stdlib/ndarray/vector/complex64' );
var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
var Complex64Tensor0D = require( '@stdlib/ndarray/tensor0d/complex64' );
var BooleanTensor0D = require( '@stdlib/ndarray/tensor0d/bool' );
var pkg = require( './../package.json' ).name;
var clogspace = require( './../lib' );


// FUNCTIONS //

/**
* Creates a benchmark function.
*
* @private
* @param {PositiveInteger} len - array length
* @returns {Function} benchmark function
*/
function createBenchmark( len ) {
	var endpoint;
	var base;
	var strt;
	var stp;
	var x;

	x = new Complex64Vector( len );
	base = new Float32Tensor0D( 10.0 );
	strt = new Complex64Tensor0D( 0.0, 0.0 );
	stp = [
		new Complex64Tensor0D( 9.0, 1.0 ),
		new Complex64Tensor0D( 5.0, 1.0 )
	];
	endpoint = new BooleanTensor0D( true );
	return benchmark;

	/**
	* Benchmark function.
	*
	* @private
	* @param {Benchmark} b - benchmark instance
	*/
	function benchmark( b ) {
		var out;
		var i;

		b.tic();
		for ( i = 0; i < b.iterations; i++ ) {
			out = clogspace( [ x, base, strt, stp[ i%2 ], endpoint ] );
			if ( typeof out !== 'object' ) {
				b.fail( 'should return an ndarray' );
			}
		}
		b.toc();
		if ( typeof out !== 'object' ) {
			b.fail( 'should return an ndarray' );
		}
		b.pass( 'benchmark finished' );
		b.end();
	}
}


// MAIN //

/**
* Main execution sequence.
*
* @private
*/
function main() {
	var len;
	var min;
	var max;
	var f;
	var i;

	min = 1; // 10^min
	max = 6; // 10^max

	for ( i = min; i <= max; i++ ) {
		len = pow( 10, i );
		f = createBenchmark( len );
		bench( format( '%s:len=%d', pkg, len ), f );
	}
}

main();
