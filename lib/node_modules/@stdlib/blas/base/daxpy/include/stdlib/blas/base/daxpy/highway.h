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
* Header file containing target-specific SIMD implementations.
*
* ## Notes
*
* -   Highway uses a toggling include guard to generate code for multiple targets. This header is intended for internal use.
*/
#if defined(STDLIB_BLAS_BASE_DAXPY_HIGHWAY_H) == defined(HWY_TARGET_TOGGLE)

#ifdef STDLIB_BLAS_BASE_DAXPY_HIGHWAY_H
#undef STDLIB_BLAS_BASE_DAXPY_HIGHWAY_H
#else
#define STDLIB_BLAS_BASE_DAXPY_HIGHWAY_H
#endif

#include "stdlib/blas/base/daxpy/scalar.h"
#include "stdlib/blas/base/shared.h"
#include "hwy/highway.h"

HWY_BEFORE_NAMESPACE();

/**
* Namespace block for defining SIMD routines.
*/
namespace stdlib_blas_base_daxpy {
	namespace HWY_NAMESPACE {
		namespace hn = hwy::HWY_NAMESPACE;

		/**
		* Multiplies a vector `X` by a constant and adds the result to `Y`.
		*
		* ## Notes
		*
		* -   The function assumes that provided arrays are contiguous.
		*
		* @param N        number of indexed elements
		* @param alpha    scalar
		* @param X        input array
		* @param Y        output array
		*/
		void daxpy_simd( const CBLAS_INT N, const double alpha, const double *X, double *Y ) {
			CBLAS_INT i = 0;
#if HWY_HAVE_FLOAT64 && HWY_TARGET != HWY_SCALAR
			const hn::ScalableTag<double> d;
			const CBLAS_INT lanes = static_cast<CBLAS_INT>( hn::Lanes( d ) );
			const auto a = hn::Set( d, alpha );

			for ( ; i <= N-lanes; i += lanes ) {
				const auto x = hn::LoadU( d, X+i );
				const auto y = hn::LoadU( d, Y+i );
				const auto ax = hn::Mul( a, x );
				hn::StoreU( hn::Add( y, ax ), d, Y+i );
			}
#endif
			// Process the remaining elements or fall back to scalar execution:
			if ( i < N ) {
				stdlib_blas_base_daxpy_scalar( N-i, alpha, X+i, 1, 0, Y+i, 1, 0 );
			}
		}

	} // end namespace HWY_NAMESPACE
} // end namespace stdlib_blas_base_daxpy

HWY_AFTER_NAMESPACE();

#endif // STDLIB_BLAS_BASE_DAXPY_HIGHWAY_H
