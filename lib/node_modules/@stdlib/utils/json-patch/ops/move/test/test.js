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
var move = require( './../lib' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof move, 'function', 'main export is a function' );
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
			move( value, '/foo', '/bar' );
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
			move( doc, value, '/bar' );
		};
	}
});

tape( 'the function throws an error if the third argument is not a string', function test( t ) {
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
			move( doc, '/foo', value );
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
			move( doc, value, '/bar' );
		};
	}
});

tape( 'the function throws an error if the third argument is not a valid JSON Pointer', function test( t ) {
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
			move( doc, '/foo', value );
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
		'/missing/__proto__'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			move( doc, value, '/baz' );
		};
	}
});

tape( 'the function throws an error if the third argument contains an unsafe reference token', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': {
			'bar': [ {} ]
		},
		'baz': 1
	};
	values = [
		'/__proto__',
		'/constructor',
		'/prototype',
		'/foo/__proto__',
		'/foo/bar/0/constructor',
		'/__proto__/polluted',
		'/missing/__proto__'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			move( doc, '/baz', value );
		};
	}
});

tape( 'the function throws an error if the `from` location does not exist', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': {
			'bar': [ {} ],
			'baz': 'abc'
		}
	};
	values = [
		'/missing',
		'/missing/x',
		'/foo/missing',
		'/foo/bar/1',
		'/foo/bar/-',
		'/foo/bar/0/x',
		'/foo/baz/0',
		'/foo/toString'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			move( doc, value, '/qux' );
		};
	}
});

tape( 'the function throws an error if the `from` location is a proper prefix of the target location', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'a': {
			'b': {
				'c': 1
			}
		}
	};
	values = [
		[ '/a', '/a/b' ],
		[ '/a', '/a/b/c' ],
		[ '/a', '/a/' ],
		[ '/a/b', '/a/b/d' ],
		[ '', '/a' ],
		[ '', '/x' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			move( doc, value[ 0 ], value[ 1 ] );
		};
	}
});

tape( 'the function throws an error if the parent of the target location does not exist', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': {
			'bar': [ {} ]
		},
		'baz': 1
	};
	values = [
		'/qux/x',
		'/foo/qux/x',
		'/foo/bar/1/x',
		'/baz/x'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			move( doc, '/baz', value );
		};
	}
});

tape( 'the function throws a range error if a target array index is greater than the number of array elements', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': [ 1, 2, 3 ],
		'bar': 1
	};
	values = [
		[ '/bar', '/foo/4' ],
		[ '/foo/0', '/foo/3' ],
		[ '/bar', '/foo/100' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), RangeError, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			move( doc, value[ 0 ], value[ 1 ] );
		};
	}
});

tape( 'the function throws an error if an array index is invalid', function test( t ) {
	var values;
	var doc;
	var i;

	doc = {
		'foo': [ 1, 2, 3 ],
		'bar': 1
	};
	values = [
		[ '/foo/01', '/baz' ],
		[ '/foo/bar', '/baz' ],
		[ '/foo/-1', '/baz' ],
		[ '/bar', '/foo/01' ],
		[ '/bar', '/foo/1.5' ],
		[ '/bar', '/foo/length' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			move( doc, value[ 0 ], value[ 1 ] );
		};
	}
});

