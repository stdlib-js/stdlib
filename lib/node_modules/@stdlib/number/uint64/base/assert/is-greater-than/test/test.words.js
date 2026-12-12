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
var UINT32_MAX = require( '@stdlib/constants/uint32/max' );
var isGreaterThan = require( './../lib/words.js' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof isGreaterThan, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function tests whether a 64-bit unsigned integer is greater than another 64-bit unsigned integer', function test( t ) {
	var v;

	v = isGreaterThan( 1, 2, 1, 2 );
	t.strictEqual( v, false, 'returns expected value' );

	v = isGreaterThan( 1, 3, 1, 2 );
	t.strictEqual( v, true, 'returns expected value' );

	v = isGreaterThan( 1, 2, 1, 3 );
	t.strictEqual( v, false, 'returns expected value' );

	v = isGreaterThan( 2, 0, 1, UINT32_MAX );
	t.strictEqual( v, true, 'returns expected value' );

	v = isGreaterThan( 1, UINT32_MAX, 2, 0 );
	t.strictEqual( v, false, 'returns expected value' );

	v = isGreaterThan( UINT32_MAX, UINT32_MAX, UINT32_MAX, UINT32_MAX );
	t.strictEqual( v, false, 'returns expected value' );

	v = isGreaterThan( UINT32_MAX, UINT32_MAX, UINT32_MAX, UINT32_MAX - 1 );
	t.strictEqual( v, true, 'returns expected value' );

	v = isGreaterThan( UINT32_MAX, UINT32_MAX - 1, UINT32_MAX, UINT32_MAX );
	t.strictEqual( v, false, 'returns expected value' );

	t.end();
});
