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

#include "stdlib/stats/base/dists/wald/stdev.h"
#include "stdlib/math/base/assert/is_nan.h"
#include "stdlib/math/base/special/sqrt.h"
#include "stdlib/constants/float64/nan.h"

/**
* Returns the standard deviation for a Wald distribution with mean `mu` and shape parameter `lambda`.
*
* @param mu        mean
* @param lambda    shape parameter
* @return          standard deviation
*
* @example
* double y = stdlib_base_dists_wald_stdev( 2.0, 1.0 );
* // returns ~2.828
*/
double stdlib_base_dists_wald_stdev( const double mu, const double lambda ) {
	if (
		stdlib_base_is_nan( mu ) ||
		stdlib_base_is_nan( lambda ) ||
		lambda <= 0.0 ||
		mu <= 0.0
	) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}
	return stdlib_base_sqrt( ( mu * mu * mu ) / lambda );
}
