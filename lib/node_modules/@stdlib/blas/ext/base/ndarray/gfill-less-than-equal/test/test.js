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
var isSameArray = require( '@stdlib/assert/is-same-array' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var ndarray = require( '@stdlib/ndarray/base/ctor' );
var gfillLessThanEqual = require( './../lib' );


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
	t.strictEqual( typeof gfillLessThanEqual, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function has an arity of 1', function test( t ) {
	t.strictEqual( gfillLessThanEqual.length, 1, 'has expected arity' );
	t.end();
});

tape( 'the function replaces elements less than or equal to a provided search element', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [ 0.0, 0.0, 1.0, 0.0, 4.0, -6.0 ];
	x = vector( xbuf, 6, 1, 0 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 6 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [ 5.0, 5.0, 1.0, 5.0, 4.0, 5.0 ];
	t.deepEqual( xbuf, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports an input ndarray having a non-unit stride', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [ 0.0, -2.0, 3.0, 0.0, 0.0, -6.0 ];
	x = vector( xbuf, 3, 2, 0 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 3 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [ 5.0, -2.0, 3.0, 0.0, 5.0, -6.0 ];
	t.deepEqual( xbuf, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports an input ndarray having a negative stride', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [ 0.0, -2.0, 3.0, 0.0, 4.0 ];
	x = vector( xbuf, 5, -1, 4 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 5 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [ 5.0, 5.0, 3.0, 5.0, 4.0 ];
	t.deepEqual( xbuf, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports an input ndarray having a non-zero offset', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [ 0.0, -2.0, 0.0, 3.0, -4.0, 0.0 ];
	x = vector( xbuf, 3, 1, 2 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 3 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [ 0.0, -2.0, 5.0, 3.0, 5.0, 0.0 ];
	t.deepEqual( xbuf, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports specifying start and end indices', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [ 0.0, 0.0, 1.0, 0.0, -2.0, 0.0 ];
	x = vector( xbuf, 6, 1, 0 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( 1 );
	end = new GenericTensor0D( 5 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [ 0.0, 5.0, 1.0, 5.0, 5.0, 0.0 ];
	t.deepEqual( xbuf, expected, 'returns expected value' );

	t.end();
});

tape( 'the function supports specifying negative start and end indices', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [ 0.0, 0.0, 1.0, 0.0, -2.0, 0.0 ];
	x = vector( xbuf, 6, 1, 0 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( -4 );
	end = new GenericTensor0D( -1 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [ 0.0, 0.0, 1.0, 5.0, 5.0, 0.0 ];
	t.deepEqual( xbuf, expected, 'returns expected value' );

	t.end();
});

tape( 'the function returns the input ndarray unchanged when `start >= end`', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [ 0.0, 0.0, 1.0, 0.0 ];
	x = vector( xbuf, 4, 1, 0 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( 3 );
	end = new GenericTensor0D( 1 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [ 0.0, 0.0, 1.0, 0.0 ];
	t.deepEqual( xbuf, expected, 'returns expected value' );

	t.end();
});

tape( 'the function ignores `NaN` values', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [ NaN, 0.0, NaN, -1.0, 2.0 ];
	x = vector( xbuf, 5, 1, 0 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 5 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [ NaN, 5.0, NaN, 5.0, 2.0 ];
	t.strictEqual( isSameArray( xbuf, expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function returns the input ndarray unchanged when the input ndarray is empty', function test( t ) {
	var searchElement;
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = [];
	x = vector( xbuf, 0, 1, 0 );
	searchElement = new GenericTensor0D( 0.0 );
	alpha = new GenericTensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 0 );

	actual = gfillLessThanEqual( [ x, searchElement, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = [];
	t.deepEqual( xbuf, expected, 'returns expected value' );

	t.end();
});
