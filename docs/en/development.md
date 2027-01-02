<!--
SPDX-FileCopyrightText: 2026 4rtofl

SPDX-License-Identifier: MPL-2.0
-->

# Development

All of Gasho’s source code is public on GitHub, in [4rtofl](https://github.com/4rtofl). Every repository is under the MPL-2.0 license. If you distribute a version you’ve changed, the people who receive it must be able to get the source code of the files you changed. You don’t have to do this if you only use it yourself.

<!-- description: All of Gasho’s source code is on GitHub, in 4rtofl, under the MPL-2.0 license. See how to report bugs and suggest changes, and what is in each repository. -->

Gasho is developed by the three members of 4rtofl. There is no paid support.

## Report a problem or suggest a change

Report problems and suggest changes in the [issues of 4rtofl/Gasho.Epic](https://github.com/4rtofl/Gasho.Epic/issues/new/choose), whichever repository they’re about. Choose the template “Report a problem (不具合)” or “Suggest a change (変更の提案)”. Tell us there about mistakes on this site and in the Docs, too. Ask questions about using Gasho in the [Q&A](https://github.com/4rtofl/Gasho.Epic/discussions/categories/q-a).

The members of 4rtofl make the fixes. Changes merged into main are released as a new version every 15 minutes. For what changed in each version, see the [Change log](https://gasho.app/en/changelog/).

We don’t accept PRs from forks. The rules for members are in [CONTRIBUTING.md](https://github.com/4rtofl/Gasho.Epic/blob/main/CONTRIBUTING.md) (in Japanese).

## Repositories

| Repository | What is in it | Language |
| --- | --- | --- |
| [Gasho.GPUI](https://github.com/4rtofl/Gasho.GPUI) | The app | Rust |
| [Gasho.Daemon](https://github.com/4rtofl/Gasho.Daemon) | `gasho-daemon`, and the definitions of the messages it exchanges with the app and the server | Rust |
| [Gasho.Hub](https://github.com/4rtofl/Gasho.Hub) | The Gasho server (`gasho-hub`) | Go |
| [Gasho.Web](https://github.com/4rtofl/Gasho.Web) | The old browser version (no longer provided) | TypeScript, Go |
| [Gasho.Plugins](https://github.com/4rtofl/Gasho.Plugins) | The published plugins, and the Rust SDK | TypeScript, Rust |
| [Gasho.Installer](https://github.com/4rtofl/Gasho.Installer) | The earlier installer (replaced by the setup in the app) | Rust |
| [Gasho.Senju](https://github.com/4rtofl/Gasho.Senju) | The program that lets agents control a computer’s screen (`gasho-senju`) | Rust |
| [Gasho.iOS](https://github.com/4rtofl/Gasho.iOS) | The iOS app (a prototype) | Rust, Swift |
| [Gasho.Mobile](https://github.com/4rtofl/Gasho.Mobile) | An app made with Kotlin (development is paused) | Kotlin |
| [Gasho.Epic](https://github.com/4rtofl/Gasho.Epic) | The issues of all repositories, and the rules for members. It has the repositories above as submodules | |
| [Gasho](https://github.com/4rtofl/Gasho) | This site and the Docs | Astro |

## Develop on your machine

The commands for building and testing are in the `CONTRIBUTING.md` of each repository, under “手元で確かめる” (check on your machine).

If you only want to make a plugin, you don’t need to clone any repository. Start with the steps in [Make a plugin](plugins.md#make-a-plugin).
