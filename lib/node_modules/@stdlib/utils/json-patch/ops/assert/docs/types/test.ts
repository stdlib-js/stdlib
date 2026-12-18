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

import assert = require( './index' );


// TESTS //

// The function returns a boolean...
{
	assert( { 'foo': 'bar' }, '/foo', 'bar' ); // $ExpectType boolean
	assert( [ 1, 2, 3 ], '/1', 2 ); // $ExpectType boolean
	assert( { 'foo': [ 1, 2 ] }, '/foo', [ 1, 2 ] ); // $ExpectType boolean
	assert( { 'foo': 'bar' }, '', { 'foo': 'bar' } ); // $ExpectType boolean
}

// The compiler throws an error if the function is provided a first argument which is not an object or an array...
{
	assert( 'abc', '/foo', 1 ); // $ExpectError
	assert( 123, '/foo', 1 ); // $ExpectError
	assert( true, '/foo', 1 ); // $ExpectError
	assert( false, '/foo', 1 ); // $ExpectError
	assert( null, '/foo', 1 ); // $ExpectError
	assert( undefined, '/foo', 1 ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not a string...
{
	assert( { 'foo': 'bar' }, 123, 1 ); // $ExpectError
	assert( { 'foo': 'bar' }, true, 1 ); // $ExpectError
	assert( { 'foo': 'bar' }, false, 1 ); // $ExpectError
	assert( { 'foo': 'bar' }, null, 1 ); // $ExpectError
	assert( { 'foo': 'bar' }, undefined, 1 ); // $ExpectError
	assert( { 'foo': 'bar' }, [], 1 ); // $ExpectError
	assert( { 'foo': 'bar' }, {}, 1 ); // $ExpectError
	assert( { 'foo': 'bar' }, ( x: number ): number => x, 1 ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	assert(); // $ExpectError
	assert( { 'foo': 'bar' } ); // $ExpectError
	assert( { 'foo': 'bar' }, '/foo' ); // $ExpectError
	assert( { 'foo': 'bar' }, '/foo', 'bar', 'extra' ); // $ExpectError
}
