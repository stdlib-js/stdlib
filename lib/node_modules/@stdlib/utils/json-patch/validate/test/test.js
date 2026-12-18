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
var contains = require( '@stdlib/assert/contains' );
var validate = require( './../lib' );


// TESTS //

tape( 'main export is a function', function test( t ) {
	t.ok( true, __filename );
	t.strictEqual( typeof validate, 'function', 'main export is a function' );
	t.end();
});

tape( 'the function returns a type error if provided a value which is not an array', function test( t ) {
	var values;
	var err;
	var i;

	values = [
		'abc',
		5,
		NaN,
		true,
		false,
		null,
		void 0,
		{},
		{
			'length': 0
		},
		function noop() {}
	];
	for ( i = 0; i < values.length; i++ ) {
		err = validate( values[ i ] );
		t.strictEqual( err instanceof TypeError, true, 'returns a type error when provided ' + values[ i ] );
	}
	t.end();
});

tape( 'the function returns `null` if provided an empty array', function test( t ) {
	t.strictEqual( validate( [] ), null, 'returns expected value' );
	t.end();
});

tape( 'the function returns `null` if provided an array of valid operations', function test( t ) {
	var values;
	var i;

	values = [
		[
			{
				'op': 'add',
				'path': '/foo',
				'value': 1
			}
		],
		[
			{
				'op': 'remove',
				'path': '/foo'
			}
		],
		[
			{
				'op': 'replace',
				'path': '/foo',
				'value': 'bar'
			}
		],
		[
			{
				'op': 'move',
				'from': '/foo',
				'path': '/bar'
			}
		],
		[
			{
				'op': 'copy',
				'from': '/foo',
				'path': '/bar'
			}
		],
		[
			{
				'op': 'assert',
				'path': '/foo',
				'value': [ 1, 2, 3 ]
			}
		],
		[
			{
				'op': 'add',
				'path': '',
				'value': {}
			},
			{
				'op': 'assert',
				'path': '',
				'value': {}
			},
			{
				'op': 'remove',
				'path': '/foo/0'
			}
		]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.strictEqual( validate( values[ i ] ), null, 'returns expected value' );
	}
	t.end();
});

tape( 'the function supports operations having a `value` property equal to `null` or `undefined`', function test( t ) {
	var values;
	var i;

	values = [
		[
			{
				'op': 'add',
				'path': '/foo',
				'value': null
			}
		],
		[
			{
				'op': 'replace',
				'path': '/foo',
				'value': void 0
			}
		],
		[
			{
				'op': 'assert',
				'path': '/foo',
				'value': null
			}
		]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.strictEqual( validate( values[ i ] ), null, 'returns expected value' );
	}
	t.end();
});

tape( 'the function ignores additional operation properties', function test( t ) {
	var ops;

	ops = [
		{
			'op': 'remove',
			'path': '/foo',
			'value': 1,
			'from': 2,
			'beep': 'boop'
		}
	];
	t.strictEqual( validate( ops ), null, 'returns expected value' );
	t.end();
});

tape( 'the function does not validate JSON Pointer syntax', function test( t ) {
	var values;
	var i;

	values = [
		[
			{
				'op': 'add',
				'path': 'foo',
				'value': 1
			}
		],
		[
			{
				'op': 'remove',
				'path': '/foo~2'
			}
		],
		[
			{
				'op': 'copy',
				'from': 'foo',
				'path': '/__proto__'
			}
		]
	];
	for ( i = 0; i < values.length; i++ ) {
		t.strictEqual( validate( values[ i ] ), null, 'returns expected value' );
	}
	t.end();
});

tape( 'the function returns a type error if an operation is not an object', function test( t ) {
	var values;
	var err;
	var i;

	values = [
		'abc',
		5,
		NaN,
		true,
		false,
		null,
		void 0,
		[],
		function noop() {}
	];
	for ( i = 0; i < values.length; i++ ) {
		err = validate( [ values[ i ] ] );
		t.strictEqual( err instanceof TypeError, true, 'returns a type error when provided ' + values[ i ] );
	}
	t.end();
});

