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
import Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
import Complex64Tensor0D = require( '@stdlib/ndarray/tensor0d/complex64' );
import BooleanTensor0D = require( '@stdlib/ndarray/tensor0d/bool' );
import clogspace = require( './index' );


// TESTS //

// The function returns an ndarray...
{
	const x = zeros( [ 10 ], {
		'dtype': 'complex64'
	});
	const base = new Float32Tensor0D( 10.0 );
	const strt = new Complex64Tensor0D( 0.0, 0.0 );
	const stp = new Complex64Tensor0D( 9.0, 1.0 );
	const endpoint = new BooleanTensor0D( true );

	clogspace( [ x, base, strt, stp, endpoint ] ); // $ExpectType complex64ndarray
}

// The compiler throws an error if the function is provided a first argument which is not an array of ndarrays...
{
	clogspace( '10' ); // $ExpectError
	clogspace( 10 ); // $ExpectError
	clogspace( true ); // $ExpectError
	clogspace( false ); // $ExpectError
	clogspace( null ); // $ExpectError
	clogspace( undefined ); // $ExpectError
	clogspace( [] ); // $ExpectError
	clogspace( {} ); // $ExpectError
	clogspace( ( x: number ): number => x ); // $ExpectError
}

// The compiler throws an error if the function is provided an unsupported number of arguments...
{
	const x = zeros( [ 10 ], {
		'dtype': 'complex64'
	});
	const base = new Float32Tensor0D( 10.0 );
	const strt = new Complex64Tensor0D( 0.0, 0.0 );
	const stp = new Complex64Tensor0D( 9.0, 1.0 );
	const endpoint = new BooleanTensor0D( true );

	clogspace(); // $ExpectError
	clogspace( [ x, base, strt, stp, endpoint ], {} ); // $ExpectError
}
