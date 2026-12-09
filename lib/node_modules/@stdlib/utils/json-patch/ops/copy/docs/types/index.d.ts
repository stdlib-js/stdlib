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
* Applies a JSON Patch `copy` operation to a document immutably.
*
* @param document - source JSON document
* @param from - JSON Pointer to copy from
* @param path - JSON Pointer to copy to
* @throws first argument must be an object or an array
* @throws second argument must be a string
* @throws third argument must be a string
* @throws second and third arguments must be valid JSON Pointers
* @throws tokens must not be prototype pollution vectors
* @throws `from` location must exist
* @throws parent of the target location must be an existing object or array
* @throws array index must not exceed array length
* @returns new document with the value copied
*
* @example
* var doc = { 'foo': { 'bar': 1 } };
* var out = copy( doc, '/foo/bar', '/baz' );
* // returns { 'foo': { 'bar': 1 }, 'baz': 1 }
*
* @example
* var doc = { 'foo': [ 1, 2, 3 ] };
* var out = copy( doc, '/foo', '/bar' );
* // returns { 'foo': [ 1, 2, 3 ], 'bar': [ 1, 2, 3 ] }
*/
declare function copy( document: Record<string, any> | Array<any>, from: string, path: string ): any;


// EXPORTS //

export = copy;
