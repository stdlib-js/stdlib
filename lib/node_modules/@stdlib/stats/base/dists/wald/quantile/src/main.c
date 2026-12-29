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

#include "stdlib/stats/base/dists/wald/quantile.h"
#include "stdlib/stats/base/dists/wald/cdf.h"
#include "stdlib/math/base/assert/is_nan.h"
#include "stdlib/constants/float64/pinf.h"
#include "stdlib/constants/float64/nan.h"

static const double MAX_ITERATIONS = 1e4;

/**
* Bisection method to find the quantile of a Wald distribution with mean `mu` and shape parameter `lambda` at a probability `p`.
*
* @param p         input value
* @param mu        mean
* @param lambda    shape parameter
* @return          evaluated quantile function
*/
static double wald_bisect( const double p, const double mu, const double lambda ) {
	double a;
	double b;
	double c;
	double m;
	double n;

	if ( p <= 0.0 ) {
		return 0.0;
	}
	if ( p >= 1.0 ) {
		return STDLIB_CONSTANT_FLOAT64_PINF;
	}
	// Establish an upper bound `b` such that `CDF(b) >= p`, while keeping `a` a lower bound for which `CDF(a) < p`:
	a = 0.0;
	b = mu;
	n = 1;
	while ( stdlib_base_dists_wald_cdf( b, mu, lambda ) < p && n < MAX_ITERATIONS ) {
		a = b;
		b *= 2.0;
		n += 1;
	}
	// Bisect the interval `[a,b]` until it can no longer be halved in double-precision arithmetic:
	n = 1;
	m = ( a + b ) / 2.0;
	while ( n < MAX_ITERATIONS ) {
		m = ( a + b ) / 2.0;
		if ( m <= a || m >= b ) {
			return m;
		}
		c = stdlib_base_dists_wald_cdf( m, mu, lambda );
		if ( p > c ) {
			a = m;
		} else {
			b = m;
		}
		n += 1;
	}
	return m;
}

/**
* Evaluates the quantile function for a Wald distribution with mean `mu` and shape parameter `lambda` at a probability `p`.
*
* @param p         input value
* @param mu        mean
* @param lambda    shape parameter
* @return          evaluated quantile function
*
* @example
* double y = stdlib_base_dists_wald_quantile( 0.8, 1.0, 1.0 );
* // returns ~1.448
*/
double stdlib_base_dists_wald_quantile( const double p, const double mu, const double lambda ) {
	if (
		stdlib_base_is_nan( p ) ||
		stdlib_base_is_nan( mu ) ||
		stdlib_base_is_nan( lambda ) ||
		mu <= 0.0 ||
		lambda < 0.0 ||
		p < 0.0 ||
		p > 1.0
	) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}
	if ( lambda == 0.0 ) {
		return mu;
	}
	return wald_bisect( p, mu, lambda );
}
