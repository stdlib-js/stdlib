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

// NOTE: Highway generates code for each supported target by re-including this file. The following path is relative to the package `include` directory, which should be on the include path during compilation (e.g., of a Node.js native add-on or WebAssembly module). `__FILE__` is not a reliable path for re-inclusion. As the path is resolved by searching include directories, the name of this file must be unique among the packages compiled. Hence, the name of this file should, at minimum, include the base package name.

#undef HWY_TARGET_INCLUDE
#define HWY_TARGET_INCLUDE "../src/dsumpw_highway.cpp"

#include "stdlib/blas/ext/base/dsumpw.h"
#include "stdlib/strided/base/stride2offset.h"
#include "stdlib/blas/base/shared.h"
#include "hwy/foreach_target.h"
#include "hwy/highway.h"

/**
* Namespace block for defining forward declarations of non-SIMD routines.
*/
namespace stdlib_blas_ext_base_dsumpw {
	/**
	* Computes the sum of double-precision floating-point strided array elements using pairwise summation and alternative indexing semantics.
	*/
	static double dsumpw( const CBLAS_INT N, const double *X, const CBLAS_INT strideX, const CBLAS_INT offsetX );
} // end namespace stdlib_blas_ext_base_dsumpw

HWY_BEFORE_NAMESPACE();

/**
* Namespace block for defining SIMD routines.
*/
namespace stdlib_blas_ext_base_dsumpw {
	namespace HWY_NAMESPACE {
		namespace hn = hwy::HWY_NAMESPACE;

		/**
		* Computes the sum of double-precision floating-point strided array elements using pairwise summation via SIMD.
		*
		* ## Method
		*
		* -   This implementation uses pairwise summation, which accrues rounding error `O(log2 N)` instead of `O(N)`. The recursion depth is also `O(log2 N)`.
		* -   As in the non-SIMD implementation, a block is summed using eight accumulators. The accumulators are held in vector lanes (e.g., in two vectors of four lanes), such that each accumulator sums the same elements in the same order as in the non-SIMD implementation. Accordingly, the sum is identical to the sum returned by the non-SIMD implementation.
		*
		* ## Notes
		*
		* -   The function assumes that the input array has a stride of one and that `N >= 8`.
		*
		* ## References
		*
		* -   Higham, Nicholas J. 1993. "The Accuracy of Floating Point Summation." _SIAM Journal on Scientific Computing_ 14 (4): 783–99. doi:[10.1137/0914050](https://doi.org/10.1137/0914050).
		*
		* @param N        number of indexed elements
		* @param X        input array
		* @param offsetX  starting index
		* @return         output value
		*/
		double dsumpw_simd( const CBLAS_INT N, const double *X, const CBLAS_INT offsetX ) {
#if HWY_HAVE_FLOAT64
			// Define tags for vectors having, at most, four and two lanes (note: a target may support fewer lanes):
			const hn::CappedTag<double, 4> d4;
			const hn::CappedTag<double, 2> d2;
			double s[ 8 ];
			CBLAS_INT ix;
			CBLAS_INT M;
			CBLAS_INT n;
			CBLAS_INT i;
			double sum;

			// Blocksize for pairwise summation: 128 (NOTE: decreasing the blocksize decreases rounding error as more pairs are summed, but also decreases performance. Because the inner loop is unrolled eight times, the blocksize is effectively `16`.)
			if ( N > 128 ) {
				// Recurse by dividing by two, but avoiding non-multiples of unroll factor...
				n = N / 2;
				n -= n % 8;
				return dsumpw_simd( n, X, offsetX ) + dsumpw_simd( N-n, X, offsetX+n );
			}
			ix = offsetX;
			M = N % 8;

			// Sum a block with 8 accumulators (by loop unrolling, we lower the effective blocksize to 16)...
			if ( hn::Lanes( d4 ) == 4 ) {
				// Use two vectors of four lanes...
				auto s0 = hn::LoadU( d4, X+ix );
				auto s1 = hn::LoadU( d4, X+ix+4 );
				ix += 8;

				for ( i = 8; i < N-M; i += 8 ) {
					s0 = hn::Add( s0, hn::LoadU( d4, X+ix ) );
					s1 = hn::Add( s1, hn::LoadU( d4, X+ix+4 ) );
					ix += 8;
				}
				hn::StoreU( s0, d4, s );
				hn::StoreU( s1, d4, s+4 );
			} else if ( hn::Lanes( d2 ) == 2 ) {
				// Use four vectors of two lanes...
				auto s0 = hn::LoadU( d2, X+ix );
				auto s1 = hn::LoadU( d2, X+ix+2 );
				auto s2 = hn::LoadU( d2, X+ix+4 );
				auto s3 = hn::LoadU( d2, X+ix+6 );
				ix += 8;

				for ( i = 8; i < N-M; i += 8 ) {
					s0 = hn::Add( s0, hn::LoadU( d2, X+ix ) );
					s1 = hn::Add( s1, hn::LoadU( d2, X+ix+2 ) );
					s2 = hn::Add( s2, hn::LoadU( d2, X+ix+4 ) );
					s3 = hn::Add( s3, hn::LoadU( d2, X+ix+6 ) );
					ix += 8;
				}
				hn::StoreU( s0, d2, s );
				hn::StoreU( s1, d2, s+2 );
				hn::StoreU( s2, d2, s+4 );
				hn::StoreU( s3, d2, s+6 );
			} else {
				return dsumpw( N, X, 1, offsetX );
			}
			// Pairwise sum the accumulators:
			sum = ( (s[0]+s[1]) + (s[2]+s[3]) ) + ( (s[4]+s[5]) + (s[6]+s[7]) );

			// Clean-up loop...
			for ( ; i < N; i++ ) {
				sum += X[ ix ];
				ix += 1;
			}
			return sum;
#else
			// Use the non-simd implementation when a target lacks support for double-precision floating-point vectors...
			return dsumpw( N, X, 1, offsetX );
#endif
		}
	} // end namespace HWY_NAMESPACE
} // end namespace stdlib_blas_ext_base_dsumpw

