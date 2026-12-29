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

var apply = require( './../lib' );

var doc = {
	'title': 'Chart',
	'data': {
		'values': [ 1, 2, 3 ]
	}
};
var ops = [
	{
		'op': 'replace',
		'path': '/title',
		'value': 'Updated Chart'
	},
	{
		'op': 'add',
		'path': '/data/values/-',
		'value': 4
	},
	{
		'op': 'remove',
		'path': '/data/values/0'
	},
	{
		'op': 'copy',
		'from': '/data/values',
		'path': '/backup'
	},
	{
		'op': 'move',
		'from': '/title',
		'path': '/name'
	},
	{
		'op': 'assert',
		'path': '/name',
		'value': 'Updated Chart'
	}
];
var out = apply( doc, ops );
console.log( JSON.stringify( out ) );
// => '{"data":{"values":[2,3,4]},"backup":[2,3,4],"name":"Updated Chart"}'

console.log( JSON.stringify( doc ) );
// => '{"title":"Chart","data":{"values":[1,2,3]}}'

ops = [
	{
		'op': 'remove',
		'path': '/data/values/0'
	},
	{
		'op': 'assert',
		'path': '/data/values/0',
		'value': 1
	}
];
try {
	apply( doc, ops );
} catch ( err ) {
	console.log( err.message );
}
console.log( JSON.stringify( doc ) );
// => '{"title":"Chart","data":{"values":[1,2,3]}}'
