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

# unset

> Immutably unset a value according to a specified document path using structural sharing.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

This function immutably unsets a value according to a specified document path. Only objects and arrays along the path are shallow-cloned; all other subtrees retain their original references (structural sharing).

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var unset = require( '@stdlib/utils/json-patch/base/unset' );
```

#### unset( document, tokens )

Immutably unsets a value according to a specified document path using structural sharing.

```javascript
var doc = {
    'a': {
        'b': 1,
        'c': 2
    }
};
var out = unset( doc, [ 'a', 'b' ] );
// returns { 'a': { 'c': 2 } }

var bool = ( doc.a === out.a );
// returns false

bool = ( doc === out );
// returns false
```

When the target container is an array, the element at the resolved index is removed, shifting subsequent elements left.

```javascript
var doc = {
    'a': [ 1, 2, 3 ]
};
var out = unset( doc, [ 'a', '1' ] );
// returns { 'a': [ 1, 3 ] }
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   Only objects and arrays along the path are shallow-cloned. All other subtrees keep their original references (structural sharing).
-   The function assumes that `tokens` contains valid, safe reference tokens (e.g., excluding `__proto__`, `constructor`, and `prototype`).
-   When the target container is an array, the element at the resolved index is removed via `splice( index, 1 )`, shifting subsequent elements left.
-   The function throws a `TypeError` if the first argument is not a plain object or an array.
-   The function throws an `Error` if `tokens` is empty (i.e., a root pointer), as the root of a document cannot be unset.
-   The function throws a `TypeError` if an intermediate path segment references a non-traversable value (e.g., a string or number).

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var unset = require( '@stdlib/utils/json-patch/base/unset' );

// Unset a value at a shallow path:
var doc = {
    'a': 1,
    'b': 2
};
var out = unset( doc, [ 'a' ] );
console.log( out );
/* =>
    {
        'b': 2
    }
*/

// Unset a value at a deep path:
doc = {
    'a': {
        'b': {
            'c': 1,
            'd': 2
        }
    }
};
out = unset( doc, [ 'a', 'b', 'c' ] );
console.log( out );
/* =>
    {
        'a': {
            'b': {
                'd': 2
            }
        }
    }
*/

// Unset an element from an array:
doc = {
    'x': [ 'a', 'b', 'c' ]
};
out = unset( doc, [ 'x', '1' ] );
console.log( out );
/* =>
    {
        'x': [ 'a', 'c' ]
    }
*/

// Structural sharing (unchanged subtrees keep references):
doc = {
    'a': {
        'b': 1,
        'c': 2
    },
    'd': {
        'e': 3
    }
};
out = unset( doc, [ 'a', 'b' ] );
console.log( out.d === doc.d );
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
