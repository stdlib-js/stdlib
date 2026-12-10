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
* Tests if a JSON Pointer resolves to a value in a document.
*
* ## Notes
*
* -   Implements pointer resolution check per RFC 6901.
* -   The function returns `true` if the pointer resolves to an existing property or array element; otherwise, the function returns `false`.
* -   An empty string pointer refers to the root of the document, and the function returns `true` for any valid object or array.
* -   The `-` token on an array references the position after the last element (i.e., a nonexistent element), and, thus, the function returns `false`.
* -   `__proto__`, `constructor`, and `prototype` tokens are rejected to prevent prototype pollution.
*
* @param document - JSON document
* @param pointer - JSON Pointer string
* @throws first argument must be an object or an array
* @throws second argument must be a string
* @throws pointer must be an empty string or begin with `/`
* @throws tokens must not be prototype pollution vectors
* @returns boolean indicating if pointer resolves
*
* @example
* var bool = has( { 'foo': [ 'bar', 'baz' ] }, '/foo/0' );
* // returns true
*
* @example
* var bool = has( { 'foo': 'bar' }, '/foo' );
* // returns true
*
* @example
* var bool = has( { 'foo': 'bar' }, '/missing' );
* // returns false
*
* @example
* var bool = has( { 'foo': 'bar' }, '' );
* // returns true
*/
declare function has( document: Record<string, any> | Array<any>, pointer: string ): boolean;


// EXPORTS //

export = has;
