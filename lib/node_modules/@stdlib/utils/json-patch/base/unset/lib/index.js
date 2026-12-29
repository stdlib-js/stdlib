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
* Immutably unset a value according to a specified document path using structural sharing.
*
* @module @stdlib/utils/json-patch/base/unset
*
* @example
* var unset = require( '@stdlib/utils/json-patch/base/unset' );
*
* var doc = {
*     'a': {
*         'b': 1,
*         'c': 2
*     }
* };
* var out = unset( doc, [ 'a', 'b' ] );
* // returns { 'a': { 'c': 2 } }
*
* var bool = ( doc.a === out.a );
* // returns false
*
* bool = ( doc === out );
* // returns false
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
