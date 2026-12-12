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

# copy

> Apply a [JSON Patch][json-patch] ([RFC 6902][rfc-6902]) `copy` operation to a document immutably.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

The `copy` operation copies the value at a location specified by a `from` [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]) to a target location specified by a `path` JSON Pointer. The operation is functionally identical to an `add` operation at the target location using the value at the `from` location.

-   The `from` location must exist.
-   If the target location specifies an object member which already exists, the member's value is replaced.
-   If the target location specifies an array index, the value is inserted into the array at the specified index, and any elements at or above the specified index are shifted one position to the right.
-   If the target location specifies the `-` token on an array, the value is appended to the array.

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var copy = require( '@stdlib/utils/json-patch/ops/copy' );
```

#### copy( document, from, path )

Applies a [JSON Patch][json-patch] `copy` operation to a document immutably.

```javascript
var doc = {
    'foo': {
        'bar': 1
    }
};
var out = copy( doc, '/foo/bar', '/baz' );
// returns { 'foo': { 'bar': 1 }, 'baz': 1 }

var bool = ( doc === out );
// returns false
```

The function accepts the following arguments:

-   **document**: source JSON document (an object or an array).
-   **from**: [JSON Pointer][json-pointer] string referencing the location of the value to copy.
-   **path**: [JSON Pointer][json-pointer] string referencing the target location.

When the target location specifies an array index, the function inserts the copied value before the element at that index.

```javascript
var doc = {
    'foo': [ 1, 2, 3 ]
};
var out = copy( doc, '/foo/2', '/foo/0' );
// returns { 'foo': [ 3, 1, 2, 3 ] }
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function does **not** mutate the input document. Only objects and arrays along the target path are shallow-cloned. All other subtrees, including the subtree at the `from` location, retain their original references (structural sharing).
-   The function deep copies the value at the `from` location, and, thus, the copied value does not share references with the original value.
-   Unlike `move`, a value may be copied into one of its own children.
-   The parent of the target location must exist. Otherwise, the function throws an error. When the target location specifies an array index, the index must not be greater than the number of elements in the array. Otherwise, the function throws a `RangeError`.
-   `__proto__`, `constructor`, and `prototype` reference tokens are rejected in order to prevent prototype pollution.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var copy = require( '@stdlib/utils/json-patch/ops/copy' );

var doc = {
    'foo': 'bar',
    'arr': [ 1, 2, 3 ],
    'obj': {}
};

var out = copy( doc, '/foo', '/obj/foo' );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'obj': { 'foo': 'bar' } }

out = copy( doc, '/arr/2', '/arr/0' );
// returns { 'foo': 'bar', 'arr': [ 3, 1, 2, 3 ], 'obj': {} }

out = copy( doc, '/arr', '/a~1b' );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'obj': {}, 'a/b': [ 1, 2, 3 ] }

out = copy( doc, '/obj', '/obj/self' );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'obj': { 'self': {} } }

out = copy( doc, '/arr', '' );
// returns [ 1, 2, 3 ]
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
