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

# gapxsum

> Add a scalar constant to each element in a one-dimensional ndarray and compute the sum.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var gapxsum = require( '@stdlib/blas/ext/base/ndarray/gapxsum' );
```

#### gapxsum( arrays )

Adds a scalar constant to each element in a one-dimensional ndarray and computes the sum.

```javascript
var vector = require( '@stdlib/ndarray/vector/ctor' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );

var x = vector( [ 1.0, 3.0, 4.0, 2.0 ], 'generic' );

var alpha = new GenericTensor0D( 5.0 );

var v = gapxsum( [ x, alpha ] );
// returns 30.0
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
var gapxsum = require( '@stdlib/blas/ext/base/ndarray/gapxsum' );

var opts = {
    'dtype': 'generic'
};

var x = discreteUniform( [ 10 ], -50, 50, opts );
console.log( ndarray2array( x ) );

var alpha = new GenericTensor0D( 5.0 );
console.log( 'Alpha: %d', ndarraylike2scalar( alpha ) );

var v = gapxsum( [ x, alpha ] );
console.log( v );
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
