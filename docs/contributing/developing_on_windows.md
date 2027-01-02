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

# Developing on Windows

> This document is intended to provide guidance for setting up a stdlib development environment on Windows.

stdlib's development tools are built on [GNU make][make], [GNU bash][bash], and Unix command-line utilities, which don't come with Windows. **To develop stdlib on Windows, run Linux on it.** Once that's set up, you can follow the rest of the [development guide][stdlib-development] as written.

## Choose a setup

There are three ways to do this. Which one suits you depends on what you're working on, and how much of it you plan to do.

| Setup                                      | What it is                                                              | Pros                                                                      | Cons                                                                                   |
| ------------------------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| [WSL 2](#set-up-wsl-2)                     | Ubuntu, running alongside Windows                                       | You install only what you need, and can use any editor                    | You install and update the tools yourself                                              |
| [Dev container](#set-up-the-dev-container) | A Docker container with the tools already installed                     | Julia, Python, R, and gfortran are included, and the setup runs by itself | Needs Docker and VS Code, and takes a while to build, even if you don't need all of it |
| [GitHub Codespaces][stdlib-codespaces]     | The same container, running on GitHub's servers and opened in a browser | Nothing to install on your computer                                       | Needs an internet connection, and [free use is limited each month][codespaces-billing] |

Different parts of stdlib need different tools:

| If you're working on                 | You'll need                                                                                               | Included in the dev container?                                                                      |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| JavaScript, tests, or documentation  | The tools under [Set up WSL 2](#set-up-wsl-2)                                                             | Yes                                                                                                 |
| C implementations and native add-ons | C and C++ compilers, and [cppcheck][cppcheck] for linting                                                 | The compilers are. Install cppcheck with `make install-deps-cppcheck`                               |
| Generating test fixtures             | Usually [Julia][julia]. For some packages, [Python][python], [R][r], or a C++ compiler and [Boost][boost] | Yes, but not Python libraries such as SciPy, or Boost. Install Boost with `make install-deps-boost` |
| Fortran implementations              | [gfortran][gfortran]                                                                                      | Yes                                                                                                 |

If you're planning a longer project, such as one for Google Summer of Code, think about what the whole project will need, and not only your first pull request. You can also change your mind later. The dev container instructions below start from the same Ubuntu and the same clone as the ones for WSL 2.

## Set up WSL 2

You need Windows 11, or Windows 10 version 2004 or later, and permission to run programs as an administrator.

### 1. Install Ubuntu

Open PowerShell as an administrator and run

<!-- run-disable -->

```powershell
wsl --install -d Ubuntu-24.04
```

Restart your computer if you're asked to. When Ubuntu first opens, it asks you to create a username and password. These are only for Ubuntu, and don't have to match your Windows account.

To check that Ubuntu is using WSL 2, run the following command in PowerShell. The `VERSION` column should say `2`.

<!-- run-disable -->

```powershell
wsl --list --verbose
```

<!-- TEST 1: does this install a fresh Ubuntu 24.04 beside an existing one, and is this what you see? -->

**From here on, run every command in the Ubuntu terminal,** not in PowerShell or Git Bash.

### 2. Install the tools

<!-- run-disable -->

```bash
$ sudo apt-get update
$ sudo apt-get install build-essential curl git python3 unzip libnss3 libasound2t64
```

-   `build-essential` includes `make` and the C and C++ compilers. Those, with `python3`, are what you need to build native add-ons.
-   `unzip`, `libnss3`, and `libasound2t64` are for [Electron][electron], which `make install` downloads and runs.

On Ubuntu 22.04, `libasound2t64` is called `libasound2`.

If [your work needs](#choose-a-setup) Julia, Python libraries, R, or gfortran, install those in Ubuntu as well. The [development guide][stdlib-development] lists them. You can do this later, when you need them.

<!-- TEST 2: on a fresh Ubuntu 24.04, is this list complete? If `make install` still fails at the Electron step, run the `ldd` command under Troubleshooting and paste what it prints. -->

<!-- TEST 3: on Ubuntu 22.04, does the same command work with `libasound2`? -->

### 3. Install Node.js inside Ubuntu

**Install Node.js in Ubuntu even if you already have it on Windows.** Don't use `apt-get` for this. On Ubuntu 24.04, it installs version 18, which is too old for some of stdlib's development tools.

Instead, go to the [Node.js download page][node-js-download], which gives you the commands for the options you choose:

-   **Version:** v24, which is the version that stdlib uses for development. The page starts with the newest LTS version, which is now 26.
-   **Operating system:** Linux, because you're installing it in Ubuntu. The page may start with Windows, because that's where your browser is running. If it won't let you choose nvm, it's still set to Windows.
-   **Installation method:** whichever you prefer. If you don't have a preference, [nvm][nvm] and [fnm][fnm] both make it easy to switch between versions of Node.js.
-   **Package manager:** npm, which stdlib's `make` commands use.

Run the commands in the Ubuntu terminal.

If you already use nvm in Ubuntu, you only need the following commands. Include the number, because `nvm install --lts` installs the newest LTS version instead.

<!-- run-disable -->

```bash
$ nvm install 24
$ nvm alias default 24
```

Ubuntu can also see programs installed on Windows, so check which ones you're using.

<!-- run-disable -->

```bash
$ which node npm
```

If either path starts with `/mnt/c/`, it's the Windows version, and `make install` won't work with it.

<!-- TEST 4: does the Node.js download page start with Windows and version 26, and do its commands for Linux work in Ubuntu? In a new terminal, do both paths start with `/home/`, and does `node --version` start with `v24`? Does `make install` work with Node.js 24? -->

### 4. Clone the repository inside Ubuntu

[Fork][github-fork] the repository, and then clone your fork into your Ubuntu home directory.

<!-- run-disable -->

```bash
$ cd ~
$ git clone https://github.com/<username>/stdlib.git
$ cd stdlib
```

**Don't clone into a folder under `/mnt/c/`.** That's your Windows drive, and [reading it from Ubuntu is much slower][wsl-filesystems]. If you already have a clone on your Windows drive, make a new one in Ubuntu rather than copying it over.

stdlib has a long history, so a full clone can take half an hour or more. The [development guide][stdlib-development-download] explains how to download less of it, and what you give up.

### 5. Install the dependencies

<!-- run-disable -->

```bash
$ make install
$ make init
```

Then run the tests for one package to check that everything works.

<!-- run-disable -->

```bash
$ make TESTS_FILTER=".*/math/base/special/sin/.*" test
```

If the tests pass, you're set up. Before you open a pull request, use the same kind of filter to run the linter, tests, and examples for the package you're working on. You'll find out about most problems sooner than you would from CI. The [FAQ][stdlib-faq-make] lists the `make` commands you'll use most.

<!-- TEST 5: make a small change, and commit it. Do the Git hooks that `make init` installed run? -->

### 6. Edit the code

You can keep using an editor on Windows. For [VS Code][vscode], install the [WSL extension][vscode-wsl], and then open the repository from the Ubuntu terminal.

<!-- run-disable -->

```bash
$ code .
```

The terminal inside VS Code is then an Ubuntu terminal, so you can run `make` there, too.

<!-- TEST 6: does `code .` open the repository, and does `make inspect.OS` print `OS=Linux` in VS Code's terminal? -->

## Set up the dev container

First, [install Ubuntu](#1-install-ubuntu) as above. Then install [Docker Desktop][docker-desktop], [VS Code][vscode], and VS Code's [WSL][vscode-wsl] and [Dev Containers][vscode-dev-containers] extensions, all on Windows.

Next, follow the [dev container guide][stdlib-devcontainer], with one difference: **clone the repository [inside Ubuntu](#4-clone-the-repository-inside-ubuntu), and open it from there** with `code .`. A clone on your Windows drive can cause two problems:

-   It's slower. Docker recommends [keeping the files in Linux][docker-wsl].
-   Git for Windows can change the line endings in stdlib's scripts, which stops them from running in the container.

The container has everything from [Install the tools](#2-install-the-tools) and [Install Node.js](#3-install-nodejs-inside-ubuntu) already, and it runs `make install` and `make init` for you.

<!-- TEST 7: from a clone in Ubuntu, does "Reopen in Container" finish without errors? Did you have to turn on anything in Docker Desktop's settings, such as WSL integration? About how long did it take? Do `gcc`, `g++`, `gfortran`, `julia`, `python`, and `R` all run in its terminal? -->

## Other setups

MSYS2, Git Bash, Cygwin, and versions of `make` for Windows aren't recommended. The only automated check that stdlib runs on Windows is that the package installs with `npm`, so when a `make` command breaks there, we don't find out. Some of the problems are also hard to spot. For example, MSYS2 can [rewrite arguments that look like Unix paths][msys2-paths] before a program such as Node.js sees them.

## Troubleshooting

### `unzip: command not found`, or `error while loading shared libraries`

`make install` stopped at Electron because a package is missing. Run the command in [Install the tools](#2-install-the-tools), and then run `make install` again. If a library is still missing, this lists all of the missing ones at once:

<!-- run-disable -->

```bash
$ ldd deps/build/electron_*/dist/electron | grep "not found"
```

<!-- TEST 8: does this command print the missing libraries, and nothing once they're installed? -->

### `node: not found` when running `npm`

You're using the Windows version of `npm`. [Install Node.js inside Ubuntu](#3-install-nodejs-inside-ubuntu).

### `env: 'bash\r': No such file or directory`

The scripts have Windows line endings, because the repository was cloned with Git for Windows. [Clone it again inside Ubuntu](#4-clone-the-repository-inside-ubuntu).

### Everything is slow

Run `pwd`. If the path starts with `/mnt/c/`, the repository is on your Windows drive. [Clone it again inside Ubuntu](#4-clone-the-repository-inside-ubuntu).

### Something else

Ask on [Zulip][stdlib-zulip]. Include the output of `make inspect.OS`, which should be `OS=Linux`, along with the command you ran and the full error.

<section class="links">

[make]: https://www.gnu.org/software/make/

[bash]: https://www.gnu.org/software/bash/

[electron]: https://www.electronjs.org/

[julia]: https://julialang.org/

[python]: https://www.python.org/

[r]: https://www.r-project.org/

[gfortran]: https://gcc.gnu.org/fortran/

[boost]: http://www.boost.org/

[cppcheck]: http://cppcheck.sourceforge.net/

[codespaces-billing]: https://docs.github.com/en/billing/concepts/product-billing/github-codespaces

[nvm]: https://github.com/nvm-sh/nvm

[fnm]: https://github.com/Schniz/fnm

[node-js-download]: https://nodejs.org/en/download

[github-fork]: https://help.github.com/articles/fork-a-repo/

[wsl-filesystems]: https://learn.microsoft.com/en-us/windows/wsl/filesystems

[docker-desktop]: https://www.docker.com/products/docker-desktop/

[docker-wsl]: https://docs.docker.com/desktop/features/wsl/best-practices/

[vscode]: https://code.visualstudio.com/

[vscode-wsl]: https://code.visualstudio.com/docs/remote/wsl

[vscode-dev-containers]: https://code.visualstudio.com/docs/devcontainers/containers

[msys2-paths]: https://www.msys2.org/docs/filesystem-paths/

[stdlib-development]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/development.md

[stdlib-development-download]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/development.md#download

[stdlib-devcontainer]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/setting_up_a_devcontainer.md

[stdlib-codespaces]: https://codespaces.new/stdlib-js/stdlib

[stdlib-faq-make]: https://github.com/stdlib-js/stdlib/blob/develop/docs/contributing/FAQ.md#freq-make-commands

[stdlib-zulip]: https://stdlib.zulipchat.com

</section>

<!-- /.links -->
