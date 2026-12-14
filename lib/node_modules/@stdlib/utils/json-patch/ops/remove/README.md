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

# remove

> Apply a [JSON Patch][json-patch] ([RFC 6902][rfc-6902]) `remove` operation to a document immutably.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

The `remove` operation removes the value at a target location specified by a [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]). The target location must exist. Depending on what the target location references, the operation performs one of the following:

-   If the target location specifies an object member, the member is removed from the object.
-   If the target location specifies an array index, the element at the specified index is removed from the array, and any elements above the specified index are shifted one position to the left.

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var remove = require( '@stdlib/utils/json-patch/ops/remove' );
```

#### remove( document, path )

Applies a [JSON Patch][json-patch] `remove` operation to a document immutably.

```javascript
var doc = {
    'foo': 'bar',
    'baz': 'qux'
};
var out = remove( doc, '/baz' );
// returns { 'foo': 'bar' }

var bool = ( doc === out );
// returns false
```

The function accepts the following arguments:

-   **document**: source JSON document (an object or an array).
-   **path**: [JSON Pointer][json-pointer] string referencing the target location.

When the target location specifies an array index, the function removes the element at that index and shifts any subsequent elements to the left.

```javascript
var doc = {
    'foo': [ 1, 2, 3 ]
};
var out = remove( doc, '/foo/1' );
// returns { 'foo': [ 1, 3 ] }
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function does **not** mutate the input document. Only objects and arrays along the target path are shallow-cloned. All other subtrees retain their original references (structural sharing).
-   The target location must exist. Otherwise, the function throws an error. In particular, as the `-` token on an array references a nonexistent element, the function throws an error when provided a path whose last reference token is `-`.
-   The root of a document cannot be removed, and, thus, the function throws an error when provided an empty string (i.e., a root pointer).
-   `__proto__`, `constructor`, and `prototype` reference tokens are rejected in order to prevent prototype pollution.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var remove = require( '@stdlib/utils/json-patch/ops/remove' );

var doc = {
    'foo': 'bar',
    'arr': [ 1, 2, 3 ],
    'a/b': 1,
    'm~n': 2
};

var out = remove( doc, '/foo' );
// returns { 'arr': [ 1, 2, 3 ], 'a/b': 1, 'm~n': 2 }

out = remove( doc, '/arr/0' );
// returns { 'foo': 'bar', 'arr': [ 2, 3 ], 'a/b': 1, 'm~n': 2 }

out = remove( doc, '/arr/2' );
// returns { 'foo': 'bar', 'arr': [ 1, 2 ], 'a/b': 1, 'm~n': 2 }

out = remove( doc, '/a~1b' );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'm~n': 2 }

out = remove( doc, '/m~0n' );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'a/b': 1 }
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
