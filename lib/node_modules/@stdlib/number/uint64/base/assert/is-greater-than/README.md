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

# isGreaterThan

> Test whether a 64-bit unsigned integer is greater than another 64-bit unsigned integer.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var isGreaterThan = require( '@stdlib/number/uint64/base/assert/is-greater-than' );
```

#### isGreaterThan( a, b )

Tests whether a 64-bit unsigned integer `a` is greater than a 64-bit unsigned integer `b`.

```javascript
var Uint64 = require( '@stdlib/number/uint64/ctor' );

var a = new Uint64( 5678 );
var b = new Uint64( 1234 );

var out = isGreaterThan( a, b );
// returns true
```

The function supports the following parameters:

-   **a**: first 64-bit unsigned integer.
-   **b**: second 64-bit unsigned integer.

#### isGreaterThan.words( ah, al, bh, bl )

Tests whether a 64-bit unsigned integer is greater than another 64-bit unsigned integer using word comparison.

```javascript
var bool = isGreaterThan.words( 0, 10, 0, 5 );
// returns true

bool = isGreaterThan.words( 0, 5, 0, 10 );
// returns false
```

The function supports the following parameters:

-   **ah**: high 32-bit word of the first 64-bit unsigned integer.
-   **al**: low 32-bit word of the first 64-bit unsigned integer.
-   **bh**: high 32-bit word of the second 64-bit unsigned integer.
-   **bl**: low 32-bit word of the second 64-bit unsigned integer.

#### isGreaterThan.strided( a, strideA, offsetA, b, strideB, offsetB )

Tests whether a 64-bit unsigned integer is greater than another 64-bit unsigned integer stored in integer-valued strided array views.

```javascript
var Uint32Array = require( '@stdlib/array/uint32' );

var a = new Uint32Array( [ 0, 10 ] );
var b = new Uint32Array( [ 0, 5 ] );

var bool = isGreaterThan.strided( a, 1, 0, b, 1, 0 );
// returns true

b = new Uint32Array( [ 0, 15 ] );

bool = isGreaterThan.strided( a, 1, 0, b, 1, 0 );
// returns false
```

The function supports the following parameters:

-   **a**: first 64-bit unsigned integer strided array view containing interleaved 32-bit unsigned integer high and low order words.
-   **strideA**: stride length for `a`.
-   **offsetA**: starting index for `a`.
-   **b**: second 64-bit unsigned integer strided array view containing interleaved 32-bit unsigned integer high and low order words.
-   **strideB**: stride length for `b`.
-   **offsetB**: starting index for `b`.

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var Uint64 = require( '@stdlib/number/uint64/ctor' );
var parse = require( '@stdlib/number/uint64/parse' );
var isGreaterThan = require( '@stdlib/number/uint64/base/assert/is-greater-than' );

// Find the maximum in an array of `Uint64` values (including values above `2^53 - 1`):
var values = [
    new Uint64( 42 ),
    new Uint64( 123456 ),
    parse( '123456789012345678' ),
    new Uint64( 9876543210 ),
    parse( '9007199254740993' )
];

var max = values[ 0 ];
var i;
for ( i = 1; i < values.length; i += 1 ) {
    if ( isGreaterThan( values[ i ], max ) ) {
        max = values[ i ];
    }
}
console.log( '%s', max );
// => '123456789012345678'
```

</section>

<!-- /.examples -->

<!-- Section to include cited references. If references are included, add a horizontal rule *before* the section. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="references">

</section>

<!-- /.references -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

</section>

<!-- /.links -->
