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
var add = require( './../lib' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof add, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function throws an error if the first argument is not an object or an array', function test( t ) {
	var values;
	var i;

	values = [
		'abc',
		5,
		NaN,
		true,
		false,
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
			add( value, '/foo', 1 );
		};
	}
});

tape( 'the function throws an error if the second argument is not a string', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': 'bar'
	};
	values = [
		5,
		NaN,
		true,
		false,
		null,
		void 0,
		[],
		{},
		function noop() {}
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), TypeError, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			add( doc, value, 1 );
		};
	}
});

tape( 'the function throws an error if the second argument is not a valid JSON Pointer', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': 'bar'
	};
	values = [
		'foo',
		'foo/bar',
		'/foo~2',
		'/foo~',
		'#/foo'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			add( doc, value, 1 );
		};
	}
});

tape( 'the function throws an error if the second argument contains an unsafe reference token', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': {
			'bar': [ {} ]
		}
	};
	values = [
		'/__proto__',
		'/constructor',
		'/prototype',
		'/foo/__proto__',
		'/foo/bar/0/constructor',
		'/__proto__/polluted',
		'/missing/__proto__',
		'/missing/prototype/polluted'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			add( doc, value, 1 );
		};
	}
});

tape( 'if provided an empty string (root pointer), the function returns a copy of the value', function test( t ) {
	var expected;
	var values;
	var out;
	var doc;
	var i;

	doc = {
		'foo': 'bar'
	};
	values = [
		{
			'beep': {
				'boop': 1
			}
		},
		[ 1, [ 2, 3 ] ],
		'abc',
		3.14,
		true,
		null
	];
	expected = [
		{
			'beep': {
				'boop': 1
			}
		},
		[ 1, [ 2, 3 ] ],
		'abc',
		3.14,
		true,
		null
	];
	for ( i = 0; i < values.length; i++ ) {
		out = add( doc, '', values[ i ] );
		t.deepEqual( out, expected[ i ], 'returns expected value' );
	}
	t.end();
});

tape( 'the function adds a new object member', function test( t ) {
	var expected;
	var value;
	var doc;
	var out;

	doc = {
		'foo': 'bar'
	};
	expected = {
		'foo': 'bar',
		'baz': 'qux'
	};
	out = add( doc, '/baz', 'qux' );
	t.deepEqual( out, expected, 'returns expected value' );

	doc = {
		'foo': 'bar'
	};
	value = {
		'grandchild': {}
	};
	expected = {
		'foo': 'bar',
		'child': {
			'grandchild': {}
		}
	};
	out = add( doc, '/child', value );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function replaces an existing object member', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'foo': 'bar',
		'baz': 'qux'
	};
	expected = {
		'foo': 'beep',
		'baz': 'qux'
	};
	out = add( doc, '/foo', 'beep' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function inserts a value into an array at a specified index', function test( t ) {
	var expected;
	var values;
	var doc;
	var out;
	var i;

	doc = {
		'foo': [ 'a', 'b', 'c' ]
	};
	values = [
		'/foo/0',
		'/foo/1',
		'/foo/2',
		'/foo/3'
	];
	expected = [
		[ 'x', 'a', 'b', 'c' ],
		[ 'a', 'x', 'b', 'c' ],
		[ 'a', 'b', 'x', 'c' ],
		[ 'a', 'b', 'c', 'x' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		out = add( doc, values[ i ], 'x' );
		t.deepEqual( out.foo, expected[ i ], 'returns expected value' );
	}
	t.end();
});

tape( 'the function appends a value to an array when provided the `-` token', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'foo': [ 'bar' ]
	};
	expected = {
		'foo': [ 'bar', [ 'abc', 'def' ] ]
	};
	out = add( doc, '/foo/-', [ 'abc', 'def' ] );
	t.deepEqual( out, expected, 'returns expected value' );

	doc = {
		'foo': []
	};
	expected = {
		'foo': [ 1 ]
	};
	out = add( doc, '/foo/-', 1 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function supports documents which are arrays', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = [ 1, 2, 3 ];

	out = add( doc, '/0', 0 );
	t.deepEqual( out, [ 0, 1, 2, 3 ], 'returns expected value' );

	out = add( doc, '/-', 4 );
	t.deepEqual( out, [ 1, 2, 3, 4 ], 'returns expected value' );

	doc = [
		{
			'a': 1
		}
	];
	expected = [
		{
			'a': 1,
			'b': 2
		}
	];
	out = add( doc, '/0/b', 2 );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function adds values at nested locations', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': {
			'b': [
				{
					'c': 1
				}
			]
		}
	};
	expected = {
		'a': {
			'b': [
				{
					'c': 1,
					'd': 2
				}
			]
		}
	};
	out = add( doc, '/a/b/0/d', 2 );
	t.deepEqual( out, expected, 'returns expected value' );

	expected = {
		'a': {
			'b': [
				'x',
				{
					'c': 1
				}
			]
		}
	};
	out = add( doc, '/a/b/0', 'x' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function supports escaped reference tokens', function test( t ) {
	var expected;
	var values;
	var doc;
	var out;
	var i;

	doc = {
		'a/b': {},
		'm~n': {},
		'': {}
	};
	values = [
		'/a~1b/x',
		'/m~0n/x',
		'//x',
		'/c~1d~0e',
		'/~01',
		'/'
	];
	expected = [
		[ 'a/b', 'x' ],
		[ 'm~n', 'x' ],
		[ '', 'x' ],
		[ 'c/d~e' ],
		[ '~1' ],
		[ '' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		out = add( doc, values[ i ], 1 );
		t.strictEqual( resolve( out, expected[ i ] ), 1, 'returns expected value' );
	}
	t.end();

	function resolve( obj, keys ) {
		var v;
		var j;

		v = obj;
		for ( j = 0; j < keys.length; j++ ) {
			v = v[ keys[ j ] ];
		}
		return v;
	}
});

tape( 'the function throws an error if the parent of the target location does not exist', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': {
			'bar': [ {} ]
		}
	};
	values = [
		'/baz/bat',
		'/foo/baz/bat',
		'/foo/bar/1/x',
		'/foo/bar/-/x',
		'/foo/toString/x'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			add( doc, value, 1 );
		};
	}
});

