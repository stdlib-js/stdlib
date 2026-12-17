/**
* @license Apache-2.0
*
* Copyright (c) 2022 The Stdlib Authors.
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

// VARIABLES //

var SETTERS = {
	'complex128': setComplex128,
	'complex64': setComplex64,
	'uint64': setUint64,
	'int64': setInt64,
	'bool': setBoolean,
	'default': setArrayLike
};


// FUNCTIONS //

/**
* Sets an element in a `Complex128Array`.
*
* @private
* @param {Complex128Array} arr - input array
* @param {NonNegativeInteger} idx - element index
* @param {(Collection|Complex|ComplexArray)} value - value(s)
*
* @example
* var Complex128Array = require( '@stdlib/array/complex128' );
* var Complex128 = require( '@stdlib/complex/float64/ctor' );
*
* var arr = new Complex128Array( [ 1, 2, 3, 4 ] );
*
* setComplex128( arr, 1, new Complex128( 10.0, 11.0 ) );
* var v = arr.get( 1 );
* // returns <Complex128>[ 10.0, 11.0 ]
*/
function setComplex128( arr, idx, value ) {
	arr.set( value, idx );
}

/**
* Sets an element in a `Complex64Array`.
*
* @private
* @param {Complex64Array} arr - input array
* @param {NonNegativeInteger} idx - element index
* @param {(Collection|Complex|ComplexArray)} value - value(s)
*
* @example
* var Complex64Array = require( '@stdlib/array/complex64' );
* var Complex64 = require( '@stdlib/complex/float32/ctor' );
*
* var arr = new Complex64Array( [ 1, 2, 3, 4 ] );
*
* setComplex64( arr, 1, new Complex64( 10.0, 11.0 ) );
* var v = arr.get( 1 );
* // returns <Complex64>[ 10.0, 11.0 ]
*/
function setComplex64( arr, idx, value ) {
	arr.set( value, idx );
}

/**
* Sets an element in a `Uint64Array`.
*
* @private
* @param {Uint64Array} arr - input array
* @param {NonNegativeInteger} idx - element index
* @param {(Collection|Uint64|number|bigint)} value - value(s)
*
* @example
* var Uint64Array = require( '@stdlib/array/uint64' );
* var Uint64 = require( '@stdlib/number/uint64/ctor' );
*
* var arr = new Uint64Array( [ 1, 2, 3, 4 ] );
*
* setUint64( arr, 1, new Uint64( 10 ) );
* var v = arr.get( 1 );
* // returns <Uint64>[ 10n ]
*/
function setUint64( arr, idx, value ) {
	arr.set( value, idx );
}

/**
* Sets an element in an `Int64Array`.
*
* @private
* @param {Int64Array} arr - input array
* @param {NonNegativeInteger} idx - element index
* @param {(Collection|Int64|number|bigint)} value - value(s)
*
* @example
* var Int64Array = require( '@stdlib/array/int64' );
* var Int64 = require( '@stdlib/number/int64/ctor' );
*
* var arr = new Int64Array( [ 1, 2, 3, 4 ] );
*
* setInt64( arr, 1, new Int64( 10 ) );
* var v = arr.get( 1 );
* // returns <Int64>[ 10n ]
*/
function setInt64( arr, idx, value ) {
	arr.set( value, idx );
}

/**
* Sets an element in a `BooleanArray`.
*
* @private
* @param {BooleanArray} arr - input array
* @param {NonNegativeInteger} idx - element index
* @param {(Collection|boolean)} value - value(s)
*
* @example
* var BooleanArray = require( '@stdlib/array/bool' );
*
* var arr = new BooleanArray( [ true, false, true, false ] );
*
* setBoolean( arr, 1, true );
* var v = arr.get( 1 );
* // returns true
*/
function setBoolean( arr, idx, value ) {
	arr.set( value, idx );
}

/**
* Sets an element in an array-like object supporting the get/set protocol.
*
* @private
* @param {Collection} arr - input array
* @param {NonNegativeInteger} idx - element index
* @param {(Collection|Complex|ComplexArray)} value - value(s)
*
* @example
* var arr = [ 1, 2, 3, 4 ];
*
* function get( idx ) {
*    return arr[ idx ];
* }
*
* function set( value, idx ) {
*    arr[ idx ] = value;
* }
*
* arr.get = get;
* arr.set = set;
*
* setArrayLike( arr, 2, 10 );
*
* var v = arr[ 2 ];
* // returns 10
*/
function setArrayLike( arr, idx, value ) {
	arr.set( value, idx );
}


// MAIN //

/**
* Returns an accessor function for setting an element in an array-like object supporting the get/set protocol.
*
* @param {string} dtype - array dtype
* @returns {Function} accessor
*
* @example
* var Complex64Array = require( '@stdlib/array/complex64' );
* var Complex64 = require( '@stdlib/complex/float32/ctor' );
* var dtype = require( '@stdlib/array/dtype' );
*
* var arr = new Complex64Array( [ 1, 2, 3, 4 ] );
*
* var set = setter( dtype( arr ) );
* set( arr, 1, new Complex64( 10.0, 11.0 ) );
*
* var v = arr.get( 1 );
* // returns <Complex64>[ 10.0, 11.0 ]
*/
function setter( dtype ) {
	var f = SETTERS[ dtype ];
	if ( typeof f === 'function' ) {
		return f;
	}
	return SETTERS.default;
}


// EXPORTS //

module.exports = setter;
