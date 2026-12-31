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

# Using AI Tools to Contribute to stdlib

> This document is intended to provide guidance for using AI tools when contributing to stdlib: what they're good for here, what to give them, and what you still have to do yourself.

AI tools are good at reading a lot of code quickly. They can compare two implementations line by line, search years of issues, and find every copy of a formula. They don't know which of the things they find matter to stdlib. That part is yours.

**Some work is better done without them.** If an issue is labeled "Good First Issue", you're strongly encouraged to avoid using AI for it. Those issues are there so that you can learn how stdlib works. Some other issues ask first-time contributors not to submit AI-generated code. Read the whole issue before you start, and do what it asks.

**Read the [AI usage guidelines][stdlib-ai-usage-guidelines], too.** They say what we expect when you use AI tools for a contribution. This guide is about how to use the tools well.

If you're applying to Google Summer of Code, your proposal has [its own instructions][stdlib-gsoc].

## Look for more than new packages

It's easy to see what stdlib doesn't have. It's harder to see what needs care in the packages it already has, and that's where a lot of the useful work is. Before you add something new, look for:

-   **Missing sources.** The code doesn't say what it follows, so nobody can check it against the original.
-   **Fixes stdlib doesn't have yet.** The library a package follows has fixed something in a release, and stdlib still has the old code.
-   **Differences from the reference.** A constant, a cutoff, or a branch isn't what the original has, and no comment says why.
-   **JavaScript and C that don't match.** The two should use the same algorithm.
-   **Repeated code.** A package has its own version of something that's already a package. When the original gets fixed, the copy doesn't.
-   **Mistakes** in examples, documentation, and the expected values in tests.

All of these mean reading a lot of code closely, which is what the tools are good at.

## Give it context first

A tool that doesn't know stdlib will do the general version of a task. Give it stdlib's version:

-   **The guides.** Start with the [contributing guidelines][stdlib-contributing] and the [package guide][stdlib-packages-guide], then the one for your task: [reporting an accuracy bug][stdlib-accuracy-guide], [choosing a reference][stdlib-reference-guide], or [adding a package][stdlib-new-packages-guide].
-   **The code.** Work in a local copy of the repository, so that it can search. The packages are in `lib/node_modules/@stdlib`.
-   **Two or three neighboring packages** that do the same kind of thing.
-   **The reference the package follows,** at the version it names. **Never** give it code from R, GSL, or anything else licensed under an incompatible license, such as GPL.
-   **Past reviews.** Find merged pull requests for similar packages, and read what reviewers asked for.

Read these yourself, too. You can't judge its answers without them.

## What to ask for

Ask in your own words, about the package in front of you and what you've noticed in it. If everyone pasted in the same prompt, we would get the same report many times over.

Whatever you ask, have it give you the lines and links behind each answer, so that you can check them.

### Find out where the code came from

-   **Send it to more than one place:** the notices and comments in the JavaScript and the C, the References section of the README, the packages it calls, and the commit and pull request that added it.
-   **Ask what kind of evidence it has.** A statement in the code is evidence, and so are matching constants. The same formula isn't, because every library writes a textbook formula in about the same way.
-   **Rule out R, GSL, and anything else with an incompatible license at the start.** Tell it not to open their source code or describe it from memory, and to stop if the trail leads to any of them.
-   **Let it come back with nothing.** Ask where it looked, and tell it not to guess.

**If the trail leads to R, GSL, or anything else with an incompatible license, ask us in private first.** Send a member of the [Technical Steering Committee][stdlib-tsc] (TSC) a direct message on [Zulip][stdlib-zulip], with the links you found and what made you stop. Saying that code came from R is a claim about its license, and the tool may be wrong, so give us a chance to check before anyone says it in public. For almost everything else, [ask in a public channel][stdlib-zulip-guide].

### Compare it with its reference

-   **Use the version that the package names.** If it doesn't name one, find out which version the tool used.
-   **Compare the JavaScript and the C separately,** since they can differ.
-   **Ask for every difference, with the lines on both sides:** constants, cutoffs, branches, order of operations, and special cases. A comment in stdlib may already explain it.
-   **Ask for an input where the two return different results.** Look at the differences that change a result first.
-   **Leave fixes for later.** You don't know yet whether anything needs one.

Expect a long list. Most of the differences won't matter, and it's your job to say which ones do. If the two hardly match at all, the notice may name the wrong source, so go back and find out where the code came from.

### Find what changed upstream

-   **Start from the version that stdlib follows,** and ask for every change to that function since then, with the commit for each.
-   **Ask which release each change is in.** A change that isn't in a release yet has to wait for one.
-   **Ask whether stdlib already has it,** then look at stdlib's code yourself.
-   **Set aside changes that can't affect the package's results,** such as ones for a precision that it doesn't use.

### Find repeated code

A function sometimes has its own copy of what another package already does, instead of calling that package.

