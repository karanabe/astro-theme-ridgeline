---
draft: false
title: Long-form reading sample
description: Follow a documentation update through preview and build to inspect long paragraphs and terminal examples.
tags: [documentation, design]
sidebar:
  order: 5
---

This page is a reading sample for the theme. It follows a plausible documentation change from the first draft to the final build, so you can judge the line length, paragraph spacing, headings, and terminal blocks while reading a continuous explanation. The commands use this repository and require Node.js, pnpm, and Git. They do not publish anything or require credentials. For the shorter setup procedure, see [Getting started](/guides/getting-started/).

## Start with one reader task

Imagine that a new contributor needs to install a tool and confirm that it works. Before writing, decide what the contributor should be able to do when the page ends: run one command, recognize a successful result, and know where to look if the result differs. That outcome gives the guide a useful boundary. It also helps you resist adding every available option to the middle of the procedure, where a reader is trying to keep their place and complete the first attempt.

A draft should give enough context to make the next step safe, then show the step close to the explanation that supports it. If a command assumes a particular operating system, current directory, or credential, say so before the code block. Use descriptive links for prerequisites that take longer to explain, and keep reference details in a separate page. A paragraph can contain several connected sentences when they answer the same question; starting a new paragraph is more useful when the reader needs to shift from preparation to action or from action to interpretation.

### Keep the translations together

This starter serves English pages at the site root and Japanese pages under `/ja/`. When a guide changes meaning, update the matching relative path in both language directories during the same edit. The two versions do not have to follow identical sentence boundaries, but they should give readers the same prerequisites, commands, links, and expected outcome. A translation that still describes an older command can be more confusing than an obviously missing page, because it appears to be current advice.

The page title and description should also describe the same task in both languages. If the draft is not ready for publication, keep both versions marked as drafts while you preview them. This matters when one language has been updated first: a published page in the other language can otherwise remain visible as fallback content. Once the explanation and examples agree, remove that temporary state from both files and read each version from beginning to end instead of comparing isolated sentences only.

## Preview the complete page

Install dependencies and start the development server from the repository root. `pnpm dev` runs in the background in this project, so use the status command to confirm that it started. Open the page in a browser at its English or Japanese route. Read past the first screen: repeated paragraphs, a heading after a code block, and the transition back to prose reveal spacing problems that a short introduction cannot show.

```sh title="Terminal"
pnpm install
pnpm dev
pnpm dev:status
```

On a wide screen, check whether your eye can return to the next line without hunting across the page. On a narrow screen, check that the same paragraph keeps its meaning when it wraps more often. A long inline path such as `src/content/docs/ja/guides/getting-started.md` should wrap inside prose without pushing the page sideways. The terminal block has a different job: its command lines should retain their spacing and scroll horizontally when there is not enough room.

### Follow the story between commands

Good terminal examples do more than prove that a command exists. The sentence before a block should tell the reader why to run it; the sentence after it should explain what to inspect next. In this sample, the status result tells you whether the preview server is available. If it did not start as expected, inspect its logs before changing the page or starting another server. That keeps the troubleshooting step near the action that produced the problem.

```sh title="Terminal"
pnpm dev:logs
```

Read the two language versions in both color modes. The amount of text on a line changes with the font available on the reader's device, especially for Japanese, so the check should focus on the overall rhythm rather than an exact line break. Headings should separate related ideas clearly; they should not leave a large empty band that makes the next paragraph look detached. Inline code and links should remain recognizable within a sentence, including where they wrap.

## Check the production result

The development preview helps you edit quickly, but the production build is the point where generated routes and content processing need to agree. Check for new files, review tracked changes for whitespace errors, run the existing tests, and build the site. These commands do not deploy the output. After the build, confirm that the English and Japanese routes exist in `dist/`, and follow the internal links in the browser preview. A successful build cannot tell you whether a link leads to the intended explanation or whether a translated paragraph still refers to an old command.

```sh title="Terminal"
git status --short -- src/content/docs/guides src/content/docs/ja/guides
git diff --check
pnpm test
pnpm build
```

When you review the built page, look at the paragraphs surrounding each terminal block. A code frame should be easy to find when scanning, but it should not interrupt the argument so strongly that the reader must reread the previous paragraph. Check the page at desktop and mobile widths, in light and dark modes, and with keyboard navigation. The [content showcase](/guides/showcase/) provides the other component patterns needed for a broader visual check, including Steps, tabs, tables, and diagrams.

## Make the next update easier

The final pass is editorial. Remove claims you cannot verify from this repository, replace placeholder values with clearly labeled examples, and link to the maintained reference when a detail is likely to change. If a command is destructive or requires access to a service, explain that before the copy button invites a reader to use it. Here the terminal commands stay local to the repository, so the sample can remain useful as a safe check of typography and code presentation after the project is adopted.

A long guide should still have a shape that a returning reader can navigate. Keep sections tied to decisions or outcomes, leave related sentences in the same paragraph, and let the headings mark real changes in the work. That makes the page worth reading as a whole while preserving a clear path back to a particular step. When the next release changes a command or route, update both languages together and read the entire section again; local edits often change the meaning of the sentences around them. When the review is finished, stop the background server with `pnpm dev:stop`.
