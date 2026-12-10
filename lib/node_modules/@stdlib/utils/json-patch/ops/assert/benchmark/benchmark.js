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
var isBoolean = require( '@stdlib/assert/is-boolean' ).isPrimitive;
var format = require( '@stdlib/string/format' );
var pkg = require( './../package.json' ).name;
var assert = require( './../lib' );


// MAIN //

bench( format( '%s::primitive', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'foo': 'bar',
		'baz': 'qux'
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = assert( doc, '/baz', 'qux' );
		if ( !isBoolean( out ) ) {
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

bench( format( '%s::object,deep', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'a': {
			'b': {
				'c': {
					'd': 42
				}
			}
		}
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = assert( doc, '/a/b/c/d', 42 );
		if ( !isBoolean( out ) ) {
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

bench( format( '%s::array', pkg ), function benchmark( b ) {
	var value;
	var doc;
	var out;
	var i;

	doc = {
		'arr': [ 1, 2, 3, 4, 5 ]
	};
	value = [ 1, 2, 3, 4, 5 ];

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = assert( doc, '/arr', value );
		if ( !isBoolean( out ) ) {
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