tape( 'the function returns a type error if an operation does not have an `op` property which is a string', function test( t ) {
	var values;
	var err;
	var i;

	values = [
		{
			'path': '/foo',
			'value': 1
		},
		{
			'op': 5,
			'path': '/foo',
			'value': 1
		},
		{
			'op': null,
			'path': '/foo',
			'value': 1
		},
		{
			'op': [ 'add' ],
			'path': '/foo',
			'value': 1
		}
	];
	for ( i = 0; i < values.length; i++ ) {
		err = validate( [ values[ i ] ] );
		t.strictEqual( err instanceof TypeError, true, 'returns a type error' );
	}
	t.end();
});

tape( 'the function returns a type error if an operation has an unsupported `op` property', function test( t ) {
	var values;
	var err;
	var i;

	values = [
		'',
		'test',
		'ADD',
		'get',
		'__proto__'
	];
	for ( i = 0; i < values.length; i++ ) {
		err = validate([
			{
				'op': values[ i ],
				'path': '/foo',
				'value': 1
			}
		]);
		t.strictEqual( err instanceof TypeError, true, 'returns a type error when provided ' + values[ i ] );
	}
	t.end();
});

tape( 'the function returns a type error if an operation does not have a `path` property which is a string', function test( t ) {
	var values;
	var err;
	var i;

	values = [
		{
			'op': 'remove'
		},
		{
			'op': 'remove',
			'path': 5
		},
		{
			'op': 'remove',
			'path': null
		},
		{
			'op': 'remove',
			'path': [ 'foo' ]
		}
	];
	for ( i = 0; i < values.length; i++ ) {
		err = validate( [ values[ i ] ] );
		t.strictEqual( err instanceof TypeError, true, 'returns a type error' );
	}
	t.end();
});

tape( 'the function returns a type error if an `add`, `replace`, or `assert` operation does not have a `value` property', function test( t ) {
	var values;
	var err;
	var i;

	values = [
		'add',
		'replace',
		'assert'
	];
	for ( i = 0; i < values.length; i++ ) {
		err = validate([
			{
				'op': values[ i ],
				'path': '/foo'
			}
		]);
		t.strictEqual( err instanceof TypeError, true, 'returns a type error when provided ' + values[ i ] );
	}
	t.end();
});

tape( 'the function returns a type error if a `move` or `copy` operation does not have a `from` property which is a string', function test( t ) {
	var values;
	var ops;
	var err;
	var i;
	var j;

	ops = [
		'move',
		'copy'
	];
	values = [
		{
			'path': '/foo'
		},
		{
			'from': 5,
			'path': '/foo'
		},
		{
			'from': null,
			'path': '/foo'
		}
	];
	for ( i = 0; i < ops.length; i++ ) {
		for ( j = 0; j < values.length; j++ ) {
			values[ j ].op = ops[ i ];
			err = validate( [ values[ j ] ] );
			t.strictEqual( err instanceof TypeError, true, 'returns a type error when provided ' + ops[ i ] );
		}
	}
	t.end();
});

tape( 'the function returns an error describing the first invalid operation', function test( t ) {
	var ops;
	var err;

	ops = [
		{
			'op': 'add',
			'path': '/foo',
			'value': 1
		},
		{
			'op': 'move',
			'path': '/bar'
		},
		{
			'op': 'beep',
			'path': '/baz'
		}
	];
	err = validate( ops );
	t.strictEqual( err instanceof TypeError, true, 'returns expected value' );
	t.strictEqual( contains( err.message, '`move`' ), true, 'returns expected value' );
	t.strictEqual( contains( err.message, 'Index: `1`' ), true, 'returns expected value' );
	t.end();
});
