/**
* @license Apache-2.0
*
* Copyright (c) 2020 The Stdlib Authors.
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
var toAccessorArray = require( '@stdlib/array/base/to-accessor-array' );
var gnannsumkbn = require( './../lib/ndarray.js' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof gnannsumkbn, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function has an arity of 8', function test( t ) {
	t.strictEqual( gnannsumkbn.length, 8, 'has expected arity' );
	t.end();
});

tape( 'the function calculates the sum of strided array elements (ignoring NaN values)', function test( t ) {
	var count;
	var sum;
	var x;

	x = [ 1.0, -2.0, -4.0, 5.0, 0.0, NaN, 3.0, 0.0, -3.0, 3.0, NaN ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 3.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 9, 'returns expected value' );

	x = [ 1.0, -2.0, -4.0, NaN, 5.0, 0.0, 3.0, NaN ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 3.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 6, 'returns expected value' );

	x = [ -4.0, NaN, -4.0 ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], -8.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 2, 'returns expected value' );

	x = [ NaN, 4.0 ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 4.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 1, 'returns expected value' );

	x = [ NaN, NaN ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	x = [ NaN ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	x = [ 4.0 ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 4.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 1, 'returns expected value' );

	x = [ 1.0, 1.0e100, 1.0, -1.0e100 ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 2.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'the function calculates the sum of strided array elements (ignoring NaN values, accessors)', function test( t ) {
	var count;
	var cbuf;
	var sbuf;
	var sum;
	var x;

	x = toAccessorArray([
		1.0,
		-2.0,
		-4.0,
		5.0,
		0.0,
		NaN,
		3.0,
		0.0,
		-3.0,
		3.0,
		NaN
	]);
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 3.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 9, 'returns expected value' );

	x = toAccessorArray( [ 1.0, -2.0, -4.0, NaN, 5.0, 0.0, 3.0, NaN ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 3.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 6, 'returns expected value' );

	x = toAccessorArray( [ -4.0, NaN, -4.0 ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], -8.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 2, 'returns expected value' );

	x = toAccessorArray( [ NaN, 4.0 ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 4.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 1, 'returns expected value' );

	x = toAccessorArray( [ NaN, NaN ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 0, 'returns expected value' );

	x = toAccessorArray( [ NaN ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 0, 'returns expected value' );

	x = toAccessorArray( [ 4.0 ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 4.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 1, 'returns expected value' );

	x = toAccessorArray( [ 1.0, 1.0e100, 1.0, -1.0e100 ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 2.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'if provided an `N` parameter less than or equal to `0`, the function returns `0.0`', function test( t ) {
	var count;
	var sum;
	var x;

	x = [ 1.0, -2.0, -4.0, 5.0, 3.0 ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( 0, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( -1, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	t.end();
});

tape( 'if provided an `N` parameter equal to `1`, the function returns the first indexed element', function test( t ) {
	var count;
	var sum;
	var x;

	x = [ 1.0, -2.0, -4.0, 5.0, 3.0 ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( 1, x, 1, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 1.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 1, 'returns expected value' );

	t.end();
});

tape( 'the function supports a `stride` parameter', function test( t ) {
	var count;
	var sum;
	var x;

	x = [
		1.0,  // 0
		2.0,
		2.0,  // 1
		-7.0,
		-2.0, // 2
		3.0,
		4.0,  // 3
		2.0,
		NaN,  // 4
		NaN
	];
	sum = [ 0.0 ];
	count = [ 0 ];

	gnannsumkbn( 5, x, 2, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'the function supports a `stride` parameter (accessors)', function test( t ) {
	var count;
	var cbuf;
	var sbuf;
	var sum;
	var x;

	x = toAccessorArray([
		1.0,  // 0
		2.0,
		2.0,  // 1
		-7.0,
		-2.0, // 2
		3.0,
		4.0,  // 3
		2.0,
		NaN,  // 4
		NaN
	]);
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );

	gnannsumkbn( 5, x, 2, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'the function supports a negative `stride` parameter', function test( t ) {
	var count;
	var sum;
	var x;

	x = [
		NaN,  // 4
		NaN,
		1.0,  // 3
		2.0,
		2.0,  // 2
		-7.0,
		-2.0, // 1
		3.0,
		4.0,  // 0
		2.0
	];
	sum = [ 0.0 ];
	count = [ 0 ];

	gnannsumkbn( 5, x, -2, 8, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'the function supports a negative `stride` parameter (accessors)', function test( t ) {
	var count;
	var cbuf;
	var sbuf;
	var sum;
	var x;

	x = toAccessorArray([
		NaN,  // 4
		NaN,
		1.0,  // 3
		2.0,
		2.0,  // 2
		-7.0,
		-2.0, // 1
		3.0,
		4.0,  // 0
		2.0
	]);
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );

	gnannsumkbn( 5, x, -2, 8, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'if provided a `stride` parameter equal to `0`, the function returns the of the first element repeated N times', function test( t ) {
	var count;
	var sum;
	var x;

	x = [ 1.0, -2.0, -4.0, 5.0, 3.0 ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 0, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 5, 'returns expected value' );

	t.end();
});

tape( 'if provided a `stride` parameter equal to `0`, the function returns the of the first element repeated N times (accessors)', function test( t ) {
	var count;
	var cbuf;
	var sbuf;
	var sum;
	var x;

	x = toAccessorArray( [ 1.0, -2.0, -4.0, 5.0, 3.0 ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 0, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 5, 'returns expected value' );

	t.end();
});

tape( 'if provided a `stride` parameter equal to `0` and the first element is `NaN`, the function returns `0.0`', function test( t ) {
	var count;
	var sum;
	var x;

	x = [ NaN, -2.0, -4.0, 5.0, 3.0 ];

	sum = [ 0.0 ];
	count = [ 0 ];
	gnannsumkbn( x.length, x, 0, 0, sum, 0, count, 0 );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	t.end();
});

tape( 'if provided a `stride` parameter equal to `0` and the first element is `NaN`, the function returns `0.0` (accessors)', function test( t ) {
	var count;
	var cbuf;
	var sbuf;
	var sum;
	var x;

	x = toAccessorArray( [ NaN, -2.0, -4.0, 5.0, 3.0 ] );
	sbuf = [ 0.0 ];
	cbuf = [ 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );
	gnannsumkbn( x.length, x, 0, 0, sum, 0, count, 0 );

	t.strictEqual( sbuf[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( cbuf[ 0 ], 0, 'returns expected value' );

	t.end();
});

tape( 'the function supports `offset` parameters', function test( t ) {
	var expected;
	var count;
	var sum;
	var x;

	x = [
		2.0,
		1.0,  // 0
		2.0,
		-2.0, // 1
		-2.0,
		2.0,  // 2
		3.0,
		4.0,  // 3
		NaN,
		NaN   // 4
	];
	sum = [ 0.0, 0.0 ];
	count = [ 0, 0, 0 ];

	gnannsumkbn( 5, x, 2, 1, sum, 1, count, 2 );

	expected = [ 0.0, 5.0 ];
	t.deepEqual( sum, expected, 'returns expected value' );

	expected = [ 0, 0, 4 ];
	t.deepEqual( count, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports `offset` parameters (accessors)', function test( t ) {
	var expected;
	var count;
	var cbuf;
	var sbuf;
	var sum;
	var x;

	x = toAccessorArray([
		2.0,
		1.0,  // 0
		2.0,
		-2.0, // 1
		-2.0,
		2.0,  // 2
		3.0,
		4.0,  // 3
		NaN,
		NaN   // 4
	]);
	sbuf = [ 0.0, 0.0 ];
	cbuf = [ 0, 0, 0 ];
	sum = toAccessorArray( sbuf );
	count = toAccessorArray( cbuf );

	gnannsumkbn( 5, x, 2, 1, sum, 1, count, 2 );

	expected = [ 0.0, 5.0 ];
	t.deepEqual( sbuf, expected, 'returns expected value' );

	expected = [ 0, 0, 4 ];
	t.deepEqual( cbuf, expected, 'returns expected value' );

	t.end();
});
