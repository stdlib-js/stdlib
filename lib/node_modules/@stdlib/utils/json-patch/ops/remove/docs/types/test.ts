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

import remove = require( './index' );


// TESTS //

// The function returns a value...
{
	remove( { 'foo': 'bar', 'baz': 'qux' }, '/baz' ); // $ExpectType any
	remove( [ 1, 2, 3 ], '/1' ); // $ExpectType any
	remove( { 'foo': [ 1, 2 ] }, '/foo/0' ); // $ExpectType any
}

// The compiler throws an error if the function is provided a first argument which is not an object or an array...
{
	remove( 'abc', '/foo' ); // $ExpectError
	remove( 123, '/foo' ); // $ExpectError
	remove( true, '/foo' ); // $ExpectError
	remove( false, '/foo' ); // $ExpectError
	remove( null, '/foo' ); // $ExpectError
	remove( undefined, '/foo' ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not a string...
{
	remove( { 'foo': 'bar' }, 123 ); // $ExpectError
	remove( { 'foo': 'bar' }, true ); // $ExpectError
	remove( { 'foo': 'bar' }, false ); // $ExpectError
	remove( { 'foo': 'bar' }, null ); // $ExpectError
	remove( { 'foo': 'bar' }, undefined ); // $ExpectError
	remove( { 'foo': 'bar' }, [] ); // $ExpectError
	remove( { 'foo': 'bar' }, {} ); // $ExpectError
	remove( { 'foo': 'bar' }, ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	remove(); // $ExpectError
	remove( { 'foo': 'bar' } ); // $ExpectError
	remove( { 'foo': 'bar' }, '/foo', 'extra' ); // $ExpectError
}
