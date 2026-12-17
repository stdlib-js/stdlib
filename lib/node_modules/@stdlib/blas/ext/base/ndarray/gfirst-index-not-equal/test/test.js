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
var ndarray = require( '@stdlib/ndarray/base/ctor' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var gfirstIndexNotEqual = require( './../lib' );


// FUNCTIONS //

/**
* Returns a one-dimensional ndarray.
*
* @private
* @param {Collection} buffer - underlying data buffer
* @param {NonNegativeInteger} length - number of indexed elements
* @param {integer} stride - stride length
* @param {NonNegativeInteger} offset - index offset
* @returns {ndarray} one-dimensional ndarray
*/
function vector( buffer, length, stride, offset ) {
	return new ndarray( 'generic', buffer, [ length ], [ stride ], offset, 'row-major' );
}


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof gfirstIndexNotEqual, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function returns the index of the first element in a one-dimensional ndarray which is not equal to a corresponding element in another one-dimensional ndarray', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );
	y = vector( [ 0.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );

	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 0, 'returns expected value' );

	x = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );
	y = vector( [ 1.0, 0.0, 3.0, 4.0, 0.0, 6.0 ], 6, 1, 0 );

	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 1, 'returns expected value' );

	x = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );
	y = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 0.0 ], 6, 1, 0 );

	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 5, 'returns expected value' );

	t.end();
});

tape( 'the function returns `-1` if unable to find an element in the first one-dimensional input ndarray which is not equal to a corresponding element in the second one-dimensional input ndarray', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );
	y = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );

	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having non-unit strides', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	fromIndex = new GenericTensor0D( 0 );

	x = [
		1.0,  // 0
		2.0,
		3.0,  // 1
		4.0,
		5.0,  // 2
		6.0,
		7.0,  // 3
		8.0
	];
	y = [
		1.0,  // 0
		9.0,
		3.0,  // 1
		9.0,
		0.0,  // 2
		9.0,
		0.0,  // 3
		9.0
	];

	actual = gfirstIndexNotEqual( [ vector( x, 4, 2, 0 ), vector( y, 4, 2, 0 ), fromIndex ] ); // eslint-disable-line max-len
	t.strictEqual( actual, 2, 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having negative strides', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	fromIndex = new GenericTensor0D( 0 );

	x = [
		1.0,  // 3
		2.0,
		3.0,  // 2
		4.0,
		5.0,  // 1
		6.0,
		7.0,  // 0
		8.0
	];
	y = [
		0.0,  // 3
		9.0,
		0.0,  // 2
		9.0,
		5.0,  // 1
		9.0,
		7.0,  // 0
		9.0
	];

	actual = gfirstIndexNotEqual( [ vector( x, 4, -2, 6 ), vector( y, 4, -2, 6 ), fromIndex ] ); // eslint-disable-line max-len
	t.strictEqual( actual, 2, 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having non-zero offsets', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	fromIndex = new GenericTensor0D( 0 );

	x = [
		0.0,
		1.0,  // 0
		2.0,
		2.0,  // 1
		4.0,
		3.0,  // 2
		6.0,
		4.0   // 3
	];
	y = [
		9.0,
		1.0,  // 0
		9.0,
		0.0,  // 1
		9.0,
		3.0,  // 2
		9.0,
		0.0   // 3
	];

	actual = gfirstIndexNotEqual( [ vector( x, 4, 2, 1 ), vector( y, 4, 2, 1 ), fromIndex ] ); // eslint-disable-line max-len
	t.strictEqual( actual, 1, 'returns expected value' );

	t.end();
});

tape( 'the function considers NaN values as distinct', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ NaN, NaN, NaN ], 3, 1, 0 );
	y = vector( [ NaN, NaN, NaN ], 3, 1, 0 );

	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 0, 'returns expected value' );

	x = vector( [ 1.0, NaN, 3.0 ], 3, 1, 0 );
	y = vector( [ 1.0, NaN, 3.0 ], 3, 1, 0 );

	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 1, 'returns expected value' );

	t.end();
});

tape( 'the function considers -0 and +0 as the same', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ -0.0, 0.0, -0.0 ], 3, 1, 0 );
	y = vector( [ 0.0, -0.0, 0.0 ], 3, 1, 0 );

	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	x = vector( [ -0.0, 0.0, 3.0 ], 3, 1, 0 );
	y = vector( [ 0.0, -0.0, 0.0 ], 3, 1, 0 );

	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 2, 'returns expected value' );

	t.end();
});

tape( 'the function supports a nonnegative starting search index', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	x = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );
	y = vector( [ 0.0, 0.0, 3.0, 0.0, 5.0, 0.0 ], 6, 1, 0 );

	fromIndex = new GenericTensor0D( 0 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 0, 'returns expected value' );

	fromIndex = new GenericTensor0D( 1 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 1, 'returns expected value' );

	fromIndex = new GenericTensor0D( 2 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 3, 'returns expected value' );

	fromIndex = new GenericTensor0D( 4 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 5, 'returns expected value' );

	t.end();
});

tape( 'the function supports a negative starting search index', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	x = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );
	y = vector( [ 0.0, 0.0, 3.0, 0.0, 5.0, 0.0 ], 6, 1, 0 );

	fromIndex = new GenericTensor0D( -1 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 5, 'returns expected value' );

	fromIndex = new GenericTensor0D( -2 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 5, 'returns expected value' );

	fromIndex = new GenericTensor0D( -3 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 3, 'returns expected value' );

	fromIndex = new GenericTensor0D( -7 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, 0, 'returns expected value' );

	t.end();
});

tape( 'the function supports a starting search index when provided one-dimensional ndarrays having non-unit strides', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	fromIndex = new GenericTensor0D( 1 );

	x = [
		1.0,  // 0
		2.0,
		3.0,  // 1
		4.0,
		5.0,  // 2
		6.0,
		7.0,  // 3
		8.0
	];
	y = [
		0.0,  // 0
		9.0,
		3.0,  // 1
		9.0,
		0.0,  // 2
		9.0,
		7.0,  // 3
		9.0
	];

	actual = gfirstIndexNotEqual( [ vector( x, 4, 2, 0 ), vector( y, 4, 2, 0 ), fromIndex ] ); // eslint-disable-line max-len
	t.strictEqual( actual, 2, 'returns expected value' );

	t.end();
});

tape( 'the function returns `-1` if provided a starting search index which is greater than or equal to number of elements in the input ndarray', function test( t ) {
	var fromIndex;
	var actual;
	var x;
	var y;

	x = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0 ], 6, 1, 0 );
	y = vector( [ 0.0, 0.0, 0.0, 0.0, 0.0, 0.0 ], 6, 1, 0 );

	fromIndex = new GenericTensor0D( 6 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	fromIndex = new GenericTensor0D( 7 );
	actual = gfirstIndexNotEqual( [ x, y, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	t.end();
});
