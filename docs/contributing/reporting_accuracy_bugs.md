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

# Reporting Accuracy Bugs

> This document is intended to provide guidance for reporting that a stdlib function returns an inaccurate result.

This guide is for anyone about to report that a stdlib function returns an inaccurate result: in a tail, at an extreme parameter, near a subnormal, or close to overflow. It says what to find out before filing, what a report that maintainers can act on contains, and why filing one report and waiting for an answer gets further than filing many at once.

This guide is not a numerical-analysis tutorial, and it doesn't replace the general bug-report requirements in the [contributing guidelines][stdlib-contributing-issues]. Everything there still applies, the minimal reproduction above all.

## Two questions before you file

A large error against a high-precision reference is where a report starts, not what it concludes. Two questions decide what the report is asking for, and you're often better placed to answer them than a maintainer, since you already have the inputs and the reference set up.

### Fidelity to the reference implementation

First: does stdlib return what its reference implementation returns? Much of stdlib's numerical code is ported from well-used reference implementations, such as Boost, Cephes, and FDLIBM. Ported files say so in a comment near the top. For example, [`stats/base/dists/gamma/pdf/lib/gamma_p_derivative.js`][stdlib-gamma-p-derivative-provenance] begins "The original C++ code and copyright notice are from the Boost library." Many `stats/base/dists` packages carry no such comment because they compose `math/base/special` functions; follow the call to the function that does the work, and read its comment.

If the comment is missing or doesn't settle where the code came from, finding the upstream and/or relevant reference implementations is part of your research. Share what you found, including where you looked and came up empty, since a maintainer would otherwise have to repeat the search.

Then compare stdlib with the reference implementation at your inputs. The answer changes what you're reporting:

-   **stdlib departs from the reference.** That's a transcription error or other drift in the port, and it's a bug in the plainest sense: the fix is to match the reference, whatever a high-precision tool says.
-   **stdlib matches the reference.** The error belongs to the reference as much as to stdlib. That's still worth reporting, as a finding about the reference. But a fix that changes stdlib alone would make stdlib differ from the reference implementation, which makes the port harder to maintain and to update from upstream. Whether to do that is a maintainer's decision, so say what you found and ask; don't open a pull request yet.
-   **The reference has changed upstream since the version stdlib ports.** Link the change and say which release it's in, if any. A change in a published release is one stdlib can consider taking; an unreleased one waits for its release.
-   **The package names no reference.** Say so. If a well-known library implements the same function, say what it returns at your inputs and how; that's often the most useful line in the report.

The package's test fixtures don't answer the fidelity question. They come from a well-known library, which may not be the one stdlib ports, if it ports one at all. Fixtures are something to check results against, not a record of where the code came from. A library that uses the same formula can share the error, so passing tests don't rule it out.

### Conditioning

Second: is the error the function's conditioning? Some functions amplify a tiny change in their input into a large change in their output: near a zero, near a pole, or in a steep tail. There, a large error can come from rounding the input to the argument's dtype rather than from the implementation. A quick check is to evaluate the high-precision reference at your input and at the representable values on either side of it. If the true result moves by many ULPs when the input moves by one, a large forward error is expected, and the fairer measure is the backward error: how far the input would have to move for stdlib's output to be exact. A backward error below about half a ULP of the input is what rounding the input once costs.

This question doesn't apply where stdlib returns `Infinity`, `NaN`, or zero for an ordinary finite result. It's worth asking for every finite error, and especially at subnormal inputs, where one ULP is a large relative step.

#### Reporting conditioning

Conditioning numbers aren't required in a report. If you checked, say how, and give the numbers: they let a maintainer see whether a large error belongs to the function or to the implementation. One route, using the quick check above:

-   **A:** how many ULPs the true result moves when the input moves by one ULP, from the high-precision reference at the input and at its neighbors. With several floating-point arguments, give A for each. A is in ULPs, not the textbook relative condition number; if you give that instead, say so.
-   **The backward error:** the forward error in ULP, divided by A, in ULPs of the input, to compare with the half ULP above.

