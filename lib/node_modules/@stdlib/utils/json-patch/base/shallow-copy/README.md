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

# shallowCopy

> Return a shallow copy of a JSON document.

<!-- Package usage documentation. -->

<section class="usage">

## Usage

```javascript
var shallowCopy = require( '@stdlib/utils/json-patch/base/shallow-copy' );
```

#### shallowCopy( value )

Returns a shallow copy of a JSON document.

```javascript
var doc = {
    'a': 1,
    'b': {
        'c': 2
    }
};
var out = shallowCopy( doc );
// returns { 'a': 1, 'b': { 'c': 2 } }

var bool = ( out === doc );
// returns false

bool = ( out.b === doc.b );
// returns true
```

The function also supports arrays.

```javascript
var doc = [ 1, [ 2, 3 ] ];
var out = shallowCopy( doc );
// returns [ 1, [ 2, 3 ] ]

var bool = ( out[ 1 ] === doc[ 1 ] );
// returns true
```

The function returns a mutable copy of a frozen document.

<!-- TODO: update with `object/freeze` and `assert/is-frozen-object` once added -->

```javascript
var doc = Object.freeze( [ 1, 2, 3 ] );

var out = shallowCopy( doc );
// returns [ 1, 2, 3 ]

out.push( 4 );

var bool = Object.isFrozen( out );
// returns false
```

</section>

<!-- /.usage -->

<!-- Package usage notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

## Notes

-   The returned copy is always mutable (i.e., it is neither frozen nor sealed, even if `value` is).
-   An own `__proto__` property is copied as an own property, and, thus, does not change the prototype of the returned copy.

</section>

<!-- /.notes -->

<!-- Package usage examples. -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var objectKeys = require( '@stdlib/utils/keys' );
var parseJSON = require( '@stdlib/utils/parse-json' );
var shallowCopy = require( '@stdlib/utils/json-patch/base/shallow-copy' );

// Copy an object:
var doc = {
    'a': 1,
    'b': {
        'c': 2
    }
};
var out = shallowCopy( doc );

out.a = 3;
console.log( out );
// => { 'a': 3, 'b': { 'c': 2 } }

console.log( doc );
// => { 'a': 1, 'b': { 'c': 2 } }

console.log( out.b === doc.b );
// => true

// Copy an object having an own `__proto__` property:
doc = parseJSON( '{"__proto__":{"polluted":true},"a":1}' );
out = shallowCopy( doc );

console.log( objectKeys( out ) );
// => [ '__proto__', 'a' ]

console.log( out.polluted );
// => undefined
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
