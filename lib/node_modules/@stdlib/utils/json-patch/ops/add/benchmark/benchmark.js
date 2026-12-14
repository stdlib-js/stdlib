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
var add = require( './../lib' );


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
		out = add( doc, '/beep', i );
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
							'f': 42
						}
					}
				}
			}
		}
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = add( doc, '/a/b/c/d/e/g', i );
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

bench( format( '%s::array,insert', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'arr': [ 1, 2, 3, 4, 5 ]
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = add( doc, '/arr/2', i );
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

bench( format( '%s::array,append', pkg ), function benchmark( b ) {
	var doc;
	var out;
	var i;

	doc = {
		'arr': [ 1, 2, 3, 4, 5 ]
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = add( doc, '/arr/-', i );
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

bench( format( '%s::root', pkg ), function benchmark( b ) {
	var value;
	var doc;
	var out;
	var i;

	doc = {
		'foo': 'bar'
	};
	value = {
		'beep': 'boop'
	};

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		out = add( doc, '', value );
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
