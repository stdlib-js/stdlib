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

#include "stdlib/stats/strided/drangeabs.h"
#include "stdlib/math/base/assert/is_nan.h"
#include "stdlib/blas/base/shared.h"
#include "stdlib/strided/base/stride2offset.h"
#include "stdlib/math/base/special/abs.h"
#include "stdlib/constants/float64/nan.h"

/**
* Computes the range of absolute values of a double-precision floating-point strided array.
*
* @param N        number of indexed elements
* @param X        input array
* @param strideX  stride length
* @return         output value
*/
double API_SUFFIX(stdlib_strided_drangeabs)( const CBLAS_INT N, const double *X, const CBLAS_INT strideX ) {
	const CBLAS_INT ox = stdlib_strided_stride2offset( N, strideX );
	return API_SUFFIX(stdlib_strided_drangeabs_ndarray)( N, X, strideX, ox );
}

/**
* Computes the range of absolute values of a double-precision floating-point strided array using alternative indexing semantics.
*
* @param N        number of indexed elements
* @param X        input array
* @param strideX  stride length
* @param offsetX  starting index for X
* @return         output value
*/
double API_SUFFIX(stdlib_strided_drangeabs_ndarray)( const CBLAS_INT N, const double *X, const CBLAS_INT strideX, const CBLAS_INT offsetX ) {
	CBLAS_INT ix;
	CBLAS_INT i;
	double max;
	double min;
	double v;

	if ( N <= 0 ) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}
	if ( N == 1 || strideX == 0 ) {
		if ( stdlib_base_is_nan( X[ offsetX ] ) ) {
			return X[ offsetX ];
		}
		return 0.0;
	}
	ix = offsetX;
	v = X[ ix ];
	if ( stdlib_base_is_nan( v ) ) {
		return v;
	}
	min = stdlib_base_abs( v );
	max = min;
	for ( i = 1; i < N; i++ ) {
		ix += strideX;
		v = X[ ix ];
		if ( stdlib_base_is_nan( v ) ) {
			return v;
		}
		v = stdlib_base_abs( v );
		if ( v < min ) {
			min = v;
		} else if ( v > max ) {
			max = v;
		}
	}
	return max - min;
}
