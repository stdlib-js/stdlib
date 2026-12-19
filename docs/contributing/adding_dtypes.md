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

1.  Add the dtype's building blocks: its C enum slot, its scalar type, its typed-array constructor, and its assertions.
2.  Add the dtype to each namespace's registries, one layer at a time, from the casting tables to the list that dependents enumerate.
3.  Extend the utilities, dispatch layers, and kernels that operate on the dtype, one package per pull request.

It is **extremely important** to follow the order below. Each step assumes the steps before it have merged.

The packages named below are examples, not a complete list. Packages are added and renamed as stdlib grows, so a complete list here would go out of date. For a complete list for one dtype, see its RFC tracking issues (step 0).

* * *

## Order

Some of the order is fixed:

-   The scalar type comes before the typed-array constructor that stores it.
-   The constructor comes before its assertion, because `@stdlib/assert/is-<dtype>array` requires the constructor in order to recognize its instances.
-   The constructor and its assertion come before the tables that name each dtype.
-   In each namespace, the list returned by that namespace's `dtypes` package (`@stdlib/array/dtypes`, `@stdlib/ndarray/dtypes`, `@stdlib/strided/dtypes`) comes **last**. Before that point, a package can accept the dtype when asked for it explicitly; after it, every package that loops over the list receives the dtype whether or not it's ready.
-   Within a namespace, packages go in dependency order (see [Ordering packages within a namespace](#ordering-packages-within-a-namespace)).

The rest is a choice. For example, the ndarray casting tables don't depend on the constructor, so they may land at any point after step 0.

### Ordering packages within a namespace

Use the topological sort tool, which lists packages with each package's dependencies before it. From the repository root:

```bash
node lib/node_modules/@stdlib/_tools/pkgs/toposort/bin/cli ./@stdlib/<namespace>
```

The directory argument is relative to `lib/node_modules`, not to the current directory.

The tool sorts by the `require` calls between packages. It doesn't know which packages _enumerate_ a registry, so it places `@stdlib/array/dtypes` near the top of the list, even though `array/dtypes` is one of the last packages to gain a new dtype. Take the order of everything else from the tool, and apply the "`dtypes` last" rule from [Order](#order) on top of it.

* * *

## Finding packages that need a code change

Most packages need only documentation, TypeScript declaration, test, and benchmark changes, because they look the dtype up in a registry rather than naming it. To find the ones that also need a code change, check each package's `lib/` directory for:

-   **A table keyed by dtype,** such as the byte sizes in `@stdlib/array/pool`. If the table has no fallback, a missing dtype fails at runtime: before `array/pool` had an entry for `float16`, requesting a `float16` array threw an error.
-   **A branch on precision or `BYTES_PER_ELEMENT`,** such as the choice of comparison function in `@stdlib/array/base/assert/has-almost-equal-values`. A missing branch can fail silently: before that package had one for `float16`, it compared `float16` arrays in double precision.

Use this check when writing the RFC checklists in step 0, and again when working through them. For `float16`, three packages the `@stdlib/array` RFC marked as documentation and tests only needed a code change: [#14855 "feat: add float16 dtype support to `array/pool`"][stdlib-pr-float16-pool], [#15027 "feat: add float16 dtype support to `array/base/assert/has-almost-equal-values`"][stdlib-pr-float16-has-almost-equal-values], and [#15028 "feat: add float16 dtype support to `array/base/assert/has-almost-same-values`"][stdlib-pr-float16-has-almost-same-values].

* * *

## Steps

### 0. Before you start

Confirm that the dtype has a slot in the C enumerations. These are typically reserved long before any JavaScript support exists.

```bash
grep -n '<DTYPE>' lib/node_modules/@stdlib/ndarray/dtypes/include/stdlib/ndarray/dtypes.h lib/node_modules/@stdlib/strided/dtypes/include/stdlib/strided/dtypes.h
```

Then open one RFC tracking issue per namespace. Each issue lists every package in the namespace as a checklist, and separates the few packages that need a code change from the many that need only documentation and test updates (see [Finding packages that need a code change](#finding-packages-that-need-a-code-change)). Contributors claim items from the list, and reviewers use it to keep pull requests to one package each. For example, [RFC #13193 "add float16 support across the `@stdlib/array` namespace"][stdlib-rfc-float16-array] and [RFC #14240 "add float16 support across the `@stdlib/ndarray` namespace"][stdlib-rfc-float16-ndarray].

### 1. Add the scalar type

Add the scalar constructor, `@stdlib/number/<dtype>/ctor`, with its C header. Then add the primitives and constants that convert, decompose, and compare values of the dtype, under `@stdlib/number/<dtype>/base/*` and `@stdlib/constants/<dtype>/*`.

So that `// returns` annotations in examples can show values of the dtype, add doctest support: first to `@stdlib/_tools/doctest/create-annotation-value`, then to `@stdlib/_tools/doctest/compare-values`, which requires it.

For example, [#8871 "feat: add `number/float16/ctor`"][stdlib-pr-float16-ctor].

### 2. Add the typed-array constructor

Add the constructor, `@stdlib/array/<dtype>`, export it from the `@stdlib/array` namespace and the REPL, and add its TypeScript array types to `@stdlib/types`. Then add `@stdlib/strided/base/reinterpret-<dtype>`, which views the array's data as the typed array that stores it.

The constructor must not depend, even indirectly, on the registries it will later be added to. `@stdlib/array/dtype` requires every typed-array constructor so that it can recognize their instances, so a constructor that reaches `array/dtype` through its own dependencies can't be registered there without creating a `require` cycle.

For example, [#7435 "feat: add `array/float16`"][stdlib-pr-array-float16] and [#11932 "feat: add `strided/base/reinterpret-float16`"][stdlib-pr-reinterpret-float16]. For `uint64`, removing such a path took two refactors: [#17054 "refactor: decouple `array/uint64` from `array/dtype`"][stdlib-pr-uint64-decouple] and [#17055 "refactor: decouple `number/uint64/ctor` from `array/dtype`"][stdlib-pr-uint64-ctor-decouple].

### 3. Add type-detection assertions

Add `@stdlib/assert/is-<dtype>array`, and teach `@stdlib/assert/is-typed-array` to recognize the new array. If a native constructor for the dtype may exist on the host, also add `@stdlib/assert/has-<dtype>array-support`, and add the constructor's name to the list of globals in `etc/eslint/rules/stdlib.js` so that the lint rules require the stdlib package rather than the global.

If the dtype's elements aren't JavaScript numbers, as for `bool`, `complex64`, and `uint64`, its arrays are accessor arrays, read and written with `get` and `set` methods. For these, also add `@stdlib/array/base/assert/is-<dtype>array`, which has no dependencies, so that `@stdlib/array/base/*` and `@stdlib/strided/base/*` packages can recognize the array without requiring its constructor.

For example, [#7273 "feat: add `assert/is-float16array`"][stdlib-pr-is-float16array] landed before `array/float16` and had to be revised once the constructor existed.

### 4. Add the dtype to the array namespace

Work through the `@stdlib/array` RFC checklist from step 0 in the order the toposort tool gives. Start with the tables that name each dtype: the constructor lists, such as `@stdlib/array/ctors`; the casting and promotion rules; serialization; element access; and `@stdlib/array/dtype`. For element access, arrays indexed with brackets use `@stdlib/array/base/getter` and `@stdlib/array/base/setter`, and accessor arrays use `@stdlib/array/base/accessor-getter` and `@stdlib/array/base/accessor-setter`. Then work through the utilities, such as the creation functions and the `@stdlib/array/base/*` packages.

Add the dtype to `@stdlib/array/dtypes` last. Packages outside the namespace loop over this list too, such as `@stdlib/random/array/*` and `@stdlib/stats/array/*`, and they receive the dtype at the same time. For an accessor-array dtype, they would accept it before their kernels can handle its elements, so `array/dtypes` may have to wait for them.

For example, [#12703 "feat: add float16 datatype support in `array/ctors`"][stdlib-pr-float16-ctors] merged on 2026-06-08, and [#9809 "feat: add float16 datatype support in `array/dtypes`"][stdlib-pr-float16-dtypes] was held until 2026-06-23.

### 5. Add the dtype to the ndarray and strided namespaces

Repeat step 4 for `@stdlib/ndarray`, using its RFC checklist. Start with the tables: the ndarray metadata, such as `@stdlib/ndarray/base/dtype-char`, in both the JavaScript and the C implementation where a package has one; the casting and promotion rules; and the buffer constructors in `@stdlib/ndarray/base/buffer-ctors`. Some of these tables may already have entries for the dtype, added before any other support existed. Then work through the utilities, and add the dtype to `@stdlib/ndarray/dtypes` last. Packages outside the namespace loop over this list too, such as `@stdlib/random/*`.

Then add the dtype to strided dtype resolution: the conversions between dtype strings and enumeration constants, such as `@stdlib/strided/base/dtype-str2enum`; the signature tables, such as `@stdlib/strided/base/unary-dtype-signatures`; and `@stdlib/strided/base/strided2object`. Add it to `@stdlib/strided/dtypes` last.

For example, [RFC #14240 "add float16 support across the `@stdlib/ndarray` namespace"][stdlib-rfc-float16-ndarray] and [#15909 "feat: add float16 support to `strided/base/*`"][stdlib-pr-float16-strided].

### 6. Add dispatch and kernel support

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
-   [ ] The scalar type, its primitives, and its constants exist, and doctests support the dtype.
-   [ ] `array/<dtype>` exists, doesn't require the array registries, and is exported from the namespace and REPL.
-   [ ] `strided/base/reinterpret-<dtype>` exists.
-   [ ] `assert/is-<dtype>array` exists, and, for an accessor-array dtype, so does `array/base/assert/is-<dtype>array`.
-   [ ] The array namespace supports the dtype, with `array/dtypes` last.
-   [ ] The ndarray namespace supports the dtype, with `ndarray/dtypes` last.
-   [ ] Strided dtype resolution supports the dtype, with `strided/dtypes` last.
-   [ ] Strided and ndarray dispatch support the dtype.

<section class="links">

[stdlib-rfc-float16-array]: https://github.com/stdlib-js/stdlib/issues/13193

[stdlib-rfc-float16-ndarray]: https://github.com/stdlib-js/stdlib/issues/14240

[stdlib-pr-float16-ctor]: https://github.com/stdlib-js/stdlib/pull/8871

[stdlib-pr-is-float16array]: https://github.com/stdlib-js/stdlib/pull/7273

[stdlib-pr-array-float16]: https://github.com/stdlib-js/stdlib/pull/7435

[stdlib-pr-reinterpret-float16]: https://github.com/stdlib-js/stdlib/pull/11932

[stdlib-pr-uint64-decouple]: https://github.com/stdlib-js/stdlib/pull/17054

[stdlib-pr-uint64-ctor-decouple]: https://github.com/stdlib-js/stdlib/pull/17055

[stdlib-pr-float16-ctors]: https://github.com/stdlib-js/stdlib/pull/12703

[stdlib-pr-float16-dtypes]: https://github.com/stdlib-js/stdlib/pull/9809

[stdlib-pr-float16-pool]: https://github.com/stdlib-js/stdlib/pull/14855

[stdlib-pr-float16-has-almost-equal-values]: https://github.com/stdlib-js/stdlib/pull/15027

[stdlib-pr-float16-has-almost-same-values]: https://github.com/stdlib-js/stdlib/pull/15028

[stdlib-pr-float16-strided]: https://github.com/stdlib-js/stdlib/pull/15909

[stdlib-pr-bool-unary]: https://github.com/stdlib-js/stdlib/pull/2519

[stdlib-pr-bool-ndarray-unary]: https://github.com/stdlib-js/stdlib/pull/2587

</section>

<!-- /.links -->
