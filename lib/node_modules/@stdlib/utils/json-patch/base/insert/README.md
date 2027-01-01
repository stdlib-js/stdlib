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

# insert

> Immutably insert a value into an array according to a specified document path using structural sharing.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

This function immutably inserts a value into an array according to a specified document path. Only objects and arrays along the path are shallow-cloned; all other subtrees retain their original references (structural sharing).

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var insert = require( '@stdlib/utils/json-patch/base/insert' );
```

#### insert( document, tokens, value )

Immutably inserts a value into an array according to a specified document path using structural sharing.

```javascript
var doc = {
    'a': [ 1, 2, 3 ]
};
var out = insert( doc, [ 'a', '1' ], 99 );
// returns { 'a': [ 1, 99, 2, 3 ] }

var bool = ( doc.a === out.a );
// returns false

bool = ( doc === out );
// returns false
```

The `-` token is resolved to the array length, appending the value to the end of the array.

```javascript
var doc = [ 1, 2, 3 ];
var out = insert( doc, [ '-' ], 4 );
// returns [ 1, 2, 3, 4 ]
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   Only objects and arrays along the path are shallow-cloned. All other subtrees keep their original references (structural sharing).
-   The function assumes that `tokens` contains valid, safe reference tokens (e.g., excluding `__proto__`, `constructor`, and `prototype`).
-   The final container must be an array. The value is inserted before the given index via `splice( index, 0, value )`, shifting existing elements right.
-   The `-` token is resolved to `array.length` (i.e., append).
-   The function throws a `TypeError` if the first argument is not a plain object or an array.
-   The function throws an `Error` if `tokens` is empty (i.e., a root pointer), as insertion at the root is not supported.
-   The function throws a `TypeError` if an intermediate path segment references a non-traversable value (e.g., a string or number) or if the target container is not an array.
-   The function throws a `RangeError` if the resolved array index exceeds the array length.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var insert = require( '@stdlib/utils/json-patch/base/insert' );

// Insert an element into an array:
var doc = [ 1, 2, 3 ];
var out = insert( doc, [ '1' ], 99 );
console.log( out );
// => [ 1, 99, 2, 3 ]

// Append an element to an array:
doc = [ 1, 2, 3 ];
out = insert( doc, [ '-' ], 4 );
console.log( out );
// => [ 1, 2, 3, 4 ]

// Insert into a nested array:
doc = {
    'a': {
        'b': [ 1, 2 ]
    }
};
out = insert( doc, [ 'a', 'b', '1' ], 42 );
console.log( out );
/* =>
    {
        'a': {
            'b': [ 1, 42, 2 ]
        }
    }
*/

// Structural sharing (unchanged subtrees keep references):
doc = {
    'a': {
        'b': [ 1, 2 ]
    },
    'c': {
        'd': 3
    }
};
out = insert( doc, [ 'a', 'b', '0' ], 99 );
console.log( out.c === doc.c );
// => true
```

</section>

<!-- /.examples -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

</section>

<!-- /.links -->
