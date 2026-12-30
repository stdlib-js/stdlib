/*
* @license Apache-2.0
*
* Copyright (c) 2023 The Stdlib Authors.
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

import drotg = require( './index' );


// TESTS //

// The function returns void...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg( A, B, C, S ); // $ExpectType void
}

// The compiler throws an error if the function is provided a first argument which is not a Float64Array...
{
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg( 10, B, C, S ); // $ExpectError
	drotg( '10', B, C, S ); // $ExpectError
	drotg( true, B, C, S ); // $ExpectError
	drotg( false, B, C, S ); // $ExpectError
	drotg( null, B, C, S ); // $ExpectError
	drotg( undefined, B, C, S ); // $ExpectError
	drotg( [], B, C, S ); // $ExpectError
	drotg( {}, B, C, S ); // $ExpectError
	drotg( ( x: number ): number => x, B, C, S ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not a Float64Array...
{
	const A = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg( A, 10, C, S ); // $ExpectError
	drotg( A, '10', C, S ); // $ExpectError
	drotg( A, true, C, S ); // $ExpectError
	drotg( A, false, C, S ); // $ExpectError
	drotg( A, null, C, S ); // $ExpectError
	drotg( A, undefined, C, S ); // $ExpectError
	drotg( A, [], C, S ); // $ExpectError
	drotg( A, {}, C, S ); // $ExpectError
	drotg( A, ( x: number ): number => x, C, S ); // $ExpectError
}

// The compiler throws an error if the function is provided a third argument which is not a Float64Array...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg( A, B, 10, S ); // $ExpectError
	drotg( A, B, '10', S ); // $ExpectError
	drotg( A, B, true, S ); // $ExpectError
	drotg( A, B, false, S ); // $ExpectError
	drotg( A, B, null, S ); // $ExpectError
	drotg( A, B, undefined, S ); // $ExpectError
	drotg( A, B, [], S ); // $ExpectError
	drotg( A, B, {}, S ); // $ExpectError
	drotg( A, B, ( x: number ): number => x, S ); // $ExpectError
}

// The compiler throws an error if the function is provided a fourth argument which is not a Float64Array...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );

	drotg( A, B, C, 10 ); // $ExpectError
	drotg( A, B, C, '10' ); // $ExpectError
	drotg( A, B, C, true ); // $ExpectError
	drotg( A, B, C, false ); // $ExpectError
	drotg( A, B, C, null ); // $ExpectError
	drotg( A, B, C, undefined ); // $ExpectError
	drotg( A, B, C, [] ); // $ExpectError
	drotg( A, B, C, {} ); // $ExpectError
	drotg( A, B, C, ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg(); // $ExpectError
	drotg( A ); // $ExpectError
	drotg( A, B ); // $ExpectError
	drotg( A, B, C ); // $ExpectError
	drotg( A, B, C, S, 10 ); // $ExpectError
}

// Attached to main export is an `ndarray` method which returns void...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray( A, 0, B, 0, C, 0, S, 0 ); // $ExpectType void
}

// The compiler throws an error if the `ndarray` method is provided a first argument which is not a Float64Array...
{
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray( 10, 0, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( '10', 0, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( true, 0, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( false, 0, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( null, 0, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( undefined, 0, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( [], 0, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( {}, 0, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( ( x: number ): number => x, 0, B, 0, C, 0, S, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a second argument which is not a number...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray( A, '10', B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, true, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, false, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, null, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, undefined, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, [], B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, {}, B, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, ( x: number ): number => x, B, 0, C, 0, S, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a third argument which is not a Float64Array...
{
	const A = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray( A, 0, 10, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, '10', 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, true, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, false, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, null, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, undefined, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, [], 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, {}, 0, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, ( x: number ): number => x, 0, C, 0, S, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a fourth argument which is not a number...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray( A, 0, B, '10', C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, true, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, false, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, null, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, undefined, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, [], C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, {}, C, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, ( x: number ): number => x, C, 0, S, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a fifth argument which is not a Float64Array...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray( A, 0, B, 0, 10, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, '10', 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, true, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, false, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, null, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, undefined, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, [], 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, {}, 0, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, ( x: number ): number => x, 0, S, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a sixth argument which is not a number...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray( A, 0, B, 0, C, '10', S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, true, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, false, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, null, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, undefined, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, [], S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, {}, S, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, ( x: number ): number => x, S, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a seventh argument which is not a Float64Array...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );

	drotg.ndarray( A, 0, B, 0, C, 0, 10, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, '10', 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, true, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, false, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, null, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, undefined, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, [], 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, {}, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, ( x: number ): number => x, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided an eighth argument which is not a number...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray( A, 0, B, 0, C, 0, S, '10' ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S, true ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S, false ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S, null ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S, undefined ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S, [] ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S, {} ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S, ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided an unsupported number of arguments...
{
	const A = new Float64Array( 1 );
	const B = new Float64Array( 1 );
	const C = new Float64Array( 1 );
	const S = new Float64Array( 1 );

	drotg.ndarray(); // $ExpectError
	drotg.ndarray( A ); // $ExpectError
	drotg.ndarray( A, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B ); // $ExpectError
	drotg.ndarray( A, 0, B, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0 ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S ); // $ExpectError
	drotg.ndarray( A, 0, B, 0, C, 0, S, 0, 10 ); // $ExpectError
}
