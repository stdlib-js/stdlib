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

# ssymv

> Perform the matrix-vector operation `y = alpha*A*x + beta*y` for a symmetric matrix `A`.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var ssymv = require( '@stdlib/blas/base/ndarray/ssymv' );
```

#### ssymv( arrays )

Performs the matrix-vector operation `y = alpha*A*x + beta*y`, where `alpha` and `beta` are scalars, `x` and `y` are one-dimensional ndarrays, and `A` is an `N` by `N` symmetric matrix.

<!-- eslint-disable max-len -->

```javascript
var Float32Matrix = require( '@stdlib/ndarray/matrix/float32' );
var Float32Vector = require( '@stdlib/ndarray/vector/float32' );
var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
var Int32Tensor0D = require( '@stdlib/ndarray/tensor0d/int32' );
var resolveEnum = require( '@stdlib/blas/base/matrix-triangle-resolve-enum' );

var A = new Float32Matrix( [ [ 1.0, 2.0, 3.0 ], [ 2.0, 1.0, 2.0 ], [ 3.0, 2.0, 1.0 ] ] );
var x = new Float32Vector( [ 1.0, 2.0, 3.0 ] );
var y = new Float32Vector( [ 4.0, 5.0, 6.0 ] );

var uplo = new Int32Tensor0D( resolveEnum( 'upper' ) );
var alpha = new Float32Tensor0D( 3.0 );
var beta = new Float32Tensor0D( 2.0 );

var out = ssymv( [ A, x, y, uplo, alpha, beta ] );
// returns <ndarray>[ 50.0, 40.0, 42.0 ]

var bool = ( out === y );
// returns true
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   a two-dimensional input ndarray corresponding to `A`.
    -   a one-dimensional input ndarray corresponding to `x`.
    -   a one-dimensional input/output ndarray corresponding to `y`.
    -   a zero-dimensional ndarray specifying whether the upper or lower triangular part of the symmetric matrix `A` should be referenced.
    -   a zero-dimensional ndarray containing a scalar constant corresponding to `alpha`.
    -   a zero-dimensional ndarray containing a scalar constant corresponding to `beta`.

</section>

<!-- /.usage -->

<section class="notes">

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var discreteUniform = require( '@stdlib/random/discrete-uniform' );
var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
var Int32Tensor0D = require( '@stdlib/ndarray/tensor0d/int32' );
var resolveEnum = require( '@stdlib/blas/base/matrix-triangle-resolve-enum' );
var striu2tril = require( '@stdlib/blas/ext/base/ndarray/striu2tril' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var ssymv = require( '@stdlib/blas/base/ndarray/ssymv' );

var opts = {
    'dtype': 'float32'
};

var A = discreteUniform( [ 4, 4 ], 0, 10, opts );
var x = discreteUniform( [ 4 ], 0, 10, opts );
var y = discreteUniform( [ 4 ], 0, 10, opts );

var uplo = new Int32Tensor0D( resolveEnum( 'upper' ) );
var alpha = new Float32Tensor0D( 3.0 );
var beta = new Float32Tensor0D( 2.0 );

var k = new Int32Tensor0D( 1 );
striu2tril( [ A, A, k ] );

var out = ssymv( [ A, x, y, uplo, alpha, beta ] );
console.log( ndarray2array( out ) );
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
