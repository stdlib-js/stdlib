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

var isBoolean = require( '@stdlib/assert/is-boolean' ).isPrimitive;
var bench = require( '@stdlib/bench' );
var UINT32_MAX = require( '@stdlib/constants/uint32/max' );
var discreteUniform = require( '@stdlib/random/array/discrete-uniform' );
var format = require( '@stdlib/string/format' );
var pkg = require( './../package.json' ).name;
var isEqual = require( './../lib' ).words;


// VARIABLES //

var options = {
	'dtype': 'uint32'
};

var N = 100;
var x = discreteUniform( 2*N, 0, UINT32_MAX, options );
var y = discreteUniform( 2*N, 0, UINT32_MAX, options );

// Ensure at least one equal pair:
x[ 0 ] = y[ 0 ];
x[ 1 ] = y[ 1 ];


// MAIN //

bench( format( '%s:words', pkg ), function benchmark( b ) {
	var out;
	var i;
	var j;

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		j = 2 * ( i % N );
		out = isEqual( x[ j ], x[ j + 1 ], y[ j ], y[ j + 1 ] );
		if ( typeof out !== 'boolean' ) {
			b.fail( 'should return a boolean' );
		}
	}
	b.toc();
	if ( !isBoolean( out ) ) {
		b.fail( 'should return a boolean' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});
