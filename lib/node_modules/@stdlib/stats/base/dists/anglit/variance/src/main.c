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

#include "stdlib/stats/base/dists/anglit/variance.h"
#include "stdlib/constants/float64/nan.h"
#include "stdlib/math/base/assert/is_nan.h"

// (π^2/16) - (1/2):
static const double scalar = 0.11685027506808487;

/**
* Returns the variance for an anglit distribution with location `mu` and scale `sigma`.
*
* @param mu       location parameter
* @param sigma    scale parameter
* @return         variance
*
* @example
* double y = stdlib_base_dists_anglit_variance( 0.0, 1.0 );
* // returns ~0.117
*/
double stdlib_base_dists_anglit_variance( const double mu, const double sigma ) {
	if (
		stdlib_base_is_nan( mu ) ||
		stdlib_base_is_nan( sigma ) ||
		sigma <= 0.0
	) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}
	return ( sigma * sigma ) * scalar;
}
