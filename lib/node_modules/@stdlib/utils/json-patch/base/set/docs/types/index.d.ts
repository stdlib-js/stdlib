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
* Immutably sets a value at a path in a document using structural sharing.
*
* @param document - source document
* @param tokens - array of reference tokens
* @param value - the value to set
* @throws first argument must be an object or an array
* @throws intermediate path segments must reference objects or arrays
* @throws array index must not exceed array length
* @returns new document with the value set at the specified path
*
* @example
* var doc = {
*     'a': {
*         'b': {
*             'c': 1
*         }
*     }
* };
* var out = set( doc, [ 'a', 'b', 'c' ], 99 );
* // returns { 'a': { 'b': { 'c': 99 } } }
*
* var bool = ( doc.a.b === out.a.b );
* // returns false
*
* bool = ( doc === out );
* // returns false
*/
declare function set( document: Array<any> | Record<string, any>, tokens: Array<string>, value: any ): any;


// EXPORTS //

export = set;
