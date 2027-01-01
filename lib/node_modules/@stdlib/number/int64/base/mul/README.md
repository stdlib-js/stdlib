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

# mul

> Multiply two 64-bit signed integers.

<section class="intro">

</section>

<!-- /.intro -->

<section class="usage">

## Usage

```javascript
var mul = require( '@stdlib/number/int64/base/mul' );
```

#### mul( a, b )

Multiplies two 64-bit signed integers.

```javascript
var Int64 = require( '@stdlib/number/int64/ctor' );

var a = new Int64( 5 );
var b = new Int64( 10 );

var v = mul( a, b );
// returns <Int64>[ 50n ]
```

The function supports the following parameters:

-   **a**: 64-bit signed integer.
-   **b**: 64-bit signed integer.

#### mul.assign( ah, al, bh, bl, out, stride, offset )

Multiplies two 64-bit signed integers and assigns results to a provided output array.

```javascript
var Uint32Array = require( '@stdlib/array/uint32' );

var out = new Uint32Array( 2 );
var v = mul.assign( 1, 2, 3, 4, out, 1, 0 );
// returns <Uint32Array>[ 10, 8 ]

var bool = ( out === v );
// returns true
```

The function supports the following parameters:

-   **ah**: high 32-bit word of the first 64-bit signed integer.
-   **al**: low 32-bit word of the first 64-bit signed integer.
-   **bh**: high 32-bit word of the second 64-bit signed integer.
-   **bl**: low 32-bit word of the second 64-bit signed integer.
-   **out**: output array.
-   **stride**: stride length for `out`.
-   **offset**: starting index for `out`.

#### mul.strided( a, sa, oa, b, sb, ob, out, so, oo )

Multiplies two 64-bit signed integers stored in integer-valued strided array views and assigns results to a provided strided output array.

```javascript
var Uint32Array = require( '@stdlib/array/uint32' );

var a = new Uint32Array( [ 1, 2 ] );
var b = new Uint32Array( [ 3, 4 ] );
var out = new Uint32Array( 2 );

var v = mul.strided( a, 1, 0, b, 1, 0, out, 1, 0 );
// returns <Uint32Array>[ 10, 8 ]

var bool = ( out === v );
// returns true
```

The function supports the following parameters:

-   **a**: first 64-bit signed integer strided array view containing interleaved 32-bit unsigned integer high and low order words.
-   **sa**: stride length for `a`.
-   **oa**: starting index for `a`.
-   **b**: second 64-bit signed integer strided array view containing interleaved 32-bit unsigned integer high and low order words.
-   **sb**: stride length for `b`.
-   **ob**: starting index for `b`.
-   **out**: output array.
-   **so**: stride length for `out`.
-   **oo**: starting index for `out`.

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   Unlike signed integer overflow in C, overflow behavior is well-defined and follows two's complement wraparound semantics.

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var Int64 = require( '@stdlib/number/int64/ctor' );
var mul = require( '@stdlib/number/int64/base/mul' );

// Multiplication of opposite signs:
var a = new Int64( 1e6 );
var b = new Int64( -1e6 );
var v = mul( a, b );
console.log( '%s * %s = %s', a, b, v );
// => '1000000 * -1000000 = -1000000000000'

// Multiplication of two negative numbers:
a = new Int64( -1e6 );
b = new Int64( -1e6 );
v = mul( a, b );
console.log( '%s * %s = %s', a, b, v );
// => '-1000000 * -1000000 = 1000000000000'

// Multiplication exceeding JavaScript's safe integer limit:
a = new Int64( 1000000007 );
b = new Int64( 1000000009 );
v = mul( a, b );
console.log( '%s * %s = %s', a, b, v );
// => '1000000007 * 1000000009 = 1000000016000000063'

// Signed two's complement multiplication overflow:
a = Int64.of( 0x40000000, 0x00000000 ); // 2^62 * 2
b = new Int64( 2 );
v = mul( a, b ); // -2^63
console.log( '%s * %s = %s', a, b, v );
// => '4611686018427387904 * 2 = -9223372036854775808'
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
