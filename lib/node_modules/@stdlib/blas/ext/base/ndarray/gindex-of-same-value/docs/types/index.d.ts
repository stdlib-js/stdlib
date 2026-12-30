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

/// <reference types="@stdlib/types"/>

import { typedndarray } from '@stdlib/types/ndarray';

/**
* Returns the first index of an element in a one-dimensional ndarray which has the same value as a specified search element.
*
* ## Notes
*
* -   The function expects the following ndarrays:
*
*     -   a one-dimensional input ndarray.
*     -   a zero-dimensional ndarray containing the search element.
*     -   a zero-dimensional ndarray containing the index from which to begin searching.
*
* -   When searching for a search element, the function checks for equality using the same value algorithm. As a consequence, `NaN` values are considered equal, and `-0` and `+0` are considered distinct.
*
* @param arrays - array-like object containing ndarrays
* @returns index
*
* @example
* var vector = require( '@stdlib/ndarray/vector/ctor' );
* var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
*
* var x = vector( [ 1.0, 1.0, 3.0 ], 'generic' );
*
* var searchElement = new GenericTensor0D( 3.0 );
* var fromIndex = new GenericTensor0D( 0 );
*
* var v = gindexOfSameValue( [ x, searchElement, fromIndex ] );
* // returns 2
*/
declare function gindexOfSameValue( arrays: [ typedndarray<unknown>, typedndarray<unknown>, typedndarray<number> ] ): number;


// EXPORTS //

export = gindexOfSameValue;
