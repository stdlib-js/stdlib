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

'use strict';

// MODULES //

var Boolean = require( '@stdlib/boolean/ctor' );
var base64ToUint8Array = require( '@stdlib/string/base/base64-to-uint8array' );


// VARIABLES //

// Minimal WebAssembly module containing 128-bit SIMD instructions (`i8x16.splat` and `i8x16.popcnt`):
var PROBE_BASE64 = 'AGFzbQEAAAABBQFgAAF7AwIBAAoKAQgAQQD9D/1iCw==';
var PROBE = null;


// MAIN //

/**
* Tests for native WebAssembly SIMD support.
*
* @returns {boolean} boolean indicating if an environment has native WebAssembly SIMD support
*
* @example
* var bool = hasWebAssemblySimdSupport();
* // returns <boolean>
*/
function hasWebAssemblySimdSupport() {
	if (
		typeof WebAssembly !== 'object' || // eslint-disable-line n/no-unsupported-features/node-builtins
		WebAssembly === null || // eslint-disable-line n/no-unsupported-features/node-builtins
		typeof WebAssembly.validate !== 'function' // eslint-disable-line n/no-unsupported-features/node-builtins
	) {
		return false;
	}
	try {
		if ( PROBE === null ) {
			PROBE = base64ToUint8Array( PROBE_BASE64 );
		}
		return Boolean( WebAssembly.validate( PROBE ) ); // eslint-disable-line n/no-unsupported-features/node-builtins
	} catch ( err ) { // eslint-disable-line no-unused-vars
		return false;
	}
}


// EXPORTS //

module.exports = hasWebAssemblySimdSupport;
