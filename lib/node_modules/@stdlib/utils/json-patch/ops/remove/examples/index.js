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

var remove = require( './../lib' );

var doc = {
	'foo': 'bar',
	'arr': [ 1, 2, 3 ],
	'a/b': 1,
	'm~n': 2
};

var out = remove( doc, '/foo' );
console.log( out );
// => { 'arr': [ 1, 2, 3 ], 'a/b': 1, 'm~n': 2 }

out = remove( doc, '/arr/0' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 2, 3 ], 'a/b': 1, 'm~n': 2 }

out = remove( doc, '/arr/2' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2 ], 'a/b': 1, 'm~n': 2 }

out = remove( doc, '/a~1b' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'm~n': 2 }

out = remove( doc, '/m~0n' );
console.log( out );
// => { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'a/b': 1 }
