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

#include "stdlib/stats/base/dists/anglit/entropy.h"
#include "stdlib/math/base/assert/is_nan.h"
#include "stdlib/math/base/special/ln.h"
#include "stdlib/constants/float64/ln_two.h"
#include "stdlib/constants/float64/nan.h"

/**
* Returns the differential entropy of an anglit distribution with location parameter `mu` and scale parameter `sigma`.
*
* @param mu      location parameter
* @param sigma   scale parameter
* @return        entropy
*
* @example
* double y = stdlib_base_dists_anglit_entropy( 0.0, 1.0 );
* // returns ~0.307
*/
double stdlib_base_dists_anglit_entropy( const double mu, const double sigma ) {
	if (
		stdlib_base_is_nan( mu ) ||
		stdlib_base_is_nan( sigma ) ||
		sigma <= 0.0
	) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}

	return 1.0 - STDLIB_CONSTANT_FLOAT64_LN2 + stdlib_base_ln( sigma );
}
