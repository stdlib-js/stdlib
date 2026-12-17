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

/* eslint-disable space-in-parens */

import zeros = require( '@stdlib/ndarray/zeros' );
import GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
import gindexOfSameValue = require( './index' );


// TESTS //

// The function returns a number...
{
	const x = zeros( [ 10 ], {
		'dtype': 'generic'
	});
	const searchElement = new GenericTensor0D( 0.0 );
	const fromIndex = new GenericTensor0D( 0 );

	gindexOfSameValue( [ x, searchElement, fromIndex ] ); // $ExpectType number
}

// The compiler throws an error if the function is provided a first argument which is not an array of ndarrays...
{
	gindexOfSameValue( '10' ); // $ExpectError
	gindexOfSameValue( 10 ); // $ExpectError
	gindexOfSameValue( true ); // $ExpectError
	gindexOfSameValue( false ); // $ExpectError
	gindexOfSameValue( null ); // $ExpectError
	gindexOfSameValue( undefined ); // $ExpectError
	gindexOfSameValue( [] ); // $ExpectError
	gindexOfSameValue( {} ); // $ExpectError
	gindexOfSameValue( ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	const x = zeros( [ 10 ], {
		'dtype': 'generic'
	});
	const searchElement = new GenericTensor0D( 0.0 );
	const fromIndex = new GenericTensor0D( 0 );

	gindexOfSameValue(); // $ExpectError
	gindexOfSameValue( [ x, searchElement, fromIndex ], {} ); // $ExpectError
}
