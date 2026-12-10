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

# get

> Retrieve the value at a specified [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]) from a document.

<section class="usage">

## Usage

```javascript
var get = require( '@stdlib/utils/json-pointer/get' );
```

#### get( document, pointer )

Retrieves the value at a specified [JSON Pointer][json-pointer] from a document.

```javascript
var obj = {
    'foo': [ 'bar', 'baz' ]
};
var out = get( obj, '/foo/0' );
// returns 'bar'

obj = {
    'foo': 'bar'
};
out = get( obj, '/foo' );
// returns 'bar'

out = get( obj, '' );
// returns { 'foo': 'bar' }

out = get( obj, '/missing' );
// returns undefined
```

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   Per [RFC 6901][rfc-6901], an empty string refers to the root of the document.
-   If a pointer references a nonexistent location in the document, the function returns `undefined`.
-   The `-` token on an array references the position after the last element (i.e., a nonexistent element), and, thus, the function returns `undefined`.
-   `__proto__`, `constructor`, and `prototype` tokens are rejected to prevent prototype pollution.

</section>

<!-- /.notes -->

<section class="examples">

<!-- eslint no-undef: "error" -->

## Examples

```javascript
var get = require( '@stdlib/utils/json-pointer/get' );

var doc = {
    'foo': [ 'bar', 'baz' ],
    '': 0,
    'a/b': 1,
    'm~n': 8
};

var out = get( doc, '/foo' );
// returns [ 'bar', 'baz' ]

out = get( doc, '/foo/0' );
// returns 'bar'

out = get( doc, '/' );
// returns 0

out = get( doc, '/a~1b' );
// returns 1

out = get( doc, '/m~0n' );
// returns 8

out = get( doc, '' );
// returns { 'foo': [ 'bar', 'baz' ], '': 0, 'a/b': 1, 'm~n': 8 }

out = get( doc, '/missing' );
// returns undefined
```

</section>

<!-- /.examples -->

<!-- Section to include cited references. If references are included, add a horizontal rule *before* the section. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="references">

## References

-   [RFC 6901 - JavaScript Object Notation (JSON) Pointer][rfc-6901]

</section>

<!-- /.references -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[json-pointer]: https://datatracker.ietf.org/doc/html/rfc6901

[rfc-6901]: https://datatracker.ietf.org/doc/html/rfc6901

</section>

<!-- /.links -->
