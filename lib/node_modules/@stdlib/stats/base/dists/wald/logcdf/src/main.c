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

#include "stdlib/stats/base/dists/wald/logcdf.h"
#include "stdlib/stats/base/dists/normal/logcdf.h"
#include "stdlib/math/base/assert/is_nan.h"
#include "stdlib/math/base/special/log1pexp.h"
#include "stdlib/math/base/special/sqrt.h"
#include "stdlib/constants/float64/pinf.h"
#include "stdlib/constants/float64/ninf.h"
#include "stdlib/constants/float64/nan.h"

/**
* Evaluates the natural logarithm of the cumulative distribution function (CDF) for a Wald distribution with mean `mu` and shape parameter `lambda` at a value `x`.
*
* @param x         input value
* @param mu        mean
* @param lambda    shape parameter
* @return          evaluated logCDF
*
* @example
* double y = stdlib_base_dists_wald_logcdf( 2.0, 1.0, 1.0 );
* // returns ~-0.122
*/
double stdlib_base_dists_wald_logcdf( const double x, const double mu, const double lambda ) {
	double a;
	double b;
	double v;
	double z;

	if (
		stdlib_base_is_nan( x ) ||
		stdlib_base_is_nan( mu ) ||
		stdlib_base_is_nan( lambda ) ||
		mu <= 0.0 ||
		lambda < 0.0
	) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}
	if ( lambda == 0.0 ) {
		return ( x < mu ) ? STDLIB_CONSTANT_FLOAT64_NINF : 0.0;
	}
	if ( x <= 0.0 ) {
		return STDLIB_CONSTANT_FLOAT64_NINF;
	}
	if ( x == STDLIB_CONSTANT_FLOAT64_PINF ) {
		return 0.0;
	}
	z = stdlib_base_sqrt( lambda / x );
	v = x / mu;

	// First term: ln( Φ( √(λ/x)·(x/μ-1) ) ):
	a = stdlib_base_dists_normal_logcdf( z * ( v - 1.0 ), 0.0, 1.0 );

	// Second term, in log-space to avoid overflow of exp( 2λ/μ ):
	b = ( ( 2.0 * lambda ) / mu ) + stdlib_base_dists_normal_logcdf( -z * ( v + 1.0 ), 0.0, 1.0 );

	// Sum the terms in log-space: ln( e^a + e^b ) = a + ln( 1 + e^(b-a) ):
	return a + stdlib_base_log1pexp( b - a );
}
