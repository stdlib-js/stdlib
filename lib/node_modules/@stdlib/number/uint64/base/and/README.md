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

# and

> Compute the bitwise AND of two 64-bit unsigned integers.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var and = require( '@stdlib/number/uint64/base/and' );
```

#### and( a, b )

Computes the bitwise AND of two 64-bit unsigned integers.

```javascript
var Uint64 = require( '@stdlib/number/uint64/ctor' );

var a = new Uint64( 5 );
var b = new Uint64( 3 );

var v = and( a, b );
// returns <Uint64>[ 1n ]
```

The function supports the following parameters:

-   **a**: first 64-bit unsigned integer.
-   **b**: second 64-bit unsigned integer.

#### and.assign( ah, al, bh, bl, out, stride, offset )

Computes the bitwise AND of two 64-bit unsigned integers and assigns results to a provided output array.

```javascript
var Uint32Array = require( '@stdlib/array/uint32' );

var out = new Uint32Array( 2 );
var v = and.assign( 1, 2, 3, 4, out, 1, 0 );
// returns <Uint32Array>[ 1, 0 ]

var bool = ( out === v );
// returns true
```

The function supports the following parameters:

-   **ah**: high 32-bit word of the first 64-bit unsigned integer.
-   **al**: low 32-bit word of the first 64-bit unsigned integer.
-   **bh**: high 32-bit word of the second 64-bit unsigned integer.
-   **bl**: low 32-bit word of the second 64-bit unsigned integer.
-   **out**: output array.
-   **stride**: stride length for `out`.
-   **offset**: starting index for `out`.

#### and.strided( a, sa, oa, b, sb, ob, out, so, oo )

Computes the bitwise AND of two 64-bit unsigned integers stored in integer-valued strided array views and assigns results to a provided strided output array.

```javascript
var Uint32Array = require( '@stdlib/array/uint32' );

var a = new Uint32Array( [ 1, 2 ] );
var b = new Uint32Array( [ 3, 4 ] );
var out = new Uint32Array( 2 );

var v = and.strided( a, 1, 0, b, 1, 0, out, 1, 0 );
// returns <Uint32Array>[ 1, 0 ]

var bool = ( out === v );
// returns true
```

The function supports the following parameters:

-   **a**: first 64-bit unsigned integer strided array view containing interleaved 32-bit unsigned integer high and low order words.
-   **sa**: stride length for `a`.
-   **oa**: starting index for `a`.
-   **b**: second 64-bit unsigned integer strided array view containing interleaved 32-bit unsigned integer high and low order words.
-   **sb**: stride length for `b`.
-   **ob**: starting index for `b`.
-   **out**: output array.
-   **so**: stride length for `out`.
-   **oo**: starting index for `out`.

</section>

<!-- /.usage -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var words2uint64 = require( '@stdlib/number/uint64/ctor' ).of;
var lpad = require( '@stdlib/string/base/left-pad' );
var and = require( '@stdlib/number/uint64/base/and' );

// Define a mask that only keeps the middle 32 bits (bits 16 to 47):
var mask = words2uint64( 0x0000ffff, 0xffff0000 );

// Define a function for converting to 64-bit fixed length hex string:
function toHex64( x ) {
    return '0x'+lpad( x.toString( 16 ), 16, '0' );
}

var values = [
    words2uint64( 0x12345678, 0x9abcdef0 ),
    words2uint64( 0x11112222, 0x33334444 ),
    words2uint64( 0xaaaabbbb, 0xccccdddd ),
    words2uint64( 0xffffffff, 0xffffffff )
];

var i;
for ( i = 0; i < values.length; i++ ) {
    console.log( '%s & %s = %s', toHex64( values[ i ] ), toHex64( mask ), toHex64( and( values[ i ], mask ) ) );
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

<!-- <related-links> -->

<!-- </related-links> -->

</section>

<!-- /.links -->