-   **Search by formula and by constants,** not only by name. A copy can have any name.
-   **Look in both the JavaScript and the C.**
-   **Look in open pull requests, too.** GitHub's search doesn't cover the files that a pull request changes, so have it open the ones that could have a copy.
-   **Don't assume that a copy is a mistake.** Look for a comment that says why it's there.

It will miss some, above all in open pull requests. Search for the function's name yourself, too.

### Compare performance

-   **Decide what to compare it with:** the version it replaces, a built-in, another algorithm, the C add-on, or another library.
-   **Have it follow stdlib's benchmarks.** Point it to the benchmarks in a similar package, to the [benchmark harness][stdlib-bench-harness], and to the [naming guide][stdlib-benchmark-names].
-   **Check that the comparison is fair.** Each version should get the same inputs and return the same results. Creating the inputs shouldn't be part of what's timed.
-   **Try more than one size.** The answer can change. In one run of `blas/base/dasum`, on an Apple silicon Mac with Node.js 24, the C add-on took 86 nanoseconds for 10 elements, and the JavaScript took 10. For 100,000 elements, they took about the same time.
-   **Always run the benchmarks yourself.** Report the numbers you measured, with your machine and your Node.js version. Don't report numbers, or a reason for them, that you only got from the tool.
-   **Run them more than once.** Results may vary from run to run, and a machine can slow down partway through a long run. Running them a couple of times would ensure that the results are consistent.
-   **Check the reason, too.** An AI tool will give a likely cause for a difference, and it can be wrong. Profile the code, or time each part on its own, before you say why one version is slower.

### Find out whether it's already known

**Do this every time, before you write anything on GitHub.** You want to know whether it's been reported, whether someone is fixing it, and whether a maintainer has already answered it.

-   **Search issues and pull requests, open and closed,** by the package's path, by the function's name, and by the symptom.
-   **Read the comments and reviews,** not only the titles. The answer may be in a review of the pull request that last changed those lines, and a search can miss it.
-   **Ask for a list of the searches it ran, and what each one found.** Then try a few of your own.

### Check your own changes

Run the linter and the tests first. They catch things that the tool will miss. Then:

-   **Tell it what to compare with:** the guides in `docs/contributing/`, the style guide for the language in `docs/style-guides/`, and two or three neighboring packages.
-   **Ask for each place where your changes differ,** and which guide or package they differ from.
-   **Ask which ones are written rules,** and which are only patterns that it saw.
-   **Have it list the differences, not fix them.** You decide what to change.

## An example

`math/base/special/log1pmx` computes ln(1+x) - x. When x is small, the two parts are almost equal, and subtracting one from the other loses most of the digits.

1.  **Compare.** The package's notice says that it follows Boost. Comparing the two gave six differences. Five of them changed the last digit, changed what happens at an invalid input, or changed nothing. The sixth stood out: for small x, Boost adds up a series instead of subtracting. The JavaScript does, too, but the C subtracted.
2.  **Check.** Running both at x = 1e-10 settled it. The JavaScript was right to the last digit, and the C was right to about six. Boost doesn't have the problem, so this is a mistake in the port, and the fix is to match Boost.
3.  **Search.** Someone had already reported it. There was a pull request with that fix, and a maintainer had already said to follow Boost.
4.  **Look for copies.** Two other open pull requests each had its own C version of the function, with a comment saying to replace it once the original was fixed. The tool found one of them. The other turned up in a plain search for the function's name.
5.  **Decide.** There was nothing to report and nothing to fix. What was missing was the connection. One comment on the fix, pointing to the two pull requests waiting on it, helps everyone involved. A second report or a second fix would only be more to read.

The tool did most of the comparing and searching. It didn't know that one difference out of six mattered, or that the right answer was one comment.

## Check what it found

-   **Look at it yourself.** Open the lines it names, and run the code at the inputs it gives. If it gives a link, follow it.
-   **Does the reference do this, too?** If stdlib returns what its reference returns, that's a different report, and usually not a fix to stdlib alone. The [accuracy guide][stdlib-accuracy-guide-fidelity] explains why.
-   **What couldn't it check?** Ask. "I found nothing" can mean that it didn't look in the right place.
-   **Can you explain it without the tool?** If you can't, you aren't ready to report it.

## Decide what to do with it

Finding problems is quick now. Deciding what to do about each one isn't, and only a few people can do that. So the most useful thing to do with a finding is often small.

| What you found                                                | What helps                                                                                                                        |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| It's already reported, or there's an open pull request        | Add what's missing, such as an input that still fails or a link to related work. If you have nothing new, do nothing              |
| A maintainer has already answered it                          | Nothing. If you have new evidence, add it to that thread                                                                          |
| stdlib differs from its reference, and nobody has reported it | One issue. If the function returns an inaccurate result, use the accuracy report template                                         |
| The reference has the same problem                            | One report, written as a question                                                                                                 |
| The fix is upstream, but not in a release                     | Wait for the release                                                                                                              |
| The code doesn't say what it follows                          | Say what you found, what kind of evidence it is, and where you looked. If its license could be incompatible, ask in private first |
| You found several                                             | Report the one you understand best, and [wait for an answer][stdlib-accuracy-guide-one-report] before the next                    |

