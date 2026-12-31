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

var tape = require( 'tape' );
var isArrayOfSafeTokens = require( './../lib' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof isArrayOfSafeTokens, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function returns `true` if provided an array containing only safe reference tokens', function test( t ) {
	var values;
	var bool;
	var i;

	values = [
		[ 'foo' ],
		[ 'foo', 'bar', 'baz' ],
		[ '0', '1', '-' ],
		[ 'a/b', 'm~n', '' ],
		[ 'hello world', 'toString', 'valueOf', 'hasOwnProperty' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		bool = isArrayOfSafeTokens( values[ i ] );
		t.strictEqual( bool, true, 'returns expected value' );
	}
	t.end();
});

tape( 'the function returns `false` if provided an array containing an unsafe reference token', function test( t ) {
	var values;
	var bool;
	var i;

	values = [
		[ '__proto__' ],
		[ 'constructor' ],
		[ 'prototype' ],
		[ 'foo', '__proto__' ],
		[ 'foo', 'bar', 'constructor' ],
		[ 'prototype', 'foo', 'bar' ],
		[ 'a', 'constructor', 'prototype' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		bool = isArrayOfSafeTokens( values[ i ] );
		t.strictEqual( bool, false, 'returns expected value' );
	}
	t.end();
});

tape( 'the function returns `false` if provided an array containing a value which is not a string primitive', function test( t ) {
	var values;
	var bool;
	var i;

	values = [
		[ 'foo', 0 ],
		[ 1, 2, 3 ],
		[ 'foo', null ],
		[ 'foo', void 0 ],
		[ 'foo', true ],
		[ 'foo', {} ],
		[ 'foo', [] ],
		[ 'foo', [ 'bar' ] ],
		[ 'foo', noop ]
	];
	for ( i = 0; i < values.length; i++ ) {
		bool = isArrayOfSafeTokens( values[ i ] );
		t.strictEqual( bool, false, 'returns expected value' );
	}
	t.end();

	function noop() {}
});

tape( 'the function returns `true` if provided an empty array', function test( t ) {
	t.strictEqual( isArrayOfSafeTokens( [] ), true, 'returns expected value' );
	t.end();
});

tape( 'the function returns `false` if not provided an array', function test( t ) {
	var values;
	var bool;
	var i;

	values = [
		'foo',
		'__proto__',
		5,
		NaN,
		null,
		void 0,
		true,
		false,
		{},
		{
			'0': 'foo',
			'length': 1
		},
		noop
	];
	for ( i = 0; i < values.length; i++ ) {
		bool = isArrayOfSafeTokens( values[ i ] );
		t.strictEqual( bool, false, 'returns expected value' );
	}
	t.end();

	function noop() {}
});
