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

# Choosing a Reference Implementation

> This document is intended to provide guidance for choosing what an implementation follows, and for saying where it came from.

stdlib follows methods that are already published and implementations that are already in use. **It isn't the place to introduce a new numerical method.** If no established library or paper does it your way, it probably isn't ready for stdlib, even if it's more accurate.

A reference implementation is the code an implementation follows. It gives maintainers something to compare with. When a result looks wrong, they can tell whether stdlib's copy is wrong or the method is. When the reference fixes a bug in a release, stdlib _can_ take the fix. A new method has neither, and stdlib has to maintain it long after the pull request is merged.

## Say where it came from

Every numerical implementation follows something. Write down what, in the code and in the pull request, even if it's a textbook formula.

| You followed              | Write                                                                                      | Where                                                                                                                                  |
| ------------------------- | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Code from another library | The original copyright notice and license, and a link to the file at a release or commit   | A `## Notice` comment at the top of the main source file, in JavaScript and in C, and the package's `LICENSE` file and `license` field |
| An algorithm from a paper | The full citation, with the section or equation                                            | `## References` in the JSDoc, and the README's References section                                                                      |
| A textbook formula        | A source for the formula, and the library you checked it against, with a link to the lines | The JSDoc and the README's References section                                                                                          |
| Another stdlib package    | The package's path                                                                         | The pull request                                                                                                                       |

For ported code, see how [`math/base/special/trigamma`][stdlib-trigamma] does it.

<!-- TODO: remove the following warning once the warning is no longer true -->

<!-- lint disable no-shortcut-reference-link no-undefined-references -->

> [!WARNING]
> At the time of writing this guide, **many existing packages don't do this, especially in `stats/base/dists`.** That's a gap, not a convention. Follow existing packages for structure and style, but not for this.

<!-- lint enable no-shortcut-reference-link no-undefined-references -->

## What you follow, and what you test against

These are two different choices, and they're easy to confuse, because one library can be both.

-   **What you follow** is the reference implementation. It's where the code comes from. There's one, and its license has to allow it.
-   **What you test against** is any library you run to generate test fixtures. None of its code goes into stdlib, only the numbers it returns. There can be several.

Start with fixtures from what you follow, if it's a library you can run, because those show whether the port is right. Fixtures from other libraries are an addition. R can be one of those, but it can't be a reference implementation.

Because these are two choices, a package's fixtures don't tell you what it follows. For example, `math/base/special/asin` is a port of Cephes, and yet might be tested against fixtures from Julia.

**Where you can, [generate fixtures with MPFR][stdlib-packages-guide-mpfr] too,** or with Arb where MPFR doesn't have the function. Both compute with as many digits as you ask for, so they give you the right answer to measure everything else against. They're only for generating fixtures. Neither is a reference implementation, so don't port code from them.

**Include all of them, on the same inputs.** Each answers a different question:

| Fixtures from                | What they show                                                 |
| ---------------------------- | -------------------------------------------------------------- |
| MPFR or Arb                  | Accuracy: how far is the result from the right answer?         |
| The reference implementation | Fidelity: does stdlib return what the code it follows returns? |
| Other libraries              | Context: do they have the same error at the same inputs?       |

With only one set, you can't tell these apart. If stdlib differs from SciPy, that could be a mistake in the port, a limit of the method, or an error in SciPy. With all three, you can see which. Agreeing with another library doesn't make a result accurate, because that library can be wrong too.

## Choose what to follow

1.  **Start with what the package already follows.** Look for a notice or a reference in its files, then in the packages it calls.
2.  **Then look at its closest relatives.** If they all port one library, that's usually the one.
3.  **Otherwise, look for an implementation that is widely used, maintained, and released,** with a license stdlib can use. A change that's only on a development branch of a reference library needs to wait for its release before inclusion in stdlib.
4.  **Follow it as a whole:** the method, the branches, and the cutoffs. Mixing pieces of several implementations makes one that nobody else has tested.
5.  **If you have to depart from it, say so in a comment,** and say why.

## Check the license

