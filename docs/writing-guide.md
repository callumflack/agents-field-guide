# Writing the Field Guide

File requested sources verbatim in both editions unless Callum explicitly asks for summary, interpretation, adaptation or original writing. Preserve wording, emphasis, order and meaning; keep source text and Callum’s notes separately attributed. Do not add explanations, examples, applications or recommendations to a filing request. Ask when the requested source or extent is unclear.

Filing permits presentation formatting, navigation and factual source metadata. Titles and descriptions must be literal descriptions or verbatim excerpts, without inferred benefits. Keep author, medium, original URL and relevant dates; include video timestamps and duration when available. When listing sources, put the original before Callum’s notes—this is citation order, not placement above the content. Compare filed text with its source before finishing.

## Reference examples

Start here for reference work. Choose by what Callum asked for, then open the matching example’s rendered page and source before editing.

| Request | Approved example | What to follow |
| --- | --- | --- |
| File a short source verbatim (the default) | [Learn new words](../src/content/docs/references/learn-new-words.md) · [rendered page](https://afg.callum.website/references/learn-new-words/) | Title and literal description; exact source text and compact list; simple linked author credit at the bottom. No added author heading or divider. |
| Explicitly summarise or interpret a source | [Karpathy on coding with agents](../src/content/docs/references/karpathy-on-coding-with-agents.md) · [rendered page](https://afg.callum.website/references/karpathy-on-coding-with-agents/) | Title and description; opening attribution that identifies the summary; meaningful sections and explanatory prose; verbatim quotations distinguished from the summary. |

Use the local preview for unpublished examples. These are presentation examples, not permission to rewrite: the Karpathy page does not authorize summarising a filing request. For longer original references, see [Copy and structure for requested original writing](#copy-and-structure-for-requested-original-writing).

Every reference declares `referenceForm: verbatim-short` or `referenceForm: authored` in frontmatter; this describes its presentation, not write authorization. The build rejects missing forms. For `verbatim-short`, it checks a description, source-manifest provenance, compact lists, descriptive links, one author credit at the end, and no body headings or dividers. `npm run test:references` exercises the original failure patterns.

Before review, compare the new render with the chosen example at the same viewport width. Source fidelity, the appropriate form and visual fit still require judgment; these checks do not establish them.

- Include a technique, tool, or prompt as Field Guide guidance only after Callum has tried it himself, unless he explicitly approves an exception. Keep untried candidates in the private KB.
- Give every major group an index. Use one top-level bullet per entry on the category page, then run `npm run catalogue:sync`. The homepage shows the first six entries in each category. If there are more, a direct **View all** link opens the category page. There is no inline expansion. The generator reads actual top-level entries in source order, never a separate homepage list. Skills descriptions use their first sentence. The build checks that the catalogue is current; `npm run test:catalogue` checks source extraction and excerpts.
- Choose the category by what the reader can do with the entry. A method belongs in Playbooks, including a method taught through an anecdote. References holds articles and papers to return to.
- Use the category groups in `src/lib/navigation.mjs`, the shared executable navigation owner. The build checks content paths, catalogue URLs and rendered breadcrumbs together. Open the canonical entry and follow its category breadcrumb.
- Give each index bullet a linked title and a short description governed by the navigation metadata rule above. Keep the whole bullet within three lines on the rendered homepage and check the wrapping in the browser. If it is too long, shorten the metadata without rewriting the source. Add a full stop after the title if it has no closing punctuation.
- Keep homepage search suggestions above the generated catalogue marker. Shortcut rows belong only beneath the homepage search; use the existing headings on other pages. Give playbooks and field reports their own category entries. Link an existing report to a playbook only when their relationship is explicit in the supplied material or requested by Callum.
- Give each reusable prompt one page with its exact wording and source. For filing, selecting and presenting prompt entries, follow [Prompts](#prompts). Adapt only when Callum explicitly asks, and label the adaptation. Link to the prompt wherever an existing experiment uses it.
- Keep full author credit on the entry page, with a link to the original source. Include an author’s name in a page or catalogue title when it helps readers recognise or find the work, as in “Lauren Tan’s twelve rules for agentic coding”. Use this selectively; keep descriptions focused on the material. Keep dates out of catalogue entries and standalone date lines. The page header supplies the update date and the original source carries its publication date.
- Preview status belongs only in Field reports; never add it elsewhere, including for a localhost review. Put a field report's status in italics immediately after the title, before the description in the catalogue or on its own line on the entry page. Use *In progress* for ongoing trials.
- List experiments under Field reports. Put ideas and work in progress first, followed by completed, stopped, and rejected reports. Give each requested experiment one page. Reproduce supplied reports and source excerpts verbatim. Writing a new report or adding results requires Callum's explicit request and supplied or observed evidence; do not infer experiences or outcomes. Keep authors and their contributions distinct.
- Link existing source examples from their playbooks when that relationship is explicit in the source. Do not create or expand an example without Callum's explicit request.
- When bringing a note across from Obsidian, strip its hand-written navigation line from the published Markdown. Nimbus supplies the site's breadcrumbs. Use public source links and keep vault links, raw notes, Codex threads, and local paths outside the site's content folder.
- Set a catalogue entry's title as a plain link at the site's link weight: `- [Title](url). Description.` Never put it in code formatting or bold: not ``[`choose-oracle`](…)``, `[**shadcn/ui**](…)` or `**Name.**`. Name a skill entry by its title, such as “Choose oracle”. If a title has no single page to link, link the author's or collection's repository. Before finishing, grep each index for ``^- \[` ``, `^- \*\*` and `^- \[\*\*`, then compare the rendered weights in the browser.
- In prose, set a skill name in code formatting, linked or not: “I use [`show-me`](…) when prose is hard to scan.” This applies in descriptions, playbooks and tools lists.
- Write ordinary Markdown links. The site opens off-site links in a new tab, including skill links on any page.
- Write author and source names in the page body so Nimbus can find them in full-text search.
- When actionable links are scattered through a substantial procedure, add a short purpose-to-resource list at the end for returning readers. Retain inline links for people learning the method. Name the list for its contents, such as Tools and skills or Tools and prompts. Use it where it saves searching; a short page with one obvious resource needs no extra list.

Use the [external skills inventory procedure](external-skills-inventory.md) to refresh the public collection links.

## Prompts

Each prompt has an individual page for the complete source, context and provenance. `/prompts/all/` is a curated view for scanning and copying; it uses the group index's order and groups, rather than transcribing whole page bodies. A procedure directing a complete investigation belongs in Playbooks, with the old URL redirected when moved.

For the full-page overview:

1. Use the same order for every entry: linked title, one short description followed immediately by a compact author credit, then the runnable prompt. The title links to the individual page; the author's name links to the source. Keep adaptation or rewording credit explicit.
2. Select the actual runnable instruction verbatim. Use copyable code blocks, including when the source embeds an instruction in an anecdote or quotation. Collections use grouped code blocks in a list.
3. Keep context, reading lists, benchmark caveats, archive links and full provenance on the individual page. The overview's metadata introduces no “Source:”, “Original post” or archive-link labels, Draft status, or redundant “The prompt” heading.
4. Group title, description and credit together; keep the prompt close to that header. Leave clearly more space before the next entry and a visible boundary between groups. Author credit continues the description with ordinary word spacing, without an added CSS margin. Use the site's heading tokens.

`src/data/prompt-overview.json` records each overview entry's description, author, source and deliberate prompt selections; it can also supply a shorter overview title. Write concise, source-grounded navigation copy. Selecting what is runnable and what context is necessary requires reading the source; the generator must not guess from paragraph position, link wording or length.

After creating the individual page and adding its URL to the appropriate group in `src/content/docs/prompts/index.md`, add its overview record. Select a 1-based text code block (`"block": 1`) or an exact source substring (`"excerpt": "…"`); excerpts preserve punctuation, case, whitespace and wording. Multiple selections can carry a `group` label. For example:

```json
{
  "restate-the-goal": {
    "description": "Check that the agent understood your goal before it starts.",
    "author": "lauren (@poteto)",
    "source": "https://x.com/poteto/status/2110602749289377802",
    "prompts": [{ "block": 1 }]
  }
}
```

Run `npm run catalogue:sync`. The build rejects missing or orphaned records, missing prompt blocks, changed source excerpts and stale generated output. Its rendered overview check verifies entry structure, author/source placement and exact prompt text, and rejects quote blocks, extra prose and prompt subheadings. Inspect the full rendered page across short prompts, long prompts and collections: checks enforce the structure and source fidelity; a reader still judges selection and typographic grouping. Keep the private catalogue and shared source edits aligned under the edition rules above.

## Glossary

The [glossary](../src/content/docs/glossary.md) is a second way into the guide: a reader arrives with a word and leaves at the pages that teach it. It is kept by hand because deciding whether a page teaches a term means reading the page.

When you file or substantially change a page, read it against the glossary. A page teaches a term when its method depends on the idea, whether or not it prints the word. A passing mention does not count.

- Add the page to “In the guide” for each term it teaches. List a prompt page first when a guide prompt uses the term. These links are navigation.
- Remove the page from “In the guide” when a change means it no longer teaches the term. When that leaves a headword with no pages, propose retiring it to Callum.
- When the page teaches an idea the glossary lacks, propose the headword, its definition and its pages to Callum. A definition is original writing and needs his request.
- Keep one `##` heading per term in alphabetical order. An entry has a one- or two-sentence definition in the wording of the page that teaches it, then a bullet list with optional “Also called” (true synonyms) and “Related” (neighbouring terms that differ) items, followed by “In the guide”. A see-entry is one line pointing to its headword.
- Update the private edition, `Agents Field Guide glossary — List.md` in the vault’s `wiki/`, in the same task. It carries the same lines as the site page, with links rewritten for the vault. Diff the two with link targets stripped; only the vault’s link back to the Field Guide should differ.

The build fails when a glossary link points to a missing page, a moved page or a missing heading, or when the check finds no links on the glossary page. It cannot tell whether a linked page still teaches the term.

## Changelog

The changelog helps returning readers answer “What’s new, and what’s worth looking at again?” Group entries by date, with linked titles and brief descriptions. New catalogue pages appear automatically once, using their Git addition dates and category. The homepage’s Recently added list also shows new pages.

Select substantive updates in `src/data/changelog.json`: use the publication date, a linked page title and one sentence of at most twelve words describing the change. Group related renames in one entry, linking their catalogue. For example: “Four playbooks. Renamed to include their authors.” A useful page update is “Take a breadboard from sketch to proof. Added a tools and prompts list.” Let long titles wrap naturally; keep the reading column narrow rather than truncating text.

Describe each reader-facing change once. A new page’s addition covers its final published content; leave same-day edits and its catalogue link out of update notes. Catalogue synchronisation, corrected backlinks, minor copy cleanup, drafts and infrastructure stay in Git. Commit subjects and working-session summaries do not appear in the changelog. Include a removal when readers need to know that a resource is no longer recommended; omit routine maintenance. These rules apply equally to single commits and squashed releases.

Review selected notes alongside the changed pages before publication. Check that the header’s Updated date matches the newest visible entry and that HTML and Markdown show the same history. After deployment, use the [release check](../README.md#release-check) with the approved preview to verify the live pages and changelog.

## Preserve reference sources

Save originals and associated files under `sources/<reference-slug>/`, recording the original URL and capture details in `source.json`. Run `npm run sources:upload -- <reference-slug>` to upload to R2 and verify the downloads. Use the resulting `remote_url` links on the guide page, after the publisher’s original link. Keep source wording intact and adaptations separate.

Source payloads are ignored by Git. Commit only the guide page and small manifests. [Source storage](../sources/README.md) owns the command, configuration and maintenance instructions. Follow the existing rendered-review rule for guide publication.

## Copy and structure for requested original writing

Use [What Toyota reveals about organising agents](../src/content/docs/references/what-toyota-reveals-about-organising-agents.md) and [Production leveling](../src/content/docs/references/production-leveling.md) as examples when Callum requests an original reference or adaptation. These examples do not permit rewriting a source that he asks to file verbatim.

Explain the cause and its consequence in ordinary sentences. “Large buffers allow one process to conceal another’s difficulties. Reducing them makes the difficulties affect the line.” Preserve the mechanism that makes the idea useful; framework names alone do not explain it.

The shared shape is: introduce the idea and necessary terms; state the central takeaway; develop a few causal explanations; distinguish source claims from agent applications; close with a question that brings the argument together. A useful opening quotation can precede the introduction. Use this shape where it fits rather than forcing every source into a template.

Keep the closing question above the divider. Put sources and related reading at the end. Connect a follow-on document to the idea it develops, using a complete explanatory sentence with the document title as the link. Callum approved this example:

> Learn how scheduling and buffers affect the rest of the system by reading [**Production leveling**](https://afg.callum.website/references/production-leveling/).

Keep the surrounding sentence ordinary text. The linked title alone may carry emphasis when requested. Do not replace the sentence with an invented navigation label such as “Next:” or add emphasis while publishing approved copy.

Use the [cross-reference check](../README.md#cross-reference-check) to see what connects two pages before adding a related link. Link in both directions when each link helps its reader. A small extension can belong on an existing page.

Treat a supplied replacement as the copy to implement. Preserve its wording, punctuation, emphasis and link boundary. Check it in the rendered page, show that result for sign-off, and publish the approved version without another editorial pass.
