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

# replace

> Apply a [JSON Patch][json-patch] ([RFC 6902][rfc-6902]) `replace` operation to a document immutably.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

The `replace` operation replaces the value at a target location specified by a [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]) with a new value. The target location must exist. Depending on what the target location references, the operation performs one of the following:

-   If the target location is the root of the document, the value replaces the entire document.
-   If the target location specifies an object member, the member's value is replaced.
-   If the target location specifies an array index, the element at the specified index is replaced, and the array length is unchanged.

The operation is functionally identical to a `remove` operation for a value, followed immediately by an `add` operation at the same location with the replacement value.

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var replace = require( '@stdlib/utils/json-patch/ops/replace' );
```

#### replace( document, path, value )

Applies a [JSON Patch][json-patch] `replace` operation to a document immutably.

```javascript
var doc = {
    'foo': 'bar',
    'baz': 'qux'
};
var out = replace( doc, '/baz', 'boo' );
// returns { 'foo': 'bar', 'baz': 'boo' }

var bool = ( doc === out );
// returns false
```

The function accepts the following arguments:

-   **document**: source JSON document (an object or an array).
-   **path**: [JSON Pointer][json-pointer] string referencing the target location.
-   **value**: replacement value.

When the target location specifies an array index, the function replaces the element at that index.

```javascript
var doc = {
    'foo': [ 1, 2, 3 ]
};
var out = replace( doc, '/foo/1', 99 );
// returns { 'foo': [ 1, 99, 3 ] }
```

When provided an empty string (i.e., a root pointer), the function returns a copy of `value` (i.e., root replacement).

```javascript
var doc = {
    'foo': 'bar'
};
var out = replace( doc, '', [ 1, 2, 3 ] );
// returns [ 1, 2, 3 ]
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function does **not** mutate the input document. Only objects and arrays along the target path are shallow-cloned. All other subtrees retain their original references (structural sharing).
-   The function deep copies the provided `value`, and, thus, subsequent mutations of `value` do not affect the returned document.
-   The target location must exist. Otherwise, the function throws an error. In particular, as the `-` token on an array references a nonexistent element, the function throws an error when provided a path whose last reference token is `-`.
-   `__proto__`, `constructor`, and `prototype` reference tokens are rejected in order to prevent prototype pollution.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var replace = require( '@stdlib/utils/json-patch/ops/replace' );

var doc = {
    'foo': 'bar',
    'arr': [ 1, 2, 3 ],
    'a/b': 1
};

var out = replace( doc, '/foo', 'beep' );
// returns { 'foo': 'beep', 'arr': [ 1, 2, 3 ], 'a/b': 1 }

out = replace( doc, '/arr/0', 99 );
// returns { 'foo': 'bar', 'arr': [ 99, 2, 3 ], 'a/b': 1 }

out = replace( doc, '/arr', [ 4, 5 ] );
// returns { 'foo': 'bar', 'arr': [ 4, 5 ], 'a/b': 1 }

out = replace( doc, '/a~1b', 2 );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'a/b': 2 }

out = replace( doc, '', [ 1, 2 ] );
// returns [ 1, 2 ]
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
