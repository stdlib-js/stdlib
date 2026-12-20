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

#include "stdlib/stats/base/dists/burr-type3/cdf.h"
#include "stdlib/math/base/assert/is_nan.h"
#include "stdlib/math/base/special/pow.h"
#include "stdlib/constants/float64/nan.h"

/**
* Evaluates the cumulative distribution function (CDF) for a Burr (type III) distribution with first shape parameter `c` and second shape parameter `d` at a value `x`.
*
* @param x    input value
* @param c    first shape parameter
* @param d    second shape parameter
* @return     evaluated CDF
*
* @example
* double y = stdlib_base_dists_burr_type3_cdf( 0.1, 1.0, 1.0 );
* // returns ~0.091
*/
double stdlib_base_dists_burr_type3_cdf( const double x, const double c, const double d ) {
	if (
		stdlib_base_is_nan( x ) ||
		stdlib_base_is_nan( c ) ||
		stdlib_base_is_nan( d ) ||
		c <= 0.0 ||
		d <= 0.0
	) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}
	if ( x <= 0.0 ) {
		return 0.0;
	}
	return stdlib_base_pow( 1.0 + stdlib_base_pow( x, -c ), -d );
}
