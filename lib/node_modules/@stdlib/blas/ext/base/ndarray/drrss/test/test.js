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
var sqrt = require( '@stdlib/math/base/special/sqrt' );
var Float64Array = require( '@stdlib/array/float64' );
var isAlmostSameValue = require( '@stdlib/assert/is-almost-same-value' );
var ndarray = require( '@stdlib/ndarray/base/ctor' );
var drrss = require( './../lib' );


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
	t.strictEqual( typeof drrss, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function has an arity of 1', function test( t ) {
	t.strictEqual( drrss.length, 1, 'has expected arity' );
	t.end();
});

tape( 'the function calculates the square root of the residual sum of squares of two one-dimensional ndarrays', function test( t ) {
	var xbuf;
	var ybuf;
	var x;
	var y;
	var z;

	xbuf = new Float64Array( [ 1.0, -2.0, -4.0, 5.0, 0.0, 3.0 ] );
	ybuf = new Float64Array( [ 5.0, 12.0, -8.0, 15.0, 9.0, 0.0 ] );
	x = vector( xbuf, 6, 1, 0 );
	y = vector( ybuf, 6, 1, 0 );

	z = drrss( [ x, y ] );
	t.strictEqual( z, sqrt( 418.0 ), 'returns expected value' );

	xbuf = new Float64Array( [ -4.0 ] );
	ybuf = new Float64Array( [ 10.0 ] );
	x = vector( xbuf, 1, 1, 0 );
	y = vector( ybuf, 1, 1, 0 );

	z = drrss( [ x, y ] );
	t.strictEqual( z, 14.0, 'returns expected value' );

	xbuf = new Float64Array( [ 1.0e150, 1.0e150, 1.0e150, 1.0e150 ] );
	ybuf = new Float64Array( [ -1.0e150, 1.0e150, -1.0e150, -1.0e150 ] );
	x = vector( xbuf, 4, 1, 0 );
	y = vector( ybuf, 4, 1, 0 );

	z = drrss( [ x, y ] );
	t.strictEqual( z, 3.464101615137754e+150, 'returns expected value' );

	xbuf = new Float64Array( [ 1.0e-155, 1.0e-155, 1.0e-155, 1.0e-155 ] );
	ybuf = new Float64Array( [ -1.0e-155, -1.0e-155, -1.0e-155, -1.0e-155 ] );
	x = vector( xbuf, 4, 1, 0 );
	y = vector( ybuf, 4, 1, 0 );

	z = drrss( [ x, y ] );
	t.strictEqual( z, 4.0e-155, 'returns expected value' );

	xbuf = new Float64Array( [ 1.0e150, 1.0e50, 1.0e150, 1.0e50 ] );
	ybuf = new Float64Array( [ -1.0e150, -1.0e50, -1.0e150, -1.0e50 ] );
	x = vector( xbuf, 4, 1, 0 );
	y = vector( ybuf, 4, 1, 0 );

	z = drrss( [ x, y ] );
	t.strictEqual( isAlmostSameValue( z, 2.82842712474619e+150, 0 ), true, 'returns expected value' );

	xbuf = new Float64Array( [ 1.0e-155, 1.0e50, 1.0e-155, 1.0e50 ] );
	ybuf = new Float64Array( [ -1.0e-155, -1.0e50, -1.0e-155, -1.0e50 ] );
	x = vector( xbuf, 4, 1, 0 );
	y = vector( ybuf, 4, 1, 0 );

	z = drrss( [ x, y ] );
	t.strictEqual( isAlmostSameValue( z, 2.8284271247461905e+50, 0 ), true, 'returns expected value' );

	xbuf = new Float64Array( [ 1.4e-154, 1.5e-154, 1.4e-154, 0.0 ] );
	ybuf = new Float64Array( [ -1.4e-154, -1.5e-154, -1.4e-154, 0.0 ] );
	x = vector( xbuf, 4, 1, 0 );
	y = vector( ybuf, 4, 1, 0 );

	z = drrss( [ x, y ] );
	t.strictEqual( isAlmostSameValue( z, 4.967896939349689e-154, 0 ), true, 'returns expected value' );

	t.end();
});

tape( 'if provided empty ndarrays, the function returns `0.0`', function test( t ) {
	var xbuf;
	var ybuf;
	var x;
	var y;
	var z;

	xbuf = new Float64Array( [] );
	ybuf = new Float64Array( [] );
	x = vector( xbuf, 0, 1, 0 );
	y = vector( ybuf, 0, 1, 0 );

	z = drrss( [ x, y ] );
	t.strictEqual( z, 0.0, 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having non-unit strides', function test( t ) {
	var xbuf;
	var ybuf;
	var x;
	var y;
	var z;

	xbuf = new Float64Array([
		1.0,  // 0
		2.0,
		2.0,  // 1
		-7.0,
		-2.0, // 2
		3.0,
		4.0,  // 3
		2.0
	]);
	ybuf = new Float64Array([
		8.0,  // 0
		-2.0,
		3.0,  // 1
		-2.0,
		7.0,  // 2
		-2.0,
		0.0,  // 3
		-1.0
	]);
	x = vector( xbuf, 4, 2, 0 );
	y = vector( ybuf, 4, 2, 0 );

	z = drrss( [ x, y ] );

	// sqrt( 49+1+81+16 ) = sqrt( 147 )
	t.strictEqual( z, 12.12435565298214, 'returns expected value' );
	t.end();
});

tape( 'the function supports one-dimensional ndarrays having negative strides', function test( t ) {
	var xbuf;
	var ybuf;
	var x;
	var y;
	var z;

	xbuf = new Float64Array([
		1.0,  // 3
		2.0,
		2.0,  // 2
		-7.0,
		-2.0, // 1
		3.0,
		4.0,  // 0
		2.0
	]);
	ybuf = new Float64Array([
		8.0,  // 3
		-2.0,
		3.0,  // 2
		-2.0,
		7.0,  // 1
		-2.0,
		0.0,  // 0
		-1.0
	]);
	x = vector( xbuf, 4, -2, xbuf.length-2 );
	y = vector( ybuf, 4, -2, ybuf.length-2 );

	z = drrss( [ x, y ] );

	// sqrt( 49+1+81+16 ) = sqrt( 147 )
	t.strictEqual( z, 12.12435565298214, 'returns expected value' );
	t.end();
});

tape( 'the function supports one-dimensional ndarrays having non-zero offsets', function test( t ) {
	var xbuf;
	var ybuf;
	var x;
	var y;
	var z;

	xbuf = new Float64Array([
		2.0,
		1.0,  // 0
		2.0,
		-2.0, // 1
		-2.0,
		2.0,  // 2
		3.0,
		4.0,  // 3
		6.0
	]);
	ybuf = new Float64Array([
		8.0,
		-2.0, // 0
		3.0,
		-2.0, // 1
		7.0,
		-2.0, // 2
		0.0,
		-1.0, // 3
		4.0
	]);
	x = vector( xbuf, 4, 2, 1 );
	y = vector( ybuf, 4, 2, 1 );

	z = drrss( [ x, y ] );

	// sqrt( 9+0+16+25 ) = sqrt( 50 )
	t.strictEqual( z, 7.0710678118654755, 'returns expected value' );
	t.end();
});
