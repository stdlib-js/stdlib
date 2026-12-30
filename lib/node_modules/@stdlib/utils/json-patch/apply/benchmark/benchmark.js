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
var format = require( '@stdlib/string/format' );
var pkg = require( './../package.json' ).name;
var apply = require( './../lib' );


// MAIN //

bench( pkg, function benchmark( b ) {
	var doc;
	var ops;
	var out;
	var i;

	doc = {
		'foo': 'bar',
		'arr': [ 1, 2, 3 ],
		'obj': {
			'a': 1
		}
	};
	ops = [
		{
			'op': 'add',
			'path': '/baz',
			'value': 0
		},
		{
			'op': 'remove',
			'path': '/arr/0'
		},
		{
			'op': 'replace',
			'path': '/foo',
			'value': 'beep'
		},
		{
			'op': 'move',
			'from': '/obj/a',
			'path': '/obj/b'
		},
		{
			'op': 'copy',
			'from': '/baz',
			'path': '/qux'
		},
		{
			'op': 'assert',
			'path': '/qux',
			'value': 0
		}
	];

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		ops[ 0 ].value = i;
		ops[ 5 ].value = i;
		out = apply( doc, ops );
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

bench( format( '%s::primitive', pkg ), function benchmark( b ) {
	var doc;
	var ops;
	var out;
	var i;

	doc = {
		'foo': 'bar'
	};
	ops = [
		{
			'op': 'replace',
			'path': '',
			'value': 0
		},
		{
			'op': 'assert',
			'path': '',
			'value': 0
		},
		{
			'op': 'add',
			'path': '',
			'value': {}
		}
	];

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		ops[ 0 ].value = i;
		ops[ 1 ].value = i;
		out = apply( doc, ops );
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
