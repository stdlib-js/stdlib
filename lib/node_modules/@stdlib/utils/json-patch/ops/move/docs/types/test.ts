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

import move = require( './index' );


// TESTS //

// The function returns a value...
{
	move( { 'foo': 1, 'bar': {} }, '/foo', '/bar/baz' ); // $ExpectType any
	move( [ 1, 2, 3 ], '/0', '/-' ); // $ExpectType any
	move( { 'foo': [ 1, 2 ] }, '/foo', '' ); // $ExpectType any
}

// The compiler throws an error if the function is provided a first argument which is not an object or an array...
{
	move( 'abc', '/foo', '/bar' ); // $ExpectError
	move( 123, '/foo', '/bar' ); // $ExpectError
	move( true, '/foo', '/bar' ); // $ExpectError
	move( false, '/foo', '/bar' ); // $ExpectError
	move( null, '/foo', '/bar' ); // $ExpectError
	move( undefined, '/foo', '/bar' ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not a string...
{
	move( { 'foo': 'bar' }, 123, '/bar' ); // $ExpectError
	move( { 'foo': 'bar' }, true, '/bar' ); // $ExpectError
	move( { 'foo': 'bar' }, false, '/bar' ); // $ExpectError
	move( { 'foo': 'bar' }, null, '/bar' ); // $ExpectError
	move( { 'foo': 'bar' }, undefined, '/bar' ); // $ExpectError
	move( { 'foo': 'bar' }, [], '/bar' ); // $ExpectError
	move( { 'foo': 'bar' }, {}, '/bar' ); // $ExpectError
	move( { 'foo': 'bar' }, ( x: number ): number => x, '/bar' ); // $ExpectError
}

// The compiler throws an error if the function is provided a third argument which is not a string...
{
	move( { 'foo': 'bar' }, '/foo', 123 ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo', true ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo', false ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo', null ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo', undefined ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo', [] ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo', {} ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo', ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	move(); // $ExpectError
	move( { 'foo': 'bar' } ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo' ); // $ExpectError
	move( { 'foo': 'bar' }, '/foo', '/bar', 'extra' ); // $ExpectError
}
