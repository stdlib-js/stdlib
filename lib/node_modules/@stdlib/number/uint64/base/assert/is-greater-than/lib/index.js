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

/**
* Test whether a 64-bit unsigned integer is greater than another 64-bit unsigned integer.
*
* @module @stdlib/number/uint64/base/assert/is-greater-than
*
* @example
* var Uint64 = require( '@stdlib/number/uint64/ctor' );
* var isGreaterThan = require( '@stdlib/number/uint64/base/assert/is-greater-than' );
*
* var a = new Uint64( 5678 );
* var b = new Uint64( 1234 );
*
* var v = isGreaterThan( a, b );
* // returns true
*/

// MODULES //

var setReadOnly = require( '@stdlib/utils/define-nonenumerable-read-only-property' );
var main = require( './main.js' );
var words = require( './words.js' );
var strided = require( './strided.js' );


// MAIN //

setReadOnly( main, 'words', words );
setReadOnly( main, 'strided', strided );


// EXPORTS //

module.exports = main;

// exports: { "words": "main.words", "strided": "main.strided" }
