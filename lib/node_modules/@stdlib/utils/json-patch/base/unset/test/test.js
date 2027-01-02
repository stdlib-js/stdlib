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
var hasOwnProp = require( '@stdlib/assert/has-own-property' );
var unset = require( './../lib' );


// VARIABLES //

var opts = {
	'skip': ( typeof Object.freeze !== 'function' ) // WARNING: this is a proxy for checking for strict ES5 support
};


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof unset, 'function', 'main export is a function' );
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
			unset( value, [ 'a' ] );
		};
	}
});

tape( 'the function throws an error if provided an empty tokens array (cannot unset root)', function test( t ) {
	var doc;

	doc = {
		'a': 1
	};
	t.throws( badValue, Error, 'throws an error when provided empty tokens' );
	t.end();

	function badValue() {
		unset( doc, [] );
	}
});

tape( 'the function immutably removes a value at a shallow path', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': 1,
		'b': 2
	};
	expected = {
		'b': 2
	};

	out = unset( doc, [ 'a' ] );
	t.deepEqual( out, expected, 'returns expected value' );
	t.strictEqual( hasOwnProp( out, 'a' ), false, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function immutably removes a value at a deep path', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': {
			'b': {
				'c': 1,
				'd': 2
			}
		}
	};
	expected = {
		'a': {
			'b': {
				'd': 2
			}
		}
	};

	out = unset( doc, [ 'a', 'b', 'c' ] );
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
			'b': {
				'c': 1
			}
		},
		'd': {
			'e': 2
		}
	};
	out = unset( doc, [ 'a', 'b', 'c' ] );

	t.strictEqual( out.d, doc.d, 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value' );

	t.end();
});

tape( 'the function removes an element from an array', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = [ 1, 2, 3 ];
	expected = [ 1, 3 ];

	out = unset( doc, [ '1' ] );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function removes elements in nested arrays and objects', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': [
			{
				'b': 1
			},
			{
				'b': 2
			}
		]
	};
	expected = {
		'a': [
			{
				'b': 2
			}
		]
	};

	out = unset( doc, [ 'a', '0' ] );
	t.deepEqual( out, expected, 'returns expected value' );
	t.strictEqual( out.a[ 0 ], doc.a[ 1 ], 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value' );

	t.end();
});

tape( 'the function handles nonexistent properties and out-of-bounds array indices', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': 1
	};
	expected = {
		'a': 1
	};

	out = unset( doc, [ 'b' ] );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	doc = [ 1, 2, 3 ];
	expected = [ 1, 2, 3 ];

	out = unset( doc, [ '5' ] );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	out = unset( doc, [ '-' ] );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function does not mutate the original document', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': {
			'b': 1,
			'c': 2
		}
	};
	out = unset( doc, [ 'a', 'b' ] );

	t.strictEqual( doc.a.b, 1, 'returns expected value' );
	t.strictEqual( hasOwnProp( out.a, 'b' ), false, 'returns expected value' );
	t.strictEqual( out.a.c, 2, 'returns expected value' );

	t.end();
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
			unset( v, [ 'a', 'b' ] );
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
			unset( doc, tokens );
		};
	}
});

tape( 'the function removes values at array boundaries and uses structural sharing across nested arrays', function test( t ) {
	var expected;
	var tokens;
	var docs;
	var doc;
	var out;
	var i;

	doc = [
		[ 1, 2 ],
		[ 3 ],
		[ 4 ]
	];
	expected = [
		[ 2 ],
		[ 3 ],
		[ 4 ]
	];

	out = unset( doc, [ '0', '0' ] );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );
	t.notEqual( out[ 0 ], doc[ 0 ], 'returns expected value' );
	t.strictEqual( out[ 1 ], doc[ 1 ], 'returns expected value' );
	t.strictEqual( out[ 2 ], doc[ 2 ], 'returns expected value' );

	docs = [
		[ 1, 2, 3 ],
		[ 1, 2, 3 ],
		[ 1, 2, 3 ],
		[ 1, 2, 3 ],
		[ 99 ],
		[],
		[]
	];
	tokens = [ '0', '2', '3', '-', '0', '0', '-' ];
	expected = [
		[ 2, 3 ],
		[ 1, 2 ],
		[ 1, 2, 3 ],
		[ 1, 2, 3 ],
		[],
		[],
		[]
	];
	for ( i = 0; i < docs.length; i++ ) {
		out = unset( docs[ i ], [ tokens[ i ] ] );
		t.deepEqual( out, expected[ i ], 'returns expected value' );
		t.notEqual( out, docs[ i ], 'returns expected value' );
	}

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
		'a': [ 1, 3 ],
		'b': {
			'c': 4
		}
	};
	out = unset( doc, [ 'a', '1' ] );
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
	expected = [ 1, 3 ];
	for ( i = 0; i < values.length; i++ ) {
		out = unset( values[ i ], [ '1' ] );
		t.deepEqual( out, expected, 'returns expected value' );
		t.strictEqual( Object.isExtensible( out ), true, 'returns expected value' ); // TODO: replace with `assert/is-extensible-object` once added
		t.deepEqual( values[ i ], [ 1, 2, 3 ], 'returns expected value' );
	}
	t.end();
});
