# Writing the Field Guide

File requested sources verbatim in both editions unless Callum explicitly asks for summary, interpretation, adaptation or original writing. Preserve wording, emphasis, order and meaning; keep source text and Callum’s notes separately attributed. Do not add explanations, examples, applications or recommendations to a filing request. Ask when the requested source or extent is unclear. An existing authored page never expands write authority.

Filing permits presentation formatting, navigation and factual source metadata. Titles and descriptions must be literal descriptions or verbatim excerpts, without inferred benefits. Keep author, medium, original URL and relevant dates; include video timestamps and duration when available. Write author and source names in the body so search can find them. The page header supplies the update date: omit standalone date lines and catalogue dates. When listing sources, put the original before Callum’s notes—this is citation order, not placement above the content.

## Reference examples

Open the matching example’s source and rendered page before editing. Use the local preview for unpublished examples.

| Request | Approved example | What to follow |
| --- | --- | --- |
| File a short source verbatim (the default) | [Learn new words](../src/content/docs/references/learn-new-words.md) · [rendered page](https://afg.callum.website/references/learn-new-words/) | Title and literal description; exact source text and compact list; simple linked author credit at the bottom. |
| Explicitly summarise or interpret a source | [Karpathy on coding with agents](../src/content/docs/references/karpathy-on-coding-with-agents.md) · [rendered page](https://afg.callum.website/references/karpathy-on-coding-with-agents/) | Opening attribution identifies the summary; meaningful sections and explanatory prose; quotations distinguished from the summary. |
| Write an original reference or adaptation | [What Toyota reveals about organising agents](../src/content/docs/references/what-toyota-reveals-about-organising-agents.md) and [Production leveling](../src/content/docs/references/production-leveling.md) · [rendered example](https://afg.callum.website/references/production-leveling/) | Cause and consequence, source claims distinguished from applications, a closing question, then sources and related reading. See [original writing](#copy-and-structure-for-requested-original-writing). |

Every reference declares `referenceForm: verbatim-short` or `referenceForm: authored`; this describes presentation, not authorization. The [reference check](../scripts/check-reference-format.mjs) requires a form and enforces the short form’s description, provenance, compact lists, descriptive links and final author attribution, without body headings or dividers. Source fidelity, appropriate form and visual fit remain judgment calls.

## Catalogues and placement

Start with [References](../src/content/docs/references/index.md) for grouped entries and [Skills](../src/content/docs/skills/index.md) for collections · [rendered References](https://afg.callum.website/references/) · [rendered Skills](https://afg.callum.website/skills/).

Use one top-level bullet per entry: linked title, then a literal description. Keep a skill’s title in ordinary link text; use code formatting for skill names in prose, including descriptions. Link a single page when available, otherwise the author’s or collection’s repository. Include an author in a title when it aids recognition, as in “Lauren Tan’s twelve rules for agentic coding”. Use ordinary Markdown links; the site opens off-site links in a new tab.

Choose by what the reader can do: methods belong in Playbooks, including methods taught through anecdotes; articles and papers to return to belong in References. A procedure directing a complete investigation belongs in Playbooks rather than Prompts; register a redirect when moving it. Every major group needs an index. Register pages and redirects in [navigation](../src/lib/navigation.mjs), including localhost-only pages. Give playbooks and field reports their own catalogue entries.

Only recommend a technique, tool or prompt after Callum has tried it, unless he explicitly approves an exception. Keep untried candidates in the private KB. Link an existing report or source example from a playbook when the relationship is explicit in the supplied material or requested; creating or expanding an example needs his request.

The [catalogue generator](../scripts/sync-catalogue.mjs) owns homepage extraction, category URLs and redirects. It takes the first six entries in source order, gives Skills their first description sentence, and adds a direct **View all** link when needed. Do not maintain a separate homepage list or inline expansion. Keep search suggestions above its generated marker and shortcut rows beneath homepage search; use existing headings elsewhere.

Run `npm run catalogue:sync` after index edits. Its checks reject title weight/code formatting, missing punctuation or descriptions, stale generated output and mismatched category paths/breadcrumbs. Judge description wrapping in the homepage render: keep each bullet within three lines, shortening metadata rather than source text. [External skills inventory](external-skills-inventory.md) owns collection refreshes.

## Prompts

| Material | Approved example | What to follow |
| --- | --- | --- |
| One runnable prompt | [Restate the goal](../src/content/docs/prompts/restate-the-goal.md) · [rendered page](https://afg.callum.website/prompts/restate-the-goal/) | Short description, exact copyable instruction, linked author. |
| Prompt collection within prose | [Say the right words](../src/content/docs/prompts/say-the-right-words.md) · [rendered page](https://afg.callum.website/prompts/say-the-right-words/) | Preserve the source’s labels, nested lists and commentary on the individual page. |
| Requested adaptation | [Find a better method](../src/content/docs/prompts/find-a-better-method.md) · [rendered page](https://afg.callum.website/prompts/find-a-better-method/) | Explicit adaptation credit linked to its source. |
| Scanning and copying across prompts | [All prompts](../src/content/docs/prompts/all.md) · [rendered overview](https://afg.callum.website/prompts/all/) | Linked title, description followed by compact linked author credit, then runnable code; visible group boundaries. |

Keep one individual page per reusable prompt, with complete context and provenance, and link it from experiments that use it. The overview is deliberately curated: keep reading lists, benchmark caveats, archive links and full provenance on the individual page. Select what someone can actually run; an instruction embedded in an anecdote can become a code block, while the surrounding context stays on its page. Collections use grouped blocks. Preserve adaptation credit.

The group index owns overview order and groups. Add the individual page to [the group index](../src/content/docs/prompts/index.md) and its record to [prompt-overview.json](../src/data/prompt-overview.json), then run `npm run catalogue:sync`. Follow that file’s `restate-the-goal` record for a block selection and `say-the-right-words` for grouped excerpts. Select a 1-based text block with `"block": 1` or an exact substring with `"excerpt": "…"`; excerpts preserve punctuation, case, whitespace and wording. A selection may have a `group` label; `title` can shorten the overview title.

[Prompt sync](../scripts/sync-prompts.mjs) and the [rendered overview check](../scripts/check-prompt-overview.mjs) enforce records, selections, generated output, exact code and title/description/credit structure. They exclude extra provenance labels, quote wrappers and redundant prompt subheadings from the overview. Inspect short, long and grouped examples in the render: code checks cannot choose the right excerpt or judge typographic grouping. Keep shared source edits and the private catalogue aligned.

## Playbooks and field reports

Use [Take a breadboard from sketch to proof](../src/content/docs/methods/breadboard-to-proof.md) · [rendered playbook](https://afg.callum.website/methods/breadboard-to-proof/) for a substantial procedure with inline resources and a compact **Tools and prompts** list at the end. Add such a list when scattered links make returning readers search; a short page with one obvious resource needs none. Name the list for its contents.

Use [T3 Code with Opus and DeepSeek](../src/content/docs/field-reports/t3-code-experiment.md) and [the Field reports index](../src/content/docs/field-reports/index.md) · [rendered report](https://afg.callum.website/field-reports/t3-code-experiment/) for a report and its status treatment. Put ongoing ideas and work first, then completed, stopped and rejected reports. Each requested experiment gets its own page. Reproduce supplied reports verbatim; writing a report or adding results requires Callum’s request and supplied or observed evidence. Never infer experiences or outcomes, and keep contributors distinct.

Put a field report’s status in italics immediately after its catalogue title or on its own line in the page; use *In progress* for ongoing trials. Preview status belongs only in Field reports; never add a Preview label to another category, including private or localhost pages.

## Glossary

Use [Domain knowledge](../src/content/docs/glossary.md#domain-knowledge) for a definition with synonyms and related terms, and [Behavioral oracle](../src/content/docs/glossary.md#behavioral-oracle) for a one-line see-entry · [rendered glossary](https://afg.callum.website/glossary/).

A page belongs under a term’s **In the guide** when its method depends on that idea, even if it does not print the word. A passing mention does not count. Read filed or substantially changed pages against the glossary: add teaching links and remove those no longer warranted. List a prompt first when one uses the term. If no teaching page remains, propose retiring the headword.

For a missing concept, propose its headword, definition and teaching pages to Callum. Definitions are original writing and require his request. Use one or two sentences in the wording of the teaching page; **Also called** holds true synonyms and **Related** holds distinct neighbours.

The [glossary check](../scripts/check-glossary.mjs) enforces unique alphabetical `##` headwords, metadata bullet structure/order and an **In the guide** field except on see-entries, plus live built-page/heading targets and redirects. It cannot decide whether a page teaches a term. Update `Agents Field Guide glossary — List.md` in the vault’s `wiki/` in the same task. Run `node scripts/check-glossary.mjs --private "<absolute path to that note>"` to compare words and order while ignoring the vault’s navigation line and each edition’s link targets.

## Changelog

Start with [the rendered history](https://afg.callum.website/changelog/) and [selected update records](../src/data/changelog.json): the 11 Dec prompt-overview update names a substantive change; the 1 Dec “Four playbooks” record groups related renames under their catalogue.

Select changes that help a returning reader find new or meaningfully changed material. New catalogue pages and homepage **Recently added** entries come from Git addition dates automatically. Their addition covers the final content: omit same-day edits and catalogue-link notes. Select substantive later updates in `src/data/changelog.json` using the publication date. Include removals when readers need to know a resource is no longer recommended.

Describe a reader-facing change once. Catalogue sync, corrected backlinks, minor cleanup, drafts and infrastructure stay in Git; commit subjects and working-session summaries never become changelog entries. This applies to individual and squashed commits.

[Changelog tests](../scripts/changelog.test.mjs) enforce valid dates, public targets, one sentence of at most twelve words, one note per page/day and no redundant same-day addition note. The render supplies date groups, linked titles and a narrow column: let long titles wrap. Before publication, review selected notes with their pages, verify the header date against the newest visible entry, and compare HTML and Markdown history. The [release check](../README.md#release-check) compares production with the release preview after deployment.

## Preserve reference sources

Use [Learn new words’ manifest](../sources/learn-new-words/source.json) and [its rendered source links](https://afg.callum.website/references/learn-new-words/) as the small-source example. [Source storage](../sources/README.md) owns capture, upload and authentication instructions.

Save originals and associated files in `sources/<reference-slug>/`, with original URLs and capture details in `source.json`. Run `npm run sources:upload -- <reference-slug>` to upload and checksum-verify downloads; link its returned `remote_url` after the original source. Source payloads stay out of Git; commit the small manifest with the page. Keep source wording intact and adaptations separate. Uploads publish files independently of site deployment, so include them within publication authority.

## Copy and structure for requested original writing

Follow the Toyota and Production leveling examples in [Reference examples](#reference-examples) when original writing is requested. Explain causes and consequences in ordinary sentences: “Large buffers allow one process to conceal another’s difficulties. Reducing them makes the difficulties affect the line.” Preserve the mechanism rather than substituting a framework name.

Their shared shape introduces the idea and terms, states the takeaway, develops causal explanations, distinguishes source claims from applications, and closes with a question above the divider. An opening quotation can help. Adapt this shape to the material rather than forcing every reference into it.

For related reading, preserve this approved treatment from Toyota:

> Learn how scheduling and buffers affect the rest of the system by reading [**Production leveling**](https://afg.callum.website/references/production-leveling/).

The explanatory sentence is ordinary text; only the linked title carries the requested emphasis. Do not replace it with an invented “Next:” label. Use the [cross-reference check](../README.md#cross-reference-check) before adding related links. Link both ways when each direction helps its reader; a small extension may belong on an existing page.

## Both editions and review

[AGENTS.md](../AGENTS.md) owns the public/private edition and publication requirements; [the KB’s Field Guide instructions](../../kb-2026/kb-2026/AGENTS.md) own the private overview sync. Update both editions in the same task when shared entries, titles, dates, ordering or overview content change. Use existing vault links privately and public URLs on the site. Strip Obsidian’s handwritten navigation line when bringing a note across; keep vault links, private paths, raw notes and Codex threads out of site content.

Compare source wording and both editions before finishing. Run `npm run catalogue:sync` when needed and `npm run build` for the wired checks above. Open the canonical entry, follow its category breadcrumb, inspect its homepage catalogue entry, and compare the render with the chosen example at the same viewport width. Tests prove only their covered structure and links; excerpt selection, teaching relationships, visual rhythm and source fidelity still need judgment.

A supplied replacement is the copy to implement, including punctuation, emphasis and link boundaries. Show the rendered result for sign-off; publish only the approved wording and presentation, without a subsequent editorial pass. Later editorial changes require another rendered review. After authorized delivery, use the release check above.
