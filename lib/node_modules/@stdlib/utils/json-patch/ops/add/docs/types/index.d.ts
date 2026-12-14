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
* Applies a JSON Patch `add` operation to a document immutably.
*
* @param document - source JSON document
* @param path - JSON Pointer string
* @param value - value to add
* @throws first argument must be an object or an array
* @throws second argument must be a string
* @throws second argument must be a valid JSON Pointer
* @throws tokens must not be prototype pollution vectors
* @throws parent of the target location must be an existing object or array
* @throws array index must not exceed array length
* @returns new document with the value added
*
* @example
* var doc = { 'foo': [ 1, 2, 3 ] };
* var out = add( doc, '/foo/-', 4 );
* // returns { 'foo': [ 1, 2, 3, 4 ] }
*
* @example
* var doc = { 'foo': 'bar' };
* var out = add( doc, '/baz', 'qux' );
* // returns { 'foo': 'bar', 'baz': 'qux' }
*
* @example
* var doc = { 'foo': [ 1, 2, 3 ] };
* var out = add( doc, '/foo/1', 99 );
* // returns { 'foo': [ 1, 99, 2, 3 ] }
*/
declare function add( document: Record<string, any> | Array<any>, path: string, value: any ): any;


// EXPORTS //

export = add;
