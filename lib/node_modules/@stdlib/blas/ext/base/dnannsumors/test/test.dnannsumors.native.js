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

var resolve = require( 'path' ).resolve;
var tape = require( 'tape' );
var Float64Array = require( '@stdlib/array/float64' );
var Int32Array = require( '@stdlib/array/int32' );
var tryRequire = require( '@stdlib/utils/try-require' );


// VARIABLES //

var dnannsumors = tryRequire( resolve( __dirname, './../lib/dnannsumors.native.js' ) );
var opts = {
	'skip': ( dnannsumors instanceof Error )
};


// TESTS //

tape( 'main export is a function', opts, function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof dnannsumors, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function has an arity of 5', opts, function test( t ) {
	t.strictEqual( dnannsumors.length, 5, 'has expected arity' );
	t.end();
});

tape( 'the function calculates the sum of strided array elements (ignoring NaN values)', opts, function test( t ) {
	var count;
	var sum;
	var x;

	x = new Float64Array( [ 1.0, -2.0, -4.0, 5.0, 0.0, NaN, 3.0, 0.0, -3.0, 3.0, NaN ] ); // eslint-disable-line max-len

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 3.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 9, 'returns expected value' );

	x = new Float64Array( [ 1.0, -2.0, -4.0, NaN, 5.0, 0.0, 3.0, NaN ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 3.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 6, 'returns expected value' );

	x = new Float64Array( [ -4.0, NaN, -4.0 ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], -8.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 2, 'returns expected value' );

	x = new Float64Array( [ NaN, 4.0 ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 4.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 1, 'returns expected value' );

	x = new Float64Array( [ NaN, NaN ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	x = new Float64Array( [ NaN ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	x = new Float64Array( [ 4.0 ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 4.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 1, 'returns expected value' );

	x = new Float64Array( [ 1.0, 1.0e100, 1.0, -1.0e100 ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'if provided an `N` parameter less than or equal to `0`, the function returns a sum equal to `0.0`', opts, function test( t ) {
	var count;
	var sum;
	var x;

	x = new Float64Array( [ 1.0, -2.0, -4.0, 5.0, 3.0 ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( 0, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( -1, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	t.end();
});

tape( 'if provided an `N` parameter equal to `1`, the function returns a sum equal to the first element', opts, function test( t ) {
	var count;
	var sum;
	var x;

	x = new Float64Array( [ 1.0, -2.0, -4.0, 5.0, 3.0 ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( 1, x, 1, sum, count );

	t.strictEqual( sum[ 0 ], 1.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 1, 'returns expected value' );

	t.end();
});

tape( 'the function supports a `stride` parameter', opts, function test( t ) {
	var count;
	var sum;
	var x;

	x = new Float64Array([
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
	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );

	dnannsumors( 5, x, 2, sum, count );

	t.strictEqual( sum[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'the function supports a negative `stride` parameter', opts, function test( t ) {
	var count;
	var sum;
	var x;

	x = new Float64Array([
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
	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );

	dnannsumors( 5, x, -2, sum, count );

	t.strictEqual( sum[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 4, 'returns expected value' );

	t.end();
});

tape( 'if provided a `stride` parameter equal to `0`, the function returns a sum of the first element repeated N times', opts, function test( t ) {
	var count;
	var sum;
	var x;

	x = new Float64Array( [ 1.0, -2.0, -4.0, 5.0, 3.0 ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 0, sum, count );

	t.strictEqual( sum[ 0 ], 5.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 5, 'returns expected value' );

	t.end();
});

tape( 'if provided a `stride` parameter equal to `0` and the first element is `NaN`, the function returns `0.0`', opts, function test( t ) {
	var count;
	var sum;
	var x;

	x = new Float64Array( [ NaN, -2.0, -4.0, 5.0, 3.0 ] );

	sum = new Float64Array( 1 );
	count = new Int32Array( 1 );
	dnannsumors( x.length, x, 0, sum, count );

	t.strictEqual( sum[ 0 ], 0.0, 'returns expected value' );
	t.strictEqual( count[ 0 ], 0, 'returns expected value' );

	t.end();
});

tape( 'the function supports view offsets', opts, function test( t ) {
	var expected;
	var count0;
	var count1;
	var sum0;
	var sum1;
	var x0;
	var x1;

	x0 = new Float64Array([
		2.0,
		1.0,  // 0
		2.0,
		-2.0, // 1
		-2.0,
		2.0,  // 2
		3.0,
		4.0,  // 3
		6.0,
		NaN,  // 4
		NaN
	]);
	sum0 = new Float64Array( 2 );
	count0 = new Int32Array( 3 );

	x1 = new Float64Array( x0.buffer, x0.BYTES_PER_ELEMENT*1 ); // start at 2nd element
	sum1 = new Float64Array( sum0.buffer, sum0.BYTES_PER_ELEMENT*1 ); // start at 2nd element
	count1 = new Int32Array( count0.buffer, count0.BYTES_PER_ELEMENT*2 ); // start at 3rd element

	dnannsumors( 5, x1, 2, sum1, count1 );

	expected = new Float64Array( [ 0.0, 5.0 ] );
	t.deepEqual( sum0, expected, 'returns expected value' );

	expected = new Int32Array( [ 0, 0, 4 ] );
	t.deepEqual( count0, expected, 'returns expected value' );

	t.end();
});
