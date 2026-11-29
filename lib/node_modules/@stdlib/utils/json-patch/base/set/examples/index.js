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

var set = require( './../lib' );

// Set a value at a shallow path:
var doc = {
	'a': 1,
	'b': 2
};
var out = set( doc, [ 'a' ], 99 );
console.log( out );
/* =>
	{
		'a': 99,
		'b': 2
	}
*/

// Set a value at a deep path:
doc = {
	'a': {
		'b': {
			'c': 1
		}
	}
};
out = set( doc, [ 'a', 'b', 'c' ], 42 );
console.log( out );
/* =>
	{
		'a': {
			'b': {
				'c': 42
			}
		}
	}
*/

// Root replacement (empty tokens):
doc = {
	'x': 1
};
out = set( doc, [], [ 42 ] );
console.log( out );
// => [ 42 ]

// Structural sharing (unchanged subtrees keep references):
doc = {
	'a': {
		'b': 1
	},
	'c': {
		'd': 2
	}
};
out = set( doc, [ 'a', 'b' ], 99 );
console.log( out.c === doc.c );
// => true
