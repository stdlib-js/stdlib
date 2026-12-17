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
* Applies a JSON Patch `remove` operation to a document immutably.
*
* @param document - source JSON document
* @param path - JSON Pointer string
* @throws first argument must be an object or an array
* @throws second argument must be a string
* @throws second argument must be a valid JSON Pointer
* @throws tokens must not be prototype pollution vectors
* @throws cannot remove the root of the document
* @throws target location must exist
* @returns new document with the value removed
*
* @example
* var doc = { 'foo': 'bar', 'baz': 'qux' };
* var out = remove( doc, '/baz' );
* // returns { 'foo': 'bar' }
*
* @example
* var doc = { 'foo': [ 1, 2, 3 ] };
* var out = remove( doc, '/foo/1' );
* // returns { 'foo': [ 1, 3 ] }
*/
declare function remove( document: Record<string, any> | Array<any>, path: string ): any;


// EXPORTS //

export = remove;