tape( 'the function throws a range error if an array index is greater than the number of array elements', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': [ 1, 2, 3 ]
	};
	values = [
		'/foo/4',
		'/foo/5',
		'/foo/100'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), RangeError, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			add( doc, value, 1 );
		};
	}
});

tape( 'the function throws an error if an array index is invalid', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': [ 1, 2, 3 ]
	};
	values = [
		'/foo/01',
		'/foo/bar',
		'/foo/-1',
		'/foo/1.5',
		'/foo/01/x'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			add( doc, value, 1 );
		};
	}
});

tape( 'the function deep-copies the provided value', function test( t ) {
	var value;
	var doc;
	var out;

	doc = {
		'foo': [ 1, 2 ]
	};
	value = {
		'a': {
			'b': [ 1, 2 ]
		}
	};

	out = add( doc, '/bar', value );
	t.notEqual( out.bar, value, 'returns expected value' );
	t.notEqual( out.bar.a, value.a, 'returns expected value' );
	t.notEqual( out.bar.a.b, value.a.b, 'returns expected value' );

	out = add( doc, '/foo/0', value );
	t.notEqual( out.foo[ 0 ], value, 'returns expected value' );
	t.deepEqual( out.foo[ 0 ], value, 'returns expected value' );
	t.end();
});

tape( 'the function does not mutate the input document', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': {
			'b': [ 1, 2, 3 ]
		},
		'c': 'beep'
	};
	expected = {
		'a': {
			'b': [ 1, 2, 3 ]
		},
		'c': 'beep'
	};

	out = add( doc, '/a/b/1', 99 );
	t.notEqual( out, doc, 'returns expected value' );
	t.deepEqual( doc, expected, 'returns expected value' );

	out = add( doc, '/a/d', 99 );
	t.notEqual( out, doc, 'returns expected value' );
	t.strictEqual( doc.a.d, void 0, 'returns expected value' );
	t.end();
});

tape( 'the function uses structural sharing for unchanged subtrees', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': {
			'b': {
				'c': 1
			},
			'd': [ 1, 2 ]
		},
		'e': {
			'f': 2
		}
	};

	out = add( doc, '/a/b/g', 3 );
	t.notEqual( out, doc, 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value' );
	t.notEqual( out.a.b, doc.a.b, 'returns expected value' );
	t.strictEqual( out.a.d, doc.a.d, 'returns expected value' );
	t.strictEqual( out.e, doc.e, 'returns expected value' );

	out = add( doc, '/a/d/-', 3 );
	t.notEqual( out.a.d, doc.a.d, 'returns expected value' );
	t.strictEqual( out.a.b, doc.a.b, 'returns expected value' );
	t.strictEqual( out.e, doc.e, 'returns expected value' );
	t.end();
});
