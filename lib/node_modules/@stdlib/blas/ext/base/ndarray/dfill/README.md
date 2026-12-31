<!--

@license Apache-2.0

Copyright (c) 2026 The Stdlib Authors.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

   http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.

-->

# dfill

> Fill a one-dimensional double-precision floating-point ndarray with a specified scalar constant.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var dfill = require( '@stdlib/blas/ext/base/ndarray/dfill' );
```

#### dfill( arrays )

Fills a one-dimensional double-precision floating-point ndarray with a specified scalar constant.

```javascript
var Float64Vector = require( '@stdlib/ndarray/vector/float64' );
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );

var x = new Float64Vector( [ 1.0, -2.0, 3.0, -4.0, 5.0, -6.0 ] );

var alpha = new Float64Tensor0D( 5.0 );
var start = new GenericTensor0D( 0 );
var end = new GenericTensor0D( 2 );

dfill( [ x, alpha, start, end ] );
// x => <ndarray>[ 5.0, 5.0, 3.0, -4.0, 5.0, -6.0 ]
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   a one-dimensional input ndarray.
    -   a zero-dimensional ndarray containing the scalar constant.
    -   a zero-dimensional ndarray containing the starting index (inclusive).
    -   a zero-dimensional ndarray containing the ending index (exclusive).

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   The input ndarray is modified **in-place** (i.e., the input ndarray is **mutated**).
-   If a specified `start` or `end` index is negative, the function resolves the respective index by counting backward from the last element (where `-1` refers to the last element).

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var ndarraylike2scalar = require( '@stdlib/ndarray/ndarraylike2scalar' );
var zeros = require( '@stdlib/ndarray/zeros' );
var dfill = require( '@stdlib/blas/ext/base/ndarray/dfill' );

var opts = {
    'dtype': 'float64'
};

var x = zeros( [ 20 ], opts );
console.log( ndarray2array( x ) );

var alpha = new Float64Tensor0D( 5.0 );
console.log( 'Alpha: %d', ndarraylike2scalar( alpha ) );

var start = new GenericTensor0D( 5 );
console.log( 'Start Index: %d', ndarraylike2scalar( start ) );

var end = new GenericTensor0D( 15 );
console.log( 'End Index: %d', ndarraylike2scalar( end ) );

dfill( [ x, alpha, start, end ] );
console.log( ndarray2array( x ) );
```

</section>

<!-- /.examples -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

</section>

<!-- /.links -->
