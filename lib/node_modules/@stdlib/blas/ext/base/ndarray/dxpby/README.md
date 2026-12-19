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

# dxpby

> Add a one-dimensional double-precision floating-point ndarray to a second one-dimensional double-precision floating-point ndarray multiplied by a scalar constant.

<section class="intro">

This BLAS extension implements the operation

<!-- <equation class="equation" label="eq:xpby" align="center" raw="\mathbf{y} = \mathbf{x} + \beta \mathbf{y}" alt="Equation for xpby operation."> -->

```math
\mathbf{y} = \mathbf{x} + \beta \mathbf{y}
```

<!-- <div class="equation" align="center" data-raw-text="\mathbf{y} = \mathbf{x} + \beta \mathbf{y}" data-equation="eq:xpby">
    <img src="https://cdn.jsdelivr.net/gh/stdlib-js/stdlib@1e9347953a0a5cd40ccc11505a0c31d9e87ddbff/lib/node_modules/@stdlib/blas/ext/base/ndarray/dxpby/docs/img/equation_xpby.svg" alt="Equation for xpby operation.">
    <br>
</div> -->

<!-- </equation> -->

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var dxpby = require( '@stdlib/blas/ext/base/ndarray/dxpby' );
```

#### dxpby( arrays )

Adds a one-dimensional double-precision floating-point ndarray to a second one-dimensional double-precision floating-point ndarray multiplied by a scalar constant.

```javascript
var Float64Vector = require( '@stdlib/ndarray/vector/float64' );
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );

var x = new Float64Vector( [ 1.0, 2.0, 3.0, 4.0, 5.0 ] );
var y = new Float64Vector( [ 2.0, 3.0, 4.0, 5.0, 6.0 ] );

var beta = new Float64Tensor0D( 3.0 );

dxpby( [ x, y, beta ] );
// y => <ndarray>[ 7.0, 11.0, 15.0, 19.0, 23.0 ]
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   a one-dimensional input ndarray.
    -   a one-dimensional output ndarray.
    -   a zero-dimensional ndarray containing the scalar constant by which to multiply the output ndarray.

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   The output ndarray is modified **in-place** (i.e., the output ndarray is **mutated**).

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var discreteUniform = require( '@stdlib/random/discrete-uniform' );
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var ndarraylike2scalar = require( '@stdlib/ndarray/ndarraylike2scalar' );
var dxpby = require( '@stdlib/blas/ext/base/ndarray/dxpby' );

var opts = {
    'dtype': 'float64'
};

var x = discreteUniform( [ 10 ], -100, 100, opts );
console.log( ndarray2array( x ) );

var y = discreteUniform( [ 10 ], -100, 100, opts );
console.log( ndarray2array( y ) );

var beta = new Float64Tensor0D( 3.0 );
console.log( 'Beta: %d', ndarraylike2scalar( beta ) );

dxpby( [ x, y, beta ] );
console.log( ndarray2array( y ) );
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
