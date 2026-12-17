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
* Returns a string created by joining one-dimensional ndarray elements into a human-readable list using a conjunction.
*
* ## Notes
*
* -   The function expects the following ndarrays:
*
*     -   a one-dimensional input ndarray.
*     -   a zero-dimensional ndarray containing a prefix string.
*     -   a zero-dimensional ndarray containing a suffix string.
*     -   a zero-dimensional ndarray containing the conjunction before the last element.
*     -   a zero-dimensional ndarray containing a boolean specifying whether to include an Oxford comma.
*
* @param arrays - array-like object containing ndarrays
* @returns joined string
*
* @example
* var vector = require( '@stdlib/ndarray/vector/ctor' );
* var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
*
* var x = vector( [ 1, 2, 3, 4 ], 'generic' );
*
* var prefix = new GenericTensor0D( '' );
* var suffix = new GenericTensor0D( '' );
* var conjunction = new GenericTensor0D( 'and' );
* var oxfordComma = new GenericTensor0D( true );
*
* var v = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
* // returns '1, 2, 3, and 4'
*/
declare function gconjoin<T = unknown>( arrays: [ typedndarray<T>, typedndarray<string>, typedndarray<string>, typedndarray<string>, typedndarray<boolean> ] ): string;


// EXPORTS //

export = gconjoin;
