/**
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

/**
* Header file containing scalar implementations which can be shared by SIMD and non-SIMD implementations.
*/
#ifndef STDLIB_BLAS_BASE_DAXPY_SCALAR_H
#define STDLIB_BLAS_BASE_DAXPY_SCALAR_H

#include "stdlib/blas/base/shared.h"

/**
* Multiplies a vector `X` by a constant and adds the result to `Y` using alternative indexing semantics.
*
* @param N        number of indexed elements
* @param alpha    scalar
* @param X        input array
* @param strideX  X stride length
* @param offsetX  starting X index
* @param Y        output array
* @param strideY  Y stride length
* @param offsetY  starting Y index
*/
static inline void stdlib_blas_base_daxpy_scalar( const CBLAS_INT N, const double alpha, const double *X, const CBLAS_INT strideX, const CBLAS_INT offsetX, double *Y, const CBLAS_INT strideY, const CBLAS_INT offsetY ) {
	CBLAS_INT ix;
	CBLAS_INT iy;
	CBLAS_INT i;

	ix = offsetX;
	iy = offsetY;
	for ( i = 0; i < N; i++ ) {
		Y[ iy ] += alpha * X[ ix ];
		ix += strideX;
		iy += strideY;
	}
	return;
}

#endif // !STDLIB_BLAS_BASE_DAXPY_SCALAR_H
