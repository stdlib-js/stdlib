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

# Guidelines for Using AI in stdlib Contributions

> Guidelines for using AI tools when contributing to the stdlib project.

As described in our [contributing guidelines][contributing-guide] and [code of conduct][code-of-conduct], the stdlib community values respectful, authentic, empathic engagement across all channels.

Artificial Intelligence (AI) and Large Language Models (LLMs) tools are rapidly evolving, and this _living document_ provides guidance on the appropriate use of such tools when contributing to stdlib.

AI tools make it quick to write a change. Deciding whether it's worth making, reviewing it, and maintaining it still take people. So what matters most in a contribution is that there's a good reason for it, and that you understand it.

<!-- TODO: the following link depends on `using_ai_tools.md` being merged. Merge that guide first, or remove this paragraph. -->

This document says what we expect. For how to use these tools well on stdlib, including what to ask them for, see [Using AI Tools to Contribute to stdlib][stdlib-ai-tools-guide].

## Key Principles

1.  **Start with why.** Every issue and pull request should say why it matters: what's wrong or missing, and what that affects. It doesn't need a user complaint behind it. Code that doesn't say what it follows, for example, matters because nobody can check it. But an open issue isn't enough reason on its own.
2.  Maintainer capacity to review contributions is a finite, valuable resource. As such, _all_ contributions should strive to meet the rigorous guidelines and standards of the project. This will both maximize the chances of getting your pull request reviewed and merged, and minimize maintainer burden.
3.  All contributions are bound by the project's [licensing terms][stdlib-license] (the Apache License, Version 2.0), and must adhere to the [Developer's Certificate of Origin][contributing-dco].
4.  Contributing to stdlib requires human judgement and understanding of the project's structure and conventions. Review your own contribution before asking anyone else to: the code, the tests, the documentation, and the description. You should be able to explain every line, and the reasoning behind it.
5.  If AI tools are used to assist with a contribution such that you're effectively copying and pasting or inserting output without changes, this must be **clearly disclosed**. Disclosure should include a description of how AI was used and what specific contributions it made. Include the AI tool used and the version (if applicable) in the Git commit footer (per the [Conventional Commits footer spec][conventional-commits-spec]) using the tag `Assisted-by: ToolNamevX.X.X`.
6.  You are **strongly encouraged to avoid** using AI tools to resolve issues marked as **"Good First Issue"**. These issues are intended to help newcomers learn about the project and gain experience with the mechanics of contributing.

## Use Cases

-   Inline code-completions and suggestions.
-   Boilerplate code generation.
-   Learning about and exploring the codebase.
-   Explaining code or concepts.
-   Asking for suggestions or improvements (always using manual validation).
-   Benchmarking an implementation against alternatives (always running the benchmarks yourself).
-   Setting up test fixtures.
-   Proofreading documentation or code comments.
-   Code review _after_ manual implementation.

## Dos and Don'ts

### Do

-   **Look for work besides new packages.** AI tools are good at finding missing sources, fixes that a reference library has released, and code that repeats what another package already does.
-   **Find out whether it's already known.** Search open and closed issues and pull requests, and read the reviews, too.
-   **Wait for feedback before opening a pull request.** The [contributing guidelines][contributing-code] ask for an issue first for a bug, and an approved RFC for a feature.
-   **Give the tool stdlib's conventions.** Point it to the contributing guides, to similar packages, and to the reference the code follows.
-   **Comment every difference from the reference.** Where the code departs from what it follows, say in the code what's different and why. Otherwise, nobody can tell a decision from a mistake.
-   **Run everything yourself.** Run the linter and the tests. Run each regression test without your fix, too, and make sure that it fails.
-   **Write the summary yourself.** Start the description with a few sentences, in your own words, on what changed and why. If an AI tool drafted anything below that, check it, and cut it down to what a reviewer needs.
-   **Say what isn't finished.** If you want feedback on rough work, open a draft pull request, and say what you haven't checked or where you're stuck.
-   **Fill in the "AI Assistance" section** of the pull request template.

### Don't

-   **Don't give an AI tool source code from R or GSL,** or ask it to translate any. stdlib can't include it. Before using an AI tool to write numerical code, read [Choosing a Reference Implementation][stdlib-reference-guide].
-   **Don't post AI output as a comment or as a reply to a review.** Reviewers want to know what you think.
-   **Don't include unrelated changes.** AI tools often tidy up nearby code. Leave that out.
-   **Don't add comments about your change,** such as how the code used to work, or comments that only repeat what the code says. Match the comments in similar packages.
-   **Don't add tests that can't fail,** and don't loosen one just to make it pass. Test what a function returns, not how it's written.

## Attribution

This document was inspired by and borrows heavily from:

-   [ASF Generative Tooling Guidance][asf-generative-tooling-guidance]
-   [scikit-learn Automated Contributions Policy][scikit-learn-automated-contributions-policy]
-   [matplotlib Use of Generative AI][matplotlib-use-of-generative-ai]
-   Fedora Council's [AI-Assisted Contribution Policy][fedora-ai-contribution-policy]
-   [OpenInfra Foundation Policy for AI Generated Content][openinfra-ai-policy]
-   The Go team's [Go Contributions in the LLM Era][go-llm-era]
-   NumPy's [proposed changes to its AI policy][numpy-ai-policy-changes]

<section class="links">

[contributing-guide]: https://github.com/stdlib-js/stdlib/blob/develop/CONTRIBUTING.md

[code-of-conduct]: https://github.com/stdlib-js/stdlib/blob/develop/CODE_OF_CONDUCT.md

[stdlib-license]: https://raw.githubusercontent.com/stdlib-js/stdlib/develop/LICENSE

[contributing-code]: https://github.com/stdlib-js/stdlib/blob/develop/CONTRIBUTING.md#code

[contributing-dco]: https://github.com/stdlib-js/stdlib/blob/develop/CONTRIBUTING.md#developers-certificate-of-origin-11

[stdlib-ai-tools-guide]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/using_ai_tools.md

[stdlib-reference-guide]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/choosing_a_reference_implementation.md

[conventional-commits-spec]: https://www.conventionalcommits.org/en/v1.0.0/

[asf-generative-tooling-guidance]: https://www.apache.org/legal/generative-tooling.html

[scikit-learn-automated-contributions-policy]: https://scikit-learn.org/stable/developers/contributing.html#automated-contributions-policy

[matplotlib-use-of-generative-ai]: https://matplotlib.org/devdocs/devel/contribute.html#use-of-generative-ai

[fedora-ai-contribution-policy]: https://docs.fedoraproject.org/en-US/council/policy/ai-contribution-policy/

[openinfra-ai-policy]: https://openinfra.org/legal/ai-policy

[go-llm-era]: https://go.dev/blog/llm-era

[numpy-ai-policy-changes]: https://github.com/numpy/numpy/pull/33830

</section>

<!-- /.links -->
