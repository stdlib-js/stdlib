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

// MODULES //

var bench = require( '@stdlib/bench' );
var isComplex128Array = require( '@stdlib/assert/is-complex128array' );
var real = require( '@stdlib/complex/float64/real' );
var imag = require( '@stdlib/complex/float64/imag' );
var Complex128 = require( '@stdlib/complex/float64/ctor' );
var format = require( '@stdlib/string/format' );
var pkg = require( './../package.json' ).name;
var Complex128Array = require( './../lib' );


// MAIN //

bench( format( '%s:map', pkg ), function benchmark( b ) {
	var out;
	var arr;
	var i;

	arr = new Complex128Array( [ 1, 2, 3, 4, 5, 6 ] );

	// Benchmark worst case scenario (i.e., every element is visited and written to the output array)...
	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = arr.map( scale );
		if ( typeof out !== 'object' ) {
			b.fail( 'should return an object' );
		}
	}
	b.toc();
	if ( !isComplex128Array( out ) ) {
		b.fail( 'should return a Complex128Array' );
	}
	b.pass( 'benchmark finished' );
	b.end();

	function scale( v ) {
		return new Complex128( real(v)*2.0, imag(v)*2.0 );
	}
});

bench( format( '%s::this_context:map', pkg ), function benchmark( b ) {
	var out;
	var arr;
	var i;

	arr = new Complex128Array( [ 1, 2, 3, 4, 5, 6 ] );

	// Benchmark worst case scenario (i.e., every element is visited and written to the output array)...
	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = arr.map( scale, {} );
		if ( typeof out !== 'object' ) {
			b.fail( 'should return an object' );
		}
	}
	b.toc();
	if ( !isComplex128Array( out ) ) {
		b.fail( 'should return a Complex128Array' );
	}
	b.pass( 'benchmark finished' );
	b.end();

	function scale( v ) {
		return new Complex128( real(v)*2.0, imag(v)*2.0 );
	}
});
