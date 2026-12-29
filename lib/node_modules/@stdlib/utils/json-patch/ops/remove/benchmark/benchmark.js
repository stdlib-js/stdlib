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
var isPlainObject = require( '@stdlib/assert/is-plain-object' );
var isArray = require( '@stdlib/assert/is-array' );
var format = require( '@stdlib/string/format' );
var pkg = require( './../package.json' ).name;
var remove = require( './../lib' );


// MAIN //

bench( format( '%s::object,shallow', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'foo': 'bar',
		'baz': 'qux'
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = remove( doc, '/baz' );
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

bench( format( '%s::object,deep', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'a': {
			'b': {
				'c': {
					'd': {
						'e': {
							'f': 42,
							'g': 43
						}
					}
				}
			}
		}
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = remove( doc, '/a/b/c/d/e/g' );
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

bench( format( '%s::array,first', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'arr': [ 1, 2, 3, 4, 5 ]
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = remove( doc, '/arr/0' );
		if ( !isArray( out.arr ) ) {
			b.fail( 'should return an array' );
		}
	}
	b.toc();
	if ( !isArray( out.arr ) ) {
		b.fail( 'should return an array' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});

bench( format( '%s::array,last', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'arr': [ 1, 2, 3, 4, 5 ]
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = remove( doc, '/arr/4' );
		if ( !isArray( out.arr ) ) {
			b.fail( 'should return an array' );
		}
	}
	b.toc();
	if ( !isArray( out.arr ) ) {
		b.fail( 'should return an array' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});
