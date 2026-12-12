/**
* @license Apache-2.0
*
* Copyright (c) 2025 The Stdlib Authors.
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

#include "stdlib/stats/base/dists/pareto-type1/logpdf.h"
#include "stdlib/math/base/assert/is_nan.h"
#include "stdlib/math/base/special/ln.h"
#include "stdlib/constants/float64/ninf.h"
#include "stdlib/constants/float64/nan.h"

/**
* Evaluates the natural logarithm of the probability density function (PDF) for a Pareto (Type I) distribution with shape parameter `alpha` and scale parameter `beta` at a value `x`.
*
* @param x     input value
* @param alpha shape parameter
* @param beta  scale parameter
* @return      evaluated logPDF
*
* @example
* double y = stdlib_base_dists_pareto_type1_logpdf( 4.0, 1.0, 1.0 );
* // returns ~-2.773
*/
double stdlib_base_dists_pareto_type1_logpdf( const double x, const double alpha, const double beta ) {
	double denom;
	double num;
	if (
		stdlib_base_is_nan( alpha ) ||
		stdlib_base_is_nan( beta ) ||
		stdlib_base_is_nan( x ) ||
		alpha <= 0.0 ||
		beta <= 0.0
	) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}
	if ( x >= beta ) {
		num = stdlib_base_ln( alpha ) + ( alpha * stdlib_base_ln( beta ) );
		denom = ( alpha + 1.0 ) * stdlib_base_ln( x );
		return num - denom;
	}
	return STDLIB_CONSTANT_FLOAT64_NINF;
}