**Wait for feedback before you open a pull request,** even when the fix looks obvious. The [contributing guidelines][stdlib-contributing-code] ask for an issue first for a bug, and an approved RFC for a feature.

## If it writes numerical code

**You must read [Choosing a Reference Implementation][stdlib-reference-guide] first.** stdlib can't include code from R, GSL, or any other reference implementation having an incompatible license, such as GPL, and an AI tool can give you their code without telling you.

-   **Read every line it wrote, and open the source it says it followed.** Make sure that the source isn't R, GSL, or anything else with an incompatible license, or something translated from one of them. If it can't name a source, or you can't find it, don't use the code.
-   **Work from papers.** Ask the tool to find the papers that a method comes from. Read them, build from those, and cite them. Check that each one exists and says what the tool says it does.
-   **Comment every difference from the reference.** Where the code departs from what it follows, say in the code what's different and why. A tool can change something without telling you, so compare the two yourself.
-   **R's results are fine to use. R's code isn't.** You can run R to make test fixtures, and compare your results with them. R can't be what your code follows.

With code that stdlib can't include, all of these are copying:

-   Translating it to another language.
-   Renaming the variables, or putting the steps in a different order.
-   Taking only its cutoffs, constants, or special cases.
-   Describing how it works to a tool, and asking the tool to write it.
-   Using code that the tool remembers from it.

Using the same formula from a paper isn't copying.

## If it writes tests

[Tests are where you check your own assumptions][stdlib-packages-guide], so decide what to test yourself. Working out what could go wrong is how you find out whether you understand the code.

-   **Let it do the setup.** It can lay out the test file the way similar packages do, set up fixtures, and write out the cases that you chose.
-   **Don't hand over the whole job.** If you couldn't have written the tests yourself, you can't tell whether they're any good.
-   **Test more than the input that failed.** A test for that one input only catches that one bug. Ask what else could go wrong for the same reason, such as other sizes, the other sign, or either side of a cutoff, and test those, too.
-   **Make sure that each new test can fail.** Run it without your change. AI tools can write tests that pass whatever the code does.

## Write it up yourself

A maintainer reads your issue or pull request to find out what you know. These parts have to come from you:

-   **Why it matters.** Say what's wrong or missing, and what that affects. It doesn't need a user complaint behind it. A missing source matters because nobody can check the code without it.
-   **What you found, and how you checked it.** Say what you ran, and what you didn't check.
-   **Why this is the right fix.** Be ready to explain any line of it.
-   **What it follows.** Fill in the References section of the pull request from sources that you opened yourself.
-   **What the tests cover.** Say why you chose those cases, and that each new test fails without your change.
-   **How you used AI.** The pull request template and the accuracy report template both ask. Say what you used it for, and what you checked yourself.

**Start with a short summary in your own words:** a few sentences on what changed and why. If a tool drafted anything below that, check it, and cut it down to what a reviewer needs. A tool will fill in every section at length, and someone has to read all of it.

**If you want feedback on rough work, open a draft pull request.** Say what isn't finished, what you haven't checked, or where you're stuck.

**Answer reviews yourself, too.** Say what you changed, or why you didn't. If you don't know the answer to a question, say so, and say what you'd try. Your own words are better than perfect English.

<!-- Section for all links. Make sure to keep an empty line after the `section` element and another before the `/section` close. -->

<section class="links">

[stdlib-gsoc]: https://github.com/stdlib-js/google-summer-of-code

[stdlib-ai-usage-guidelines]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/ai_usage_guidelines.md

[stdlib-contributing]: https://github.com/stdlib-js/stdlib/blob/develop/CONTRIBUTING.md

[stdlib-contributing-code]: https://github.com/stdlib-js/stdlib/blob/develop/CONTRIBUTING.md#code

[stdlib-packages-guide]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/packages.md

[stdlib-accuracy-guide]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/reporting_accuracy_bugs.md

[stdlib-accuracy-guide-fidelity]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/reporting_accuracy_bugs.md#fidelity-to-the-reference-implementation

[stdlib-accuracy-guide-one-report]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/reporting_accuracy_bugs.md#one-report-at-a-time

[stdlib-reference-guide]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/choosing_a_reference_implementation.md

[stdlib-new-packages-guide]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/adding_new_packages.md

[stdlib-bench-harness]: https://github.com/stdlib-js/stdlib/tree/develop/lib/node_modules/%40stdlib/bench/harness

[stdlib-benchmark-names]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/benchmark_names.md

[stdlib-tsc]: https://github.com/stdlib-js/stdlib/blob/develop/TSC.md

[stdlib-zulip]: https://stdlib.zulipchat.com

[stdlib-zulip-guide]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/zulip_guide.md#where-to-post

</section>

<!-- /.links -->
