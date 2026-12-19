/*
* @license Apache-2.0
*
* Copyright (c) 2020 The Stdlib Authors.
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

import dnannsumors = require( './index' );


// TESTS //

// The function returns void...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors( x.length, x, 1, sum, count ); // $ExpectType void
}

// The compiler throws an error if the function is provided a first argument which is not a number...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors( '10', x, 1, sum, count ); // $ExpectError
	dnannsumors( true, x, 1, sum, count ); // $ExpectError
	dnannsumors( false, x, 1, sum, count ); // $ExpectError
	dnannsumors( null, x, 1, sum, count ); // $ExpectError
	dnannsumors( undefined, x, 1, sum, count ); // $ExpectError
	dnannsumors( [], x, 1, sum, count ); // $ExpectError
	dnannsumors( {}, x, 1, sum, count ); // $ExpectError
	dnannsumors( ( x: number ): number => x, x, 1, sum, count ); // $ExpectError
}

// The compiler throws an error if the function is provided a second argument which is not a Float64Array...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors( x.length, 10, 1, sum, count ); // $ExpectError
	dnannsumors( x.length, '10', 1, sum, count ); // $ExpectError
	dnannsumors( x.length, true, 1, sum, count ); // $ExpectError
	dnannsumors( x.length, false, 1, sum, count ); // $ExpectError
	dnannsumors( x.length, null, 1, sum, count ); // $ExpectError
	dnannsumors( x.length, undefined, 1, sum, count ); // $ExpectError
	dnannsumors( x.length, [ '1' ], 1, sum, count ); // $ExpectError
	dnannsumors( x.length, {}, 1, sum, count ); // $ExpectError
	dnannsumors( x.length, ( x: number ): number => x, 1, sum, count ); // $ExpectError
}

// The compiler throws an error if the function is provided a third argument which is not a number...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors( x.length, x, '10', sum, count ); // $ExpectError
	dnannsumors( x.length, x, true, sum, count ); // $ExpectError
	dnannsumors( x.length, x, false, sum, count ); // $ExpectError
	dnannsumors( x.length, x, null, sum, count ); // $ExpectError
	dnannsumors( x.length, x, undefined, sum, count ); // $ExpectError
	dnannsumors( x.length, x, [], sum, count ); // $ExpectError
	dnannsumors( x.length, x, {}, sum, count ); // $ExpectError
	dnannsumors( x.length, x, ( x: number ): number => x, sum, count ); // $ExpectError
}

// The compiler throws an error if the function is provided a fourth argument which is not a Float64Array...
{
	const x = new Float64Array( 10 );
	const count = new Int32Array( 1 );

	dnannsumors( x.length, x, 1, 10, count ); // $ExpectError
	dnannsumors( x.length, x, 1, '10', count ); // $ExpectError
	dnannsumors( x.length, x, 1, true, count ); // $ExpectError
	dnannsumors( x.length, x, 1, false, count ); // $ExpectError
	dnannsumors( x.length, x, 1, null, count ); // $ExpectError
	dnannsumors( x.length, x, 1, undefined, count ); // $ExpectError
	dnannsumors( x.length, x, 1, [ '1' ], count ); // $ExpectError
	dnannsumors( x.length, x, 1, {}, count ); // $ExpectError
	dnannsumors( x.length, x, 1, ( x: number ): number => x, count ); // $ExpectError
}

// The compiler throws an error if the function is provided a fifth argument which is not an Int32Array...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );

	dnannsumors( x.length, x, 1, sum, 10 ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, '10' ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, true ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, false ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, null ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, undefined ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, [ '1' ] ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, {} ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors(); // $ExpectError
	dnannsumors( x.length ); // $ExpectError
	dnannsumors( x.length, x ); // $ExpectError
	dnannsumors( x.length, x, 1 ); // $ExpectError
	dnannsumors( x.length, x, 1, sum ); // $ExpectError
	dnannsumors( x.length, x, 1, sum, count, 10 ); // $ExpectError
}

// Attached to main export is an `ndarray` method which returns void...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, 0 ); // $ExpectType void
}

// The compiler throws an error if the `ndarray` method is provided a first argument which is not a number...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray( '10', x, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( true, x, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( false, x, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( null, x, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( undefined, x, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( [], x, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( {}, x, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( ( x: number ): number => x, x, 1, 0, sum, 0, count, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a second argument which is not a Float64Array...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray( x.length, 10, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, '10', 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, true, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, false, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, null, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, undefined, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, [ '1' ], 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, {}, 1, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, ( x: number ): number => x, 1, 0, sum, 0, count, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a third argument which is not a number...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray( x.length, x, '10', 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, true, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, false, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, null, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, undefined, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, [], 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, {}, 0, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, ( x: number ): number => x, 0, sum, 0, count, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a fourth argument which is not a number...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray( x.length, x, 1, '10', sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, true, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, false, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, null, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, undefined, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, [], sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, {}, sum, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, ( x: number ): number => x, sum, 0, count, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a fifth argument which is not a Float64Array...
{
	const x = new Float64Array( 10 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray( x.length, x, 1, 0, 10, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, '10', 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, true, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, false, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, null, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, undefined, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, [ '1' ], 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, {}, 0, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, ( x: number ): number => x, 0, count, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a sixth argument which is not a number...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray( x.length, x, 1, 0, sum, '10', count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, true, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, false, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, null, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, undefined, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, [], count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, {}, count, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, ( x: number ): number => x, count, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a seventh argument which is not an Int32Array...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );

	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, 10, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, '10', 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, true, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, false, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, null, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, undefined, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, [ '1' ], 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, {}, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, ( x: number ): number => x, 0 ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided a eighth argument which is not a number...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, '10' ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, true ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, false ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, null ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, undefined ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, [] ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, {} ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the `ndarray` method is provided an unsupported number of arguments...
{
	const x = new Float64Array( 10 );
	const sum = new Float64Array( 1 );
	const count = new Int32Array( 1 );

	dnannsumors.ndarray(); // $ExpectError
	dnannsumors.ndarray( x.length ); // $ExpectError
	dnannsumors.ndarray( x.length, x ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0 ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count ); // $ExpectError
	dnannsumors.ndarray( x.length, x, 1, 0, sum, 0, count, 0, 10 ); // $ExpectError
}
