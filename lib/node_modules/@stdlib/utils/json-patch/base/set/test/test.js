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
var set = require( './../lib' );


// VARIABLES //

var opts = {
	'skip': ( typeof Object.freeze !== 'function' ) // WARNING: this is a proxy for checking for strict ES5 support
};


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof set, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function throws a type error if the first argument is not a plain object or an array when provided a non-empty tokens array', function test( t ) {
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
			set( value, [ 'a' ], 99 );
		};
	}
});

tape( 'if provided an empty tokens array (root pointer), the function returns the value directly', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': 1
	};

	out = set( doc, [], 'beep boop' );
	t.strictEqual( out, 'beep boop', 'returns expected value' );

	out = set( doc, [], 42 );
	t.strictEqual( out, 42, 'returns expected value' );

	out = set( doc, [], null );
	t.strictEqual( out, null, 'returns expected value' );

	out = set( null, [], 42 );
	t.strictEqual( out, 42, 'returns expected value' );

	t.end();
});

tape( 'the function immutably sets a value at a shallow path', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': 1,
		'b': 2
	};
	expected = {
		'a': 99,
		'b': 2
	};

	out = set( doc, [ 'a' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function immutably sets a value at a deep path', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': {
			'b': {
				'c': 1
			}
		}
	};
	expected = {
		'a': {
			'b': {
				'c': 99
			}
		}
	};

	out = set( doc, [ 'a', 'b', 'c' ], 99 );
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
	out = set( doc, [ 'a', 'b', 'c' ], 99 );

	t.strictEqual( out.d, doc.d, 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value' );

	t.end();
});

tape( 'the function sets a value in an array', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = [ 1, 2, 3 ];
	expected = [ 1, 99, 3 ];

	out = set( doc, [ '1' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function sets a value in nested arrays and objects', function test( t ) {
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
				'b': 99
			},
			{
				'b': 2
			}
		]
	};

	out = set( doc, [ 'a', '0', 'b' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.strictEqual( out.a[ 1 ], doc.a[ 1 ], 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value along the path' );

	t.end();
});

tape( 'the function throws a type error if an intermediate path segment references a non-traversable value', function test( t ) {
	var values;
	var i;

	values = [
		'',
		42,
		true,
		null
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), TypeError, 'throws when provided ' + ( typeof values[ i ] ) );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			var v = {
				'a': value
			};
			set( v, [ 'a', 'b' ], 99 );
		};
	}
});

tape( 'the function adds a new property to an object', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': 1
	};
	expected = {
		'a': 1,
		'b': 2
	};

	out = set( doc, [ 'b' ], 2 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );

	t.end();
});

tape( 'the function does not mutate the original document', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': {
			'b': 1
		}
	};
	out = set( doc, [ 'a', 'b' ], 99 );

	t.strictEqual( doc.a.b, 1, 'returns expected value' );
	t.strictEqual( out.a.b, 99, 'returns expected value' );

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
		'5',
		'4294967296',
		'999999999999999999999'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( doc, [ values[ i ] ] ), RangeError, 'throws an error when provided ' + values[ i ] );
	}

	obj = {
		'a': [ 1, 2, 3 ]
	};
	t.throws( badValue( obj, [ 'a', '5' ] ), RangeError, 'throws an error' );
	t.end();

	function badValue( target, tokens ) {
		return function badValue() {
			set( target, tokens, 99 );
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
			set( doc, tokens, 99 );
		};
	}
});

tape( 'the function sets values at array boundaries and uses structural sharing across nested arrays', function test( t ) {
	var expected;
	var tokens;
	var docs;
	var doc;
	var out;
	var i;

	doc = [
		[ 1 ],
		[ 2 ],
		[ 3 ]
	];
	expected = [
		[ 99 ],
		[ 2 ],
		[ 3 ]
	];

	out = set( doc, [ '0', '0' ], 99 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );
	t.notEqual( out[ 0 ], doc[ 0 ], 'returns expected value' );
	t.strictEqual( out[ 1 ], doc[ 1 ], 'returns expected value' );
	t.strictEqual( out[ 2 ], doc[ 2 ], 'returns expected value' );

	docs = [
		[ 1, 2, 3 ],
		[ 1, 2, 3 ],
		[ 1, 2, 3 ],
		[],
		[]
	];
	tokens = [
		[ '2' ],
		[ '3' ],
		[ '-' ],
		[ '0' ],
		[ '-' ]
	];
	expected = [
		[ 1, 2, 99 ],
		[ 1, 2, 3, 99 ],
		[ 1, 2, 3, 99 ],
		[ 99 ],
		[ 99 ]
	];
	for ( i = 0; i < docs.length; i++ ) {
		out = set( docs[ i ], tokens[ i ], 99 );
		t.deepEqual( out, expected[ i ], 'returns expected value' );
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
		'a': [ 1, 99, 3 ],
		'b': {
			'c': 4
		}
	};
	out = set( doc, [ 'a', '1' ], 99 );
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
	expected = [ 1, 2, 3, 99 ];
	for ( i = 0; i < values.length; i++ ) {
		out = set( values[ i ], [ '-' ], 99 );
		t.deepEqual( out, expected, 'returns expected value' );
		t.strictEqual( Object.isExtensible( out ), true, 'returns expected value' ); // TODO: replace with `assert/is-extensible-object` once added
		t.deepEqual( values[ i ], [ 1, 2, 3 ], 'returns expected value' );
	}
	t.end();
});
