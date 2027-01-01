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

var copy = require( './../lib' );

var doc = {
	'foo': 'bar',
	'arr': [ 1, 2, 3 ],
	'obj': {}
};

var out = copy( doc, '/foo', '/obj/foo' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'obj': { 'foo': 'bar' } }

out = copy( doc, '/arr/2', '/arr/0' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 3, 1, 2, 3 ], 'obj': {} }

out = copy( doc, '/arr', '/a~1b' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'obj': {}, 'a/b': [ 1, 2, 3 ] }

out = copy( doc, '/obj', '/obj/self' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'obj': { 'self': {} } }

out = copy( doc, '/arr', '' );
console.log( out );
// => [ 1, 2, 3 ]
