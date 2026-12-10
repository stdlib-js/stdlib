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

# isArrayOfSafeTokens

> Test whether a value is an array of safe JSON Pointer reference tokens.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var isArrayOfSafeTokens = require( '@stdlib/utils/json-pointer/base/assert/is-array-of-safe-tokens' );
```

#### isArrayOfSafeTokens( value )

Tests whether a value is an array of safe JSON Pointer reference tokens.

```javascript
var bool = isArrayOfSafeTokens( [ 'foo', 'bar' ] );
// returns true

bool = isArrayOfSafeTokens( [ 'foo', '__proto__' ] );
// returns false

bool = isArrayOfSafeTokens( [ 'foo', 0 ] );
// returns false
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function returns `true` if provided an empty array, as an empty array (e.g., the parsed tokens of the root pointer `''`) contains no unsafe reference tokens.
-   The function returns `false` if provided an array-like object which is not an array.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var isArrayOfSafeTokens = require( '@stdlib/utils/json-pointer/base/assert/is-array-of-safe-tokens' );

var bool = isArrayOfSafeTokens( [ 'foo', 'bar' ] );
// returns true

bool = isArrayOfSafeTokens( [ 'foo', '0', '-' ] );
// returns true

bool = isArrayOfSafeTokens( [ 'foo', '__proto__' ] );
// returns false

bool = isArrayOfSafeTokens( [ 'constructor', 'prototype' ] );
// returns false

bool = isArrayOfSafeTokens( [ 'foo', 0 ] );
// returns false

bool = isArrayOfSafeTokens( [] );
// returns true

bool = isArrayOfSafeTokens( 'foo' );
// returns false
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
