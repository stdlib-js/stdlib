/**
* @license Apache-2.0
*
* Copyright (c) 2023 The Stdlib Authors.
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
var Float64Array = require( '@stdlib/array/float64' );
var isnan = require( '@stdlib/math/base/assert/is-nan' );
var isAlmostSameValue = require( '@stdlib/assert/is-almost-same-value' );
var drotg = require( './../lib/ndarray.js' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof drotg, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function has an arity of 8', function test( t ) {
	t.strictEqual( drotg.length, 8, 'returns expected value' );
	t.end();
});

tape( 'the function computes a Givens plane rotation', function test( t ) {
	var expected;
	var values;
	var A;
	var B;
	var C;
	var S;
	var e;
	var i;

	expected = [
		[ 0.5, 1.0/0.6, 0.6, 0.8 ],
		[ 0.5, 0.6, 0.8, 0.6 ],
		[ 0.5, -1.0/0.6, -0.6, 0.8 ],
		[ -0.5, -0.6, 0.8, -0.6 ],
		[ -0.5, 1.0/0.6, 0.6, 0.8 ],
		[ 0.0, 0.0, 1.0, 0.0 ],
		[ 1.0, 1.0, 0.0, 1.0 ],
		[ 1.0, 0.0, 1.0, 0.0 ]
	];
	values = [
		[ 0.3, 0.4 ],
		[ 0.4, 0.3 ],
		[ -0.3, 0.4 ],
		[ -0.4, 0.3 ],
		[ -0.3, -0.4 ],
		[ 0.0, 0.0 ],
		[ 0.0, 1.0 ],
		[ 1.0, 0.0 ]
	];

	for ( i = 0; i < values.length; i++ ) {
		e = new Float64Array( expected[ i ] );
		A = new Float64Array( [ values[ i ][ 0 ] ] );
		B = new Float64Array( [ values[ i ][ 1 ] ] );
		C = new Float64Array( 1 );
		S = new Float64Array( 1 );
		drotg( A, 0, B, 0, C, 0, S, 0 );
		t.strictEqual( isAlmostSameValue( A[ 0 ], e[ 0 ], 2 ), true, 'returns expected value' );
		t.strictEqual( isAlmostSameValue( B[ 0 ], e[ 1 ], 2 ), true, 'returns expected value' );
		t.strictEqual( isAlmostSameValue( C[ 0 ], e[ 2 ], 2 ), true, 'returns expected value' );
		t.strictEqual( isAlmostSameValue( S[ 0 ], e[ 3 ], 2 ), true, 'returns expected value' );
	}
	t.end();
});

tape( 'the function sets all outputs to NaN if provided a rotational elimination parameter equal to NaN', function test( t ) {
	var values;
	var A;
	var B;
	var C;
	var S;
	var i;

	values = [
		[ NaN, 1.0 ],
		[ 1.0, NaN ],
		[ NaN, NaN ]
	];
	for ( i = 0; i < values.length; i++ ) {
		A = new Float64Array( [ values[ i ][ 0 ] ] );
		B = new Float64Array( [ values[ i ][ 1 ] ] );
		C = new Float64Array( 1 );
		S = new Float64Array( 1 );
		drotg( A, 0, B, 0, C, 0, S, 0 );
		t.strictEqual( isnan( A[ 0 ] ), true, 'returns expected value' );
		t.strictEqual( isnan( B[ 0 ] ), true, 'returns expected value' );
		t.strictEqual( isnan( C[ 0 ] ), true, 'returns expected value' );
		t.strictEqual( isnan( S[ 0 ] ), true, 'returns expected value' );
	}
	t.end();
});

tape( 'the function supports array offsets', function test( t ) {
	var A;
	var B;
	var C;
	var S;

	A = new Float64Array( [ 9.0, 0.3 ] );
	B = new Float64Array( [ 9.0, 9.0, 0.4 ] );
	C = new Float64Array( [ 9.0, 9.0, 9.0, 0.0 ] );
	S = new Float64Array( [ 0.0, 9.0 ] );

	drotg( A, 1, B, 2, C, 3, S, 0 );

	t.strictEqual( isAlmostSameValue( A[ 1 ], 0.5, 2 ), true, 'returns expected value' );
	t.strictEqual( isAlmostSameValue( B[ 2 ], 1.0/0.6, 2 ), true, 'returns expected value' );
	t.strictEqual( isAlmostSameValue( C[ 3 ], 0.6, 2 ), true, 'returns expected value' );
	t.strictEqual( isAlmostSameValue( S[ 0 ], 0.8, 2 ), true, 'returns expected value' );

	// Elements outside the specified offsets are left unchanged...
	t.strictEqual( A[ 0 ], 9.0, 'returns expected value' );
	t.strictEqual( B[ 0 ], 9.0, 'returns expected value' );
	t.strictEqual( B[ 1 ], 9.0, 'returns expected value' );
	t.strictEqual( C[ 0 ], 9.0, 'returns expected value' );
	t.strictEqual( C[ 1 ], 9.0, 'returns expected value' );
	t.strictEqual( C[ 2 ], 9.0, 'returns expected value' );
	t.strictEqual( S[ 1 ], 9.0, 'returns expected value' );
	t.end();
});

tape( 'the function supports the same array for multiple outputs', function test( t ) {
	var out;

	out = new Float64Array( [ 0.3, 0.4, 0.0, 0.0 ] );

	drotg( out, 0, out, 1, out, 2, out, 3 );

	t.strictEqual( isAlmostSameValue( out[ 0 ], 0.5, 2 ), true, 'returns expected value' );
	t.strictEqual( isAlmostSameValue( out[ 1 ], 1.0/0.6, 2 ), true, 'returns expected value' );
	t.strictEqual( isAlmostSameValue( out[ 2 ], 0.6, 2 ), true, 'returns expected value' );
	t.strictEqual( isAlmostSameValue( out[ 3 ], 0.8, 2 ), true, 'returns expected value' );
	t.end();
});
