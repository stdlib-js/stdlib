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

# WebAssembly SIMD Support

> Detect native [WebAssembly][webassembly] SIMD support.

<section class="usage">

## Usage

```javascript
var hasWebAssemblySimdSupport = require( '@stdlib/assert/has-wasm-simd-support' );
```

#### hasWebAssemblySimdSupport()

Detects if a runtime environment supports [WebAssembly][webassembly] SIMD.

```javascript
var bool = hasWebAssemblySimdSupport();
// returns <boolean>
```

</section>

<!-- /.usage -->

<section class="notes">

## Notes

-   A runtime environment may support standard [WebAssembly][webassembly] without supporting WebAssembly SIMD.

</section>

<!-- /.notes -->

<section class="examples">

## Examples

<!-- eslint no-undef: "error" -->

```javascript
var hasWebAssemblySimdSupport = require( '@stdlib/assert/has-wasm-simd-support' );

var bool = hasWebAssemblySimdSupport();
if ( bool ) {
    console.log( 'Environment has WebAssembly SIMD support.' );
} else {
    console.log( 'Environment lacks WebAssembly SIMD support.' );
}
```

</section>

<!-- /.examples -->

* * *

<section class="cli">

## CLI

<section class="usage">

### Usage

```text
Usage: has-wasm-simd-support [options]

Options:

  -h,    --help                Print this message.
  -V,    --version             Print the package version.
```

</section>

<!-- /.usage -->

<section class="examples">

### Examples

```bash
$ has-wasm-simd-support
<boolean>
```

</section>

<!-- /.examples -->

</section>

<!-- /.cli -->

<!-- Section for related `stdlib` packages. Do not manually edit this section, as it is automatically populated. -->

<section class="related">

</section>

<!-- /.related -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[webassembly]: https://webassembly.org/

</section>

<!-- /.links -->
