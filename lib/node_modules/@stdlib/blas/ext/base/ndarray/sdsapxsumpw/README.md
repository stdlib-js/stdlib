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

# sdsapxsumpw

> Add a scalar constant to each element in a one-dimensional single-precision floating-point ndarray and compute the sum using pairwise summation with extended accumulation.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var sdsapxsumpw = require( '@stdlib/blas/ext/base/ndarray/sdsapxsumpw' );
```

#### sdsapxsumpw( arrays )

Adds a scalar constant to each element in a one-dimensional single-precision floating-point ndarray and computes the sum using pairwise summation with extended accumulation.

```javascript
var Float32Vector = require( '@stdlib/ndarray/vector/float32' );
var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );

var x = new Float32Vector( [ 1.0, -2.0, 2.0 ] );

var alpha = new Float32Tensor0D( 5.0 );

var v = sdsapxsumpw( [ x, alpha ] );
// returns 16.0
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   a one-dimensional input ndarray.
    -   a zero-dimensional ndarray containing the scalar constant to add.

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   If provided an empty one-dimensional ndarray, the function returns `0.0`.
-   In general, pairwise summation is more numerically stable than ordinary recursive summation (i.e., "simple" summation), with slightly worse performance. While not the most numerically stable summation technique (e.g., compensated summation techniques such as the Kahan–Babuška-Neumaier algorithm are generally more numerically stable), pairwise summation strikes a reasonable balance between numerical stability and performance. If either numerical stability or performance is more desirable for your use case, consider alternative summation techniques.

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var discreteUniform = require( '@stdlib/random/discrete-uniform' );
var Float32Tensor0D = require( '@stdlib/ndarray/tensor0d/float32' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var ndarraylike2scalar = require( '@stdlib/ndarray/ndarraylike2scalar' );
var sdsapxsumpw = require( '@stdlib/blas/ext/base/ndarray/sdsapxsumpw' );

var opts = {
    'dtype': 'float32'
};

var x = discreteUniform( [ 10 ], -100, 100, opts );
console.log( ndarray2array( x ) );

var alpha = new Float32Tensor0D( 5.0 );
console.log( 'Alpha: %d', ndarraylike2scalar( alpha ) );

var v = sdsapxsumpw( [ x, alpha ] );
console.log( v );
```

</section>

<!-- /.examples -->

<section class="references">

## References

-   Higham, Nicholas J. 1993. "The Accuracy of Floating Point Summation." _SIAM Journal on Scientific Computing_ 14 (4): 783–99. doi:[10.1137/0914050][@higham:1993a].

</section>

<!-- /.references -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[@higham:1993a]: https://doi.org/10.1137/0914050

</section>

<!-- /.links -->
