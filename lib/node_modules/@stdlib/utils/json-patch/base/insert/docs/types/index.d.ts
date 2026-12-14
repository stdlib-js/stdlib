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
* Immutably inserts a value into an array according to a specified document path using structural sharing.
*
* @param document - source document
* @param tokens - array of reference tokens
* @param value - value to insert
* @throws first argument must be an object or an array
* @throws tokens must not be empty
* @throws intermediate path segments must reference objects or arrays
* @throws target container must be an array
* @throws array index must be within bounds
* @returns new document with the value inserted
*
* @example
* var doc = {
*     'a': [ 1, 2, 3 ]
* };
* var out = insert( doc, [ 'a', '1' ], 99 );
* // returns { 'a': [ 1, 99, 2, 3 ] }
*
* var bool = ( doc.a === out.a );
* // returns false
*
* bool = ( doc === out );
* // returns false
*/
declare function insert( document: Array<any> | Record<string, any>, tokens: Array<string>, value: any ): any;


// EXPORTS //

export = insert;