stdlib is licensed under Apache-2.0, and can only include code whose license allows that. Permissive licenses (e.g., Apache-2.0, MIT, BSD, and Boost's) do, as long as you include the notices they ask for. The GPL doesn't: a GPLv3 project can include Apache-2.0 code, but [not the other way around][apache-gpl-compatibility]. Code with no license can't be included either, because nobody has given permission to use it.

**So don't use source code from R or GSL when you write code for stdlib.** Both are under the GPL. Don't copy it, translate it, or consult it while you're writing the implementation. Renaming or rearranging the code doesn't change that. The same goes for any other code that stdlib can't include.

**Work from the paper, or from a library with a permissive license,** and say which one you used.

**If you aren't sure whether something is OK, ask before you write the code.**

### What the rule covers

It covers everything in the source, not only the lines that compute the result:

-   Cutoffs, tolerances, starting guesses, and tables of constants.
-   The order of the steps, and which special cases are handled.
-   Names of variables and helper functions.
-   Comments, descriptions from the help pages, and worked examples. Write your own.

It also covers copies that reach you another way:

-   **Code from R inside another library.** Anything translated from R is still R's code, even in a library with a permissive license. The rest of that library is fine to use. See [libraries that include code from R](#libraries-that-include-code-from-r).
-   **AI assistants.** Don't give an assistant code from R or GSL, or ask it to translate any.
-   **Code printed in a paper.** You can use the paper's formulas and cite them. A program printed in it can have its own terms, so check before you port it.

### Libraries that include code from R

Boost, SciPy, and other libraries with permissive licenses are good places to port from. If one of them includes something translated or adapted from R, only that part is off limits.

| You can use                                                                                    | You can't use                                                                               |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Everything else in the library, including the code around that part and the code that calls it | The part that came from R, whether it's a whole function, a helper, a table, or a few lines |
| Code with a comment that only mentions R, such as to compare results                           | Code with a comment that says it was translated or adapted from R                           |

If you need the part that came from R, find another source for it, and port the rest as usual. Comments at the top of the file and beside the code often say where something came from. If you can't tell, ask.

### An example

Boost's [`sinc_pi`][boost-sinc] computes sin(x)/x. Close to zero, it returns 1 - x²/6 instead, and it switches between the two at 3.3 times the fourth root of machine epsilon.

The formula and the series are math, and anyone can use them. Stopping the series at x²/6 and switching at 3.3 times that root are choices that Boost's authors made. If your version takes those choices from Boost's code, it follows Boost, even if every name is different and the branches are the other way around.

With Boost, that's fine. Its license lets stdlib use the code if the notice comes with it, as in [`math/base/special/trigamma`][stdlib-trigamma]. If the original were under the GPL, adding a notice wouldn't make it OK.

### What's still fine

-   **Porting code with a permissive license,** with its notice, even if something else in the same library came from R.
-   **Working from a paper,** including one you found through R's documentation. Read the paper itself, and cite it.
-   **Comparing your results with R's,** including in test fixtures. Only the numbers go into stdlib. R usually isn't the first choice for fixtures, though: start with the implementation you're following, which can't be R. See [testing against references][stdlib-packages-guide-testing].
-   **Pointing to a bug report or a fix in R** as evidence that a problem is real. Describe the problem, not how R's code solves it.

## If you used an AI assistant

You're still responsible for saying where the code came from. Ask the assistant what it followed. If the answer is R or GSL, don't use the code. Otherwise, open that source and check. If it can't name one, or you can't find it, treat the code as a new method. For everything else we expect when you use AI tools, see the [guidelines for using AI][stdlib-ai-usage-guidelines].

## If nothing does what you need

Stop, and open an issue. Say what you looked at, what each library returns at your inputs, and what's missing. Don't open a pull request with a method of your own.

Waiting is a good outcome. If the fix belongs in the library stdlib follows, propose it there. Once it's in a release, stdlib can follow it.

## Before you open a pull request

-   [ ] The code says what it follows, with a version, commit, or equation.
-   [ ] The pull request says the same thing.
-   [ ] You've read that source's license, and any notice it asks for is included.
-   [ ] The tests include fixtures from what the code follows, if it's a library you can run, and from MPFR or Arb where one has the function.
-   [ ] Every departure from it has a comment saying why.
-   [ ] Every cutoff and constant comes from the source, or has a comment saying where it's from.

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[apache-gpl-compatibility]: https://www.apache.org/licenses/GPL-compatibility.html

[stdlib-ai-usage-guidelines]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/ai_usage_guidelines.md

[boost-sinc]: https://github.com/boostorg/math/blob/fc7881cffec58231af1d11b2b21938053380af75/include/boost/math/special_functions/sinc.hpp#L36-L53

[stdlib-packages-guide-mpfr]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/adding_new_packages.md#generating-fixtures-with-mpfr-and-arb

[stdlib-packages-guide-testing]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/adding_new_packages.md#testing-against-references

[stdlib-trigamma]: https://github.com/stdlib-js/stdlib/tree/702bc434e631853828f1a75dde96edbb4872b1b0/lib/node_modules/%40stdlib/math/base/special/trigamma

</section>

<!-- /.links -->