HWY_AFTER_NAMESPACE();

#if HWY_ONCE

/**
* Namespace block for defining the main routines.
*/
namespace stdlib_blas_ext_base_dsumpw {
	/**
	* Computes the sum of double-precision floating-point strided array elements using pairwise summation and alternative indexing semantics.
	*
	* ## Method
	*
	* -   This implementation uses pairwise summation, which accrues rounding error `O(log2 N)` instead of `O(N)`. The recursion depth is also `O(log2 N)`.
	*
	* ## References
	*
	* -   Higham, Nicholas J. 1993. "The Accuracy of Floating Point Summation." _SIAM Journal on Scientific Computing_ 14 (4): 783–99. doi:[10.1137/0914050](https://doi.org/10.1137/0914050).
	*
	* @param N        number of indexed elements
	* @param X        input array
	* @param strideX  stride length
	* @param offsetX  starting index
	* @return         output value
	*/
	static double dsumpw( const CBLAS_INT N, const double *X, const CBLAS_INT strideX, const CBLAS_INT offsetX ) {
		CBLAS_INT ix;
		CBLAS_INT M;
		CBLAS_INT n;
		CBLAS_INT i;
		double sum;
		double s0;
		double s1;
		double s2;
		double s3;
		double s4;
		double s5;
		double s6;
		double s7;

		if ( N <= 0 ) {
			return 0.0;
		}
		ix = offsetX;
		if ( strideX == 0 ) {
			return N * X[ ix ];
		}
		if ( N < 8 ) {
			// Use simple summation...
			sum = X[ ix ];
			for ( i = 1; i < N; i++ ) {
				ix += strideX;
				sum += X[ ix ];
			}
			return sum;
		}
		// Blocksize for pairwise summation: 128 (NOTE: decreasing the blocksize decreases rounding error as more pairs are summed, but also decreases performance. Because the inner loop is unrolled eight times, the blocksize is effectively `16`.)
		if ( N <= 128 ) {
			// Sum a block with 8 accumulators (by loop unrolling, we lower the effective blocksize to 16)...
			s0 = X[ ix ];
			s1 = X[ ix+strideX ];
			s2 = X[ ix+(2*strideX) ];
			s3 = X[ ix+(3*strideX) ];
			s4 = X[ ix+(4*strideX) ];
			s5 = X[ ix+(5*strideX) ];
			s6 = X[ ix+(6*strideX) ];
			s7 = X[ ix+(7*strideX) ];
			ix += 8 * strideX;

			M = N % 8;
			for ( i = 8; i < N-M; i += 8 ) {
				s0 += X[ ix ];
				s1 += X[ ix+strideX ];
				s2 += X[ ix+(2*strideX) ];
				s3 += X[ ix+(3*strideX) ];
				s4 += X[ ix+(4*strideX) ];
				s5 += X[ ix+(5*strideX) ];
				s6 += X[ ix+(6*strideX) ];
				s7 += X[ ix+(7*strideX) ];
				ix += 8 * strideX;
			}
			// Pairwise sum the accumulators:
			sum = ( (s0+s1) + (s2+s3) ) + ( (s4+s5) + (s6+s7) );

			// Clean-up loop...
			for ( ; i < N; i++ ) {
				sum += X[ ix ];
				ix += strideX;
			}
			return sum;
		}
		// Recurse by dividing by two, but avoiding non-multiples of unroll factor...
		n = N / 2;
		n -= n % 8;
		return dsumpw( n, X, strideX, ix ) + dsumpw( N-n, X, strideX, ix+(n*strideX) );
	}

