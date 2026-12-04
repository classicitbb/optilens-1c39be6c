# Atlas confidential spaces and moves

## This branch

Adds a read-only, admin-only section move preview. Counts include nested sections and child pages, not private pages, and identify public publications and enabled links. Scope is the existing shared Wiki tree. The preview does not grant, revoke, publish, relocate, or make existing data confidential.

## Publication policy

- **SOP:** employee-only in all states and spaces, subject to any narrower permissions or confidential-section requirements. The server rejects public visibility and public/share-link access for SOPs. Moving them, or changing their label, must not silently make them public.
- **Wiki:** eligible for deliberate public publication, readable by signed-out visitors and signed-in users after publication. Keep drafts and nonpublic wikis under their existing permissions. A move never publishes a wiki on its own, and a confidential section takes precedence over public eligibility.
- Before rollout, inventory any older content where type and audience disagree. Do not silently make existing drafts public or classify legacy documents by guesswork.

Verify anonymous and signed-in public Wiki access, employee-only SOPs (including denial to signed-in nonemployees), and denial through direct links, previous versions, public search, share links, and type/space transitions.

## Required before enabling a move

* Give sections explicit ownership and workspace scope. Keep existing section IDs and scope existing shared sections without changing their audience. Make direct section/page placement respect the same scope so drag and menu cannot diverge.
* Require a fresh server-verified second factor for confidential trees. The existing page password masks content already fetched by the browser; it is not a confidentiality boundary. Protect sections, pages, versions, context links and metadata at the data layer.
* Recompute the complete subtree and access effects in a single server transaction. Lock against concurrent reparenting, publication and sharing, reject a stale preview, prevent cycles and links across the boundary, preserve IDs, and audit the actor and affected objects. Do not allow shared page editors to change ownership.
* Make private the destination's default without silently preserving former public grants. Moving back to Company requires a new audience confirmation and must not reactivate old share tokens or public website publication. Existing unscoped links should no longer disclose the content.
* Verify all retrieval paths, including anonymous and registered shared readers, attachments, prior revisions, app and public search, generated indexes/caches, help contexts, and assistant retrieval. File URLs that are already public cannot become private just because a page moves. Migration and old-client compatibility must be checked before merge and rollout.

## Acceptance tests

Use disposable content and separate owner, authorized colleague, unrelated staff and anonymous sessions. Move a nested public subtree with revisions, a share link and an attachment. Verify a declined/stale confirmation changes nothing; successful moves are atomic and never fall back to a wider audience; stale links, search and assistant output no longer expose it. Verify both directions, keyboard-accessible Move to and drag, and cross-user access after reload on a clean session.
