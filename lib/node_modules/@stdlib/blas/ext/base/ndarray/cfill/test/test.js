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
var isSameComplex64Array = require( '@stdlib/assert/is-same-complex64array' );
var Complex64Array = require( '@stdlib/array/complex64' );
var Complex64Tensor0D = require( '@stdlib/ndarray/tensor0d/complex64' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var ndarray = require( '@stdlib/ndarray/base/ctor' );
var getData = require( '@stdlib/ndarray/data-buffer' );
var cfill = require( './../lib' );


// FUNCTIONS //

/**
* Returns a one-dimensional ndarray.
*
* @private
* @param {Complex64Array} buffer - underlying data buffer
* @param {NonNegativeInteger} length - number of indexed elements
* @param {integer} stride - stride length
* @param {NonNegativeInteger} offset - index offset
* @returns {ndarray} one-dimensional ndarray
*/
function vector( buffer, length, stride, offset ) {
	return new ndarray( 'complex64', buffer, [ length ], [ stride ], offset, 'row-major' );
}


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof cfill, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function fills an ndarray with a specified scalar constant', function test( t ) {
	var expected;
	var actual;
	var alpha;
	var start;
	var xbuf;
	var end;
	var x;

	xbuf = new Complex64Array( [ 1.0, 2.0, -2.0, 3.0, 4.0, -6.0, 5.0, 7.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 4 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );
	x = vector( xbuf, 2, 2, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 2 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 5.0, 5.0, 3.0, 4.0, 5.0, 5.0, 7.0, 8.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );
	x = vector( xbuf, 2, -2, 2 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 2 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 5.0, 5.0, 3.0, 4.0, 5.0, 5.0, 7.0, 8.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, -2.0, 3.0, 4.0, -6.0, 5.0, 7.0 ] );
	x = vector( xbuf, 2, 1, 2 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 2 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 1.0, 2.0, -2.0, 3.0, 5.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 1 );
	end = new GenericTensor0D( 4 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 1.0, 2.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( -3 );
	end = new GenericTensor0D( 4 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 1.0, 2.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 3 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 7.0, 8.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( -1 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 7.0, 8.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( -10 );
	end = new GenericTensor0D( 10 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0, 5.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	expected = new Complex64Array( [ 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0 ] );

	start = new GenericTensor0D( 2 );
	end = new GenericTensor0D( 2 );
	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

	start = new GenericTensor0D( 3 );
	end = new GenericTensor0D( 1 );
	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

	start = new GenericTensor0D( 5 );
	end = new GenericTensor0D( 4 );
	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( -10 );
	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [ 1.0, 2.0, -2.0, 3.0, 4.0, -6.0, 5.0, 7.0 ] );
	x = vector( xbuf, 2, 2, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 1 );
	end = new GenericTensor0D( 2 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [ 1.0, 2.0, -2.0, 3.0, 5.0, 5.0, 5.0, 7.0 ] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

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

	xbuf = new Complex64Array( [] );
	x = vector( xbuf, 0, 1, 0 );
	alpha = new Complex64Tensor0D( 5.0, 5.0 );
	start = new GenericTensor0D( 0 );
	end = new GenericTensor0D( 0 );

	actual = cfill( [ x, alpha, start, end ] );
	t.strictEqual( actual, x, 'returns expected value' );

	expected = new Complex64Array( [] );
	t.strictEqual( isSameComplex64Array( getData( actual ), expected ), true, 'returns expected value' );

	t.end();
});
