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
var copy = require( './../lib' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof copy, 'function', 'main export is a function' );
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
			copy( value, '/foo', '/bar' );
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
			copy( doc, value, '/bar' );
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
			copy( doc, '/foo', value );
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
			copy( doc, value, '/bar' );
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
			copy( doc, '/foo', value );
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
			copy( doc, value, '/baz' );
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
			copy( doc, '/baz', value );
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
			copy( doc, value, '/qux' );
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
			copy( doc, '/baz', value );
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
		[ '/foo/0', '/foo/5' ],
		[ '/bar', '/foo/100' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), RangeError, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			copy( doc, value[ 0 ], value[ 1 ] );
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
			copy( doc, value[ 0 ], value[ 1 ] );
		};
	}
});

tape( 'the function copies an object member', function test( t ) {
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
				'c': 1,
				'e': 1
			}
		}
	};
	out = copy( doc, '/a/b/c', '/a/b/e' );
	t.deepEqual( out, expected, 'returns expected value' );

	doc = {
		'a': 1,
		'b': 2
	};
	expected = {
		'a': 1,
		'b': 1
	};
	out = copy( doc, '/a', '/b' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function copies an array element', function test( t ) {
	var expected;
	var values;
	var doc;
	var out;
	var i;

	doc = {
		'foo': [ 'a', 'b', 'c' ]
	};
	values = [
		[ '/foo/2', '/foo/0' ],
		[ '/foo/0', '/foo/1' ],
		[ '/foo/0', '/foo/3' ],
		[ '/foo/1', '/foo/-' ]
	];
	expected = [
		[ 'c', 'a', 'b', 'c' ],
		[ 'a', 'a', 'b', 'c' ],
		[ 'a', 'b', 'c', 'a' ],
		[ 'a', 'b', 'c', 'b' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		out = copy( doc, values[ i ][ 0 ], values[ i ][ 1 ] );
		t.deepEqual( out.foo, expected[ i ], 'returns expected value' );
	}
	t.end();
});

tape( 'the function copies values between arrays and objects', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': [ 1, 2 ],
		'b': {}
	};

	expected = {
		'a': [ 1, 2 ],
		'b': {
			'c': [ 1, 2 ]
		}
	};
	out = copy( doc, '/a', '/b/c' );
	t.deepEqual( out, expected, 'returns expected value' );

	expected = {
		'a': [ {}, 1, 2 ],
		'b': {}
	};
	out = copy( doc, '/b', '/a/0' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function copies a value into one of its own children', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': {
			'b': 1
		}
	};
	expected = {
		'a': {
			'b': 1,
			'c': {
				'b': 1
			}
		}
	};
	out = copy( doc, '/a', '/a/c' );
	t.deepEqual( out, expected, 'returns expected value' );

	expected = {
		'a': {
			'b': 1
		},
		'x': {
			'a': {
				'b': 1
			}
		}
	};
	out = copy( doc, '', '/x' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function copies a value to the root', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': {
			'b': [ 1, 2 ]
		}
	};
	expected = {
		'b': [ 1, 2 ]
	};
	out = copy( doc, '/a', '' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.notEqual( out, doc.a, 'returns expected value' );

	out = copy( doc, '', '' );
	t.deepEqual( out, doc, 'returns expected value' );
	t.notEqual( out, doc, 'returns expected value' );
	t.end();
});

tape( 'the function supports documents which are arrays', function test( t ) {
	var doc;
	var out;

	doc = [ 1, 2, 3 ];

	out = copy( doc, '/0', '/-' );
	t.deepEqual( out, [ 1, 2, 3, 1 ], 'returns expected value' );

	out = copy( doc, '/2', '/0' );
	t.deepEqual( out, [ 3, 1, 2, 3 ], 'returns expected value' );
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
		'a/b': 1,
		'm~n': {
			'~1': 1
		},
		'': 2
	};
	out = copy( doc, '/a~1b', '/m~0n/~01' );
	t.deepEqual( out, expected, 'returns expected value' );

	expected = {
		'a/b': 1,
		'm~n': {},
		'': 2,
		'c/d': 2
	};
	out = copy( doc, '/', '/c~1d' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function copies an object member whose value is `undefined`', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': void 0
	};
	expected = {
		'a': void 0,
		'b': void 0
	};
	out = copy( doc, '/a', '/b' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function deep copies the value at the `from` location', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': {
			'b': [ 1, 2 ]
		}
	};

	out = copy( doc, '/a', '/c' );
	t.notEqual( out.c, out.a, 'returns expected value' );
	t.notEqual( out.c.b, out.a.b, 'returns expected value' );
	t.deepEqual( out.c, out.a, 'returns expected value' );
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

	out = copy( doc, '/a/b/1', '/a/b/0' );
	t.notEqual( out, doc, 'returns expected value' );
	t.deepEqual( doc, expected, 'returns expected value' );

	out = copy( doc, '/c', '/a/d' );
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

	out = copy( doc, '/a/b', '/c/b' );
	t.notEqual( out, doc, 'returns expected value' );
	t.notEqual( out.c, doc.c, 'returns expected value' );
	t.strictEqual( out.a, doc.a, 'returns expected value' );
	t.strictEqual( out.e, doc.e, 'returns expected value' );
	t.end();
});
