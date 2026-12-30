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

# validate

> Validate the structure of a [JSON Patch][json-patch] ([RFC 6902][rfc-6902]) operations array.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

A JSON Patch is an array of operation objects. Each operation object must have an `op` property specifying the operation to perform and a `path` property specifying a [JSON Pointer][json-pointer] ([RFC 6901][rfc-6901]) which references the target location. Depending on the operation, an operation object must have additional properties:

-   `add`, `replace`, and `assert` operations must have a `value` property.
-   `move` and `copy` operations must have a `from` property specifying a [JSON Pointer][json-pointer] which references the location from which to move or copy a value.

</section>

<!-- /.intro -->

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var validate = require( '@stdlib/utils/json-patch/validate' );
```

#### validate( operations )

Validates the structure of a [JSON Patch][json-patch] operations array.

```javascript
var ops = [
    {
        'op': 'add',
        'path': '/foo',
        'value': 1
    },
    {
        'op': 'move',
        'from': '/foo',
        'path': '/bar'
    }
];
var err = validate( ops );
// returns null
```

If the operations array is invalid, the function returns an error describing the first validation failure.

```javascript
var ops = [
    {
        'op': 'add',
        'path': '/foo'
    }
];
var err = validate( ops );
// returns <TypeError>
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The function validates the structure of each operation (i.e., the presence and type of required properties). The function does **not** validate [JSON Pointer][json-pointer] syntax or target locations, as each operation should validate its JSON Pointers when a patch is applied.
-   The following operations are supported: `add`, `remove`, `replace`, `move`, `copy`, and `assert`. The `assert` operation corresponds to the `test` operation defined in [RFC 6902][rfc-6902].
-   Operation objects may have additional properties, which are ignored.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var validate = require( '@stdlib/utils/json-patch/validate' );

var ops = [
    {
        'op': 'add',
        'path': '/foo',
        'value': 'bar'
    },
    {
        'op': 'copy',
        'from': '/foo',
        'path': '/baz'
    },
    {
        'op': 'assert',
        'path': '/baz',
        'value': 'bar'
    }
];
var err = validate( ops );
// returns null

ops = [
    {
        'op': 'test',
        'path': '/foo',
        'value': 'bar'
    }
];
err = validate( ops );
// returns <TypeError>

ops = [
    {
        'op': 'move',
        'path': '/foo'
    }
];
err = validate( ops );
// returns <TypeError>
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
