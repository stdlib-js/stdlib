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
var Complex128Array = require( '@stdlib/array/complex128' );
var izamax = require( './../lib/ndarray.js' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof izamax, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function has an arity of 4', function test( t ) {
	t.strictEqual( izamax.length, 4, 'returns expected value' );
	t.end();
});

tape( 'the function finds the index of the element with the maximum |Re(.)| + |Im(.)|', function test( t ) {
	var expected;
	var idx;
	var x;

	x = new Complex128Array([
		0.1,  // 0
		-0.3, // 0
		0.5,  // 1
		-0.1, // 1
		-0.2, // 2
		0.6,  // 2
		-0.4, // 3
		0.9   // 3
	]);
	expected = 3;

	idx = izamax( 4, x, 1, 0 );
	t.strictEqual( idx, expected, 'returns expected value' );

	x = new Complex128Array([
		0.2,  // 0
		-0.6, // 0
		0.3,  // 1
		0.6,  // 1
		5.0,
		5.0
	]);
	expected = 1;

	idx = izamax( 2, x, 1, 0 );
	t.strictEqual( idx, expected, 'returns expected value' );

	t.end();
});

tape( 'if provided an `N` parameter less than `1`, the function returns `-1`', function test( t ) {
	var expected;
	var idx;
	var x;

	x = new Complex128Array([
		1.0,
		2.0,
		3.0,
		4.0
	]);
	expected = -1;

	idx = izamax( 0, x, 1, 0 );
	t.strictEqual( idx, expected, 'returns expected value' );

	t.end();
});

tape( 'if provided an `N` parameter equal to `1`, the function returns `0`', function test( t ) {
	var expected;
	var idx;
	var x;

	x = new Complex128Array([
		1.0,
		2.0,
		3.0,
		4.0
	]);
	expected = 0;

	idx = izamax( 1, x, 1, 1 );
	t.strictEqual( idx, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports accessing elements in reverse order', function test( t ) {
	var idx;
	var x;

	x = new Complex128Array( [ 3.0, -4.0, 1.0, 15.0, 4.0, 3.0 ] );

	idx = izamax( x.length, x, -1, x.length-1 );
	t.strictEqual( idx, 1, 'returns expected value' );

	idx = izamax( 2, x, -1, x.length-2 );
	t.strictEqual( idx, 0, 'returns expected value' );

	// eslint-disable-next-line max-len
	x = new Complex128Array( [ 0.1, 4.0, 999.0, 999.0, -0.3, 6.0, 999.0, 999.0, -0.5, 7.0, 999.0, 999.0, -0.1, 3.0 ] );
	idx = izamax( 4, x, -2, x.length-1 );
	t.strictEqual( idx, 1, 'returns expected value' );

	t.end();
});

tape( 'the function supports specifying a stride', function test( t ) {
	var expected;
	var idx;
	var x;

	x = new Complex128Array([
		0.1,  // 0
		4.0,  // 0
		-0.3,
		6.0,
		-0.5, // 1
		7.0,  // 1
		-0.1,
		3.0
	]);
	expected = 1;

	idx = izamax( 2, x, 2, 0 );
	t.strictEqual( idx, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports specifying an `x` offset', function test( t ) {
	var expected;
	var idx;
	var x;

	x = new Complex128Array([
		1.0,
		2.0,
		3.0,  // 0
		4.0,  // 0
		5.0,  // 1
		6.0,  // 1
		7.0,  // 2
		8.0   // 2
	]);
	expected = 2;

	idx = izamax( 3, x, 1, 1 );
	t.strictEqual( idx, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports complex access patterns', function test( t ) {
	var expected;
	var idx;
	var x;

	x = new Complex128Array([
		1.0,
		2.0,
		3.0,  // 0
		4.0,  // 0
		5.0,
		6.0,
		7.0,  // 1
		8.0   // 1
	]);
	expected = 1;

	idx = izamax( 2, x, 2, 1 );
	t.strictEqual( idx, expected, 'returns expected value' );

	t.end();
});
