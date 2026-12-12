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

# assert

> Apply a [JSON Patch][json-patch] ([RFC 6902][rfc-6902]) `assert` operation to a document.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

The `assert` operation (named `test` in [RFC 6902][rfc-6902]) tests whether the value at a target location specified by a [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]) is equal to a specified value. The target location must exist. Two values are considered equal if they are of the same JSON type and satisfy the following rules for that type:

-   **strings**: contain the same sequence of Unicode code points.
-   **numbers**: are numerically equal.
-   **arrays**: contain the same number of elements, and each element is equal to the element at the corresponding position in the other array.
-   **objects**: contain the same number of members, and each member is equal to a member in the other object having the same key (the order of members is **not** significant).
-   **literals** (`true`, `false`, and `null`): are the same.

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var assert = require( '@stdlib/utils/json-patch/ops/assert' );
```

#### assert( document, path, value )

Applies a [JSON Patch][json-patch] `assert` operation to a document.

```javascript
var doc = {
    'baz': 'qux',
    'foo': [ 'a', 2, 'c' ]
};
var bool = assert( doc, '/baz', 'qux' );
// returns true

bool = assert( doc, '/foo/1', 2 );
// returns true

bool = assert( doc, '/foo/1', '2' );
// returns false
```

The function accepts the following arguments:

-   **document**: source JSON document (an object or an array).
-   **path**: [JSON Pointer][json-pointer] string referencing the target location.
-   **value**: expected value.

The function performs a deep comparison, and, thus, supports comparing arrays and objects.

```javascript
var doc = {
    'foo': {
        'a': [ 1, 2 ],
        'b': null
    }
};
var expected = {
    'b': null,
    'a': [ 1, 2 ]
};
var bool = assert( doc, '/foo', expected );
// returns true
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function returns a boolean indicating whether the value at the target location equals the expected value and does **not** throw when the values differ. A caller applying a patch is responsible for treating a `false` result as an operation failure.
-   The function does **not** mutate the input document.
-   The target location must exist. Otherwise, the function throws an error. In particular, as the `-` token on an array references a nonexistent element, the function throws an error when provided a path whose last reference token is `-`.
-   `__proto__`, `constructor`, and `prototype` reference tokens are rejected in order to prevent prototype pollution.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var assert = require( '@stdlib/utils/json-patch/ops/assert' );

var doc = {
    'foo': 'bar',
    'arr': [ 1, 2, 3 ],
    'obj': {
        'a': 1,
        'b': 2
    },
    'a/b': null
};

var bool = assert( doc, '/foo', 'bar' );
// returns true

bool = assert( doc, '/arr/1', 2 );
// returns true

bool = assert( doc, '/arr', [ 1, 2 ] );
// returns false

bool = assert( doc, '/obj/a', '1' );
// returns false

bool = assert( doc, '/a~1b', null );
// returns true
```

</section>

<!-- /.examples -->

<!-- Section to include cited references. If references are included, add a horizontal rule *before* the section. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="references">

## References

-   [RFC 6902 - JavaScript Object Notation (JSON) Patch][rfc-6902]
-   [RFC 6901 - JavaScript Object Notation (JSON) Pointer][rfc-6901]

</section>

<!-- /.references -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[json-patch]: https://datatracker.ietf.org/doc/html/rfc6902

[json-pointer]: https://datatracker.ietf.org/doc/html/rfc6901

[rfc-6902]: https://datatracker.ietf.org/doc/html/rfc6902

[rfc-6901]: https://datatracker.ietf.org/doc/html/rfc6901

</section>

<!-- /.links -->
