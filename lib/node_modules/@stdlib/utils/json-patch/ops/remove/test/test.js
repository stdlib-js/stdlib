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
var remove = require( './../lib' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof remove, 'function', 'main export is a function' );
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
			remove( value, '/foo' );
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
			remove( doc, value );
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
			remove( doc, value );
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
			remove( doc, value );
		};
	}
});

tape( 'the function throws an error if provided an empty string (root pointer)', function test( t ) {
	var values;
	var i;

	values = [
		{
			'foo': 'bar'
		},
		[ 1, 2, 3 ],
		{},
		[]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			remove( value, '' );
		};
	}
});

tape( 'the function throws an error if the target location does not exist', function test( t ) {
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
		'/foo/bar/100',
		'/foo/bar/-',
		'/foo/bar/-/x',
		'/foo/bar/0/x',
		'/foo/baz/0',
		'/foo/baz/length',
		'/foo/toString'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			remove( doc, value );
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
		'/foo/length',
		'/foo/01/x'
	];
	for ( i = 0; i < values.length; i++ ) {
		t.throws( badValue( values[ i ] ), Error, 'throws an error when provided ' + values[ i ] );
	}
	t.end();

	function badValue( value ) {
		return function badValue() {
			remove( doc, value );
		};
	}
});

tape( 'the function removes an object member', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'baz': 'qux',
		'foo': 'bar'
	};
	expected = {
		'foo': 'bar'
	};
	out = remove( doc, '/baz' );
	t.deepEqual( out, expected, 'returns expected value' );

	doc = {
		'foo': {
			'bar': [ 1, 2 ]
		},
		'baz': 1
	};
	expected = {
		'baz': 1
	};
	out = remove( doc, '/foo' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function removes an object member whose value is `null` or `undefined`', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': null,
		'b': void 0,
		'c': 1
	};

	out = remove( doc, '/a' );
	t.strictEqual( hasOwnProp( out, 'a' ), false, 'returns expected value' );
	t.strictEqual( hasOwnProp( out, 'b' ), true, 'returns expected value' );

	out = remove( doc, '/b' );
	t.strictEqual( hasOwnProp( out, 'b' ), false, 'returns expected value' );
	t.strictEqual( hasOwnProp( out, 'a' ), true, 'returns expected value' );
	t.end();
});

tape( 'the function removes an array element and shifts subsequent elements to the left', function test( t ) {
	var expected;
	var values;
	var doc;
	var out;
	var i;

	doc = {
		'foo': [ 'a', 'b', 'c', 'd' ]
	};
	values = [
		'/foo/0',
		'/foo/1',
		'/foo/2',
		'/foo/3'
	];
	expected = [
		[ 'b', 'c', 'd' ],
		[ 'a', 'c', 'd' ],
		[ 'a', 'b', 'd' ],
		[ 'a', 'b', 'c' ]
	];
	for ( i = 0; i < values.length; i++ ) {
		out = remove( doc, values[ i ] );
		t.deepEqual( out.foo, expected[ i ], 'returns expected value' );
	}

	doc = {
		'foo': [ 'bar' ]
	};
	expected = {
		'foo': []
	};
	out = remove( doc, '/foo/0' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function supports documents which are arrays', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = [ 1, 2, 3 ];

	out = remove( doc, '/0' );
	t.deepEqual( out, [ 2, 3 ], 'returns expected value' );

	out = remove( doc, '/2' );
	t.deepEqual( out, [ 1, 2 ], 'returns expected value' );

	doc = [
		{
			'a': 1,
			'b': 2
		}
	];
	expected = [
		{
			'a': 1
		}
	];
	out = remove( doc, '/0/b' );
	t.deepEqual( out, expected, 'returns expected value' );
	t.end();
});

tape( 'the function removes values at nested locations', function test( t ) {
	var expected;
	var doc;
	var out;

	doc = {
		'a': {
			'b': [
				{
					'c': 1,
					'd': 2
				},
				'x'
			]
		}
	};
	expected = {
		'a': {
			'b': [
				{
					'c': 1
				},
				'x'
			]
		}
	};
	out = remove( doc, '/a/b/0/d' );
	t.deepEqual( out, expected, 'returns expected value' );

	expected = {
		'a': {
			'b': [ 'x' ]
		}
	};
	out = remove( doc, '/a/b/0' );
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
		'a/b': 1,
		'm~n': 2,
		'': 3,
		'~1': 4,
		'c/d~e': 5
	};
	values = [
		'/a~1b',
		'/m~0n',
		'/',
		'/~01',
		'/c~1d~0e'
	];
	expected = [
		'a/b',
		'm~n',
		'',
		'~1',
		'c/d~e'
	];
	for ( i = 0; i < values.length; i++ ) {
		out = remove( doc, values[ i ] );
		t.strictEqual( hasOwnProp( out, expected[ i ] ), false, 'returns expected value' );
		t.strictEqual( hasOwnProp( doc, expected[ i ] ), true, 'returns expected value' );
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

	out = remove( doc, '/a/b/1' );
	t.notEqual( out, doc, 'returns expected value' );
	t.deepEqual( doc, expected, 'returns expected value' );

	out = remove( doc, '/c' );
	t.notEqual( out, doc, 'returns expected value' );
	t.deepEqual( doc, expected, 'returns expected value' );
	t.end();
});

tape( 'the function uses structural sharing for unchanged subtrees', function test( t ) {
	var doc;
	var out;

	doc = {
		'a': {
			'b': {
				'c': 1,
				'g': 2
			},
			'd': [ 1, 2 ]
		},
		'e': {
			'f': 2
		}
	};

	out = remove( doc, '/a/b/g' );
	t.notEqual( out, doc, 'returns expected value' );
	t.notEqual( out.a, doc.a, 'returns expected value' );
	t.notEqual( out.a.b, doc.a.b, 'returns expected value' );
	t.strictEqual( out.a.d, doc.a.d, 'returns expected value' );
	t.strictEqual( out.e, doc.e, 'returns expected value' );

	out = remove( doc, '/a/d/0' );
	t.notEqual( out.a.d, doc.a.d, 'returns expected value' );
	t.strictEqual( out.a.b, doc.a.b, 'returns expected value' );
	t.strictEqual( out.e, doc.e, 'returns expected value' );
	t.end();
});
