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
var discreteUniform = require( '@stdlib/random/array/discrete-uniform' );
var isnan = require( '@stdlib/math/base/assert/is-nan' );
var Float64Array = require( '@stdlib/array/float64' );
var format = require( '@stdlib/string/format' );
var pkg = require( './../package.json' ).name;
var drotg = require( './../lib' );


// VARIABLES //

var OPTS = {
	'dtype': 'float64'
};


// MAIN //

bench( pkg, function benchmark( b ) {
	var A;
	var B;
	var C;
	var S;
	var x;
	var y;
	var i;

	x = discreteUniform( 100, -5, 5, OPTS );
	y = discreteUniform( 100, -5, 5, OPTS );
	A = new Float64Array( 1 );
	B = new Float64Array( 1 );
	C = new Float64Array( 1 );
	S = new Float64Array( 1 );

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		A[ 0 ] = x[ i%x.length ];
		B[ 0 ] = y[ i%y.length ];
		drotg( A, B, C, S );
		if ( isnan( C[ 0 ] ) ) {
			b.fail( 'should not return NaN' );
		}
	}
	b.toc();
	if ( isnan( C[ 0 ] ) ) {
		b.fail( 'should not return NaN' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});

bench( format( '%s:assign', pkg ), function benchmark( b ) {
	var A;
	var B;
	var C;
	var S;
	var x;
	var y;
	var i;

	x = discreteUniform( 100, -5, 5, OPTS );
	y = discreteUniform( 100, -5, 5, OPTS );
	A = new Float64Array( 1 );
	B = new Float64Array( 1 );
	C = new Float64Array( 1 );
	S = new Float64Array( 1 );

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		A[ 0 ] = x[ i%x.length ];
		B[ 0 ] = y[ i%y.length ];
		drotg.assign( A, 0, B, 0, C, 0, S, 0 );
		if ( isnan( C[ 0 ] ) ) {
			b.fail( 'should not return NaN' );
		}
	}
	b.toc();
	if ( isnan( C[ 0 ] ) ) {
		b.fail( 'should not return NaN' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});
