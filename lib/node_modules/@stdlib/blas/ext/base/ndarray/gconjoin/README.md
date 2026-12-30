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

# gconjoin

> Return a string created by joining one-dimensional ndarray elements into a human-readable list using a conjunction.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var gconjoin = require( '@stdlib/blas/ext/base/ndarray/gconjoin' );
```

#### gconjoin( arrays )

Returns a string created by joining one-dimensional ndarray elements into a human-readable list using a conjunction.

```javascript
var vector = require( '@stdlib/ndarray/vector/ctor' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );

var x = vector( [ 1, 2, 3, 4 ], 'generic' );

var prefix = new GenericTensor0D( '' );
var suffix = new GenericTensor0D( '' );
var conjunction = new GenericTensor0D( 'and' );
var oxfordComma = new GenericTensor0D( true );

var out = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
// returns '1, 2, 3, and 4'
```

The function has the following parameters:

-   **arrays**: array-like object containing the following ndarrays:

    -   a one-dimensional input ndarray.
    -   a zero-dimensional ndarray containing a prefix string.
    -   a zero-dimensional ndarray containing a suffix string.
    -   a zero-dimensional ndarray containing the conjunction before the last element.
    -   a zero-dimensional ndarray containing a boolean specifying whether to include an Oxford comma.

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   If the input ndarray is empty, the function returns the prefix followed by the suffix.
-   If the input ndarray contains fewer than two elements, the conjunction is ignored.
-   If the input ndarray contains fewer than three elements, the Oxford comma option has no effect.
-   If an array element is either `null` or `undefined`, the function serializes the element as an empty string.

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var discreteUniform = require( '@stdlib/random/discrete-uniform' );
var GenericTensor0D = require( '@stdlib/ndarray/tensor0d/generic' );
var ndarray2array = require( '@stdlib/ndarray/to-array' );
var gconjoin = require( '@stdlib/blas/ext/base/ndarray/gconjoin' );

var opts = {
    'dtype': 'generic'
};

var x = discreteUniform( [ 5 ], -100, 100, opts );
console.log( ndarray2array( x ) );

var prefix = new GenericTensor0D( '[ ' );
var suffix = new GenericTensor0D( ' ]' );
var conjunction = new GenericTensor0D( 'and' );
var oxfordComma = new GenericTensor0D( true );

var out = gconjoin( [ x, prefix, suffix, conjunction, oxfordComma ] );
console.log( out );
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
