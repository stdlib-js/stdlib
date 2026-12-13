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

#include "stdlib/stats/base/dists/erlang/quantile.h"
#include "stdlib/math/base/assert/is_nonnegative_integer.h"
#include "stdlib/stats/base/dists/gamma/quantile.h"
#include "stdlib/constants/float64/nan.h"

/**
* Evaluates the quantile function for an Erlang distribution with shape parameter `k` and rate parameter `lambda` at a probability `p`.
*
* @param p       input probability
* @param k       shape parameter
* @param lambda  rate parameter
* @return        evaluated quantile function
*
* @example
* double y = stdlib_base_dists_erlang_quantile( 0.8, 2.0, 1.0 );
* // returns ~2.994
*/
double stdlib_base_dists_erlang_quantile( const double p, const double k, const double lambda ) {
	if ( !stdlib_base_is_nonnegative_integer( k ) ) {
		return STDLIB_CONSTANT_FLOAT64_NAN;
	}
	return stdlib_base_dists_gamma_quantile( p, k, lambda );
}
