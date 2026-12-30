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

# dreplicate

> Replicate each element in a one-dimensional double-precision floating-point ndarray a specified number of times.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var dreplicate = require( '@stdlib/blas/ext/base/ndarray/dreplicate' );
```

#### dreplicate( arrays )

Replicates each element in a one-dimensional double-precision floating-point ndarray a specified number of times.

```javascript
var Float64Vector = require( '@stdlib/ndarray/vector/float64' );
var scalar2ndarray = require( '@stdlib/ndarray/from-scalar' );
var zeros = require( '@stdlib/ndarray/zeros' );

var x = new Float64Vector( [ 1.0, 2.0, 3.0 ] );
var out = zeros( [ 6 ], {
    'dtype': 'float64'
});

var k = scalar2ndarray( 2, {
    'dtype': 'generic'
});

var v = dreplicate( [ x, out, k ] );
// returns <ndarray>[ 1.0, 1.0, 2.0, 2.0, 3.0, 3.0 ]

var bool = ( v === out );
// returns true
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   a one-dimensional input ndarray.
    -   a one-dimensional output ndarray. Must have `N * k` elements, where `N` is the number of elements in the input ndarray, and `k` is the number of times to replicate each element.
    -   a zero-dimensional ndarray specifying the number of times to replicate each element.

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   If the input ndarray is empty or if `k` is less than or equal to zero, the function returns the output ndarray unchanged.

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var discreteUniform = require( '@stdlib/random/discrete-uniform' );
var scalar2ndarray = require( '@stdlib/ndarray/from-scalar' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var zeros = require( '@stdlib/ndarray/zeros' );
var dreplicate = require( '@stdlib/blas/ext/base/ndarray/dreplicate' );

var opts = {
    'dtype': 'float64'
};

var x = discreteUniform( [ 5 ], -100, 100, opts );
console.log( ndarray2array( x ) );

var k = scalar2ndarray( 3, {
    'dtype': 'generic'
});

var out = zeros( [ 15 ], opts );
console.log( ndarray2array( out ) );

var v = dreplicate( [ x, out, k ] );
console.log( ndarray2array( v ) );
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
