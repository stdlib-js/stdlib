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

# Adding a Data Type

> This document is intended to provide a step-by-step guide for adding a new numeric data type (dtype) across stdlib's `array`, `ndarray`, and `strided` namespaces.

Adding a dtype isn't one change to a registry. It's a sequence of changes across hundreds of packages, and the order matters: many packages iterate the dtype registries at runtime, so a dtype that appears in a registry before the packages downstream of it can handle it makes those packages fail. In summary, the process is as follows:

1.  Add the dtype's building blocks: its C enum slot, its scalar type, its assertions, and its typed-array constructor.
2.  Add the dtype to each namespace's registries, one layer at a time, from the casting tables to the list that dependents enumerate.
3.  Extend the utilities, dispatch layers, and kernels that operate on the dtype, one package per pull request.

It is **extremely important** to follow the order below. Each step assumes the steps before it have merged.

* * *

## Order

The steps below give one default order. Some of it is fixed and some is a choice; past rollouts (`bool`, `complex64`, `float16`) agreed on the fixed parts and differed on the rest.

**Fixed:**

-   The scalar type comes before the typed-array constructor that stores it.
-   The constructor and its assertion come before `array/ctors` and the array casting tables.
-   `@stdlib/array/dtypes` comes **last** in the array layer. Before that point, a package can accept the dtype when asked for it explicitly; after it, every package that loops over the list receives the dtype whether or not it's ready.
-   Within a namespace, packages go in dependency order (see [Ordering packages within a namespace](#ordering-packages-within-a-namespace)).

**A choice:** the ndarray casting tables (step 3) don't depend on the constructor, so they may land at any point after step 0. For `float16`, they landed a year before the constructor, and the same commit added `int64` and `uint64`.

**Also a choice, so far:** when `@stdlib/ndarray/dtypes` and `@stdlib/strided/dtypes` gain the dtype. This guide holds each to the end of its layer, as for `array/dtypes`, but past rollouts didn't always. `float16` joined `ndarray/dtypes` in the same week as the ndarray casting tables, a year before `Float16Array` existed, and joined `strided/dtypes` four months before strided dtype resolution supported it. `uint64` and `int64` have casting tables but aren't yet in either list.

### Ordering packages within a namespace

Use the topological sort tool, which lists packages with each package's dependencies before it. From the repository root:

```bash
node lib/node_modules/@stdlib/_tools/pkgs/toposort/bin/cli ./@stdlib/<namespace>
```

The directory argument is relative to `lib/node_modules`, not to the current directory. For example,

```bash
node lib/node_modules/@stdlib/_tools/pkgs/toposort/bin/cli ./@stdlib/array
```

prints 381 packages, starting with `@stdlib/array/uint8c` and `@stdlib/array/uint8`.

The tool sorts by `require` edges only. It doesn't know which packages _enumerate_ a registry, so it places `@stdlib/array/dtypes` near the top of the list (line 24 of 381), even though `array/dtypes` is one of the last packages to gain a new dtype. Take the order of everything else from the tool, and apply the "enumerated lists last" rule from [Order](#order) on top of it.

* * *

## Steps

### 0. Before you start

Confirm that the dtype has a slot in the C enumerations. These are typically reserved long before any JavaScript support exists: `float16` and `bool` had slots from 2018.

```bash
grep -n '<DTYPE>' lib/node_modules/@stdlib/ndarray/dtypes/include/stdlib/ndarray/dtypes.h lib/node_modules/@stdlib/strided/dtypes/include/stdlib/strided/dtypes.h
```

For example, `STDLIB_NDARRAY_UINT64` is on line 45 of `ndarray/dtypes.h`, and `STDLIB_NDARRAY_BFLOAT16` is present but commented out pending support.

Then open one RFC tracking issue per namespace. Each issue lists every package in the namespace as a checklist, and separates the few packages that need a runtime code change from the many that need only documentation and test updates. Contributors claim items from the list, and reviewers use it to keep pull requests to one package each. For example, [RFC #13193 "add float16 support across the `@stdlib/array` namespace"][stdlib-rfc-float16-array] and [RFC #14240 "add float16 support across the `@stdlib/ndarray` namespace"][stdlib-rfc-float16-ndarray].

### 1. Add the scalar type and its primitives

Add the scalar constructor, with its C header, and the primitives needed to convert, decompose, and compare values of the dtype:

-   `@stdlib/number/<dtype>/ctor`
-   `@stdlib/number/<dtype>/base/*` (conversions to and from other dtypes, word and bit access, arithmetic)
-   `@stdlib/number/<dtype>/base/assert/*`
-   `@stdlib/constants/<dtype>/*`
-   doctest support in `@stdlib/_tools/doctest/compare-values`, so that `// returns` annotations can show values of the dtype

For example, [#8871 "feat: add `number/float16/ctor`"][stdlib-pr-float16-ctor], followed by about 40 `@stdlib/constants/float16/*` packages, tracked in [RFC #9061 "tracking issue for missing float16 constants"][stdlib-issue-float16-constants] to avoid duplicate pull requests.

### 2. Add type-detection assertions

Add the assertion for the array type:

-   `@stdlib/assert/is-<dtype>array`
-   `@stdlib/assert/has-<dtype>array-support`, only if a native constructor for the dtype may exist on the host
-   the constructor's name in the list of globals in `etc/eslint/rules/stdlib.js`, if the lint rules should require the stdlib package rather than the global

For example, [#7273 "feat: add `assert/is-float16array`"][stdlib-pr-is-float16array] and [#7347 "feat: add `assert/has-float16array-support`"][stdlib-pr-has-float16array-support].

### 3. Add the dtype to the ndarray metadata and casting tables

Add the dtype, in both the JavaScript and the C implementation where a package has one, to:

-   `@stdlib/ndarray/base/dtype-char`
-   `@stdlib/ndarray/base/dtype2c`
-   `@stdlib/ndarray/base/dtype-desc`
-   `@stdlib/ndarray/base/dtype-alignment`
-   `@stdlib/ndarray/promotion-rules`
-   `@stdlib/ndarray/safe-casts`
-   `@stdlib/ndarray/same-kind-casts`
-   `@stdlib/ndarray/mostly-safe-casts`
-   `@stdlib/ndarray/next-dtype`

Don't add it to the list returned by `@stdlib/ndarray/dtypes` yet; that happens in step 7.

For example, for `uint64`, the casting tables are already done but the list isn't:

```javascript
var promotionRules = require( '@stdlib/ndarray/promotion-rules' );
var dtypes = require( '@stdlib/ndarray/dtypes' );

var dt = promotionRules( 'uint64', 'uint32' );
// returns 'uint64'

dt = promotionRules( 'foo', 'uint32' );
// returns null

var bool = ( dtypes().indexOf( 'uint64' ) >= 0 );
// returns false
```

### 4. Add the typed-array constructor

Add the constructor, `@stdlib/array/<dtype>`, then:

-   export it from the `@stdlib/array` namespace and the REPL
-   add its TypeScript array types to `@stdlib/types`
-   teach `@stdlib/assert/is-typed-array` to recognize it
-   add `@stdlib/strided/base/reinterpret-<dtype>`, which views the array's data as the typed array that stores it

The constructor must not depend, even indirectly, on the registries it will later be added to. `@stdlib/array/dtype` requires every typed-array constructor so that it can recognize their instances, so a constructor that reaches `array/dtype` through its own dependencies can't be registered there without creating a `require` cycle.

For example, [#7435 "feat: add `array/float16`"][stdlib-pr-array-float16] and [#11932 "feat: add `strided/base/reinterpret-float16`"][stdlib-pr-reinterpret-float16]. As a counterexample, `@stdlib/array/uint64` requires `@stdlib/array/base/copy`, which requires `@stdlib/array/base/resolve-getter`, which requires `@stdlib/array/dtype`. Two open pull requests remove that path: [#17054 "refactor: decouple `array/uint64` from `array/dtype`"][stdlib-pr-uint64-decouple] and [#17055 "refactor: decouple `number/uint64/ctor` from `array/dtype`"][stdlib-pr-uint64-ctor-decouple].

### 5. Add the dtype to the array registries

Add the dtype to the array registries, in this order:

1.  `@stdlib/array/ctors`, `@stdlib/array/typed-ctors`, and the `@stdlib/array/typed-*-ctors` family for the dtype's kind
2.  `@stdlib/array/safe-casts`, `@stdlib/array/same-kind-casts`, `@stdlib/array/mostly-safe-casts`, `@stdlib/array/promotion-rules`, and `@stdlib/array/next-dtype`
3.  `@stdlib/array/to-json` and `@stdlib/array/reviver`
4.  `@stdlib/array/base/getter` and `@stdlib/array/base/setter`
5.  `@stdlib/array/dtype`
6.  `@stdlib/array/dtypes`, last

For example, [#12703 "feat: add float16 datatype support in `array/ctors`"][stdlib-pr-float16-ctors] merged on 2026-06-08, alongside the casting tables. [#9809 "feat: add float16 datatype support in `array/dtypes`"][stdlib-pr-float16-dtypes] was opened months earlier but held until 2026-06-23.

### 6. Add support to the array utilities

Work through the `@stdlib/array` RFC checklist from step 0 in the order the toposort tool gives: the creation functions (`zeros`, `ones`, `full`, `empty`, `filled`, `nans`, and their `*-like` variants), `convert`, `min-dtype`, `pool`, `take`, and the `@stdlib/array/base/*` and `@stdlib/array/base/assert/*` packages.

Most of these need only documentation, TypeScript declaration, test, and benchmark changes, because they look the dtype up in a registry rather than naming it. To find the ones that also need a code change, check each package's `lib/` directory for:

-   **A table keyed by dtype,** such as the byte sizes in `@stdlib/array/pool` or the accessor functions in `@stdlib/array/base/getter`. If the table has no fallback, a missing dtype fails at runtime: before `array/pool` had an entry for `float16`, requesting a `float16` array threw an error.
-   **A branch on precision or `BYTES_PER_ELEMENT`,** such as the range checks in `@stdlib/array/min-dtype` or the choice of comparison function in `@stdlib/array/base/assert/has-almost-equal-values`. A missing branch can fail silently: before that package had one for `float16`, it compared `float16` arrays in double precision.

Don't rely on the RFC checklist alone for this. For `float16`, [RFC #13193 "add float16 support across the `@stdlib/array` namespace"][stdlib-rfc-float16-array] marked `array/min-dtype` and `array/base/getter` as needing a code change, but three packages it marked as documentation and tests only needed one too: [#14855 "feat: add float16 dtype support to `array/pool`"][stdlib-pr-float16-pool], [#15027 "feat: add float16 dtype support to `array/base/assert/has-almost-equal-values`"][stdlib-pr-float16-has-almost-equal-values], and [#15028 "feat: add float16 dtype support to `array/base/assert/has-almost-same-values`"][stdlib-pr-float16-has-almost-same-values].

For example, [#13056 "feat: add float16 dtype support to `array/zeros`"][stdlib-pr-float16-zeros].

### 7. Add support to the ndarray utilities

Add the dtype to `@stdlib/ndarray/base/buffer-ctors` and `@stdlib/ndarray/base/buffer-dtype`, then work through the `@stdlib/ndarray` RFC checklist: creation functions, `min-dtype`, slicing and views, `to-string`, and the namespace TypeScript declarations. Add the dtype to the list returned by `@stdlib/ndarray/dtypes` last.

For example, [RFC #14240 "add float16 support across the `@stdlib/ndarray` namespace"][stdlib-rfc-float16-ndarray] marked five packages as needing a code change: `find`, `min-dtype`, `to-locale-string`, `to-string`, and `base/ctor`.

### 8. Add the dtype to strided dtype resolution

Add the dtype to:

-   `@stdlib/strided/base/dtype-str2enum`, `dtype-enum2str`, `dtype-resolve-str`, and `dtype-resolve-enum`
-   the signature tables (`@stdlib/strided/base/unary-dtype-signatures`, `binary-dtype-signatures`, `mskunary-dtype-signatures`)
-   `@stdlib/strided/base/strided2object`
-   the list returned by `@stdlib/strided/dtypes`, last

For example, [#15909 "feat: add float16 support to `strided/base/*`"][stdlib-pr-float16-strided].

### 9. Add dispatch and kernel support

Add the dtype to the loop and dispatch layers:

-   `@stdlib/strided/base/{nullary,unary,binary,mskunary}` and their `*-addon-dispatch` packages
-   the Node-API (NAPI) macros in `@stdlib/strided/napi/*` and `@stdlib/math/base/napi/*`
-   `@stdlib/ndarray/base/{nullary,unary,assign}`

Then add the dtype to kernel families one family at a time.

For example, [#2519 "feat: add boolean dtype support to `strided/base/unary`"][stdlib-pr-bool-unary] and [#2587 "feat: add boolean dtype support to `ndarray/base/unary`"][stdlib-pr-bool-ndarray-unary]. As of this writing, `float16` hasn't reached this step.

* * *

## Notes

-   Submit one package per pull request. The RFC checklists exist so that many contributors can work in parallel without overlapping.

-   Use the subject ``feat: add <dtype> dtype support to `<package>` `` and a `Ref:` trailer pointing at the namespace's RFC. For example,

    ```text
    feat: add float16 dtype support to `array/zeros`

    Ref: https://github.com/stdlib-js/stdlib/issues/13193
    ```

-   Maintainers sometimes make registry changes as direct commits rather than pull requests. Search the commit log, not just merged pull requests, before concluding that a step hasn't happened.

-   When adding the dtype to a list in documentation, keep the list's existing order, and place a new floating-point dtype before wider ones (`float16` before `float32`).

* * *

## Checklist

-   [ ] The dtype has a slot in the ndarray and strided C enumerations.
-   [ ] An RFC tracking issue exists for each namespace.
-   [ ] The scalar type, its primitives, constants, and assertions exist.
-   [ ] Doctest `compare-values` supports the dtype.
-   [ ] `assert/is-<dtype>array` exists.
-   [ ] The ndarray metadata and casting tables include the dtype.
-   [ ] `array/<dtype>` exists, doesn't require the array registries, and is exported from the namespace and REPL.
-   [ ] `strided/base/reinterpret-<dtype>` exists.
-   [ ] The array registries include the dtype, with `array/dtypes` last.
-   [ ] The array utilities support the dtype.
-   [ ] The ndarray utilities support the dtype, with `ndarray/dtypes` last.
-   [ ] Strided dtype resolution supports the dtype, with `strided/dtypes` last.
-   [ ] Strided and ndarray dispatch support the dtype.

<section class="links">

[stdlib-rfc-float16-array]: https://github.com/stdlib-js/stdlib/issues/13193

[stdlib-rfc-float16-ndarray]: https://github.com/stdlib-js/stdlib/issues/14240

[stdlib-issue-float16-constants]: https://github.com/stdlib-js/stdlib/issues/9061

[stdlib-pr-float16-ctor]: https://github.com/stdlib-js/stdlib/pull/8871

[stdlib-pr-is-float16array]: https://github.com/stdlib-js/stdlib/pull/7273

[stdlib-pr-has-float16array-support]: https://github.com/stdlib-js/stdlib/pull/7347

[stdlib-pr-array-float16]: https://github.com/stdlib-js/stdlib/pull/7435

[stdlib-pr-reinterpret-float16]: https://github.com/stdlib-js/stdlib/pull/11932

[stdlib-pr-uint64-decouple]: https://github.com/stdlib-js/stdlib/pull/17054

[stdlib-pr-uint64-ctor-decouple]: https://github.com/stdlib-js/stdlib/pull/17055

[stdlib-pr-float16-ctors]: https://github.com/stdlib-js/stdlib/pull/12703

[stdlib-pr-float16-dtypes]: https://github.com/stdlib-js/stdlib/pull/9809

[stdlib-pr-float16-zeros]: https://github.com/stdlib-js/stdlib/pull/13056

[stdlib-pr-float16-pool]: https://github.com/stdlib-js/stdlib/pull/14855

[stdlib-pr-float16-has-almost-equal-values]: https://github.com/stdlib-js/stdlib/pull/15027

[stdlib-pr-float16-has-almost-same-values]: https://github.com/stdlib-js/stdlib/pull/15028

[stdlib-pr-float16-strided]: https://github.com/stdlib-js/stdlib/pull/15909

[stdlib-pr-bool-unary]: https://github.com/stdlib-js/stdlib/pull/2519

[stdlib-pr-bool-ndarray-unary]: https://github.com/stdlib-js/stdlib/pull/2587

</section>

<!-- /.links -->
