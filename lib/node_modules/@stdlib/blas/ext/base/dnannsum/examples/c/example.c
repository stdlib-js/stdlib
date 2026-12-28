/**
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

#include "stdlib/blas/ext/base/dnannsum.h"
#include "stdlib/constants/float64/nan.h"
#include "stdlib/blas/base/shared.h"
#include <stdio.h>

int main( void ) {
	// Create a strided array:
	const double x[] = { 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, STDLIB_CONSTANT_FLOAT64_NAN, STDLIB_CONSTANT_FLOAT64_NAN };

	// Specify the number of elements:
	const int N = 5;

	// Specify the stride length:
	const int strideX = 2;

	// Initialize a variable for storing the number of non-NaN elements:
	CBLAS_INT n = 0;

	// Compute the sum:
	double v = stdlib_strided_dnannsum( N, x, strideX, &n );

	// Print the result:
	printf( "sum: %lf\n", v );
	printf( "n: %"CBLAS_IFMT"\n", n );
}
