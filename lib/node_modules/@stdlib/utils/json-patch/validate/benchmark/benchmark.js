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
var isError = require( '@stdlib/assert/is-error' );
var format = require( '@stdlib/string/format' );
var pkg = require( './../package.json' ).name;
var validate = require( './../lib' );


// MAIN //

bench( pkg, function benchmark( b ) {
	var ops;
	var out;
	var i;

	ops = [
		{
			'op': 'add',
			'path': '/foo',
			'value': 1
		},
		{
			'op': 'remove',
			'path': '/bar'
		},
		{
			'op': 'replace',
			'path': '/baz',
			'value': 2
		},
		{
			'op': 'move',
			'from': '/foo',
			'path': '/qux'
		},
		{
			'op': 'copy',
			'from': '/qux',
			'path': '/foo'
		},
		{
			'op': 'assert',
			'path': '/foo',
			'value': 1
		}
	];

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		ops[ 0 ].value = i;
		out = validate( ops );
		if ( out !== null ) {
			b.fail( 'should return null' );
		}
	}
	b.toc();
	if ( out !== null ) {
		b.fail( 'should return null' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});

bench( format( '%s::invalid', pkg ), function benchmark( b ) {
	var ops;
	var out;
	var i;

	ops = [
		{
			'op': 'add',
			'path': '/foo',
			'value': 1
		},
		{
			'op': 'move',
			'path': '/bar'
		}
	];

	b.tic();
	for ( i = 0; i < b.iterations; i++ ) {
		ops[ 0 ].value = i;
		out = validate( ops );
		if ( !isError( out ) ) {
			b.fail( 'should return an error' );
		}
	}
	b.toc();
	if ( !isError( out ) ) {
		b.fail( 'should return an error' );
	}
	b.pass( 'benchmark finished' );
	b.end();
});
