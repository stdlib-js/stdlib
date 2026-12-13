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

# drrss

> Calculate the square root of the [residual sum of squares][wikipedia-residual-sum-of-squares] of two one-dimensional double-precision floating-point ndarrays.

<section class="intro">

The square root of the [residual sum of squares][wikipedia-residual-sum-of-squares] is defined as

<!-- <equation class="equation" label="eq:sqrt_of_residual_sum_of_squares" align="center" raw="d = \sqrt{\sum_{i=0}^{N-1} (y_i - x_i)^2}" alt="Equation for the square root of residual sum of squares."> -->

```math
d = \sqrt{\sum_{i=0}^{N-1} (y_i - x_i)^2}
```

<!-- <div class="equation" align="center" data-raw-text="d = \sqrt{\sum_{i=0}^{N-1} (y_i - x_i)^2}" data-equation="eq:sqrt_of_residual_sum_of_squares">
    <img src="https://cdn.jsdelivr.net/gh/stdlib-js/stdlib@f89bff6f9eb5b66d7285c280a286bd36fc074619/lib/node_modules/@stdlib/blas/ext/base/ndarray/drrss/docs/img/equation_sqrt_of_residual_sum_of_squares.svg" alt="Equation for the square root of residual sum of squares.">
    <br>
</div> -->

<!-- </equation> -->

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var drrss = require( '@stdlib/blas/ext/base/ndarray/drrss' );
```

#### drrss( arrays )

Computes the square root of the [residual sum of squares][wikipedia-residual-sum-of-squares] of two one-dimensional double-precision floating-point ndarrays.

```javascript
var Float64Vector = require( '@stdlib/ndarray/vector/float64' );

var x = new Float64Vector( [ 1.0, 2.0, 2.0, -7.0 ] );
var y = new Float64Vector( [ 2.0, 1.0, 2.0, 1.0 ] );

var z = drrss( [ x, y ] );
// returns ~8.124
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   first one-dimensional input ndarray.
    -   second one-dimensional input ndarray.

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   If provided empty one-dimensional ndarrays, the function returns `0.0`.

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var discreteUniform = require( '@stdlib/random/discrete-uniform' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var drrss = require( '@stdlib/blas/ext/base/ndarray/drrss' );

var opts = {
    'dtype': 'float64'
};

var x = discreteUniform( [ 10 ], -100, 100, opts );
console.log( ndarray2array( x ) );

var y = discreteUniform( [ 10 ], -100, 100, opts );
console.log( ndarray2array( y ) );

var z = drrss( [ x, y ] );
console.log( z );
```

</section>

<!-- /.examples -->

<section class="references">

</section>

<!-- /.references -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[wikipedia-residual-sum-of-squares]: https://en.wikipedia.org/wiki/Residual_sum_of_squares

</section>

<!-- /.links -->
