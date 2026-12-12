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

# add

> Apply a [JSON Patch][json-patch] ([RFC 6902][rfc-6902]) `add` operation to a document immutably.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

The `add` operation adds a value at a target location specified by a [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]). Depending on what the target location references, the operation performs one of the following:

-   If the target location is the root of the document, the value replaces the entire document.
-   If the target location specifies an object member which does not exist, a new member is added to the object.
-   If the target location specifies an object member which already exists, the member's value is replaced.
-   If the target location specifies an array index, the value is inserted into the array at the specified index, and any elements at or above the specified index are shifted one position to the right.
-   If the target location specifies the `-` token on an array, the value is appended to the array.

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var add = require( '@stdlib/utils/json-patch/ops/add' );
```

#### add( document, path, value )

Applies a [JSON Patch][json-patch] `add` operation to a document immutably.

```javascript
var doc = {
    'foo': 'bar'
};
var out = add( doc, '/baz', 'qux' );
// returns { 'foo': 'bar', 'baz': 'qux' }

var bool = ( doc === out );
// returns false
```

The function accepts the following arguments:

-   **document**: source JSON document (an object or an array).
-   **path**: [JSON Pointer][json-pointer] string referencing the target location.
-   **value**: value to add.

When the target location specifies an array index, the function inserts the value before the element at that index.

```javascript
var doc = {
    'foo': [ 1, 2, 3 ]
};
var out = add( doc, '/foo/1', 99 );
// returns { 'foo': [ 1, 99, 2, 3 ] }
```

To append a value to an array, use the `-` token.

```javascript
var doc = {
    'foo': [ 1, 2, 3 ]
};
var out = add( doc, '/foo/-', 4 );
// returns { 'foo': [ 1, 2, 3, 4 ] }
```

When provided an empty string (i.e., a root pointer), the function returns a copy of `value` (i.e., root replacement).

```javascript
var doc = {
    'foo': 'bar'
};
var out = add( doc, '', [ 1, 2, 3 ] );
// returns [ 1, 2, 3 ]
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function does **not** mutate the input document. Only objects and arrays along the target path are shallow-cloned. All other subtrees retain their original references (structural sharing).
-   The function deep-copies the provided `value`, and, thus, subsequent mutations of `value` do not affect the returned document.
-   The target location does **not** need to exist; however, the object or array which will contain the value (i.e., the target location's parent) must exist. Otherwise, the function throws an error.
-   When the target location specifies an array index, the index must not be greater than the number of elements in the array. Otherwise, the function throws a `RangeError`.
-   `__proto__`, `constructor`, and `prototype` reference tokens are rejected in order to prevent prototype pollution.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var add = require( '@stdlib/utils/json-patch/ops/add' );

var doc = {
    'foo': 'bar',
    'arr': [ 1, 2, 3 ]
};

var out = add( doc, '/baz', 'qux' );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'baz': 'qux' }

out = add( doc, '/foo', 'beep' );
// returns { 'foo': 'beep', 'arr': [ 1, 2, 3 ] }

out = add( doc, '/arr/1', 99 );
// returns { 'foo': 'bar', 'arr': [ 1, 99, 2, 3 ] }

out = add( doc, '/arr/-', 4 );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3, 4 ] }

out = add( doc, '/a~1b', 1 );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'a/b': 1 }

out = add( doc, '', [ 1, 2 ] );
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
