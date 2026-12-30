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
var isArray = require( '@stdlib/assert/is-array' );
var isPlainObject = require( '@stdlib/assert/is-plain-object' );
var format = require( '@stdlib/string/format' );
var pkg = require( './../package.json' ).name;
var shallowCopy = require( './../lib' );


// MAIN //

bench( format( '%s::object', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'a': 1,
		'b': 2,
		'c': {
			'd': 3
		}
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		doc.a = i;
		out = shallowCopy( doc );
		if ( !isPlainObject( out ) ) {
			b.fail( 'should return an object' );
		}
	}
	b.toc();
	if ( !isPlainObject( out ) ) {
		b.fail( 'should return an object' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});

bench( format( '%s::array', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = [ 1, 2, [ 3 ] ];

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		doc[ 0 ] = i;
		out = shallowCopy( doc );
		if ( !isArray( out ) ) {
			b.fail( 'should return an array' );
		}
	}
	b.toc();
	if ( !isArray( out ) ) {
		b.fail( 'should return an array' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});
