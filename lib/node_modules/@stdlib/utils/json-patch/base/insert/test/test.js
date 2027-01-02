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
var insert = require( './../lib' );


// VARIABLES //

var opts = {
	'skip': ( typeof Object.freeze !== 'function' ) // WARNING: this is a proxy for checking for strict ES5 support
};


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof insert, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function throws a type error if the first argument is not a plain object or array', function test( t ) {
	var values;
	var i;

	values = [
		'abc',
		5,
		NaN,
		true,
		null,
		void 0,
		function noop() {}
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), TypeError, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			insert( value, [ '0' ], 99 );
		};
	}
});

tape( 'the function throws a type error if the target container is not an array', function test( t ) {
	var doc;

	doc = {
		'a': {
			'b': 1
		}
	};
	t.throws( badValue, TypeError, 'throws a type error when target is an object' );
	t.end();

	function badValue() {
		insert( doc, [ 'a', 'b' ], 99 );
	}
});

tape( 'the function throws an error if provided an empty tokens array (cannot insert at root)', function test( t ) {
	var doc;

	doc = [ 1, 2 ];
	t.throws( badValue, Error, 'throws an error when provided empty tokens' );
	t.end();

	function badValue() {
		insert( doc, [], 99 );
	}
});

tape( 'the function immutably inserts a value at the beginning of an array', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = [ 1, 2, 3 ];
	expected = [ 99, 1, 2, 3 ];

	out = insert( doc, [ '0' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function immutably inserts a value into the middle of an array', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = [ 1, 2, 3 ];
	expected = [ 1, 99, 2, 3 ];

	out = insert( doc, [ '1' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function immutably appends a value to an array when provided the `-` token', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = [ 1, 2, 3 ];
	expected = [ 1, 2, 3, 99 ];

	out = insert( doc, [ '-' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function immutably inserts a value into a nested array', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': {
			'b': [ 1, 2, 3 ]
		}
	};
	expected = {
		'a': {
			'b': [ 1, 99, 2, 3 ]
		}
	};

	out = insert( doc, [ 'a', 'b', '1' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value' );
	t.notEqual( out.a.b, doc.a.b, 'returns expected value' );

	t.end();
});

tape( 'the function uses structural sharing for unchanged subtrees', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': {
			'b': [ 1, 2, 3 ]
		},
		'c': {
			'd': 42
		}
	};
	out = insert( doc, [ 'a', 'b', '1' ], 99 );

	t.strictEqual( out.c, doc.c, 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value' );

	t.end();
});

tape( 'the function does not mutate the original document', function test( t ) {
	var doc;
	var out;

	doc = [ 1, 2, 3 ];
	out = insert( doc, [ '1' ], 99 );

	t.deepEqual( doc, [ 1, 2, 3 ], 'returns expected value' );
	t.deepEqual( out, [ 1, 99, 2, 3 ], 'returns expected value' );

	t.end();
});

tape( 'the function throws a range error if an array index is greater than array length', function test( t ) {
	var values;
	var doc;
	var obj;
	var i;

	doc = [ 1, 2, 3 ];
	values = [
		'4',
		'10',
		'4294967296',
		'999999999999999999999'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( doc, [ values[ i ] ] ), RangeError, 'throws when provided ' + values[ i ] );
	}

	obj = {
		'a': [ 1, 2 ]
	};
	t.throws( badValue( obj, [ 'a', '3' ] ), RangeError, 'throws when provided a/3' );
	t.end();

	function badValue( target, tokens ) {
		return function badValue() {
			insert( target, tokens, 99 );
		};
	}
});

tape( 'the function throws a type error if an intermediate path segment references a non-traversable value', function test( t ) {
	var values;
	var i;

	values = [
		'',
		42,
		true,
		null,
		void 0
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), TypeError, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			var v = {
				'a': value
			};
			insert( v, [ 'a', '0' ], 99 );
		};
	}
});

tape( 'the function throws an error if an array index token is invalid', function test( t ) {
	var values;
	var doc;
	var i;

	doc = [
		[ 1 ],
		2,
		3
	];
	values = [
		[ '01' ],
		[ 'foo' ],
		[ '-1' ],
		[ '1.5' ],
		[ '' ],
		[ '01', '0' ],
		[ 'foo', '0' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ].join( '/' ) );
	}
	t.end();

	function badValue( tokens ) {
		return function badValue() {
			insert( doc, tokens, 99 );
		};
	}
});

tape( 'the function preserves structural sharing across nested arrays', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = [
		[ 1, 2 ],
		[ 3, 4 ]
	];
	expected = [
		[ 1, 99, 2 ],
		[ 3, 4 ]
	];
	out = insert( doc, [ '0', '1' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );
	t.notEqual( out[ 0 ], doc[ 0 ], 'returns expected value' );
	t.strictEqual( out[ 1 ], doc[ 1 ], 'returns expected value' );

	t.end();
});

tape( 'the function supports frozen documents', opts, function test( t ) {
	var expected;
	var doc;
	var out;

	doc = Object.freeze({ // TODO: replace with `object/freeze` once added
		'a': Object.freeze( [ 1, 2, 3 ] ),
		'b': Object.freeze({
			'c': 4
		})
	});
	expected = {
		'a': [ 1, 99, 2, 3 ],
		'b': {
			'c': 4
		}
	};
	out = insert( doc, [ 'a', '1' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.strictEqual( Object.isFrozen( out ), false, 'returns expected value' ); // TODO: replace with `assert/is-frozen-object` once added
	t.strictEqual( Object.isFrozen( out.a ), false, 'returns expected value' );
	t.strictEqual( out.b, doc.b, 'returns expected value' );
	t.deepEqual( doc.a, [ 1, 2, 3 ], 'returns expected value' );

	t.end();
});

tape( 'the function supports sealed and non-extensible documents', opts, function test( t ) {
	var expected;
	var values;
	var out;
	var i;

	values = [
		Object.seal( [ 1, 2, 3 ] ), // TODO: replace with `object/seal` once added
		Object.preventExtensions( [ 1, 2, 3 ] ) // TODO: replace with `object/prevent-extensions` once added
	];
	expected = [ 1, 99, 2, 3 ];
	for ( i = 0; i < values.length; i++ ) {
		out = insert( values[ i ], [ '1' ], 99 );
		t.deepEqual( out, expected, 'returns expected value' );
		t.strictEqual( Object.isExtensible( out ), true, 'returns expected value' ); // TODO: replace with `assert/is-extensible-object` once added
		t.deepEqual( values[ i ], [ 1, 2, 3 ], 'returns expected value' );
	}
	t.end();
});
