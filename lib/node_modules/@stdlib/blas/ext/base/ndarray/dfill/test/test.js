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
var isSameFloat64Array = require( '@stdlib/assert/is-same-float64array' );
var Float64Array = require( '@stdlib/array/float64' );
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var ndarray = require( '@stdlib/ndarray/base/ctor' );
var getData = require( '@stdlib/ndarray/data-buffer' );
var dfill = require( './../lib' );


// FUNCTIONS //

/**
* Returns a one-dimensional ndarray.
*
* @private
* @param {Float64Array} buffer - underlying data buffer
* @param {NonNegativeInteger} length - number of indexed elements
* @param {integer} stride - stride length
* @param {NonNegativeInteger} offset - index offset
* @returns {ndarray} one-dimensional ndarray
*/
function vector( buffer, length, stride, offset ) {
	return new ndarray( 'float64', buffer, [ length ], [ stride ], offset, 'row-major' );
}


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof dfill, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function fills elements with a specified scalar constant', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, -2.0, 3.0, -4.0, 5.0, -6.0 ] );
	x = vector( xbuf, 6, 1, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 6 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 5.0, 5.0, 5.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function supports an input ndarray having a non-unit stride', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, -2.0, 3.0, -4.0, 5.0, -6.0 ] );
	x = vector( xbuf, 3, 2, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 3 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 5.0, -2.0, 5.0, -4.0, 5.0, -6.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function supports an input ndarray having a negative stride', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, -2.0, 3.0, -4.0, 5.0, -6.0 ] );
	x = vector( xbuf, 3, -2, 4 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 3 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 5.0, -2.0, 5.0, -4.0, 5.0, -6.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function supports an input ndarray having a non-zero offset', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, -2.0, 3.0, -4.0, 5.0, -6.0 ] );
	x = vector( xbuf, 3, 1, 3 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 3 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 1.0, -2.0, 3.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function supports a nonnegative starting index', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, 2.0, 3.0, 4.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 1 );
	end = new GenericTensor0D( 4 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 1.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function supports a negative starting index', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, 2.0, 3.0, 4.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( -3 );
	end = new GenericTensor0D( 4 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 1.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function supports a nonnegative ending index', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, 2.0, 3.0, 4.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 3 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 5.0, 5.0, 5.0, 4.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function supports a negative ending index', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, 2.0, 3.0, 4.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( -1 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 5.0, 5.0, 5.0, 4.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function clamps out-of-bounds starting and ending indices', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, 2.0, 3.0, 4.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( -10 );
	end = new GenericTensor0D( 10 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 5.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'if a resolved starting index is greater than or equal to a resolved ending index, the function returns the input ndarray unchanged', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, 2.0, 3.0, 4.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	expected = new Float64Array( [ 1.0, 2.0, 3.0, 4.0 ] );

	start = new GenericTensor0D( 2 );
	end = new GenericTensor0D( 2 );
	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	start = new GenericTensor0D( 3 );
	end = new GenericTensor0D( 1 );
	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	start = new GenericTensor0D( 5 );
	end = new GenericTensor0D( 4 );
	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( -10 );
	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function supports specifying a fill range for an input ndarray having a non-unit stride', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [ 1.0, -2.0, 3.0, 4.0 ] );
	x = vector( xbuf, 2, 2, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 1 );
	end = new GenericTensor0D( 2 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [ 1.0, -2.0, 5.0, 4.0 ] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});

tape( 'the function returns the input ndarray unchanged when the input ndarray is empty', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Float64Array( [] );
	x = vector( xbuf, 0, 1, 0 );
	alpha = new Float64Tensor0D( 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 0 );

	actual = dfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Float64Array( [] );
	t.strictEqual( isSameFloat64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});
