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
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var ndarray = require( '@stdlib/ndarray/base/ctor' );
var gindexOfSameValue = require( './../lib' );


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
	t.strictEqual( typeof gindexOfSameValue, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function returns the first index of an element in a one-dimensional ndarray which has the same value as a provided search element', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 1.0, 1.0, 2.0, 2.0, 3.0, 3.0 ], 6, 1, 0 );

	searchElement = new GenericTensor0D( 1.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 0, 'returns expected value' );

	searchElement = new GenericTensor0D( 2.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 2, 'returns expected value' );

	searchElement = new GenericTensor0D( 3.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 4, 'returns expected value' );

	t.end();
});

tape( 'the function returns `-1` if unable to find a provided search element', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 1.0, 1.0, 2.0, 2.0, 3.0, 3.0 ], 6, 1, 0 );
	searchElement = new GenericTensor0D( 4.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	t.end();
});

tape( 'the function returns the first index when searching for `NaN`', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 1.0, NaN, NaN ], 3, 1, 0 );
	searchElement = new GenericTensor0D( NaN );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 1, 'returns expected value' );

	t.end();
});

tape( 'the function distinguishes between `-0` and `+0`', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 1.0, -0.0, 0.0 ], 3, 1, 0 );

	searchElement = new GenericTensor0D( -0.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 1, 'returns expected value' );

	searchElement = new GenericTensor0D( 0.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 2, 'returns expected value' );

	x = vector( [ -0.0, -0.0 ], 2, 1, 0 );
	searchElement = new GenericTensor0D( 0.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	x = vector( [ 0.0, 0.0 ], 2, 1, 0 );
	searchElement = new GenericTensor0D( -0.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having non-unit strides', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 1.0, 9.0, 2.0, 9.0, 3.0, 9.0 ], 3, 2, 0 );

	searchElement = new GenericTensor0D( 3.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 2, 'returns expected value' );

	searchElement = new GenericTensor0D( 9.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having negative strides', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 2.0, 1.0, 2.0, 2.0, 3.0, 3.0 ], 6, -1, 5 );

	searchElement = new GenericTensor0D( 2.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 2, 'returns expected value' );

	searchElement = new GenericTensor0D( 1.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 4, 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having non-zero offsets', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [ 1.0, 1.0, 2.0, 2.0, 3.0, 3.0 ], 3, 1, 3 );

	searchElement = new GenericTensor0D( 3.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 1, 'returns expected value' );

	searchElement = new GenericTensor0D( 1.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	t.end();
});

tape( 'the function returns `-1` if provided an empty one-dimensional ndarray', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	fromIndex = new GenericTensor0D( 0 );

	x = vector( [], 0, 1, 0 );
	searchElement = new GenericTensor0D( 2.0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	t.end();
});

tape( 'the function supports a nonnegative starting search index', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	x = vector( [ 1.0, 2.0, 2.0, 1.0, 2.0, 1.0 ], 6, 1, 0 );
	searchElement = new GenericTensor0D( 1.0 );

	fromIndex = new GenericTensor0D( 0 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 0, 'returns expected value' );

	fromIndex = new GenericTensor0D( 1 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 3, 'returns expected value' );

	fromIndex = new GenericTensor0D( 3 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 3, 'returns expected value' );

	fromIndex = new GenericTensor0D( 4 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 5, 'returns expected value' );

	t.end();
});

tape( 'the function supports a negative starting search index', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	x = vector( [ 1.0, 2.0, 2.0, 1.0, 2.0, 1.0 ], 6, 1, 0 );
	searchElement = new GenericTensor0D( 1.0 );

	fromIndex = new GenericTensor0D( -1 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 5, 'returns expected value' );

	fromIndex = new GenericTensor0D( -2 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 5, 'returns expected value' );

	fromIndex = new GenericTensor0D( -3 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 3, 'returns expected value' );

	fromIndex = new GenericTensor0D( -7 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 0, 'returns expected value' );

	t.end();
});

tape( 'the function supports a starting search index when provided a one-dimensional ndarray having a non-unit stride', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	x = vector( [ 1.0, 9.0, 2.0, 9.0, 1.0, 9.0 ], 3, 2, 0 );
	searchElement = new GenericTensor0D( 1.0 );

	fromIndex = new GenericTensor0D( 1 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, 2, 'returns expected value' );

	t.end();
});

tape( 'the function returns `-1` if provided a starting search index which is greater than or equal to number of elements in the input ndarray', function test( t ) {
	var searchElement;
	var fromIndex;
	var actual;
	var x;

	x = vector( [ 1.0, 1.0, 2.0, 2.0, 3.0, 3.0 ], 6, 1, 0 );
	searchElement = new GenericTensor0D( 3.0 );

	fromIndex = new GenericTensor0D( 6 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	fromIndex = new GenericTensor0D( 7 );
	actual = gindexOfSameValue( [ x, searchElement, fromIndex ] );
	t.strictEqual( actual, -1, 'returns expected value' );

	t.end();
});
