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

# move

> Apply a [JSON Patch][json-patch] ([RFC 6902][rfc-6902]) `move` operation to a document immutably.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

The `move` operation removes the value at a location specified by a `from` [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]) and adds it to a target location specified by a `path` JSON Pointer. The operation is functionally identical to a `remove` operation on the `from` location, followed immediately by an `add` operation at the target location with the value that was just removed.

-   The `from` location must exist.
-   The `from` location must not be a proper prefix of the `path` location (i.e., a value cannot be moved into one of its children).
-   As the `add` operation is applied after the `remove` operation, array indices in `path` refer to the array **after** the value has been removed.

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var move = require( '@stdlib/utils/json-patch/ops/move' );
```

#### move( document, from, path )

Applies a [JSON Patch][json-patch] `move` operation to a document immutably.

```javascript
var doc = {
    'foo': 'bar',
    'baz': 'qux'
};
var out = move( doc, '/baz', '/boo' );
// returns { 'foo': 'bar', 'boo': 'qux' }

var bool = ( doc === out );
// returns false
```

The function accepts the following arguments:

-   **document**: source JSON document (an object or an array).
-   **from**: [JSON Pointer][json-pointer] string referencing the location of the value to move.
-   **path**: [JSON Pointer][json-pointer] string referencing the target location.

When moving an array element within the same array, the target index refers to the array after the element has been removed.

```javascript
var doc = {
    'foo': [ 'all', 'grass', 'cows', 'eat' ]
};
var out = move( doc, '/foo/1', '/foo/3' );
// returns { 'foo': [ 'all', 'cows', 'eat', 'grass' ] }
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function does **not** mutate the input document. Only objects and arrays along the `from` and `path` locations are shallow-cloned. All other subtrees retain their original references (structural sharing).
-   When `from` and `path` are equal, the function returns the input document.
-   The parent of the target location must exist after the value has been removed. Otherwise, the function throws an error. When the target location specifies an array index, the index must not be greater than the number of elements in the array. Otherwise, the function throws a `RangeError`.
-   `__proto__`, `constructor`, and `prototype` reference tokens are rejected in order to prevent prototype pollution.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var move = require( '@stdlib/utils/json-patch/ops/move' );

var doc = {
    'foo': 'bar',
    'arr': [ 1, 2, 3 ],
    'obj': {}
};

var out = move( doc, '/foo', '/obj/foo' );
// returns { 'arr': [ 1, 2, 3 ], 'obj': { 'foo': 'bar' } }

out = move( doc, '/arr/0', '/arr/-' );
// returns { 'foo': 'bar', 'arr': [ 2, 3, 1 ], 'obj': {} }

out = move( doc, '/arr/2', '/arr/0' );
// returns { 'foo': 'bar', 'arr': [ 3, 1, 2 ], 'obj': {} }

out = move( doc, '/obj', '/a~1b' );
// returns { 'foo': 'bar', 'arr': [ 1, 2, 3 ], 'a/b': {} }

out = move( doc, '/arr', '' );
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
