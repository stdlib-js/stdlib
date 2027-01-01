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

var add = require( './../lib' );

var doc = {
	'foo': 'bar',
	'arr': [ 1, 2, 3 ]
};

var out = add( doc, '/baz', 'qux' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'baz': 'qux' }

out = add( doc, '/foo', 'beep' );
console.log( out );
// => { 'foo': 'beep', 'arr': [ 1, 2, 3 ] }

out = add( doc, '/arr/1', 99 );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 99, 2, 3 ] }

out = add( doc, '/arr/-', 4 );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2, 3, 4 ] }

out = add( doc, '/a~1b', 1 );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'a/b': 1 }

out = add( doc, '', [ 1, 2 ] );
console.log( out );
// => [ 1, 2 ]
