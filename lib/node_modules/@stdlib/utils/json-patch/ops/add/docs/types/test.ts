/*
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

import add = require( './index' );


// TESTS //

// The function returns a value...
{
	add( { 'foo': 'bar' }, '/baz', 'qux' ); // $ExpectType any
	add( [ 1, 2, 3 ], '/1', 99 ); // $ExpectType any
	add( { 'foo': [ 1, 2 ] }, '/foo/-', 3 ); // $ExpectType any
	add( { 'foo': 'bar' }, '', [ 1, 2 ] ); // $ExpectType any
}

// The compiler throws an error if the function is provided a first argument which is not an object or an array...
{
	add( 'abc', '/foo', 1 ); // $ExpectError
	add( 123, '/foo', 1 ); // $ExpectError
	add( true, '/foo', 1 ); // $ExpectError
	add( false, '/foo', 1 ); // $ExpectError
	add( null, '/foo', 1 ); // $ExpectError
	add( undefined, '/foo', 1 ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not a string...
{
	add( { 'foo': 'bar' }, 123, 1 ); // $ExpectError
	add( { 'foo': 'bar' }, true, 1 ); // $ExpectError
	add( { 'foo': 'bar' }, false, 1 ); // $ExpectError
	add( { 'foo': 'bar' }, null, 1 ); // $ExpectError
	add( { 'foo': 'bar' }, undefined, 1 ); // $ExpectError
	add( { 'foo': 'bar' }, [], 1 ); // $ExpectError
	add( { 'foo': 'bar' }, {}, 1 ); // $ExpectError
	add( { 'foo': 'bar' }, ( x: number ): number => x, 1 ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	add(); // $ExpectError
	add( { 'foo': 'bar' } ); // $ExpectError
	add( { 'foo': 'bar' }, '/baz' ); // $ExpectError
	add( { 'foo': 'bar' }, '/baz', 'qux', 'extra' ); // $ExpectError
}
