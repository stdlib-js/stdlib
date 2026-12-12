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
var assert = require( './../lib' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof assert, 'function', 'main export is a function' );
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
			assert( value, '/foo', 1 );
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
			assert( doc, value, 1 );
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
			assert( doc, value, 1 );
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
			assert( doc, value, 1 );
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
			assert( doc, value, 1 );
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
			assert( doc, value, 1 );
		};
	}
});

tape( 'the function returns `true` if the value at the target location equals the expected value', function test( t ) {
	var values;
	var paths;
	var doc;
	var i;

	doc = {
		'baz': 'qux',
		'foo': [ 'a', 2, 'c' ],
		'bar': {
			'x': [
				1,
				{
					'y': null
				}
			],
			'z': true
		},
		'num': 0,
		'nil': null,
		'f': false
	};
	paths = [
		'/baz',
		'/foo/1',
		'/foo',
		'/bar',
		'/bar/x/1',
		'/num',
		'/num',
		'/nil',
		'/f'
	];
	values = [
		'qux',
		2,
		[ 'a', 2, 'c' ],
		{
			'z': true,
			'x': [
				1,
				{
					'y': null
				}
			]
		},
		{
			'y': null
		},
		0,
		-0,
		null,
		false
	];
	for ( i = 0; i < paths.length; i++ ) {
		t.strictEqual( assert( doc, paths[ i ], values[ i ] ), true, 'returns expected value' );
	}
	t.end();
});

tape( 'the function returns `false` if the value at the target location does not equal the expected value', function test( t ) {
	var values;
	var paths;
	var doc;
	var i;

	doc = {
		'baz': 'qux',
		'foo': [ 'a', 2, 'c' ],
		'bar': {
			'x': 1
		},
		'arr': [],
		'nil': null,
		't': true,
		'str': 'é'
	};
	paths = [
		'/baz',
		'/foo/1',
		'/foo',
		'/foo',
		'/foo',
		'/bar',
		'/bar',
		'/bar',
		'/arr',
		'/nil',
		'/t',
		'/str'
	];
	values = [
		'bar',
		'2',
		[ 'a', 'c', 2 ],
		[ 'a', 2 ],
		[ 'a', 2, 'c', 'd' ],
		{
			'x': 1,
			'y': 2
		},
		{},
		[ 1 ],
		{},
		false,
		1,
		'é'
	];
	for ( i = 0; i < paths.length; i++ ) {
		t.strictEqual( assert( doc, paths[ i ], values[ i ] ), false, 'returns expected value' );
	}
	t.end();
});

tape( 'the function supports testing the root of a document', function test( t ) {
	var expected;
	var doc;

	doc = {
		'foo': [ 1, 2 ]
	};
	expected = {
		'foo': [ 1, 2 ]
	};
	t.strictEqual( assert( doc, '', expected ), true, 'returns expected value' );
	t.strictEqual( assert( doc, '', [ 1, 2 ] ), false, 'returns expected value' );

	doc = [ 1, 2 ];
	t.strictEqual( assert( doc, '', [ 1, 2 ] ), true, 'returns expected value' );
	t.strictEqual( assert( doc, '/1', 2 ), true, 'returns expected value' );
	t.end();
});

tape( 'the function supports escaped reference tokens', function test( t ) {
	var values;
	var paths;
	var doc;
	var i;

	doc = {
		'/': 9,
		'~1': 10,
		'm~n': 8,
		'': 7
	};
	paths = [
		'/~01',
		'/~1',
		'/m~0n',
		'/'
	];
	values = [
		10,
		9,
		8,
		7
	];
	for ( i = 0; i < paths.length; i++ ) {
		t.strictEqual( assert( doc, paths[ i ], values[ i ] ), true, 'returns expected value' );
	}
	t.strictEqual( assert( doc, '/~01', '10' ), false, 'returns expected value' );
	t.end();
});

tape( 'the function supports object members whose value is `undefined`', function test( t ) {
	var doc;

	doc = {
		'a': void 0
	};
	t.strictEqual( assert( doc, '/a', void 0 ), true, 'returns expected value' );
	t.strictEqual( assert( doc, '/a', null ), false, 'returns expected value' );
	t.end();
});

tape( 'the function does not mutate the input document', function test( t ) {
	var expected;
	var doc;

	doc = {
		'a': {
			'b': [ 1, 2, 3 ]
		}
	};
	expected = {
		'a': {
			'b': [ 1, 2, 3 ]
		}
	};
	assert( doc, '/a/b', [ 1, 2, 3 ] );
	assert( doc, '/a', {} );
	t.deepEqual( doc, expected, 'returns expected value' );
	t.end();
});
