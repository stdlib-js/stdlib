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
import gconjoin = require( './index' );


// TESTS //

// The function returns a string...
{
	const x = zeros( [ 10 ], {
		'dtype': 'generic'
	});
	const prefix = new GenericTensor0D( '' );
	const suffix = new GenericTensor0D( '' );
	const conjunction = new GenericTensor0D( 'and' );
	const oxfordComma = new GenericTensor0D( true );

	gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] ); // $ExpectType string
}

// The compiler throws an error if the function is provided a first argument which is not an array of ndarrays...
{
	gconjoin( '10' ); // $ExpectError
	gconjoin( 10 ); // $ExpectError
	gconjoin( true ); // $ExpectError
	gconjoin( false ); // $ExpectError
	gconjoin( null ); // $ExpectError
	gconjoin( undefined ); // $ExpectError
	gconjoin( [] ); // $ExpectError
	gconjoin( {} ); // $ExpectError
	gconjoin( ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	const x = zeros( [ 10 ], {
		'dtype': 'generic'
	});
	const prefix = new GenericTensor0D( '' );
	const suffix = new GenericTensor0D( '' );
	const conjunction = new GenericTensor0D( 'and' );
	const oxfordComma = new GenericTensor0D( true );

	gconjoin(); // $ExpectError
	gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ], {} ); // $ExpectError
}