tape( 'the function moves an object member', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'foo': {
			'bar': 'baz',
			'waldo': 'fred'
		},
		'qux': {
			'corge': 'grault'
		}
	};
	expected = {
		'foo': {
			'bar': 'baz'
		},
		'qux': {
			'corge': 'grault',
			'thud': 'fred'
		}
	};
	out = move( doc, '/foo/waldo', '/qux/thud' );
	t.deepEqual( out, expected, 'returns expected value' );

	doc = {
		'a': 1,
		'ab': 2
	};
	expected = {
		'ab': 1
	};
	out = move( doc, '/a', '/ab' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function moves a value to an ancestor location', function test( t ) {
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
			'c': 1
		}
	};
	out = move( doc, '/a/b', '/a' );
	t.deepEqual( out, expected, 'returns expected value' );

	expected = {
		'c': 1
	};
	out = move( doc, '/a/b', '' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function moves an array element (target indices refer to the array after removal)', function test( t ) {
	var expected;
	var values;
	var doc;
	var out;
	var i;

	doc = {
		'foo': [ 'all', 'grass', 'cows', 'eat' ]
	};
	values = [
		[ '/foo/1', '/foo/3' ],
		[ '/foo/3', '/foo/0' ],
		[ '/foo/0', '/foo/-' ],
		[ '/foo/2', '/foo/1' ]
	];
	expected = [
		[ 'all', 'cows', 'eat', 'grass' ],
		[ 'eat', 'all', 'grass', 'cows' ],
		[ 'grass', 'cows', 'eat', 'all' ],
		[ 'all', 'cows', 'grass', 'eat' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		out = move( doc, values[ i ][ 0 ], values[ i ][ 1 ] );
		t.deepEqual( out.foo, expected[ i ], 'returns expected value' );
	}
	t.end();
});

tape( 'the function moves values between arrays and objects', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': [ 1, 2 ],
		'b': [ 3 ],
		'c': {}
	};

	expected = {
		'a': [ 2 ],
		'b': [ 1, 3 ],
		'c': {}
	};
	out = move( doc, '/a/0', '/b/0' );
	t.deepEqual( out, expected, 'returns expected value' );

	expected = {
		'a': [ 1, 2 ],
		'b': [],
		'c': {
			'd': 3
		}
	};
	out = move( doc, '/b/0', '/c/d' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function supports documents which are arrays', function test( t ) {
	var doc;
	var out;

	doc = [ 1, 2, 3 ];

	out = move( doc, '/0', '/-' );
	t.deepEqual( out, [ 2, 3, 1 ], 'returns expected value' );

	out = move( doc, '/2', '/0' );
	t.deepEqual( out, [ 3, 1, 2 ], 'returns expected value' );
	t.end();
});

tape( 'the function supports escaped reference tokens', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a/b': 1,
		'm~n': {},
		'': 2
	};

	expected = {
		'm~n': {
			'~1': 1
		},
		'': 2
	};
	out = move( doc, '/a~1b', '/m~0n/~01' );
	t.deepEqual( out, expected, 'returns expected value' );

	expected = {
		'a/b': 1,
		'm~n': {},
		'c/d': 2
	};
	out = move( doc, '/', '/c~1d' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function moves an object member whose value is `undefined`', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': void 0
	};
	expected = {
		'b': void 0
	};
	out = move( doc, '/a', '/b' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function returns the input document if the `from` and target locations are equal', function test( t ) {
	var values;
	var doc;
	var out;
	var i;

	doc = {
		'a': {
			'b': [ 1, 2 ]
		}
	};
	values = [
		'',
		'/a',
		'/a/b',
		'/a/b/1'
	];
	for ( i = 0; i < values.length; i++ ) {
		out = move( doc, values[ i ], values[ i ] );
		t.strictEqual( out, doc, 'returns expected value' );
	}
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

	out = move( doc, '/a/b/1', '/a/b/0' );
	t.notEqual( out, doc, 'returns expected value' );
	t.deepEqual( doc, expected, 'returns expected value' );

	out = move( doc, '/c', '/a/d' );
	t.notEqual( out, doc, 'returns expected value' );
	t.deepEqual( doc, expected, 'returns expected value' );
	t.end();
});

tape( 'the function uses structural sharing for unchanged subtrees', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': {
			'b': 1
		},
		'c': {
			'd': 2
		},
		'e': {
			'f': 3
		}
	};

	out = move( doc, '/a/b', '/c/b' );
	t.notEqual( out, doc, 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value' );
	t.notEqual( out.c, doc.c, 'returns expected value' );
	t.strictEqual( out.e, doc.e, 'returns expected value' );
	t.end();
});
