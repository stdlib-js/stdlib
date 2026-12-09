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

import copy = require( './index' );


// TESTS //

// The function returns a value...
{
	copy( { 'foo': 1, 'bar': {} }, '/foo', '/bar/baz' ); // $ExpectType any
	copy( [ 1, 2, 3 ], '/0', '/-' ); // $ExpectType any
	copy( { 'foo': [ 1, 2 ] }, '/foo', '' ); // $ExpectType any
}

// The compiler throws an error if the function is provided a first argument which is not an object or an array...
{
	copy( 'abc', '/foo', '/bar' ); // $ExpectError
	copy( 123, '/foo', '/bar' ); // $ExpectError
	copy( true, '/foo', '/bar' ); // $ExpectError
	copy( false, '/foo', '/bar' ); // $ExpectError
	copy( null, '/foo', '/bar' ); // $ExpectError
	copy( undefined, '/foo', '/bar' ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not a string...
{
	copy( { 'foo': 'bar' }, 123, '/bar' ); // $ExpectError
	copy( { 'foo': 'bar' }, true, '/bar' ); // $ExpectError
	copy( { 'foo': 'bar' }, false, '/bar' ); // $ExpectError
	copy( { 'foo': 'bar' }, null, '/bar' ); // $ExpectError
	copy( { 'foo': 'bar' }, undefined, '/bar' ); // $ExpectError
	copy( { 'foo': 'bar' }, [], '/bar' ); // $ExpectError
	copy( { 'foo': 'bar' }, {}, '/bar' ); // $ExpectError
	copy( { 'foo': 'bar' }, ( x: number ): number => x, '/bar' ); // $ExpectError
}

// The compiler throws an error if the function is provided a third argument which is not a string...
{
	copy( { 'foo': 'bar' }, '/foo', 123 ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo', true ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo', false ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo', null ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo', undefined ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo', [] ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo', {} ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo', ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	copy(); // $ExpectError
	copy( { 'foo': 'bar' } ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo' ); // $ExpectError
	copy( { 'foo': 'bar' }, '/foo', '/bar', 'extra' ); // $ExpectError
}
