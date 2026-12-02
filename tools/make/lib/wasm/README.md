<!--

@license Apache-2.0

Copyright (c) 2017 The Stdlib Authors.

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

# WebAssembly

> WebAssembly commands.

<!-- Section to include introductory text. Make sure to keep an empty line after the intro `section` element and another before the `/section` close. -->

<section class="intro">

This directory contains [`make`][make] rules for managing WebAssembly.

</section>

<!-- /.intro -->

<!-- Usage documentation. -->

<section class="usage">

## Usage

```text
Usage: make <command> [<ENV_VAR>=<value> <ENV_VAR>=<value> ...]
```

### Commands

#### wasm

Compiles WebAssembly artifacts.

<!-- run-disable -->

```bash
$ make wasm
```

The command supports the following environment variables:

-   **PKGS_WASM_PATTERN**: package pattern; e.g., `blas/base/daxpy-wasm`.
-   **SIMD**: optional SIMD library for SIMD-enabled WebAssembly packages; e.g., `highway` (defaults to the `simd` option declared in a package's `manifest.json`).
-   **SIMD_DIR**: optional path to a SIMD library directory (defaults to `DEPS_HIGHWAY_BUILD_OUT` when using `highway` and that directory exists).

If unable to compile WebAssemby artifacts, the command prints an error message and tries compiling WebAssembly artifacts for the next package.

WebAssembly SIMD packages live in dedicated `/wasm/simd/` subnamespaces and declare a default `simd` option in `manifest.json`. The build script passes the `simd` option to library manifests only for WebAssembly packages whose `manifest.json` declares `simd` in `options`, leaving non-SIMD WebAssembly packages unaffected. Rebuilding a Highway-backed WebAssembly SIMD package requires Highway sources to be installed (for example, via `make install-deps-highway` or by setting `SIMD_DIR`).

Clean an affected package before rebuilding with different compiler flags.

#### clean-wasm

Removes all compiled and generated WebAssembly files.

<!-- run-disable -->

```bash
$ make clean-wasm
```

The command supports the following environment variables:

-   **PKGS_WASM_PATTERN**: package pattern; e.g., `blas/base/daxpy-wasm`.

</section>

<!-- /.usage -->

<!-- Section to include notes. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="notes">

</section>

<!-- /.notes -->

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[make]: https://www.gnu.org/software/make/

</section>

<!-- /.links -->
