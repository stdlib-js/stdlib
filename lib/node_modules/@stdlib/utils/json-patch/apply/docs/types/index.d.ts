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
* JSON Patch operation.
*/
interface Operation {
	/**
	* Operation name.
	*/
	op: string;

	/**
	* JSON Pointer referencing the target location.
	*/
	path: string;

	/**
	* JSON Pointer referencing the location from which to move or copy a value (required by `move` and `copy` operations).
	*/
	from?: string;

	/**
	* Operation value (required by `add`, `replace`, and `assert` operations).
	*/
	value?: any;
}

/**
* Applies a JSON Patch to a document immutably and atomically.
*
* @param document - source JSON document
* @param operations - JSON Patch operations
* @throws second argument must be an array
* @throws second argument must contain valid JSON Patch operations
* @throws each operation must succeed
* @returns new document
*
* @example
* var doc = {
*     'foo': 'bar'
* };
* var ops = [
*     {
*         'op': 'replace',
*         'path': '/foo',
*         'value': 'baz'
*     },
*     {
*         'op': 'add',
*         'path': '/qux',
*         'value': 42
*     }
* ];
* var out = apply( doc, ops );
* // returns { 'foo': 'baz', 'qux': 42 }
*/
declare function apply( document: any, operations: Array<Operation> ): any;


// EXPORTS //

export = apply;
