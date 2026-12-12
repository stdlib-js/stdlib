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

# dsyr

> Perform the symmetric rank 1 operation `A = alpha*x*x^T + A`.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var dsyr = require( '@stdlib/blas/base/ndarray/dsyr' );
```

#### dsyr( arrays )

Performs the symmetric rank 1 operation `A = alpha*x*x^T + A`, where `alpha` is a scalar, `x` is a one-dimensional ndarray, and `A` is an `N` by `N` symmetric matrix.

<!-- eslint-disable max-len -->

```javascript
var Float64Matrix = require( '@stdlib/ndarray/matrix/float64' );
var Float64Vector = require( '@stdlib/ndarray/vector/float64' );
var Int32Tensor0D = require( '@stdlib/ndarray/tensor0d/int32' );
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
var resolveEnum = require( '@stdlib/blas/base/matrix-triangle-resolve-enum' );

var x = new Float64Vector( [ 1.0, 2.0, 3.0 ] );
var A = new Float64Matrix( [ [ 1.0, 2.0, 3.0 ], [ 2.0, 1.0, 2.0 ], [ 3.0, 2.0, 1.0 ] ] );

var uplo = new Int32Tensor0D( resolveEnum( 'upper' ) );
var alpha = new Float64Tensor0D( 1.0 );

var y = dsyr( [ x, A, uplo, alpha ] );
// returns <ndarray>[ [ 2.0, 4.0, 6.0 ], [ 2.0, 5.0, 8.0 ], [ 3.0, 2.0, 10.0 ] ]

var bool = ( y === A );
// returns true
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   a one-dimensional input ndarray corresponding to `x`.
    -   a two-dimensional input/output ndarray corresponding to `A`.
    -   a zero-dimensional ndarray specifying whether the upper or lower triangular part of the symmetric matrix `A` should be referenced.
    -   a zero-dimensional ndarray containing a scalar constant corresponding to `alpha`.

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
var zeros = require( '@stdlib/ndarray/zeros' );
var Int32Tensor0D = require( '@stdlib/ndarray/tensor0d/int32' );
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
var resolveEnum = require( '@stdlib/blas/base/matrix-triangle-resolve-enum' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var dsyr = require( '@stdlib/blas/base/ndarray/dsyr' );

var opts = {
    'dtype': 'float64'
};

var x = discreteUniform( [ 3 ], 0, 10, opts );
var A = zeros( [ 3, 3 ], opts );

var uplo = new Int32Tensor0D( resolveEnum( 'upper' ) );
var alpha = new Float64Tensor0D( 1.0 );

var out = dsyr( [ x, A, uplo, alpha ] );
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