An analytic condition number, a perturbation experiment, or a comparison of two formulations works too; say what you did.

## What a helpful report contains

Laid out against the fields of the [accuracy report template][stdlib-accuracy-report-template]:

-   **Description:** the function, the region of inputs, and what goes wrong there, in a sentence. If only the JavaScript or only the C implementation is affected, say which.
-   **Reproduction:** code that runs, with exact inputs (values each argument's dtype represents exactly), written so they parse to the values you tested.
-   **Expected Results:** the reference value at those exact inputs (not at the decimals you typed), how you computed it, and to how many digits. Prefer a correctly rounded reference, such as MPFR or Arb. Results from mpmath, SciPy, or another library are useful, but say which, since each has errors of its own.
-   **Actual Results:** stdlib's output, and the error, in the unit stdlib's tests use for that output dtype. stdlib's convention is to compare floating-point results in ULP; for example, a [`stats/base/dists/gamma/pdf` test][stdlib-gamma-pdf-test-ulp] allows 275 ULP. A report in the same unit can be read against those tolerances directly.
-   **Other Implementations:** what the package ports, what that implementation returns at your inputs, and whether stdlib matches it (see [above](#fidelity-to-the-reference-implementation)). If the package names no reference, what a well-known library returns. Give versions, and if you didn't check, say so.
-   **Dependencies:** whether the package calls another stdlib function that's inaccurate at the same inputs. If several packages fail because they share a dependency, that's one report about the dependency, with the affected packages listed. Link other reports with the same cause.
-   **Conditioning:** if you checked it, what you found (see [Reporting conditioning](#reporting-conditioning)).
-   **Questions:** anything you need a maintainer to decide before a fix makes sense, especially whether a fix may depart from the reference.
-   **Version:** the `develop` commit you tested.
-   **Environment:** optional; the runtime, operating system, and architecture. For the C implementation, include the compiler and its version.
-   **AI Assistance:** if you used it, how, as the [pull request template][stdlib-pull-request-template]'s "AI Assistance" section asks.

Measuring in ULP takes one call to the `ulp-difference` package for the output dtype. For a `float64` result, that's [`@stdlib/number/float64/base/ulp-difference`][@stdlib/number/float64/base/ulp-difference]:

```javascript
var cdf = require( '@stdlib/stats/base/dists/pareto-type1/cdf' );
var ulpdiff = require( '@stdlib/number/float64/base/ulp-difference' );

// Correctly rounded reference, from 80-digit arithmetic on the exact double inputs:
var expected = 6.931471805359227e-11;

var y = cdf( 2.0, 1.0e-10, 1.0 );
// returns 6.931466511872486e-11

var d = ulpdiff( y, expected );
// returns 4095636990
```

"Off by 7.6e-7 relative" and "off by 4,095,636,990 ULP" describe the same result. The second is the one a maintainer can compare with a test tolerance.

## What makes a report less helpful

-   **A reference that measures accuracy, but nothing on fidelity.** A comparison with mpmath or SciPy shows the error; it doesn't show whether stdlib or its reference implementation owns it, and that decides what happens next.
-   **Errors in percent, relative error, or eps.** Each can be converted, but the conversion is work for whoever triages the report, and eps conventions differ between libraries.
-   **A fix of your own design where the reference has one.** If the reference implementation handles the edge, matching it is usually the fix. If it doesn't, a new algorithm is a design question for a maintainer before it's a pull request (see [If nothing does what you need][stdlib-reference-implementation-none]).
-   **One cause split across several reports, or several changes in one.** Three changes proposed as one fix may need three different answers (see [Examples](#one-proposed-fix-three-answers)). The same cause filed against several packages means several threads to reconcile.
-   **A pull request opened with the issue.** Before anyone has confirmed the framing, a fix may target the wrong layer, duplicate another contributor's open pull request, or depart from the reference. Wait for a reply on the issue first.

## One report at a time

Each accuracy report leaves a maintainer work that the reporter can't finish: deciding whether a departure from the reference is acceptable, whether an area is ready for changes, and how a fix should be tested. That work doesn't get smaller when reports arrive together. It grows, because each report needs its own thread, often its own pull request review, and its own reconciliation with the others.

Filing one report and waiting for the answer is also how the next report gets better. A reply that says "this is a transcription error, but that is the reference's own behavior" is a lesson for every report after it, and it can only be applied to reports not yet written.

If you've found many edge cases:

1.  Group them by the code they share, following each to the dependency that does the work.
2.  File the group you understand best, as one report.
3.  Ask about the rest on [Zulip][stdlib-zulip] or in that report's Questions field, and wait for an answer before filing more.

## Examples

Four described cases, from real reports by more than one contributor.

### One proposed fix, three answers

A report traced an inverse function's tail error to three places and proposed changing all three. Checked against a second translation of the same original code, the three places split: one was a mistyped coefficient, which stdlib could fix by matching the reference; one was the reference's own starting value, so changing it meant departing from the reference and needed a maintainer decision; and one matched neither, so it waited on finding where stdlib's value came from. The reporter narrowed the pull request to the coefficient alone and reported the result in ULP.

### An accurate report whose fix would be drift

A report showed a probability density losing most of its precision for small arguments, because an intermediate underflowed to a subnormal, and proposed a log-space fallback. The report was right about the error. But the package's fallback is the reference implementation's, line for line, and the reference returns an inaccurate value at the same points. The useful report here is a finding about the reference, with the question of whether stdlib should depart from it.

### A reference that already has the advantage

A report showed a cumulative distribution function canceling badly when a computed power was close to 1, and proposed its own reformulation with several branches. A widely used library evaluates the same function with a single call to a "power minus one" function, which stdlib also has, and is within a ULP at the reported points. Naming that library and its approach would have made the fix, and the review, much shorter.

### A report that answers the fidelity question

A report showed a special function returning `NaN` or large errors just past negative integers. It named the reference implementation stdlib ports, and it explained why the port had had the error from the start: the reference had hidden it for `double` by computing in a wider floating-point type, which JavaScript doesn't have. It said the reference had fixed the error upstream a week earlier, linked the upstream issue and fix, and proposed a fix that follows the upstream one. That's the fidelity question answered before a maintainer had to ask it. What's left for a maintainer is narrower: whether to take the upstream fix once it's released.

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[stdlib-contributing-issues]: https://github.com/stdlib-js/stdlib/blob/develop/CONTRIBUTING.md#issues

[stdlib-accuracy-report-template]: https://github.com/stdlib-js/stdlib/blob/develop/.github/ISSUE_TEMPLATE/bug_report_accuracy.yml

[stdlib-pull-request-template]: https://github.com/stdlib-js/stdlib/blob/develop/.github/PULL_REQUEST_TEMPLATE.md

[stdlib-reference-implementation-none]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/choosing_a_reference_implementation.md#if-nothing-does-what-you-need

[stdlib-zulip]: https://stdlib.zulipchat.com

[stdlib-gamma-p-derivative-provenance]: https://github.com/stdlib-js/stdlib/blob/90ea4d95893f2131d10bd635ccf0a9aefa56aba3/lib/node_modules/%40stdlib/stats/base/dists/gamma/pdf/lib/gamma_p_derivative.js#L21

[stdlib-gamma-pdf-test-ulp]: https://github.com/stdlib-js/stdlib/blob/90ea4d95893f2131d10bd635ccf0a9aefa56aba3/lib/node_modules/%40stdlib/stats/base/dists/gamma/pdf/test/test.factory.js#L214

[@stdlib/number/float64/base/ulp-difference]: https://github.com/stdlib-js/stdlib/tree/develop/lib/node_modules/%40stdlib/number/float64/base/ulp-difference

</section>

<!-- /.links -->
