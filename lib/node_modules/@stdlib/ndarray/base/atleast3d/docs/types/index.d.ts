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

import { ArrayLike } from '@stdlib/types/array';
import { ndarray } from '@stdlib/types/ndarray';

/**
* Converts a list of values (scalars and/or ndarrays) to ndarrays having at least three dimensions.
*
* @param arrays - array-like object containing a list of scalars and/or ndarrays
* @returns an array of ndarrays
*
* @example
* var array = require( '@stdlib/ndarray/array' );
* var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
*
* var x = array( [ [ [ 1.0, 2.0 ] ], [ [ 3.0, 4.0 ] ] ] );
* // returns <ndarray>[ [ [ 1.0, 2.0 ] ], [ [ 3.0, 4.0 ] ] ]
*
* var y = new Float64Tensor0D( 3.14 );
* // returns <ndarray>[ 3.14 ]
*
* var out = atleast3d( [ x, y ] );
* // returns [ <ndarray>, <ndarray> ]
*/
declare function atleast3d( arrays: ArrayLike<any> ): Array<ndarray>;


// EXPORTS //

export = atleast3d;