	// Define a table for dispatching to the best supported target at runtime:
	HWY_EXPORT(dsumpw_simd);

	/**
	* Computes the sum of double-precision floating-point strided array elements using pairwise summation via SIMD.
	*
	* ## Notes
	*
	* -   The function assumes that the input array has a stride of one and that `N >= 8`.
	*
	* @param N        number of indexed elements
	* @param X        input array
	* @param offsetX  starting index
	* @return         output value
	*/
	static double dsumpw_dispatch( const CBLAS_INT N, const double *X, const CBLAS_INT offsetX ) {
		return HWY_DYNAMIC_DISPATCH(dsumpw_simd)( N, X, offsetX );
	}
} // end namespace stdlib_blas_ext_base_dsumpw

/**
* Computes the sum of double-precision floating-point strided array elements using pairwise summation.
*
* ## Method
*
* -   This implementation uses pairwise summation, which accrues rounding error `O(log2 N)` instead of `O(N)`. The recursion depth is also `O(log2 N)`.
*
* ## References
*
* -   Higham, Nicholas J. 1993. "The Accuracy of Floating Point Summation." _SIAM Journal on Scientific Computing_ 14 (4): 783–99. doi:[10.1137/0914050](https://doi.org/10.1137/0914050).
*
* @param N        number of indexed elements
* @param X        input array
* @param strideX  stride length
* @return         output value
*/
double API_SUFFIX(stdlib_strided_dsumpw)( const CBLAS_INT N, const double *X, const CBLAS_INT strideX ) {
	CBLAS_INT ox = stdlib_strided_stride2offset( N, strideX );
	return API_SUFFIX(stdlib_strided_dsumpw_ndarray)( N, X, strideX, ox );
}

/**
* Computes the sum of double-precision floating-point strided array elements using pairwise summation and alternative indexing semantics.
*
* ## Method
*
* -   This implementation uses pairwise summation, which accrues rounding error `O(log2 N)` instead of `O(N)`. The recursion depth is also `O(log2 N)`.
*
* ## References
*
* -   Higham, Nicholas J. 1993. "The Accuracy of Floating Point Summation." _SIAM Journal on Scientific Computing_ 14 (4): 783–99. doi:[10.1137/0914050](https://doi.org/10.1137/0914050).
*
* @param N        number of indexed elements
* @param X        input array
* @param strideX  stride length
* @param offsetX  starting index
* @return         output value
*/
double API_SUFFIX(stdlib_strided_dsumpw_ndarray)( const CBLAS_INT N, const double *X, const CBLAS_INT strideX, const CBLAS_INT offsetX ) {
	// Dispatch to SIMD only when the vectorized accumulation loop executes at least one iteration:
	if ( strideX == 1 && N >= 16 ) {
		return stdlib_blas_ext_base_dsumpw::dsumpw_dispatch( N, X, offsetX );
	}
	return stdlib_blas_ext_base_dsumpw::dsumpw( N, X, strideX, offsetX );
}

#endif // HWY_ONCE
