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

# gxpby

> Add a one-dimensional ndarray to a second one-dimensional ndarray multiplied by a scalar constant.

<section class="intro">

This BLAS extension implements the operation

<!-- <equation class="equation" label="eq:xpby" align="center" raw="\mathbf{y} = \mathbf{x} + \beta \mathbf{y}" alt="Equation for xpby operation."> -->

```math
\mathbf{y} = \mathbf{x} + \beta \mathbf{y}
```

<!-- <div class="equation" align="center" data-raw-text="\mathbf{y} = \mathbf{x} + \beta \mathbf{y}" data-equation="eq:xpby">
    <img src="https://cdn.jsdelivr.net/gh/stdlib-js/stdlib@1e9347953a0a5cd40ccc11505a0c31d9e87ddbff/lib/node_modules/@stdlib/blas/ext/base/ndarray/gxpby/docs/img/equation_xpby.svg" alt="Equation for xpby operation.">
    <br>
</div> -->

<!-- </equation> -->

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var gxpby = require( '@stdlib/blas/ext/base/ndarray/gxpby' );
```

#### gxpby( arrays )

Adds a one-dimensional ndarray to a second one-dimensional ndarray multiplied by a scalar constant.

```javascript
var vector = require( '@stdlib/ndarray/vector/ctor' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );

var x = vector( [ 1.0, 2.0, 3.0, 4.0, 5.0 ], 'generic' );
var y = vector( [ 2.0, 3.0, 4.0, 5.0, 6.0 ], 'generic' );

var beta = new GenericTensor0D( 3.0 );

gxpby( [ x, y, beta ] );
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
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var ndarraylike2scalar = require( '@stdlib/ndarray/ndarraylike2scalar' );
var gxpby = require( '@stdlib/blas/ext/base/ndarray/gxpby' );

var opts = {
    'dtype': 'generic'
};

var x = discreteUniform( [ 10 ], -100, 100, opts );
console.log( ndarray2array( x ) );

var y = discreteUniform( [ 10 ], -100, 100, opts );
console.log( ndarray2array( y ) );

var beta = new GenericTensor0D( 3.0 );
console.log( 'Beta: %d', ndarraylike2scalar( beta ) );

gxpby( [ x, y, beta ] );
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
