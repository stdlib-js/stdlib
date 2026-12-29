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
var gconjoin = require( './../lib' );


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
	t.strictEqual( typeof gconjoin, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function returns a string created by joining one-dimensional ndarray elements into a human-readable list using a conjunction', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, 2, 3, 4 ], 4, 1, 0 );
	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( '' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1, 2, 3, and 4', 'returns expected value' );

	conjunction = new GenericTensor0D( 'or' );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1, 2, 3, or 4', 'returns expected value' );

	t.end();
});

tape( 'the function supports specifying whether to include an Oxford comma', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, 2, 3, 4 ], 4, 1, 0 );
	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( '' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1, 2, 3, and 4', 'returns expected value' );

	oxfordComma = new GenericTensor0D( false );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1, 2, 3 and 4', 'returns expected value' );

	t.end();
});

tape( 'the function supports prepending a prefix and appending a suffix', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, 2, 3 ], 3, 1, 0 );
	prefix = new GenericTensor0D( '(' );
	suffix = new GenericTensor0D( '' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '(1, 2, and 3', 'returns expected value' );

	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( ')' );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1, 2, and 3)', 'returns expected value' );

	prefix = new GenericTensor0D( '(' );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '(1, 2, and 3)', 'returns expected value' );

	t.end();
});

tape( 'the function does not include a conjunction if provided an empty conjunction string', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, 2, 3, 4 ], 4, 1, 0 );
	prefix = new GenericTensor0D( '[ ' );
	suffix = new GenericTensor0D( ' ]' );
	conjunction = new GenericTensor0D( '' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '[ 1, 2, 3, 4 ]', 'returns expected value' );

	t.end();
});

tape( 'the function ignores the Oxford comma option if provided an ndarray containing two elements', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, 2 ], 2, 1, 0 );
	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( '' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1 and 2', 'returns expected value' );

	oxfordComma = new GenericTensor0D( false );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1 and 2', 'returns expected value' );

	t.end();
});

tape( 'the function ignores the conjunction if provided an ndarray containing a single element', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1 ], 1, 1, 0 );
	prefix = new GenericTensor0D( '<' );
	suffix = new GenericTensor0D( '>' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '<1>', 'returns expected value' );

	t.end();
});

tape( 'the function returns the prefix followed by the suffix if provided an empty ndarray', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [], 0, 1, 0 );
	prefix = new GenericTensor0D( 'a' );
	suffix = new GenericTensor0D( 'b' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, 'ab', 'returns expected value' );

	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( '' );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '', 'returns expected value' );

	t.end();
});

tape( 'the function serializes `null` and `undefined` elements as empty strings', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, null, 3, void 0, 5 ], 5, 1, 0 );
	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( '' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1, , 3, , and 5', 'returns expected value' );

	x = vector( [ 1, 2, null ], 3, 1, 0 );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1, 2, and ', 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having non-unit strides', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, 2, 3, 4, 5, 6 ], 3, 2, 0 );
	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( '' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '1, 3, and 5', 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having negative strides', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, 2, 3, 4, 5, 6 ], 3, -2, 5 );
	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( '' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '6, 4, and 2', 'returns expected value' );

	t.end();
});

tape( 'the function supports one-dimensional ndarrays having non-zero offsets', function test( t ) {
	var conjunction;
	var oxfordComma;
	var actual;
	var prefix;
	var suffix;
	var x;

	x = vector( [ 1, 2, 3, 4, 5, 6 ], 3, 1, 3 );
	prefix = new GenericTensor0D( '' );
	suffix = new GenericTensor0D( '' );
	conjunction = new GenericTensor0D( 'and' );
	oxfordComma = new GenericTensor0D( true );

	actual = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
	t.strictEqual( actual, '4, 5, and 6', 'returns expected value' );

	t.end();
});
