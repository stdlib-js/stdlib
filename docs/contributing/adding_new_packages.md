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

# Adding New Packages

> This document is intended to provide guidance for the research to do before adding a new package to stdlib.

This guide is for anyone about to add a package that stdlib doesn't have yet, such as a special function or a probability distribution. It says what to find out before writing code. The first two sections apply to every namespace; the rest have a short note for each namespace they cover, so far `math/base/special` and `stats/base/dists`. Once the research is done, the [package development guide][stdlib-packages-guide] covers how to build the package.

## Look at what's already in motion

Much of stdlib's new work is planned and tracked in issues. A list of what another library has and stdlib lacks can't show you what's already underway. Before proposing anything:

-   **Search stdlib's [issues][stdlib-issues] and [pull requests][stdlib-pulls],** open and closed, including pull requests closed without merging. Search by the package's path (for example, `math/base/special/<name>`), by the function's name, and by the names other libraries give it. Include RFCs and tracking issues; some are years old and still collecting packages.
-   **Read the review threads** on the closest existing packages, and on any open pull request for the function or for anything it depends on. Reviews record what maintainers asked for and what turned out to be hard.
-   **Search [Zulip][stdlib-zulip]** for the function and its family.

If a tracking issue or an open pull request already covers the package, say on that thread that you'd like to help, rather than opening a new issue or a competing pull request.

Then open an RFC issue before writing code. Say what you'd add and why, what it will follow (see [Choosing a reference](#choosing-a-reference)), and what your search found, with links. Propose a set of related packages in one RFC, not one issue per package.

## Check what it depends on

A new package is often built on others. A distribution needs the special functions in its formulas; a special function may need other special functions, polynomial evaluation helpers, or constants. Read the implementation you plan to follow, list everything it calls, and check whether stdlib has each one. In an existing package, `lib/main.js` shows what it requires, and `manifest.json` lists what its C implementation depends on.

For each dependency:

-   **If stdlib doesn't have it,** that's the place to start. Propose the dependency first; the package you wanted comes after it.
-   **If it has an open pull request,** wait for it to merge, or help by reviewing it. A package built on unmerged code has to change whenever that code does.
-   **If its pull request has open questions,** about its reference, its fixtures, or its edge cases, those questions are yours too. A distribution can't be more accurate than the special function it calls.

For example, a list of distributions that stdlib lacks may all wait on one or two special functions. If those functions already have open pull requests with unanswered questions, the useful work is there, not on the distributions.

### If you started from a list of gaps

A list of what another library has and stdlib lacks is a starting point, not a plan. Before proposing from one:

-   **Say which method needs each function.** A function a distribution uses only in its moments, or in a line that's commented out, is a smaller need than one its `pdf` or `cdf` calls.
-   **Read the code paths, not only a search.** A search for calls into one module misses calls made from compiled helpers or through other libraries.
-   **Name the variant.** A distribution may need a scaled form, or a general order, rather than the plain function. These are different amounts of work, and may follow different references.

## Choosing a reference

stdlib follows well-used references rather than inventing new algorithms. Depending on the namespace, a package's reference may be code from a numerical library, an algorithm from a published paper, or a standard. A package that ports code names what it ports in a `## Notice` comment at the top of its source file, usually `lib/main.js`, with the original copyright notice and license. Many packages instead name their source in their README, often in a References section: the paper the algorithm comes from, or the specification the package implements. Check both in the closest existing packages to see what they follow.

What follows is a summary. The guide to [choosing a reference implementation][stdlib-reference-implementation] has the details, including what to write down about your source and which licenses rule one out.

-   **Say what you'll follow** in your RFC: an implementation and its version, a paper, or a standard. If it isn't what the package's siblings follow, say why.
-   **Follow it faithfully.** Any difference from the reference needs a reason, stated in the pull request and in a comment in the code. If you think the reference is wrong, say so in your RFC rather than fixing it only in stdlib.
-   **Check the license.** stdlib is licensed under the Apache License, Version 2.0, and can only port code whose license is compatible with it. Don't port from R or GSL.
-   **If you also write a C implementation,** port the same reference with the same algorithm as the JavaScript implementation.

### `math/base/special`

Most packages here port an implementation from a numerical library.

A few functions, such as some rounding functions, follow standard techniques rather than a library. If yours is one of them, say so in the RFC.

### `stats/base/dists`

Many functions in a distribution are formulas built on special functions, rather than code ported from a library. For these, name the formula's source (an original paper, a reference text, or the [NIST Digital Library of Mathematical Functions][nist-dlmf]) and the library you checked it against. If the closest existing distributions don't show how to document this, ask in your RFC.

