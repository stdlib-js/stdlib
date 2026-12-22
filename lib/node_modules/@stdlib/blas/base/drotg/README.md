<!--

@license Apache-2.0

Copyright (c) 2023 The Stdlib Authors.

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

# drotg

> Construct a Givens plane rotation.

<section class="usage">

## Usage

```javascript
var drotg = require( '@stdlib/blas/base/drotg' );
```

#### drotg( A, B, C, S )

Constructs a Givens plane rotation.

```javascript
var Float64Array = require( '@stdlib/array/float64' );

var A = new Float64Array( [ 0.0 ] );
var B = new Float64Array( [ 2.0 ] );
var C = new Float64Array( 1 );
var S = new Float64Array( 1 );

drotg( A, B, C, S );
// A => <Float64Array>[ 2.0 ]
// B => <Float64Array>[ 1.0 ]
// C => <Float64Array>[ 0.0 ]
// S => <Float64Array>[ 1.0 ]
```

The function has the following parameters:

-   **A**: [`Float64Array`][mdn-float64array] containing a single element which specifies the first rotational elimination parameter and is overwritten by `r`.
-   **B**: [`Float64Array`][mdn-float64array] containing a single element which specifies the second rotational elimination parameter and is overwritten by `z`.
-   **C**: [`Float64Array`][mdn-float64array] containing a single element which is overwritten by the cosine of the rotation.
-   **S**: [`Float64Array`][mdn-float64array] containing a single element which is overwritten by the sine of the rotation.

#### drotg.ndarray( A, offsetA, B, offsetB, C, offsetC, S, offsetS )

Constructs a Givens plane rotation using alternative indexing semantics.

```javascript
var Float64Array = require( '@stdlib/array/float64' );

var A = new Float64Array( [ 0.0 ] );
var B = new Float64Array( [ 2.0 ] );
var C = new Float64Array( 1 );
var S = new Float64Array( 1 );

drotg.ndarray( A, 0, B, 0, C, 0, S, 0 );
// A => <Float64Array>[ 2.0 ]
// B => <Float64Array>[ 1.0 ]
// C => <Float64Array>[ 0.0 ]
// S => <Float64Array>[ 1.0 ]
```

The function has the following parameters:

-   **A**: [`Float64Array`][mdn-float64array] containing an element which specifies the first rotational elimination parameter and is overwritten by `r`.
-   **offsetA**: index of the element in `A`.
-   **B**: [`Float64Array`][mdn-float64array] containing an element which specifies the second rotational elimination parameter and is overwritten by `z`.
-   **offsetB**: index of the element in `B`.
-   **C**: [`Float64Array`][mdn-float64array] containing an element which is overwritten by the cosine of the rotation.
-   **offsetC**: index of the element in `C`.
-   **S**: [`Float64Array`][mdn-float64array] containing an element which is overwritten by the sine of the rotation.
-   **offsetS**: index of the element in `S`.

While [`typed array`][mdn-typed-array] views mandate a view offset based on the underlying buffer, the offset parameters support indexing semantics based on starting indices. For example,

```javascript
var Float64Array = require( '@stdlib/array/float64' );

var A = new Float64Array( [ 0.0, 0.0 ] );
var B = new Float64Array( [ 0.0, 2.0 ] );
var C = new Float64Array( 2 );
var S = new Float64Array( 2 );

drotg.ndarray( A, 1, B, 1, C, 1, S, 1 );
// A => <Float64Array>[ 0.0, 2.0 ]
// B => <Float64Array>[ 0.0, 1.0 ]
// C => <Float64Array>[ 0.0, 0.0 ]
// S => <Float64Array>[ 0.0, 1.0 ]
```

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   `drotg()` corresponds to the [BLAS][blas] level 1 function [`drotg`][blas-drotg].

</section>

<!-- /.notes -->

<section class="examples">

## Examples

```javascript
var discreteUniform = require( '@stdlib/random/base/discrete-uniform' );
var Float64Array = require( '@stdlib/array/float64' );
var drotg = require( '@stdlib/blas/base/drotg' );

var A = new Float64Array( 1 );
var B = new Float64Array( 1 );
var C = new Float64Array( 1 );
var S = new Float64Array( 1 );

var i;
for ( i = 0; i < 100; i++ ) {
    A[ 0 ] = discreteUniform( -5, 5 );
    B[ 0 ] = discreteUniform( -5, 5 );
    drotg( A, B, C, S );
    console.log( 'r:', A[ 0 ], 'z:', B[ 0 ], 'c:', C[ 0 ], 's:', S[ 0 ] );
}
```

</section>

<!-- /.examples -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[blas]: http://www.netlib.org/blas

[blas-drotg]: https://www.netlib.org/lapack/explore-html/d7/dc5/group__rotg_gaafa91c51f75df6c3f2182032a221c2db.html#gaafa91c51f75df6c3f2182032a221c2db

[mdn-float64array]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Float64Array

[mdn-typed-array]: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/TypedArray

</section>

<!-- /.links -->
