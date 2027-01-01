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

import replace = require( './index' );


// TESTS //

// The function returns a value...
{
	replace( { 'foo': 'bar' }, '/foo', 'baz' ); // $ExpectType any
	replace( [ 1, 2, 3 ], '/1', 99 ); // $ExpectType any
	replace( { 'foo': [ 1, 2 ] }, '/foo/0', 3 ); // $ExpectType any
	replace( { 'foo': 'bar' }, '', [ 1, 2 ] ); // $ExpectType any
}

// The compiler throws an error if the function is provided a first argument which is not an object or an array...
{
	replace( 'abc', '/foo', 1 ); // $ExpectError
	replace( 123, '/foo', 1 ); // $ExpectError
	replace( true, '/foo', 1 ); // $ExpectError
	replace( false, '/foo', 1 ); // $ExpectError
	replace( null, '/foo', 1 ); // $ExpectError
	replace( undefined, '/foo', 1 ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not a string...
{
	replace( { 'foo': 'bar' }, 123, 1 ); // $ExpectError
	replace( { 'foo': 'bar' }, true, 1 ); // $ExpectError
	replace( { 'foo': 'bar' }, false, 1 ); // $ExpectError
	replace( { 'foo': 'bar' }, null, 1 ); // $ExpectError
	replace( { 'foo': 'bar' }, undefined, 1 ); // $ExpectError
	replace( { 'foo': 'bar' }, [], 1 ); // $ExpectError
	replace( { 'foo': 'bar' }, {}, 1 ); // $ExpectError
	replace( { 'foo': 'bar' }, ( x: number ): number => x, 1 ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	replace(); // $ExpectError
	replace( { 'foo': 'bar' } ); // $ExpectError
	replace( { 'foo': 'bar' }, '/foo' ); // $ExpectError
	replace( { 'foo': 'bar' }, '/foo', 'baz', 'extra' ); // $ExpectError
}
