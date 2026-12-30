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

import unset = require( './index' );


// TESTS //

// The function returns any...
{
	unset( { 'a': { 'b': 1 } }, [ 'a', 'b' ] ); // $ExpectType any
	unset( [ 1, 2, 3 ], [ '0' ] ); // $ExpectType any
}

// The compiler throws an error if the function is provided a first argument which is not an object or an array...
{
	unset( 'abc', [ 'a', 'b' ] ); // $ExpectError
	unset( 123, [ 'a', 'b' ] ); // $ExpectError
	unset( true, [ 'a', 'b' ] ); // $ExpectError
	unset( false, [ 'a', 'b' ] ); // $ExpectError
	unset( null, [ 'a', 'b' ] ); // $ExpectError
	unset( void 0, [ 'a', 'b' ] ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not an array of strings...
{
	unset( { 'a': 1 }, 123 ); // $ExpectError
	unset( { 'a': 1 }, true ); // $ExpectError
	unset( { 'a': 1 }, false ); // $ExpectError
	unset( { 'a': 1 }, null ); // $ExpectError
	unset( { 'a': 1 }, void 0 ); // $ExpectError
	unset( { 'a': 1 }, {} ); // $ExpectError
	unset( { 'a': 1 }, ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	unset(); // $ExpectError
	unset( { 'a': 1 } ); // $ExpectError
	unset( { 'a': 1 }, [ 'a' ], 99 ); // $ExpectError
}
