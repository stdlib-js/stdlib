/**
* @license Apache-2.0
*
* Copyright (c) 2024 The Stdlib Authors.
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

#include "stdlib/math/base/special/lcmf.h"
#include "stdlib/math/base/assert/is_nanf.h"
#include "stdlib/math/base/special/gcdf.h"

/**
* Computes the least common multiple (lcm) of two single-precision floating-point numbers.
*
* @param a    integer
* @param b    integer
* @return     least common multiple
*
* @example
* float out = stdlib_base_lcmf( 21.0f, 6.0f );
* // returns 42.0f
*/
float stdlib_base_lcmf( const float a, const float b ) {
	float an;
	float bn;
	float d;

	if ( a < 0.0f ) {
		an = -a;
	} else {
		an = a;
	}
	if ( b < 0.0f ) {
		bn = -b;
	} else {
		bn = b;
	}

	// Note: we rely on `gcdf` to perform further argument validation...
	d = stdlib_base_gcdf( an, bn );
	if ( stdlib_base_is_nanf( d ) ) {
		return d;
	}
	if ( an == 0.0f || bn == 0.0f ) {
		return 0.0f;
	}
	return ( an / d ) * bn;
}
