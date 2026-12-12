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

# dspr

> Perform the symmetric rank 1 operation `A = alpha*x*x^T + A` for a symmetric matrix `A` supplied in packed form.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var dspr = require( '@stdlib/blas/base/ndarray/dspr' );
```

#### dspr( arrays )

Performs the symmetric rank 1 operation `A = alpha*x*x^T + A`, where `alpha` is a scalar, `x` is a one-dimensional ndarray, and `A` is a symmetric `N` by `N` matrix supplied in packed form.

```javascript
var Float64Vector = require( '@stdlib/ndarray/vector/float64' );
var Int8Tensor0D = require( '@stdlib/ndarray/tensor0d/int8' );
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
var resolveEnum = require( '@stdlib/blas/base/matrix-triangle-resolve-enum' );

var x = new Float64Vector( [ 1.0, 2.0, 3.0 ] );
var AP = new Float64Vector( [ 1.0, 2.0, 3.0, 1.0, 2.0, 1.0 ] );

var uplo = new Int8Tensor0D( resolveEnum( 'upper' ) );
var alpha = new Float64Tensor0D( 1.0 );

var y = dspr( [ x, AP, uplo, alpha ] );
// returns <ndarray>[ 2.0, 4.0, 6.0, 5.0, 8.0, 10.0 ]

var bool = ( y === AP );
// returns true
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   a one-dimensional input ndarray corresponding to `x`.
    -   a one-dimensional input/output ndarray corresponding to the packed form of `A`.
    -   a zero-dimensional ndarray specifying whether the upper or lower triangular part of `A` is supplied.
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
var Int8Tensor0D = require( '@stdlib/ndarray/tensor0d/int8' );
var Float64Tensor0D = require( '@stdlib/ndarray/tensor0d/float64' );
var resolveEnum = require( '@stdlib/blas/base/matrix-triangle-resolve-enum' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var dspr = require( '@stdlib/blas/base/ndarray/dspr' );

var opts = {
    'dtype': 'float64'
};

var x = discreteUniform( [ 4 ], 0, 10, opts );
var AP = discreteUniform( [ 10 ], 0, 10, opts );

var uplo = new Int8Tensor0D( resolveEnum( 'upper' ) );
var alpha = new Float64Tensor0D( 3.0 );

var out = dspr( [ x, AP, uplo, alpha ] );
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
