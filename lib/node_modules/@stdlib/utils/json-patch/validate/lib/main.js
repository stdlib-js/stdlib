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

var isArray = require( '@stdlib/assert/is-array' );
var isPlainObject = require( '@stdlib/assert/is-plain-object' );
var isString = require( '@stdlib/assert/is-string' ).isPrimitive;
var hasOwnProp = require( '@stdlib/assert/has-own-property' );
var contains = require( '@stdlib/array/base/assert/contains' ).factory;
var format = require( '@stdlib/string/format' );


// VARIABLES //

// Supported operation names:
var OPS = [
	'add',
	'remove',
	'replace',
	'move',
	'copy',
	'assert'
];

// Operations which require a `value` property:
var VALUE_OPS = [
	'add',
	'replace',
	'assert'
];

// Operations which require a `from` property:
var FROM_OPS = [
	'move',
	'copy'
];

var isOp = contains( OPS );
var isValueOp = contains( VALUE_OPS );
var isFromOp = contains( FROM_OPS );


// MAIN //

/**
* Validates the structure of a JSON Patch operations array.
*
* @param {*} operations - JSON Patch operations array
* @returns {(TypeError|null)} error object or null
*
* @example
* var ops = [
*     {
*         'op': 'add',
*         'path': '/foo',
*         'value': 1
*     }
* ];
* var err = validate( ops );
* // returns null
*
* @example
* var ops = [
*     {
*         'op': 'add',
*         'path': '/foo'
*     }
* ];
* var err = validate( ops );
* // returns <TypeError>
*/
function validate( operations ) {
	var op;
	var i;

	if ( !isArray( operations ) ) {
		return new TypeError( format( 'invalid argument. Must provide an array. Value: `%s`.', operations ) );
	}
	for ( i = 0; i < operations.length; i++ ) {
		op = operations[ i ];
		if ( !isPlainObject( op ) ) {
			return new TypeError( format( 'invalid argument. Each operation must be an object. Index: `%u`. Value: `%s`.', i, op ) );
		}
		if ( !hasOwnProp( op, 'op' ) || !isString( op.op ) ) {
			return new TypeError( format( 'invalid argument. Each operation must have an `op` property which is a string. Index: `%u`. Value: `%s`.', i, op.op ) );
		}
		if ( !isOp( op.op ) ) {
			return new TypeError( format( 'invalid argument. Each operation must have an `op` property which is one of the following: "%s". Index: `%u`. Value: `%s`.', OPS.join( '", "' ), i, op.op ) );
		}
		if ( !hasOwnProp( op, 'path' ) || !isString( op.path ) ) {
			return new TypeError( format( 'invalid argument. Each operation must have a `path` property which is a string. Index: `%u`. Value: `%s`.', i, op.path ) );
		}
		if ( isValueOp( op.op ) && !hasOwnProp( op, 'value' ) ) {
			return new TypeError( format( 'invalid argument. Each `%s` operation must have a `value` property. Index: `%u`.', op.op, i ) );
		}
		if ( isFromOp( op.op ) && ( !hasOwnProp( op, 'from' ) || !isString( op.from ) ) ) {
			return new TypeError( format( 'invalid argument. Each `%s` operation must have a `from` property which is a string. Index: `%u`. Value: `%s`.', op.op, i, op.from ) );
		}
	}
	return null;
}


// EXPORTS //

module.exports = validate;