A new distribution is a set of packages: its `pdf`, `cdf`, `quantile`, moments, and the rest. Look at a complete existing distribution for the list, and propose the set in one RFC.

## Testing against references

A package's tests compare its results with values generated by other libraries. These fixtures are stored as JSON in `test/fixtures/<language>/`, beside the script that generated them, such as `runner.jl` or `runner.py`. Fixtures from the library you ported test the port: whether the package returns what its reference returns. Fixtures from other libraries show what they return at the same inputs.

-   **Follow the nearest siblings** for which libraries generate the fixtures and how the scripts are laid out.
-   **Record how the fixtures were made:** the library and its version, the platform, and any build options. If the package's conventions don't say where to put this, say it in the pull request.
-   **To measure accuracy,** also [generate fixtures with MPFR](#generating-fixtures-with-mpfr-and-arb), or with Arb where MPFR lacks the function. They give you the right answer to compare your package and the other libraries with. Use them only to generate fixtures: neither is a reference to port.
-   **Tests compare with a tolerance in ULPs.** Say in the pull request how you chose each tolerance.

If the siblings don't show which libraries to test against, how many digits an arbitrary-precision reference needs, or how tight a tolerance should be, ask in your RFC or on [Zulip][stdlib-zulip] rather than guessing.

Fixtures are often split into ranges, so that a failure points to a region and so that we can ensure full test code coverage: by input for `math/base/special` (small, large, negative), and also by parameter for `stats/base/dists` (a large shape, a large rate). Choose ranges that include the hard places in the next section, not only typical values.

### Generating fixtures with MPFR and Arb

-   **MPFR:** from Julia, use [`BigFloat`][julia-bigfloat], which is built on MPFR, and convert the result with `Float64`. From Python, use [gmpy2][gmpy2-mpfr]. Either way, check that MPFR has the function, since a library can also build one of its own on top.
-   **Arb:** from Python, use [python-flint][python-flint-arb]. Arb returns a range that contains the exact answer, not a single number. Raise the precision (`flint.ctx.prec`) until both ends of the range round to the same double, and use that double.
-   **Give either one the same double that stdlib gets.** In Julia, `big( 0.1 )` is that double, but `parse( BigFloat, "0.1" )` isn't.

## Where things are hard

Accuracy problems tend to show up at a few kinds of input. Test at and near each one that applies, and check how the reference handles it.

### `math/base/special`

-   **Zeros:** near a zero of the function, a small absolute error is a large relative error.
-   **Poles:** near a pole, the result grows without bound, and a one-ULP change in the input moves it by many ULPs.
-   **Overflow and underflow:** where an intermediate value overflows or underflows before the result would, and where the result itself becomes infinite or subnormal.
-   **Special values:** `NaN`, `-0` and `+0`, the infinities, and any integers or other points where the function has an exact value or a different formula.

### `stats/base/dists`

-   **Tails:** a `cdf` near 0 or 1, and anything computed as `1 - cdf`, which loses correct digits as the tail shrinks and has none left once the tail is smaller than about `1e-16`. If the reference computes a tail directly, port that branch too.
-   **Extreme parameters:** very large or very small shapes, scales, and rates, and parameters at the edge of their domain.

### The implementation, or the conditioning

A large error at one of these places isn't always the implementation's fault. Near a zero, a pole, or in a steep tail, some functions turn a one-ULP change in their input into a change of many ULPs in their output. There, rounding the input to a double already costs that much, before any code runs. The [accuracy-reporting guide][stdlib-accuracy-guide-conditioning] explains how to check, and how to say what you found.

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[stdlib-packages-guide]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/packages.md

[stdlib-reference-implementation]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/choosing_a_reference_implementation.md

[stdlib-issues]: https://github.com/stdlib-js/stdlib/issues

[stdlib-pulls]: https://github.com/stdlib-js/stdlib/pulls

[stdlib-zulip]: https://stdlib.zulipchat.com

[nist-dlmf]: https://dlmf.nist.gov

[julia-bigfloat]: https://docs.julialang.org/en/v1/manual/integers-and-floating-point-numbers/#Arbitrary-Precision-Arithmetic

[gmpy2-mpfr]: https://gmpy2.readthedocs.io/en/latest/mpfr.html

[python-flint-arb]: https://python-flint.readthedocs.io/en/latest/arb.html

[stdlib-accuracy-guide-conditioning]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/reporting_accuracy_bugs.md#conditioning

</section>

<!-- /.links -->
