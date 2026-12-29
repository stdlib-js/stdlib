/*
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

// TypeScript Version: 4.1

/**
* Returns a shallow copy of a JSON document.
*
* @param value - input document
* @returns shallow copy
*
* @example
* var doc = {
*     'a': 1,
*     'b': {
*         'c': 2
*     }
* };
* var out = shallowCopy( doc );
* // returns { 'a': 1, 'b': { 'c': 2 } }
*
* var bool = ( out === doc );
* // returns false
*
* bool = ( out.b === doc.b );
* // returns true
*
* @example
* var doc = [ 1, [ 2, 3 ] ];
* var out = shallowCopy( doc );
* // returns [ 1, [ 2, 3 ] ]
*
* var bool = ( out[ 1 ] === doc[ 1 ] );
* // returns true
*/
declare function shallowCopy<T extends Array<any> | Record<string, any>>( value: T ): T;


// EXPORTS //

export = shallowCopy;
