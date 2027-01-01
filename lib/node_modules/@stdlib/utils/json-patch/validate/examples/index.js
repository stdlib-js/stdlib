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

var validate = require( './../lib' );

var ops = [
	{
		'op': 'add',
		'path': '/foo',
		'value': 'bar'
	},
	{
		'op': 'copy',
		'from': '/foo',
		'path': '/baz'
	},
	{
		'op': 'assert',
		'path': '/baz',
		'value': 'bar'
	}
];
var err = validate( ops );
console.log( err );
// => null

ops = [
	{
		'op': 'test',
		'path': '/foo',
		'value': 'bar'
	}
];
err = validate( ops );
console.log( err.message );
// => 'invalid argument. Each operation must have an `op` property which is one of the following: "add", "remove", "replace", "move", "copy", "assert". Index: `0`. Value: `test`.'

ops = [
	{
		'op': 'move',
		'path': '/foo'
	}
];
err = validate( ops );
console.log( err.message );
// => 'invalid argument. Each `move` operation must have a `from` property which is a string. Index: `0`. Value: `undefined`.'
