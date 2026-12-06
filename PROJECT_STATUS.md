# Project status

Updated: 2026-12-06 (Asia/Kuala_Lumpur).

## KAI Phase 5D.3 — Approved Git history sanitisation

7 December 2026, approved by the owner. The original repository and its history are kept: no new repository, no squash, no deleted branch or tag, no change to the website. Nothing was pushed or deployed.

**Before:** clean tree; `main` at `2e08586` (the 5D.1/5D.2 record, committed by the owner with the no-reply identity); local identity `GohKaiBoon <225302253+KelvinGoh7123@users.noreply.github.com>`.

**Backup:** every ref (49 branches, `v1.0.0-rc.1`, `refs/backup/main-before-5b`) and all objects in `artifacts/p5d3-review/kai-full-history-before-sanitising.bundle` (16.6 MB), checked with `git bundle verify` and against the full ref list before any rewrite. It lies in the Git-ignored `artifacts/` folder, is not a ref and cannot be pushed; it is not to be deleted.

**Rewrite** (`artifacts/p5d2-review/sanitize-history.sh`, corrected before running: an index filter that edits Markdown blobs without a checkout, the tag recreated with its original tagger name, date and message, a bundle-versus-refs check): all 123 commits on 49 branches, the backup ref and the tag. Author, committer and tagger email changed from the personal Gmail address to the no-reply address; in Markdown only, the Gmail address became `<owner email>`, its user name `<owner>`, and `C:/Users/User/.codex` evidence paths `<local evidence folder, not in Git>/`. Kept exactly: every commit message, author and committer name and date, parent order (branch topology) and every non-Markdown blob. Every hash changed; the full map is `artifacts/p5d3-review/old-to-new.txt`. Key commits: `d5a1086` → `fe168fd` (`refs/backup/main-before-5b`), `79aa0e3` → `74d1aa0` (`v1.0.0-rc.1`), `6b9a5b5` → `f0679bd` (Cloudflare branch), `a0a5fb4` → `54cc198` (5D.0 branch), `2e08586` → `f6ca570` (`main` before this record). Hashes quoted in earlier sections of this file are the pre-sanitisation ones. The old refs remain locally under `refs/original/` (never push them; `git push --mirror` must never be used).

**Audit after the rewrite** (every commit and blob reachable from `main` and the tag, and from all branches and tags): one author and committer address in all 246 metadata fields (the no-reply address) and one name; the tag's tagger is the no-reply address; no commit message names the Gmail address, its user name or a local path; no blob contains the Gmail address, its user name, a `C:/Users` path, OneDrive or "My Materials" paths, private network addresses or credential patterns; no blob matches an original media hash; no bundle, audio, `.env`, key, local settings, `artifacts/`, build or dependency path. Remaining by design: the author name `GohKaiBoon`, the upstream MIT notice's e-mail in `THIRD-PARTY-NOTICES.txt`, prose mentions of the `.codex` folder name, and the archived `engine.py`, which builds a `~/.codex` path without a user name. Audit commands must name the public refs (`--branches --tags`) or put `--exclude=refs/original/*` before `--all`; after `--all` the exclusion has no effect.

**Verification on the sanitised `main`** (Windows 11, Chrome, retries off): frozen install; `pnpm check` 0 errors; lint and format pass; unit 79/79 plain and with the release variables; root build and `verify:static` (67 files); `/kai-chocolate` build with `SITE_URL=https://kelvingoh7123.github.io/kai-chocolate/` and `KAI_SOUND=v218`, `verify:static /kai-chocolate` (67 files, 69 references); `verify:assets` 7 originals and 5 photographs unchanged; full browser suite 246/246. `src/`, `static/`, the package and build files are identical to `v1.0.0-rc.1`.

**Rights (unchanged, nothing approved):** display and redistribution of the Dreamina commercial (terms conditional, generally non-commercial, watermark guidance), its covered mark and any AI label, the provenance of KAI-IMG-01 to 10, and the wrapper and bar masters. The first push publishes the delivery film and photographs as files.

## KAI Phase 5D.2 — Final publication preparation (original repository)

6 December 2026. The owner made `KelvinGoh7123/kai-chocolate` public; it is still empty (no refs on `origin`). The original repository is kept: no new folder or repository, no squash, no deleted branch or tag. Nothing was pushed or deployed and the website is unchanged.

**State:** `main` at `a0a5fb4` with the 5D.1 and 5D.2 records staged; `origin` is the only remote; 49 branches, `v1.0.0-rc.1`, `refs/backup/main-before-5b` and the Cloudflare branch preserved. A repository-local identity now uses the owner's GitHub no-reply address (`<id>+KelvinGoh7123@users.noreply.github.com`, from the account's numeric id) for every new commit; the global identity is untouched.

**History audit (all 122 commits on all refs):** every author and committer, and the tagger of `v1.0.0-rc.1`, is the owner's personal Gmail address. File contents: the Gmail address in one document commit (5D.0, `a0a5fb4`), the Gmail user name in two (`a0a5fb4`, 5C `6b9a5b5`), local `.codex` evidence paths under the Windows user folder in 10 commits plus the archived `engine.py`. Commit messages carry no personal data. No secrets, originals, masters or audio in any commit. Internal records (AGENTS.md, this file, PROJECT_PLAN.md, DESIGN_SYSTEM.md, ASSET_INVENTORY.md) are in every version.

**Publication blocker:** with GitHub's email privacy protection ("Block command line pushes that expose my email") on, pushing any of these commits is refused; with it off the Gmail address becomes public. The owner keeps the protection on, so the history must be sanitised before the first push. A `.mailmap` would not help: it changes only how Git displays names, not the addresses stored in the commits GitHub receives.

**Sanitisation plan (not run; needs the owner's explicit approval):** a full backup bundle of every ref first; then one rewrite of all refs with Git's built-in `filter-branch` that changes only the author, committer and tagger email to the no-reply address and replaces the Gmail address, the Gmail user name and the `.codex` paths in file contents with neutral text. Every commit, message, date, branch, tag name and file is kept; every commit hash changes, and `v1.0.0-rc.1` is recreated on its rewritten commit (an exception to "never move a tag" that the approval must cover). The original history stays restorable from the bundle.

**Rights review (nothing approved):** Dreamina's official terms grant ownership of outputs only on compliance with its terms, describe the service as generally for non-commercial use with commercial use subject to additional terms, and its safety guide asks users to keep the watermark when sharing; the film's mark is covered by the site's overlay. OpenAI's terms assign its rights in output to the user "if any", subject to its terms. The provenance of KAI-IMG-01 to 10 (owner-supplied) is undocumented. A public repository also redistributes the delivery film and photographs, so the owner must confirm display and redistribution for each; neither is established by this review, which is not legal advice.

**Release configuration:** sound D (`v218`) is already the build and workflow default, pending the owner's listening; C (`v217-c`) and silent (`off`) remain selectable. The workflow's six actions were re-resolved: each pinned commit still equals its release tag. With a public repository, GitHub Free supports Pages and required reviewers on the `github-pages` environment.

## KAI Phase 5D.1 — Original repository integration and GitHub preparation

6 December 2026. The owner reversed the 5D.0 recommendation and chose option A: keep the original repository, its history, branches, tags and records, and publish it to the empty **private** GitHub repository `KelvinGoh7123/kai-chocolate`. The clean `kai-chocolate-public` folder prepared in Phase 5D.1A (a sibling of this project, no commits) is no longer the publication route and is left untouched until the owner approves its deletion. Nothing was pushed or deployed and the repository's visibility was not touched.

**Audit before integration:** on `feat/kai-phase-5d-github-pages-release` at `a0a5fb4`, clean tree; `main` at `79aa0e3` (= `v1.0.0-rc.1`), an ancestor of the 5D.0 branch; 49 branches; tag `v1.0.0-rc.1`; `refs/backup/main-before-5b` at `d5a1086`; Cloudflare alternative `feat/kai-phase-5c-production-configuration` at `6b9a5b5`; no remotes.

**Integration:** `main` fast-forwarded from `79aa0e3` to `a0a5fb4` (no merge commit), then this record. Between the release candidate and `main` only the workflow, the two test adjustments and the documents changed; `src/`, `static/`, the package files and the build configuration are byte-identical to `v1.0.0-rc.1`, so the website is unchanged. Every branch, the tag, the backup reference and the Cloudflare branch are preserved; no history was rewritten. In this record the owner's Gmail address and the old proposed address were replaced by descriptions (the earlier commits still hold them).

**Remote:** with no remote present, `origin` was added as `https://github.com/KelvinGoh7123/kai-chocolate.git`. No fetch or push. The global Git identity uses the owner's Gmail address; a repository-local identity with the GitHub no-reply address waits for the owner to provide it, and historical authors are not rewritten.

**Verification on `main`** (Windows 11, Chrome, retries off): frozen offline install; `pnpm check` 0 errors; lint and format pass; unit 79/79 plain and with the release variables; root build and `verify:static` (67 files); build with `BASE_PATH=/kai-chocolate`, `SITE_URL=https://kelvingoh7123.github.io/kai-chocolate/` and `KAI_SOUND=v218`, `verify:static /kai-chocolate` (67 files, 69 references); `verify:assets` 7 originals and 5 photographs unchanged; full browser suite 246/246 at `/kai-chocolate/`. The workflow is unchanged from 5D.0 (YAML valid, actions pinned, manual dispatch only); it has not run on GitHub.

**Private repository limits:** on GitHub Free, Pages cannot publish from a private repository and environment required reviewers are only available on public repositories; Pages from a private repository needs a paid plan (Pro or above), and required reviewers on a private repository need GitHub Enterprise. The workflow's manual start remains the gate either way.

**What a push of `main` (all 120 commits) exposes to anyone who can read the repository:** the owner's Gmail address as author and committer of every commit; `Co-Authored-By` lines for Claude on 96 commits; AGENTS.md, PROJECT_STATUS.md, PROJECT_PLAN.md, DESIGN_SYSTEM.md and ASSET_INVENTORY.md with the full phase history, rights audit and original-media hashes; local evidence paths under the Windows user folder in 11 commits; the archived V2.22 tools; the retired KAI-IMG-02/03/04 and earlier derivative sets; the delivery film and photographs. Pushing other branches adds their commits (the 5C branch's documents name the Gmail user name in a proposed Cloudflare address). While the repository is private only invited collaborators see it; making it public later exposes all of it, permanently in practice. No secrets, tokens, originals, masters or audio are in any commit.

**Rights:** unchanged and separate from this technical preparation; nothing in the rights table is approved.

## KAI Phase 5D.0 — GitHub Pages release preparation

6 December 2026, on `feat/kai-phase-5d-github-pages-release` from `main` `79aa0e3`. The owner moved hosting from Cloudflare to GitHub Pages through GitHub Actions: repository `kai-chocolate`, base `/kai-chocolate`, a proposed address under the owner's then-unconfirmed GitHub user name (superseded in Phase 5D.1), HTTPS, no custom domain, no backend. The website is unchanged. Nothing was pushed, no repository or remote was created and nothing was deployed.

**Baseline (verified):** clean tree on `main` `79aa0e3`; `v1.0.0-rc.1` on `79aa0e3`; `refs/backup/main-before-5b` on `d5a1086`; the Cloudflare branch `feat/kai-phase-5c-production-configuration` (`c89a090`, `6b9a5b5`) kept as an alternative and not merged; no remotes; 49 branches with this one.

**Workflow** (`.github/workflows/deploy.yml`): `workflow_dispatch` only, with a sound input (`v218` default, `v217-c`, `off`); `contents: read` for the build job, `pages: write` and `id-token: write` only for the publish job; concurrency group `github-pages` without cancelling a running deployment. Steps: checkout (no persisted credentials), pnpm from `packageManager`, Node from `.node-version` with the pnpm cache, `pnpm install --frozen-lockfile`, `actions/configure-pages` (gives `base_path` and `base_url`), check, lint, format, unit, build with `BASE_PATH`, `SITE_URL` and `KAI_SOUND`, `verify:static "$BASE_PATH"` (exact bytes of every published file), upload of `build/` only, then `actions/deploy-pages` in the `github-pages` environment, which should get a required reviewer. Actions pinned to release commits: checkout v7.0.1, pnpm/action-setup v6.1.1, setup-node v7.2.0, configure-pages v6.0.0, upload-pages-artifact v5.0.0, deploy-pages v5.0.1 (resolved from their tags on 6 December 2026). `verify:assets` cannot run in CI because the originals are not in Git; it stays an owner-side check. Validity: Prettier and a YAML parse pass; actionlint was not available, and the workflow has not run on GitHub.

**Compatibility:** no `.nojekyll` needed with Actions (the upload skips hidden files; `static/.nojekyll` still ships for other hosts), no custom 404 or SPA fallback (one prerendered page, `#` anchors). Every asset, font, image, film copy, icon and notice resolves under `/kai-chocolate/` (`verify:static`: 67 files, 69 references). With `SITE_URL` the canonical link and `og:url` are the address; `og:image` and `twitter:image` stay absent; title and the fictional-brand description unchanged.

**Test changes:** `tests/release.spec.ts` now checks the canonical link and `og:url` equal `SITE_URL` when a build is given one, and their absence otherwise (was: always absent), because the Pages workflow always gives the address. `tests/unit/media.test.ts` runs the verifier fixtures without the shell's `SITE_URL` and `BASE_PATH`, which otherwise leaked into the root-build fixtures and failed 7 tests in a release shell.

**Verification** (Windows 11, Chrome, retries off, `BASE_PATH=/kai-chocolate`, `SITE_URL` set to the proposed `github.io` address, `KAI_SOUND=v218`): frozen offline install; `pnpm check` 0 errors; lint and format pass; unit 79/79 (with and without the release variables); build; `verify:static /kai-chocolate` pass; `verify:assets` 7 originals and 5 photographs unchanged; full browser suite 246/246 at `/kai-chocolate/`; a build without `SITE_URL` passes the release suite (5/5). Unverified: physical phones and tablets, Safari, Firefox, screen readers, and the workflow on GitHub itself.

**Privacy audit.**

- History: 120 commits on all refs, every one authored and committed under the owner's name and personal Gmail address; 96 also carry the `Co-Authored-By` line for Claude. The only other email is the upstream author's in `THIRD-PARTY-NOTICES.txt` (MIT notice, required).
- Local paths: seven early Phase 3 evidence paths in this file named the local `.codex` folder under the Windows user folder; they are now `<local evidence folder, not in Git>/` (history still holds them). `archive/v222-photographic-commercial/scripts/engine.py` builds the same folder from `~` and is archived unchanged.
- No secrets, tokens, `.env` files, Wi-Fi or machine names, LAN addresses, originals, masters, audio or share-image sources were ever committed. `artifacts/` and builds are ignored.
- Internal material that would become public: AGENTS.md (agent boundaries), the full phase history in this file, the archived V2.22 tools, the 5C branch's proposed Cloudflare address (which names the Gmail user name), and in history the retired KAI-IMG-02/03/04 derivatives and earlier derivative sets.
- Size: 164 tracked files, delivery media about 15 MB, history about 23 MB unpacked.

**Options compared.**

|                                 | A: existing repository and history | B: new clean public repository                     | C: only the built site in a Pages repository |
| ------------------------------- | ---------------------------------- | -------------------------------------------------- | -------------------------------------------- |
| Email exposure                  | All 120 commits                    | None (one commit with the GitHub no-reply address) | None (one commit)                            |
| Internal records, retired media | Public                             | Owner chooses the files                            | None                                         |
| Shows engineering to recruiters | Yes, with noise                    | Yes, clean                                         | No source                                    |
| Workflow and checks             | Run on GitHub                      | Run on GitHub                                      | Built locally; no CI checks                  |
| Media redistributed             | All, including retired             | Current delivery media                             | Current delivery media                       |
| Local history                   | Pushed                             | Untouched                                          | Untouched                                    |

**Recommendation: B.** It shows the code and the verified workflow, exposes no email or internal record, and keeps the full development history local. Pushing the existing history (A) cannot be fully undone once public. Every option on free Pages needs a public repository, so the delivery media is redistributed in all three.

**Rights (carried forward, nothing approved):** displaying the film and photographs on a website and redistributing their files in a public repository are separate permissions, and the free Pages plan needs both. A fictional portfolio does not by itself make publication unrestricted. The Dreamina mark and attribution question, the photographs' provenance, the masters and the share image (concept A, kept out) stay with the owner (Phase 4E table, ASSET_INVENTORY.md). Sound keeps D (`v218`, preferred pending listening), C and silent; off by default; no audio files.

**Owner decisions for Phase 5D.1:** repository option and visibility; the GitHub user name (the address); the no-reply commit address (to be read from GitHub settings, never invented); the author name in the README; display and redistribution rights; sound; indexing; the share image; then approval to create the repository, push, enable Pages and deploy. Instructions: `artifacts/p5d-review/GITHUB-SETUP-GUIDE.md` (local). No `v1.0.0` until the live site is verified.

## KAI Phase 5B — Main integration and release-candidate lock

The owner approved the local fast-forward of `main` and a local release-candidate tag. Pushing, remotes, Cloudflare and deployment remain unapproved, and none was done. The creative and technical work is frozen: no website content, appearance, dependency or media changed. The full report is in `artifacts/p5b-review/KAI-PHASE-5B-REPORT.md` (ignored).

### Integration

- **Before:**
  - `main` was at `d5a1086`.
  - The release branch `feat/kai-phase-5a-release-consolidation` was at `3b21251`, with a clean tree.
  - `d5a1086` was the common ancestor, with 111 commits ahead and none behind.
  - There were 47 local branches, including `main`, and no remotes. The Phase 5A report said 48; that was my miscount, and no branch had been deleted.
  - There were no tags.
- **Recovery reference:** `refs/backup/main-before-5b` points to `d5a1086`.
- **Result:** `git merge --ff-only` moved `main` from `d5a1086` to `3b21251` with no merge commit. Every branch is preserved.
- **Tag:** `v1.0.0-rc.1`, annotated, on the documentation commit that records this phase on `main`. There is no `v1.0.0` tag.

### Verification on `main`

Retries were off, and dependencies were installed from the existing lockfile with `pnpm install --frozen-lockfile --offline`.

- `pnpm check` reported 0 errors. `lint`, `format:check` and the 79 unit tests passed.
- Both builds, `verify:static` at both bases and `verify:assets` passed.
- **Chrome e2e:** 246/246 at `/` and 246/246 at `/kai-chocolate`.
- **Cross-browser:** Chrome 158, Edge 158, Chromium 156, Firefox 159 and Playwright WebKit 27.2 ran at both bases, with no script errors. Geometry was identical in every engine, as in Phase 5A.
- **Configurations:** root and subdirectory, D, C and silent, with and without `SITE_URL`, all build and verify. Invalid settings still stop the build. Sound starts only after the visitor's press.
- **Against Phase 5A:**
  - 67 files: 15,457,544 bytes against 15,457,542. The 2 bytes are SvelteKit's build-specific variable name and timestamp.
  - the same 22 requests, the same image, film and script bytes, CLS 0 and unchanged page heights.
  - First paint was 40 to 60 ms slower for both builds in that run, because the laptop was busier. Both e2e suites also took 5.2 minutes against 3.6, so this is not a regression.

### Rollback

Before anything is pushed: `git switch main`, then `git reset --hard refs/backup/main-before-5b`. After a deployment, redeploy the previous tagged build (README, Rollback).

### Remaining

Every item in the Phase 5A release checklist that needs owner approval, external verification or blocks deployment is still open. Nothing has been approved: the rights for the film, the Dreamina mark and AI badge, KAI-IMG-01 to 10, the masters and the share image; the sound; the public address; indexing; physical iPhone and Android; real Safari; screen readers; and deployment. An AI-generated disclosure does not replace permission or any attribution the provider's terms require. Known limitation: every commit carries the author's personal email, which matters only if the repository is ever made public.

**Next step:** the owner gathers the rights evidence and runs the device and screen-reader checklist (`artifacts/p4e-review/DEVICE-AND-SCREEN-READER-CHECKS.md`). Then the owner chooses the sound and the address, and approves a deployment phase.

## KAI Phase 5A — Final repository consolidation and release approval

Branch `feat/kai-phase-5a-release-consolidation` starts from Phase 4E `2b124c1`, which was clean. Every earlier branch is untouched. The owner approved Phase 4E as the final technical release candidate, and the design is frozen.

Nothing was merged, pushed, published, uploaded or deployed. No photograph, film, original or master changed. The production output is byte-identical to Phase 4E apart from SvelteKit's build timestamp. The full report is in `artifacts/p5a-review/KAI-PHASE-5A-REPORT.md` (ignored).

### Repository

- `main` is `d5a1086` (Phase 2) and is an ancestor of this branch, so integration is a fast-forward with no conflicts. There are 48 local branches and no remote.
- 164 files are tracked. History contains no original photograph, film, audio file, environment file or credential. The largest blobs are the two delivery films (7.6 and 3.8 MB).
- Ignored development material stays local: `artifacts/` (5.8 GB of reviews, renders and logs), the seven originals, `build/`, `test-results/`, `node_modules/` and `.taste-skill/`. The archived V2.22 tools are tracked under `archive/`, which no build reads.
- **Hygiene fix (`2d24230`):** `.gitignore` now also keeps out stray photographs and films dropped at the root, every audio format, and local agent settings. Before, only the named originals were covered, so a new root image or an `.m4a` could have been committed by accident. No tracked file became ignored.
- **Reported, not changed (owner decision):**
  1. Every commit carries the author's personal email address. If the repository is ever made public, that address becomes public too. Future commits can use a GitHub no-reply address; changing the existing commits would rewrite history.
  2. `PROJECT_STATUS.md` (seven early Phase 3 entries) and `archive/.../engine.py` name local evidence paths under the Windows user folder (`<local folder>/...`). These show a generic account name and no personal data.

### Production configuration (each built, verified and inspected)

| Build                                         | Result                                                       |
| --------------------------------------------- | ------------------------------------------------------------ |
| Root, D (default)                             | 67 files; no canonical link, `og:url` or `og:image`          |
| Root with `SITE_URL=https://example.invalid/` | Canonical link and `og:url` equal the address; no `og:image` |
| `/kai-chocolate`, with and without `SITE_URL` | As above, under the base                                     |
| Root, C (`v217-c`)                            | A different script bundle; the control is present            |
| Root, silent (`off`)                          | No control                                                   |

- **Sound in every build:** no audio context at load or while scrolling. With D or C, exactly one context starts after the visitor presses the control.
- **Rejected settings:** an http address, an address that does not end in the base, an unknown sound design and a malformed `BASE_PATH` each stop the build.

### Verification

- Retries were off throughout.
- `pnpm check` reported 0 errors. `lint`, `format:check` and the 79 unit tests passed, as did both builds, `verify:static` at both bases and `verify:assets`.
- **Chrome e2e:** 246/246 at `/` and 246/246 at `/kai-chocolate`.
- **Cross-browser:** Chrome 158, Edge 158, Chromium 156, Firefox 159 and Playwright WebKit 27.2 (which is not Safari). Every engine gave identical geometry at both bases, matching Phase 4E, with no script errors.
- **Compared with Phase 4E:**
  - the same 67 files and 15,457,542 bytes;
  - the same 22 requests and the same image, film and script bytes;
  - CLS 0, unchanged page heights and equal frame pacing.

### Release checklist

The four statuses mean:

- **Verified:** checked technically here.
- **Owner:** needs the owner's approval.
- **External:** needs a device or person that wasn't available here.
- **Blocking:** blocks public deployment until resolved.

| Item                                                                        | Status             | What is needed                                                                                                         |
| --------------------------------------------------------------------------- | ------------------ | ---------------------------------------------------------------------------------------------------------------------- |
| Code, tests, both builds, static and media verification, cross-browser      | Verified           | —                                                                                                                      |
| Production configurations (root, subdirectory, D, C, silent, address)       | Verified           | —                                                                                                                      |
| Film (Dreamina): licence for portfolio use                                  | Owner, Blocking    | The account, plan and terms that applied on 12 November 2026                                                           |
| Dreamina mark and AI badge (hidden by the overlay, shown in forced colours) | Owner, Blocking    | Written permission to conceal; or show the mark; or keep the overlay and say on the page that the film is AI-generated |
| KAI-IMG-01 to 10                                                            | Owner, Blocking    | The tool, account, date and terms for each; confirmation that the artwork and the "KAI" name are the owner's           |
| Canonical wrapper and bar masters (ImageGen)                                | Owner, Blocking    | The account, date and saved terms; a proofread of the wrapper's small print                                            |
| Share image, concept A                                                      | Owner              | Approve the wrapper master's rights, then publish it (the site works without it)                                       |
| Fonts, runtime libraries, synthesised sound                                 | Verified           | Licences confirmed; notices ship                                                                                       |
| `Refined Moments.mp3`                                                       | Verified           | It never ships and is now ignored with all other audio                                                                 |
| Sound direction (D, C or silent)                                            | Owner, Blocking    | A listening decision on a phone and on speakers                                                                        |
| Public address and hosting                                                  | Owner, Blocking    | The domain or `workers.dev` name; `SITE_URL` and `BASE_PATH`                                                           |
| Search indexing before rights clear                                         | Owner              | Index, or add `noindex` until cleared                                                                                  |
| Physical iPhone with Safari                                                 | External, Blocking | Not tested: no device or evidence available                                                                            |
| Physical Android with Chrome                                                | External, Blocking | Not tested                                                                                                             |
| Tablet                                                                      | External           | Not tested                                                                                                             |
| Desktop Safari                                                              | External           | Not tested (no Mac); Playwright WebKit is not Safari                                                                   |
| NVDA                                                                        | External           | Not tested                                                                                                             |
| VoiceOver                                                                   | External           | Not tested                                                                                                             |
| TalkBack                                                                    | External           | Not tested                                                                                                             |
| Sound listening                                                             | External, Owner    | Not done; see the device checklist, step 6                                                                             |
| Wi-Fi preview for devices                                                   | Owner              | Still refused: the Wi-Fi is marked Public; settings unchanged                                                          |
| Merge into `main`                                                           | Owner              | Fast-forward commands in the report                                                                                    |
| Deployment                                                                  | Blocking           | Every Blocking item above, then explicit approval                                                                      |

### Recommendation

Development is complete. The site is technically ready for a controlled deployment, but it is **not publicly release-ready**: the rights, the sound choice, the address and physical-device checks remain open.

The order from here:

1. Settle the rights table.
2. Run `artifacts/p4e-review/DEVICE-AND-SCREEN-READER-CHECKS.md` on real devices.
3. Choose the sound and the address.
4. Approve the fast-forward of `main`.
5. Approve a deployment phase that adds `wrangler.jsonc` and `_headers` (README).

## KAI Phase 4E — Release preparation and production candidate

Branch `feat/kai-phase-4e-release-preparation` starts from Phase 4D `7994f1b` (verified clean; every earlier branch untouched). The creative and responsive design is frozen: only demonstrated release-quality issues were changed. Nothing was merged, pushed, deployed, uploaded or published; no photograph, film file, original or master changed. Full report: `artifacts/p4e-review/KAI-PHASE-4E-REPORT.md` (ignored, with all evidence).

### Findings and fixes (each measured before and after)

- **No-script header with enlarged text.** Without scripts nothing measures the header, so the 4.75rem reserve was too small once the reader's text was enlarged: in Phase 4D (Firefox) the header covered "Midnight" from 20 px text on landscape phones, from 24 px up to 1024 wide and from 32 px up to 1366. Fix: under `(scripting: none) and (max-width: 63.99em)` the header stands in the page's flow and the title card reserves nothing. After: no overlap at any of 13 sizes × 4 text sizes. With scripts, and wider screens at the reader's text size, nothing changed. Trade-off: a no-script landscape phone at default text now shows the header above the film (the film starts 76 px down).
- **Sound control on short landscape screens.** With sound off, the docked control sat over passing words at 76 to 105 of every 216 to 264 scroll steps (667 × 375 to 1000 × 450). It now docks on screens at most 500 px tall only while sound is on, as on portrait phones: 0 overlaps. Desktop unchanged.
- **Touch comfort.** The wordmark's touch area grew from 37 to 44 px and, on coarse pointers, the chapter-index rows from 32 to 44 px, without visual change. Other controls already met 44 px; the remaining low readings were measurement artifacts at the screen's edge.
- **Unused derivatives.** The twelve KAI-IMG-02/03/04 WebP files (854,892 bytes) were traced through every reference and removed from `static/` and the output; `verify:static` refuses to publish or name them. Originals and masters untouched. See ASSET_INVENTORY.md.
- **Public address.** `SITE_URL` at build time (https, ending in `BASE_PATH`) is the only source of the canonical link and `og:url`; no domain is in the code. Unset, neither is published. `og:image` stays refused.
- **Sound per build.** `KAI_SOUND` chooses `v218` (D, default), `v217-c` (C) or `off`; an unknown value stops the build.
- **Licence notices.** `static/THIRD-PARTY-NOTICES.txt` (Svelte, SvelteKit, devalue, clsx, esm-env; MIT), written by `pnpm notices` and required by `verify:static`.
- `tests/release-candidate.spec.ts` (5 tests).

### Rejected or left alone

Every creative and responsive choice of Phase 4D; a `robots.txt` (crawlers ignore it under a project path); a `noindex` tag (an owner decision); hiding the film overlay's mark in forced colours (a rights decision); any change to network or firewall settings for the Wi-Fi preview (it still refuses because the Wi-Fi is marked Public).

### Sound options

D (`v218`) and C (`v217-c`) behave identically: off by default, no audio context at load or while scrolling, one only after the visitor's press, silent on hidden tabs and chapter jumps. `off` builds have no control and no audio context. No audio file ships. The choice is the owner's; listening steps are in the device checklist.

### Verification

Retries off throughout. `pnpm check` (0 errors), `lint`, `format:check`, 79 unit tests, both builds, `verify:static` at both bases (67 files, the original film byte for byte) and `verify:assets` pass. Chrome e2e: `/` 246/246 and `/kai-chocolate` 246/246. Cross-browser (Chrome 158, Edge 158, Chromium 156, Firefox 159, Playwright WebKit 27.2, which is not Safari): the Phase 4B audit and the Phase 4D layout probe pass at both bases with identical geometry in every engine and no script errors; the only failed request is the film's aborted range request in Chromium-based browsers (normal), and WebKit has no Web Audio, so it shows no sound control, as before. Accessibility audits (structure, 30 tab stops with visible focus, reflow, text spacing, contrast, contrast over media, forced colours, Tasting announcements) match Phase 4D. Against Phase 4D (Chrome, six sizes): the same 22 requests, the same image bytes (1,405,202 at 1920 × 1080) and film, page heights unchanged, CLS 0, equal frame pacing, 2,219 fewer script bytes; the output fell from 78 files and 16,307,682 bytes to 67 files and 15,457,542 bytes (CSS +306 bytes). Physical devices, screen readers and real Safari were not tested.

### Release checklist

Labels: **Verified** (checked here), **Owner approval required**, **External verification required** (needs a device, person or service not available here), **Blocked** (cannot proceed until an earlier item is done).

| Item                                                                                 | Status                                                 |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------ |
| Type check, lint, formatting, 79 unit tests                                          | Verified                                               |
| Builds at `/` and `/kai-chocolate`; `verify:static` and `verify:assets`              | Verified                                               |
| Chrome e2e with retries off: 246/246 at both bases                                   | Verified                                               |
| Cross-browser (Chrome, Edge, Chromium, Firefox, Playwright WebKit)                   | Verified (emulated; WebKit is not Safari)              |
| No-script, reduced motion, enlarged text, forced colours, reflow, contrast, keyboard | Verified (automated; not a compliance claim)           |
| Unused derivatives removed; originals and the film byte for byte                     | Verified                                               |
| Licence notices ship (code and fonts)                                                | Verified                                               |
| Film and its Dreamina mark and AI badge: rights and labelling                        | Owner approval required                                |
| KAI-IMG-01 to 10 and the canonical masters: rights                                   | Owner approval required                                |
| Sound: D, C or silent                                                                | Owner approval required                                |
| Hosting and public address (`SITE_URL`, `BASE_PATH`)                                 | Owner approval required                                |
| Share image (concept A)                                                              | Blocked (needs the wrapper master's rights)            |
| Search indexing before rights clear (`noindex` or not)                               | Owner approval required                                |
| Physical iPhone, Android and tablet                                                  | External verification required                         |
| Real Safari (iOS and macOS)                                                          | External verification required                         |
| NVDA, VoiceOver and TalkBack                                                         | External verification required                         |
| Deployment and post-deployment checks (README)                                       | Blocked (needs every item above and explicit approval) |

### Recommendation

The site is a release candidate in code, not publicly release-ready: the rights decisions, the sound choice, the address and the share image need the owner, and devices, real Safari and screen readers need checks on real hardware. Next: the owner works through `artifacts/p4e-review/DEVICE-AND-SCREEN-READER-CHECKS.md` and the rights table in ASSET_INVENTORY.md; then an approved deployment phase.

## KAI Phase 4D — Responsive art direction and final mastering

Branch `feat/kai-phase-4d-responsive-mastering` starts from Phase 4C `033c2fe` (verified clean; every earlier branch untouched). The owner approved Phase 4C (hero C5) as the final creative baseline. Nothing was merged, pushed, deployed, uploaded or published; no photograph, film file or original changed. Full report: `artifacts/p4d-review/KAI-PHASE-4D-REPORT.md` (ignored, with all evidence).

### Reviewed

The whole site at 29 sizes (the 27 in the brief plus four landscape phones), walked at reading pace with a screenshot every 0.8 screen and automatic checks for overflow, fixed controls over content, heading breaks, line length, touch targets and empty frames; enlarged text (20, 24 and 32 px); fling, reverse and deep links; rotation while the film plays and mid-page; continuous resizing; resizing during a scrubbed animation; five browser engines at both addresses.

### Implemented

- Phones and small tablets on their side (640 to 1023 px wide, at most 500 px tall) open on the Phase 4C title card: the whole film fills the screen with the header floating over it on one line. Before, the screen was the header and a large "Midnight" over a sliver of the film. 568 × 320 keeps the portrait opening (its header cannot fit one line).
- The title card reserves the header's measured height, so enlarged text no longer brings the header over "Midnight" (Phase 4C overlapped from 24 px text at 1024 wide and 32 px at 1280 to 1366).
- "Midnight" has a soft espresso halo on the title card. Measured under the glyphs, the 17.2 s dip rose from 2.82 to 4.92:1 (below 3:1 at 3440 × 1440) to at least 4.97:1 at eight sizes; invisible over the film's dark corner.
- On landscape screens below 1024 px the closing shows the whole photograph, centred (it stood at the left, height-capped, with an empty band beside it).
- On tablets and landscape phones the Edition is a two-column ledger.
- `tests/responsive.spec.ts` (its new-behaviour tests fail on Phase 4C).

### Kept after review

Every chapter's composition at every other size; the Edition's two-line headlines from 1024 to 1366 (consistent and deliberate); "Made for / sharing" from 1920; the small-phone heading breaks; the closing's dark holds; scroll pacing (no change of length except where a layout changed). Rejected: a firmer halo (visible glow at rest) and a local shade behind "Midnight" (4.14:1, darkens the product).

### Verification

`pnpm lint`, `format:check`, 69 unit tests, both builds, `verify:static` at both bases (78 files, the original film byte for byte) and `verify:assets` pass. Chrome e2e with retries off: `/` 241/241 and `/kai-chocolate` 241/241. `pnpm check` failed once in that run on a strict-index type error in the new spec; after the fix it passes with 0 errors, and the spec was rerun 11/11. Cross-browser (Chrome 158, Edge 158, Chromium 156, Firefox 159, Playwright WebKit 27.2, which is not Safari): the Phase 4B audit and a Phase 4D layout probe pass at both bases with identical geometry and no script errors. Performance against Phase 4C: the same 22 requests and image bytes, +290 bytes of script, CLS 0, equal frame pacing. Physical devices, screen readers and real Safari were not tested.

### Recommendation

Freeze the creative and responsive design and proceed to release preparation. The release blockers are unchanged: the rights review (film, its mark, KAI-IMG-01 to 10), physical-device, screen-reader and real Safari checks, the sound decision, the deployment address and an approved share image, and removing the unused KAI-IMG-02/03/04 derivatives.

## KAI Phase 4C — Definitive cinematic hero

Branch `feat/kai-phase-4c-definitive-hero` starts from Phase 4B `06a1a77` (verified clean; every earlier branch untouched). Nothing was merged, pushed, deployed, uploaded or published; no photograph, film file or original changed. Full report: `artifacts/p4c-review/KAI-PHASE-4C-REPORT.md` (ignored, with all evidence).

### Compared

Three openings on the original film, captured at the same seven film moments (wrapper, whole bar, break, caramel, liquid, ensemble, final frame) at twelve desktop sizes from 1024 × 768 to 3440 × 1440, prototyped as CSS on a copy of the Phase 4B build:

- A, Phase 4B editorial (baseline): the frame sits under a solid header; on a 16:9 screen it covers 84.8% of the screen (1920 × 1080), 63.6% on 2560 × 1080.
- B, full-viewport cinema: rejected. Cover-fitting the film crops the product on every screen that is not 16:9 (4.9% a side at 1440 × 900, 12.4% a side at 1024 × 768, 15% off the top at 3440 × 1440, the wrapper's top at 1920 × 940), enlarges it to 2.76× the source on ultrawide, and puts "Midnight" and "Caramel" over the wrapper and bar.
- C, expanded editorial: accepted after five refinements (C5). C2's larger type and C4's 9cqw inset pushed "Midnight" and the tagline over the wrapper (2.4:1 and 1.45:1) and were rejected.

### Implemented

- On desktop the header belongs to the title card: it shares the card's margins (the wordmark over "Midnight", the sound control over the film control and "Caramel") and stands on a scrim over the film's top edge that only takes light away. On 16:9 and wider screens the whole picture now fills the screen's height (99.7% of the screen at 1920 × 1080, 1366 × 768 and 1280 × 720); on 16:10 and 4:3 the header keeps its room and nothing changes. Ultrawide frames feather into the espresso. Phones and tablets are unchanged. `tests/hero.spec.ts` (its five 16:9 and ultrawide tests fail on the Phase 4B code).

### Findings

- Readability (contrast with the film paused every 0.5 s): every header run stays at or above 4.5:1 over the film (nav at least 6.78, sound 6.52, KAI copper 5.37); tagline at least 5.36, "Caramel" 5.36, description and call to action about 15. "Midnight" is equal or better than Phase 4B at every size. A pre-existing dip remains at about 17.2 s, when the rising wrapper passes under "Midnight" for under a second (A about 1.5:1 at most sizes, C 1.6 to 2.8:1, 6.5 to 6.9:1 at 1280, 1366 and 1536 wide): documented, not fixed.
- Performance: the same 22 requests and media; FCP/LCP 120 to 152 ms on the local server for both; CLS 0; page length unchanged within 8 px.
- Whole-site review: no chapter needed a change. Observation: passing from The art of contrast into Golden on 16:9 desktop, the upper 40% of the screen is espresso for a moment before the pour arrives (scrubbed, not a resting state).

### Verification

`pnpm check`, `lint`, `format:check` (after formatting the new spec), 69 unit tests, both builds, `verify:static` at both bases (78 files) and `verify:assets` pass. Chrome e2e with retries off: `/` 231/231 and `/kai-chocolate` 231/231.

### Recommendation

Creative freeze. The opening is final; the remaining release blockers are unchanged from Phase 4B: the rights review (film, its mark, KAI-IMG-01 to 10), physical-device, screen-reader and real Safari checks, the sound decision, the deployment address and an approved share image.

## KAI Phase 4B — Release readiness

Branch `feat/kai-phase-4b-release-readiness` starts from Phase 4A `aa4d1ea` (verified clean; every earlier branch untouched). Nothing was merged, pushed, deployed, uploaded, bought or published; no photograph, film file or original changed. Full report: `artifacts/p4b-review/KAI-PHASE-4B-REPORT.md` (ignored, with all evidence).

### Implemented

- Browser identity: a copper Manrope 600 K favicon (SVG, and `favicon.ico` at 16/32), a 180 px KAI / CHOCOLATE touch icon, a description that names only the wrapper's facts and the fictional brand, and metadata built by `headTags()` in `src/lib/config/site.ts`. The deployment address and the share image stay `null`, so no canonical, `og:url` or `og:image` is published; `verify:static` fails a build that publishes them early and pins the icons' hashes.
- Legibility: the docked sound control takes light ink over any photograph (was about 1:1 over the Geometry bar); the held contrast mark takes cream with a halo (was 2.41:1 median on the copper glow); in forced colours the docked control stands on a plate. `tests/release.spec.ts` (two of its tests fail on the Phase 4A code).
- Sound: chapter-index jumps and back-forward returns stay silent (two new tests in `tests/sound.spec.ts`).
- `pnpm preview:lan`: the last build on the laptop's Wi-Fi only, port 4227, refusing Public networks, never touching the firewall or router. Instructions and a 16-point device checklist: `artifacts/p4b-review/DEVICE-TESTING.md`. The current Wi-Fi is marked Public, so it has not been run; no device testing has happened.

### Findings and decisions

- Share cards: three 1200 × 630 concepts from approved photographs; A (the wrapper on espresso) recommended, kept local because its source master's rights are pending.
- Slow network (gzip, cold cache, 4× CPU): Slow 4G desktop FCP 1.79 s, poster 1.91 s, film 3.96 s; phone FCP 1.49 s, poster 1.78 s. Phase 4A's 4.1 s LCP came from an uncompressed server and the film frame. Phase 4A's loading is kept: lazy sound, a poster preload, preload and font changes gave no measured gain. A dropped connection falls back to the poster after the 15 s watchdog.
- Sound options: A keep D, B restore C (13/13 sound tests pass on it), C off (no control, no AudioContext). Recommendation: keep D only if it holds up on a phone speaker and headphones, otherwise launch with sound off.
- Accessibility: 0 of 32 desktop text runs over photographs fail; hero title over film at worst 8:1; no overflow at 20 and 24 px browser text; no control under 24 px at 390 px. In forced colours the film overlay's gradients drop and the Dreamina mark and AI badge show: left for the owner's rights decision. Screen readers, physical devices and real Safari are pending; no WCAG conformance is claimed.
- Rights: owner checklist in `artifacts/p4b-review/RIGHTS-AND-PROVENANCE.md`. The KAI-IMG-02/03/04 derivatives (12 files, 854,892 bytes) ship unused.
- Portfolio case study draft: `artifacts/p4b-review/PORTFOLIO-CASE-STUDY.md` (nothing added to the site).

### Verification

`pnpm check`, `lint`, `format:check`, 69 unit tests, both builds, `verify:static` at both bases (78 files) and `verify:assets` pass. Chrome e2e with retries off: `/` 222/222 twice; `/kai-chocolate` 221/222 then 222/222 (the @timing sensory stagger failed once in the first run and passed 20/20 on its own and in the full re-run; no assertion changed). Chromium, Chrome, Edge, Firefox 159 and WebKit 27.2 cross-browser checks pass at both bases (WebKit has no Web Audio, by design). The canonical masters still match `149A338C…D13A2` and `ED30433D…1D394`.

### Recommendation

A release candidate for the code. Not releasable to the public until the rights review, device and screen-reader checks, the sound decision and the address and share image are done.

## KAI Phase 4A — Production quality, cinematic refinement and cross-browser audit

Branch `feat/kai-phase-4a-production-quality` starts from V2.23 at `7489f30`; the tree was clean and every earlier branch is untouched. The owner asked for production quality for a luxury portfolio piece: an independent review at normal, slow and fast scroll, the Philosophy-to-Geometry handover and tablets in particular, a cross-browser and responsive audit, an accessibility audit, the root causes of the intermittent tests, performance, a sound reliability review and a publication-rights checklist. Nothing was merged, pushed, deployed, generated, uploaded or bought. Full report: `artifacts/p4a-review/KAI-PHASE-4A-REVIEW.md`.

### Implemented

- The cream threshold (Philosophy to Geometry). Below the copper horizon the card's foot is Geometry's cream (`.ph-horizon::after`, the stage clips it), so the peaks stand on the daylight surface the bar is then studied on; in the held card the cream rises from the foot to the horizon over the last fifth of the reading (`--dawn`, position-locked, reverses); phones, reduced motion and no-JS simply show it standing. Replaces about 70 px of espresso and a second, unrelated edge. Concepts compared: the facet-edge wipe (rejected, a generic diagonal page wipe) and a static copper rule (rejected, the held card still ends on a dark band). `tests/storytelling.spec.ts`.
- Portrait tablets hold the closing. A new `easel` condition (at least 700 × 900) holds only the closing stage, so at 768 × 1024 and 820 × 1180 the plate is drawn whole, the camera pushes into the emboss and the page ends on the end card centred above the footer (was 209 and 277 px low). Page length +6.6% and +8.5% there; everywhere else unchanged (1440 × 900 14,279 px). `tests/closing.spec.ts`.
- Sound: a jump through the story (a footer link to the reveal, a programmatic scroll) sounded the snap it passed, because the runtime crosses a moment before the browser dispatches the jump's scroll event. The engine now samples the scroll at each cue and keeps the jump time apart from the speed. The docked control also looks at its ground again one second after scrolling stops, so it takes dark ink on the rising cream. A hidden tab's silence is now tested.

### Intermittent tests

Root causes: the sound "scroll cues" test assumed command latency under the engine's 1.4 s gap (and exposed the jump defect above); the @timing sensory stagger read starts from rAF frames that a single stall can merge; the arrows and Tasting hovers could arrive while the opening or the runtime was still laying out the page. Each test now synchronises on state (one page task, positional ordering, the hero's animations finished, `data-motion=ready`); no assertion was loosened and no delay added. Evidence: `artifacts/p4a-review/flakes/`.

### Audits

- Cross-browser at `/` and `/kai-chocolate/`: Chrome 158, Edge 158 and Chromium 156 pass every check; Playwright WebKit 27.2 on Windows passes all but Web Audio (absent in that build, so no sound control, by design) and tabbing to links (off by default, as in Safari). Firefox 159 (Playwright build) passes every check at both bases. Not run: real Safari, physical phones.
- Responsive: fifteen sizes from 320 × 640 to 1920 × 1080 including landscape phones, no horizontal overflow, 200% zoom reflows.
- Accessibility (automated, WCAG 2.2 AA oriented): structure, names, 29 visible tab stops, 172 text runs at or above 4.5:1 on flat grounds, targets at least 24 px, no overflow under the text-spacing override on phones. Not verified: screen readers, contrast over photographs and film, Windows High Contrast.
- Performance (lab, this laptop): unchanged from V2.23 (LCP 120 to 168 ms, CLS about 0.0035, frame median 6.1 ms, p99 about 12 ms, no heap growth across repeated interactions).
- Rights: confirmed for fonts (OFL), synthesised sound, GSAP (standard no-charge licence) and build tools; owner-reported only for the Dreamina film and its concealed mark and for KAI-IMG-01 to 10. Concealing a watermark does not establish permission.

### Verification

`pnpm check` 0 errors, 0 warnings; `pnpm lint` and `pnpm format:check` passed; unit tests 57/57; `pnpm verify:assets` matched the seven originals and five supplied photographs. Root: build, `pnpm verify:static` 76 files and 67 references, full suite three times with retries off: 216/216, 216/216, 216/216. GitHub Pages (`BASE_PATH=/kai-chocolate`): build, `pnpm verify:static /kai-chocolate` 76 files and 67 references, full suite three times: 216/216, 216/216, 216/216. Cross-browser at both bases: Chrome, Edge, Chromium, Firefox 159 (Playwright build, downloaded with the owner's approval) and Playwright WebKit on Windows. Fling down and up and deep links into every chapter at 1440 × 900 and 768 × 1024 come to rest complete. Not run: real Safari, physical phones, screen readers.

### Recommendation

Technically ready for a portfolio release; not to be published until the film's terms and mark and the photographs' provenance are cleared and the iPhone and Android checklist has been run. Stop creative iteration. Next: the owner's rights review, device and screen-reader checks, the sound decision, then a deployment phase.

## KAI V2.23 — Flagship consolidation

Branch `feat/kai-v2-23-flagship-consolidation` starts from V2.22 at `0de8b1d`; the tree was clean and every earlier branch is untouched. The owner kept the original cinematic commercial, accepted its differences from the canonical photographs for this fictional portfolio, and asked for an independent creative review of the whole site with only demonstrably stronger changes. Nothing was merged, pushed, deployed, generated, uploaded or bought.

### Commercial

- Retained unchanged: the four delivery files (hashes in ASSET_INVENTORY.md), playback behaviour, overlay, controls and V2.22's opaque copper phone control.
- Archived: `scripts/commercial/` moved unchanged to `archive/v222-photographic-commercial/scripts/` with a README; renders, the site preview and comparison pages stay in ignored `artifacts/v222-film/` and were never in `static/`.
- Guard: `pnpm verify:static` now requires the original film's four files byte for byte (a build without the mobile film fails; a build with the V2.22 candidate's copies fails as unapproved media). Unit tests cover each missing file.
- Recorded differences, accepted: star mould (about 5 to 14 s), cocoa-pod wrapper (0 to 4 s), wrapper and bar formed from liquid with rewritten small print near the end, Dreamina mark in the tail under the overlay. Rights still open: the film, KAI-IMG-06 to 10; the Suno track stays private.

### Creative review

Walked the site at 1440 × 900 and 390 × 844 every half screen, and the end at six sizes. The arc from the film through Signature, Philosophy, Geometry-to-Break, Tasting, Contrast, Liquid, Ritual, the Edition and the plate is coherent; its weaknesses are at the joins. The concrete one was the last frame: on wide screens the hold ended and the page carried the end card up, so the site's final frame cut the KAI lockup at the top of the screen (−25 px at 1440 × 900, −89 px at 1280 × 720) above about 430 px of empty dark. Other notes, left as they are: the film's product differs from the photographs (accepted), the cream Geometry chapter is the most abrupt join but is deliberate and part of the identity, the tablet ends on ordinary scrolling, and sound remains synthesised and provisional. Full review: `artifacts/v223-review/KAI-V2.23-REVIEW.md`.

### Implemented

- The end card rests centred above the footer (wide screens with the closing hold). The footer overlaps the held stage's foot by half its height (`--close-tail`, measured and followed by the runtime), the closing has no bottom padding, and the footer paints above the stage. Last-frame offset of the card from the centre of the space above the footer: 1440 × 900 −229 → +1 px, 1280 × 720 −215 → +1 px, 1920 × 1080 −244 → 0 px; 1024 × 640 0 px. Phones and tablets unchanged. Page length at 1440 × 900 14,509 → 14,279 px. `tests/closing.spec.ts` adds the check at three sizes (fails on V2.22 with lockup tops −25, −89 and 26 px) and a hit test that every footer link stays on top.
- Rejected: feathering or cross-fading photographs (V2.18), pointer depth and 2.5D layers (V2.12, V2.22), darkening the cream Geometry chapter, a sticky end card over the footer (would cover the links and the disclosure), a replay control (V2.11), more synthesised sound work (no defect found).

### Evidence (ignored, `artifacts/v223-review/`)

`sheet-desk-a.jpg`, `sheet-desk-b.jpg`, `sheet-phone.jpg`, `end/compare-last-frame.jpg`, `end/before-*.jpg` and `end/after-*.jpg`, `rec/closing-before-after-1440.mp4`, tools `tour.mjs`, `end.mjs`, `rec.mjs`, `perf.mjs`, `overflow.mjs`, `sheet.py`.

### Verification (this laptop, Chrome channel)

`pnpm check` 0 errors, 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 57/57; `pnpm verify:assets` matched the seven originals and five supplied photographs. Root: build, `pnpm verify:static` 76 files and 67 references; full suite (`--workers=3`) 207 passed and 3 failed under load (immersive "arrows travel" hover at the top of the page, sound "scroll cues", the @timing sensory stagger), all three passed when rerun (arrows 3/3 alone); closing spec 10/10 after the final test edit. GitHub Pages: `BASE_PATH=/kai-chocolate` build, `pnpm verify:static /kai-chocolate` 76 files and 67 references, full suite 209 passed and 1 failed under load (sound "scroll cues"), which passed on rerun with the closing spec (18/18). Responsive: no horizontal overflow at 320 × 640, 390 × 844, 430 × 932, 768 × 1024, 1024 × 640, 1024 × 768, 1280 × 720, 1440 × 900 and 1920 × 1080. Performance through the close to the end at 1440 × 900 (three runs each): frame time median 6.1 ms and 95th percentile 12.2 to 12.3 ms before and after, layout shift 0.0014 both. Not run: Safari, Firefox, physical phones, screen readers.

### Recommendation

Stop visual iteration here. The site is complete as a portfolio piece; the remaining gaps need new material, not code: real motion for the break, pour and wave if the film is ever replaced, recorded sound, and the rights review (film, KAI-IMG-06 to 10) before any public deployment. Next: Phase 4 QA and rights review.

## KAI V2.22 — Definitive cinematic commercial (local production)

Branch `feat/kai-v2-22-definitive-cinematic-commercial` starts from V2.21 at `d348d5c` (implementation `df3168c`); the tree was clean. The owner approved V2.21's option B (a completely new film) but asked first for an independent attempt to make an outstanding commercial locally from the approved photographs, with three concepts prototyped, the strongest rendered and compared honestly with the current film, and the current film kept until they approve a replacement.

### Result

A 20.000 s, 1920 × 1080, 30 fps, silent H.264 commercial was made on this laptop from the approved photographs alone, and every frame of it is the real product. It does not replace the current film. Its image content travels about half as far per second as the current film's (4.2 against 8.1 px/s at 640 px wide, dense optical flow, cuts excluded), and in the climax (the break, the caramel, the liquid; about 6.7 s) the product holds still, which is what makes it read as an animated slideshow there. The wrapper, bar, macro and closing shots (13.3 s) are stronger than the current film. Recommendation: keep the current film live, keep those shots as the production cut, and generate only the break, the pour and the wave as real video (two shots, about 6 takes instead of V2.21's 18), or shoot them.

The full report (capability assessment, concepts, shot breakdown, identity verification, export report, current-against-candidate measures and assessment, website preview, sound synchronisation specification, rejected techniques, open decisions) is the new first tab, "V2.22 local commercial", of the film continuity doc (https://claude.ai/artifact/1aLHXEHWHiGX7SiGCtbQVP).

### What was made

- Tools on the laptop: FFmpeg 9.0.2 (project copy), Python 3.11 with OpenCV, NumPy and Pillow, Chrome through Playwright, an i9-14900HX. No Blender, matting or depth model, interpolation or video generator; nothing was installed, downloaded, uploaded or bought.
- Sources, read-only: the two canonical masters (`149A338C…D13A2`, `ED30433D…D394`) and KAI-IMG-01, 05, 06, 07, 08, 10 (hashes match the inventory). All are 1672 × 941, so 1080p is an upscale: 1.15× at rest, 1.22× at the tightest framing; never native 1080p detail.
- `scripts/commercial/`: `engine.py` (camera at most 1.06× over the cover fit, never sampling outside the photograph; exposure in linear light, at most 1; focus from blurred copies), `film.py` (concepts A, C and the selected F), `parallax.py` (concept B test), `deliver.py` (site copies at the site's settings and 30 fps), `identity.py`, `motion.py`, `sheet.py`, `pick.py`.
- Concept A (photographic) and C (A plus a copper hairline at 113° and the foil engraving mask as a transition) were rendered in full; concept B (GrabCut product layer over an inpainted plate, with parallax) as two 4 s tests. B was rejected (a ghost strip along the wrapper's edge, smeared invented background, objects sliding on their stone); C's engraving fill was rejected (striped double exposure, moiré-like); its hairline was kept.
- The candidate (F): wrapper rising out of the dark with a glint over the copper peaks; copper hairline to the bar; a raking beam down the bar row by row; a defocus match cut into the KAI macro and a rack focus to the emboss; a hard cut on the snap into the break; the caramel interior; the caramel pour; a crest wipe into the wave; a dip; the master composition settling, held for 1 s.
- Identity: one mid-shot frame per shot fits its photograph as a pure similarity transform (median error 0.07 to 0.30 px, 91 to 99% inliers, roll at most 0.22°). The star mould, cocoa-pod wrapper and Dreamina mark appear nowhere.
- Evidence (ignored): `artifacts/v222-film/` with A, B, C, F renders and frames, `compare_before_after.jpg`, `compare-1440x900.jpg`, `compare-390x844.jpg`, `motion.txt`, `F/identity.json`, `F/site/report.json`, `views/` (seven sizes), `verify/`.

### Website

- Isolated previews from one V2.22 build, neither touching `static/`: port 4222 carries the candidate's site copies (3.54 MB desktop, 1.95 MB mobile, against today's 7.62 and 3.80 MB) and a side-by-side page at `/compare/`; port 4223 carries today's film. (The older server on 4221 now shows the static fallback, so it was not used.) At 320 × 640, 390 × 844, 430 × 932, 768 × 1024, 1024 × 768, 1440 × 900 and 1920 × 1080 the frame, title zones and control are as today, with no overflow. The poster for reduced motion and no JavaScript would be the wrapper in low key; a lit poster frame and the overlay's future are integration decisions.
- Implemented: the phone film control (700 px and narrower) is a permanently visible copper outline, `1.5px solid` opaque copper (about 6:1 on espresso; V2.21's 55% ring was about 2.5:1, below the 3:1 a control outline needs), with a faint copper fill on hover and press; 44 × 44 px, its spoken name and its place outside the picture unchanged. `tests/cinematic.spec.ts` gains a test that fails on V2.21's ring (alpha 0.55) and passes now, in the playing and paused states.
- No other chapter was changed: nothing found in this phase would clearly improve them, and the owner asked for no extra sections, holds or effects.

### Sound

Unchanged: off by default, D plays, C one line away, no audio file requested, no new synthetic version, and nothing synthetic is described as recorded. The doc tab carries a frame-accurate (30 fps) synchronisation map for a future soundtrack from the minimum recorded set: opening atmosphere, copper foil, the cut, the four engraving strokes, the emboss, the snap on frame 310, caramel, almond, pour, liquid, the bell at 18.0 s and its tail.

### Verification (this laptop, Chrome channel)

`pnpm check` 0 errors and 0 warnings (after typing the new test's colour parsing); `pnpm lint` passed; `pnpm format:check` passed; unit tests 53/53; `pnpm verify:assets` matched all seven originals and the five supplied photographs. Root: `pnpm build`, `pnpm verify:static` 76 files and 67 asset references, full suite (`--workers=3`) 207/207. GitHub Pages: `BASE_PATH=/kai-chocolate` build, `pnpm verify:static /kai-chocolate` 76 files and 67 asset references, full suite 206 passed and 1 failed under load (the known immersive "arrows travel" hover check), which passed when rerun alone; the cinematic spec passed 26/26 again after the type fix. Not run: Safari, Firefox, physical phones, screen readers; nobody has watched the candidate on a large screen or listened to anything new (nothing new to hear).

### Outstanding decisions

Accept the recommendation (current film stays; candidate's 13.3 s kept as the production cut); choose how the break, pour and wave get real motion (generator with first- and last-frame control, each upload approved, or a tabletop shoot); or instead approve the candidate as an interim film (an integration phase: delivery files and hashes, a lit poster, an overlay review); approve the phone outline; still open: sound C or D, the recorded set, rights for KAI-IMG-06 to 10.

## KAI V2.21 — Cinematic film continuity

Branch `feat/kai-v2-21-cinematic-film-continuity` starts from V2.20 at `53d8209` (implementation `3c77642`); the tree was clean. The owner asked for a frame-by-frame film audit, options A (replace only inconsistent shots) and B (a completely new film) with a recommendation, a production-ready 20-second storyboard, and only website changes that demonstrably improve V2.20. No film, photograph, media byte, font, colour, sound voice or dependency changed. Nothing was generated, uploaded, bought, pushed, merged or deployed.

### Assessment of V2.20

- Every chapter now stands on canonical photography, and the close resolves into the KAI identity. The film is the one place the radial star mould and the cocoa-pod wrapper remain, and it is the first thing every visitor sees: its poster, which is also the only picture under reduced motion and without scripts, is the wrong wrapper.
- On phones the film control (a 118 × 46 px opaque plate) sat inside the 390 × 220 px frame and covered the wrapper's corner on the poster and part of the product later (about 5,400 px², 7 to 9% of the frame).
- No other chapter has a weakness a change would clearly fix (tour at 1440 × 900 in `artifacts/v221-review/tour/`).

### Film audit and direction

The full audit, the A against B comparison, the timeline, six shot sheets with copy-ready prompts and negatives, frame and phone rules, hero integration, the sound synchronisation plan, rejected alternatives and the owner's list are the new first tab, "V2.21 definitive film", of the film continuity doc (https://claude.ai/artifact/1aLHXEHWHiGX7SiGCtbQVP); the V2.20 "Final film spec" tab is marked superseded.

- New finding: the frames option A would keep (source 358 to 484) also fail the product checklist. Until about frame 445 (18.5 s) the wrapper and bar are formed out of liquid: rounded melting corners, print written in letter by letter (frame 404 shows no KAI, 412 half a KAI), domed top panels. To the last frame the small print is garbled and the Dreamina mark is burned in.
- Recommendation: B. Six shots, 485 frames at 24 fps (the current length): Anticipation (REF-B as frame 0, so the poster becomes the canonical wrapper), Sculpture (REF-A first and last), The art of detail (KAI-IMG-07), The perfect break (generated backwards from KAI-IMG-06 so it ends on it), From form to flow (ends on KAI-IMG-05), The moment (generated backwards from KAI-IMG-01 so the final still is the master photograph). Nothing morphs; every change of object is a cut.
- No video generator is available on this machine, so the deliverable is the production package, not a film.

### Website change

On screens 700 px and narrower the film control stands outside the picture, at the end of the "Midnight" line above the frame's top-right corner: a 44 px copper ring with a drawn mark (two bars while playing, a triangle otherwise), its words kept as the accessible name. A typed Ⅱ was tried first and rejected: beside the title it read as "Midnight II". Measured overlap with the frame and with the title word is 0 at 320, 360, 390, 430, 600 and 700 px (V2.20: 5,428 to 5,546 px² of frame). Wider screens are unchanged. Evidence: `artifacts/v221-review/compare-control.png`, `states/`, `control-before/`, `control-after/`. Test: `tests/cinematic.spec.ts`, "film control leaves the picture clear" at 320, 390, 700 and 1024 px (fails on V2.20 at 320, 390 and 700).

### Sound

Unchanged: off by default, D plays, C is one line away, no audio file is requested, the Suno track is never used, and no new synthetic version was made. The film stays silent; the shot sheets carry a frame-accurate synchronisation map for a future soundtrack built from the minimum recorded set.

### Verification (this laptop, Chrome channel)

`pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 53/53; `pnpm verify:assets` matched all seven originals and the five supplied photographs. Root: `pnpm build`, `pnpm verify:static` 76 files and 67 asset references, full Chrome suite (`--workers=3`) 206 tests: 203 passed in the full run, and the three that failed under load (smoke at 1920 px timed out, a sound-cue timing check, the Ritual drift check) passed when rerun, the drift check alone; none touches the changed control. GitHub Pages: `BASE_PATH=/kai-chocolate` build, `pnpm verify:static /kai-chocolate` 76 files and 67 asset references, full suite 206/206. Page length is unchanged (14,509 px at 1440 × 900, 10,445 px at 390 × 844). Accessibility: the phone control keeps a 44 × 44 px target, its spoken name and a visible focus ring (`states/390-focus.png`); its copper mark is full-strength copper on espresso. Not run: Safari, Firefox, physical phones, screen readers.

### Outstanding

Approve option B; choose a generator with first- and last-frame image-to-video, unmarked 1080p output and a commercial licence, and approve each reference upload; pick takes against the acceptance lines; keep the licence record; approve the integration phase; record the minimum sound set and approve a phase that may request audio files; choose C or D.

## KAI V2.20 — Signature brand transformation

Branch `feat/kai-v2-20-signature-brand-transformation` continues from the V2.20 film spec commit `974fdfc` (V2.19 baseline: `db2f9b0` implementation, `2752ea6` docs); the tree was clean. The owner asked for the engraver's plate to become part of the close rather than a separate demonstration, for the close to resolve into the KAI identity, for the pacing V2.19 added to be won back, and for the final film spec and a minimum recorded-sound plan. No film, photograph, media byte, font, colour or dependency changed. Nothing was generated, uploaded, bought, pushed, merged or deployed.

### Assessment of V2.19

- The plate was a good picture in the wrong place: it had its own kicker, a two-line caption and a 90vh hold, so it read as an exhibit inserted between the credits and the closing line. The closing line then arrived on black, the plate already gone, and the KAI lockup and "Crafted for the Moment." had no visual tie to the bar just drawn.
- The plate was turned 38 degrees, so its KAI emboss sat at an angle no other KAI on the site has; the drawing and the identity could not meet.
- Pacing: V2.19 added 1,806 px (+14%) to the desktop page, almost all of it the plate's own hold followed by the end card's own scroll.
- Every other chapter: unchanged, and kept so (see Chapter review). The film's star mould is still the largest inconsistency and still cannot be fixed in code.

### Direction: one closing stage

The plate and the end card now share one stage (`.closing`). As the last shot's lights go down, the bar is drawn in copper face-on and upright, as it stands in the photograph (rim, grooves, ridges, the fine lines, the facets taking the lamp, KAI cut letter by letter, one foil light). Then the camera pushes into the KAI emboss. The plate opens past the edges of the screen and falls into the dark, and the emboss, set in the lockup's face and tracking, becomes the KAI lockup itself: engraved while it travels, foil when it lands. "Chocolate — Midnight Caramel" and "Crafted for the Moment." complete the card, and the resolution chord sounds as the foil fills. No scattering, morphing or particles: one drawing and one camera move. The logo's proportions never change (the lockup is scaled uniformly from the emboss's size to its own).

- Wide, tall screens with motion (at least 1024 × 640): one screen holds (CSS sticky, 80vh runway, no controls) while the plate is drawn (first half) and the camera lands the mark (second half).
- Phones, tablets and short screens: no hold. The plate draws as it passes, then the lockup lifts out of the emboss into the end card just beneath while the plate dims to about half.
- No scripts, reduced motion or a failed start: the fully drawn plate stands, with the end card at rest beneath it.

### Prototypes

Accepted: the face-on resting pose (the camera still settles from an 11-degree turn while drawing); the push from the emboss into the lockup on desktop; the lift on phones; the end card ordered lockup, line, title.

Rejected:

- Keeping the pushed plate as a giant facet backdrop behind the end card (`proto1/`): the oversized facets competed with the type and read as a texture, not a bar. The plate now falls into the dark as the camera passes it.
- Handing over from V2.19's 38-degree pose: the emboss was sheared, so the lockup could never cover it, and the handover read as a crossfade rather than one mark.
- Lines that thicken as the camera nears: heavy at scale, and the cause of the repaints noted under Impact.
- The lockup arriving faint (16% ink): it read as a fade-in. It now arrives half engraved and fills to foil as it lands.
- A phone hold: the brief asked for none, and the lift reads within ordinary scroll.

### Chapter review

I recorded and reviewed every chapter again at 1440 × 900 and 390 × 844 and changed none. Each has its own composition after nineteen versions, and the deeper changes the brief rules out (tilt, cursor lights, photograph deformation, models of the bar) are the ones tried and rejected in V2.8 and V2.12. Nothing I could see would be clearly stronger than what stands, so the work went into the close.

### Implementation

1. `src/lib/engraving/mould.ts`: resting pose face-on (`REST`, seen from 90 degrees), drawing from an 11-degree turn; the frame is sized from every pose the camera passes.
2. `EngravedPlate.svelte`: no caption; the emboss is set in the lockup's face and tracking (0.12em) and gives way to it (`--handover`).
3. `FinalReveal.svelte`: the plate and the end card (lockup, line, title) in one `.closing` stage; in hold mode one sticky 100vh screen over an 80vh runway, both layers in one grid cell.
4. `runtime.ts`: one closing block replaces V2.19's plate block and the separate lockup and title sequences. It measures the emboss and the lockup with every motion transform removed, so the handover is exact at any scroll position and after resizes, and it moves the lockup (and on desktop the plate) by transform and opacity only. `engrave` cues as the fine lines start and `resolve` as the foil fills, going down only.
5. Tests: `tests/closing.spec.ts` replaces `tests/plate.spec.ts`; `art-direction`, `indulgence` and `mastering` are updated for the new order, the engraving windows and the closing stage's length.

### Impact

- Page height at 1440 × 900: V2.19 15,169 → 14,509 px (−660, −4.4%; still about 9% above V2.18). At 390 × 844: 10,502 → 10,445 px.
- JavaScript: 334,670 → 337,214 bytes. No new requests, media or dependencies.
- Frame cost through the close at 1440 × 900 (Chrome, wheel through the hold): median 6.1 ms between frames, 95th percentile 6.3 to 12.2 ms, no frame over 34 ms (V2.19: median 6.1 ms, one frame over 34 ms). A first version repainted the plate at up to 4× and dropped 3 to 4 frames; the plate is now a composited layer that fades by its own opacity and is hidden once gone.
- Layout: no horizontal overflow and the end card fits at 320 × 640, 390 × 844, 768 × 1024, 1024 × 640, 1440 × 900, 1920 × 1080, and at 200% text at 1440 and 390.
- Accessibility: the drawing stays `aria-hidden`; the end card is the same heading and lockup text as V2.19; no new controls or focus stops.

### Sound

Voices and mastering are unchanged (direction D plays, C is one line away; the choice is the owner's). Only the closing cues moved: the burin sounds as the fine lines are cut and the chord resolves with the foil. Synthesis is not equivalent to recorded foley or players. The minimum recorded set (night room tone, the snap with its crumbs, foil, almond, caramel, a copper bell and a burin; about 0.5 MB) is the new first tab, "V2.20 minimum asset plan", of the recording specification (https://claude.ai/artifact/Hf1fQ4SzrnhbriHHFZAFaH). Recording and integrating it needs a new approved phase.

### Verification (this laptop, Chrome channel)

`pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 53/53; `pnpm verify:assets` matched all seven originals and the five supplied photographs. Root: `pnpm build`, `pnpm verify:static` 76 files and 67 asset references, full Chrome suite (`--workers=3`) 202/202. GitHub Pages: `BASE_PATH=/kai-chocolate` build, `pnpm verify:static /kai-chocolate` 76 files and 67 asset references, full suite 202/202. `tests/closing.spec.ts` (replacing `tests/plate.spec.ts`) covers the mould and the closing stage's structure, the static and reduced-motion close, the desktop hold (the lockup within 4 px of the emboss and at its size at the handover, at rest at the end with the plate gone, and back again scrolling up), the camera settling on the static page's pose, the phone lift with no hold and no overflow, and the cues (`engrave` before `resolve`, silent until sound is on). Not run: Safari, Firefox, physical phones, screen readers; nobody has listened to the moved cues in place.

### Honest assessment

V2.20 is materially stronger at the close and nowhere else. The plate now has a job: it is the bar being crafted, and its mark becomes the brand, so "Crafted for the Moment." lands on the thing it describes. The close is shorter than V2.19's and smoother. The risks: the push is a strong camera move in a site that is otherwise restrained (kept to one move with no overshoot), and the film still shows the wrong mould until the owner approves a new cut.

Evidence (ignored, local, `artifacts/v220-review/`): `compare/` (V2.19 and V2.20 at the same scroll distances, 1440 and 390), `rec/` (recordings and contact sheets of both versions at both sizes), `proto1/` to `proto4/`, `hand/` (handover frames), `push/` (camera push frames), `v219-build/`, logs. Tools in `tools/`.

Commits: `3c77642` (implementation and tests); documentation is the commit that adds this section.

Preview: `http://127.0.0.1:4220/` (`pnpm preview --host 127.0.0.1 --port 4220`).

### Final film spec (earlier in this phase)

This part is a specification only: no site code, media, film, photograph or sound changed, nothing was generated, uploaded, bought or encoded.

The final film spec is a new first tab, "Final film spec", on the V2.19 film continuity document (https://claude.ai/artifact/1aLHXEHWHiGX7SiGCtbQVP); the V2.19 storyboard and audit stay as its second tab.

- Frame-accurate re-read of `kai-midnight-desktop.mp4` (frames read to private scratch, nothing written beside the media): the wrapper morphs into the star-mould bar at frames 97 to 99; the star-mould halves sink in the liquid at frames 336 to 357; frames 358 to 371 are liquid only; from frame 372 (15.5 s) the rising bar is already the canonical mould. This corrects the V2.19 audit, which placed the sinking piece at 16 s.
- Final cut: same 485 frames at 24 fps (20.208 s). Replace frames 0 to 357 with four new shots from the canonical masters (Presence 0–95, Reveal 96–191, Break 192–339, Flood 340–357, which lands on source frame 358); keep source frames 358 to 484 unchanged.
- Site constraints carried into the spec: 1248 × 704 frame (generate ≥ 1920 × 1080, scale to 1252 × 704, crop 2 px a side); no product detail in the hero's type zones (top-left 32% × 30%, below 88%); frame 0 becomes the poster; the kept tail still carries the Dreamina mark, so the masking overlay stays.
- Replacement procedure: new lossless master under a new name with its own hash, new delivery file names, the existing encode settings, then the media allowlist, inventory and full verification.
- Sound: the film stays silent; the site score (direction D default, C one line away) is independent of the cut; sync points for any future commissioned film score are listed by frame.
- Open owner decisions: whether and with which generator to make the cut (recommended: Dreamina image-to-video, which made the kept tail), a paid tier for unmarked output, a licence record, and C or D.

## KAI V2.19 — The engraver's plate

Branch `feat/kai-v2-19-cinematic-audiovisual-masterpiece` starts from V2.18 at `8013b37`; the tree was clean. V2.18 recommended stopping creative iteration; the owner chose to continue and asked for visible, substantial creative changes rather than micro-polish, without modifying the film or the photographs and without any audio file. The owner has not said whether sound direction C or D is preferred, so the sound design is unchanged (D plays; `v217-c` is one line away in `src/lib/sound/config.ts`).

### Direction

The close was the part of the film with the most room: after the Edition credits the lights go down and the page went straight to "Crafted for the Moment." on black. Every other chapter is photographic. The one thing the site had never shown is the object as it was made to be: the canonical mould itself, the geometry every photograph is judged against. V2.19 draws it. Between the credits and the closing line, the Midnight Caramel bar is engraved in copper by the scroll, so "Crafted for the Moment." now follows the bar being crafted on screen.

### Assessment of V2.18, chapter by chapter

- Opening, Signature, Philosophy, Geometry, the Perfect Break, Tasting, Contrast, Liquid, Ritual: each has its own composition and camera after eighteen versions, and the photography is the strongest element. I kept them. The places the brief names for deeper work (a more physical break, a more immersive Liquid, 2.5D depth on photographs) were prototyped in V2.8 (WebGL bar), V2.11 to V2.12 (break timing, pointer tilt, parallax, pointer lamps) and rejected each time because they made the photographs look less real; the honest limit there is the source material (one break photograph, one liquid still, a film with the wrong mould), not choreography.
- The film: from 5 to 14 s it shows a radial star mould, and from 0 to 4 s a wrapper with gold cocoa pods, both contradicting the canonical product. This is the largest remaining inconsistency on the site and cannot be fixed with code. The Claude doc "KAI V2.19: film continuity storyboard and missing assets" (https://claude.ai/artifact/1aLHXEHWHiGX7SiGCtbQVP) gives the shot audit, a revised storyboard, continuity checks, image-to-video prompts and a film sound direction. The film is unchanged.
- The close was the most ordinary passage: after the credits the page went straight to the closing line on black, and nothing on the site showed the product's own geometry, which is its design signature.
- Sound: no licensed recording exists (the files found are the Suno track, two MP3s in Downloads with no licence record, and a voice clip), so the synthesised score stays and the missing assets are listed in the doc above and in the existing recording specification.

### Rejected in this phase

- The bar lying along the plate (turned 64 degrees): the KAI emboss read downward at 60 degrees; turned 38 degrees it reads as on the photographs (`proto/a.png`, `proto/turn28.png`, `proto/turn38.png`).
- A plain line drawing without lit facets: it read as a technical diagram, not a sculpted object; the lamp-lit facets fixed that.
- Non-scaling strokes: Chrome then measures dashes in screen pixels, so the line-by-line draw broke (long edges never appeared); widths are now held in screen pixels by a measured scale instead.
- Not re-prototyped: pointer tilt, parallax, pointer lamps, WebGL on the photographs (already rejected in V2.8 and V2.12 for making the photography look artificial).

### What changed (implementation commit)

1. `src/lib/engraving/mould.ts`: the canonical mould (DESIGN_SYSTEM.md) as geometry: 2 × 4 panels, each a low four-sided pyramid; in every panel one diagonal half carries 15 fine lines parallel to its dividing diagonal, bending over the ridge at the pyramid's height; V-grooves, a flat rim, a slab with its two near sides shaded in lines; KAI laid on the lower triangle of the second panel from the top on the right by an affine map onto its facet. An axonometric camera projects it; each facet's fill comes from a fixed lamp (so the light moves over the facets as the camera turns).
2. `EngravedPlate.svelte` (in `FinalReveal.svelte`, after the credits): the plate and its caption ("The plate / Eight sculptural panels. One KAI emboss. / Drawn in copper, line by line."). It draws itself from one number, the drawing's progress: rim, sides, grooves, ridges panel after panel from the top of the bar, then the fine lines (each panel in turn, each line after the last, alternating direction as a burin works), the facets taking the lamp, KAI cut from its first letter, while the camera turns from 27 to 38 degrees and rises from 60 to 52; last, a pale foil light crosses the finished strokes once. Line widths are held in screen pixels at every size. The SVG is `aria-hidden`; the caption carries the meaning.
3. Motion (`runtime.ts`): on screens of at least 1024 × 640 with motion the plate holds (CSS sticky, `data-plate='hold'`, a 90vh runway, nothing interactive) while the scroll draws it, scrubbed and position-locked both ways. Below that it draws as it passes, with no hold. Reduced motion, no scripts or a failed start: the plate is printed fully drawn at its resting pose (the prerendered HTML is the resting drawing).
4. Sound: a new scroll cue, `engrave`, sounds the existing burin and copper glints (the geometry voice) as the first fine lines are cut, going down, under the same rules (off by default, cool-down 12 s, never within 1.4 s of another scroll cue, silent when flung).

Kept from V2.18 and earlier: the film, every photograph and its crop, the Edition, the dusk, the closing line and the engraved-to-foil lockup, the footer.

### Impact

Page height at 1440 × 900: 13,363 → 15,169 px (the plate's hold is 1,710 px of it); at 390 × 844: 9,981 → 10,502 px. JavaScript 328,234 → 334,670 bytes. No new requests, media or dependencies. Frame cost while the plate is drawn (1440 × 900, wheel through the hold, Chrome): 399 frames, median 6.1 ms between frames, 95th percentile 12.3 ms, one frame over 34 ms (the drawing recomputes about 230 path strings per frame; no layout work). Accessibility: one `figure` with a `figcaption`; the drawing is decorative to assistive technology; no new controls or focus stops; text contrast unchanged (cream and foil on espresso).

### Verification (this laptop, Chrome channel)

`pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 53/53; `pnpm verify:assets` matched all seven originals and the five supplied photographs. Root: `pnpm build`, `pnpm verify:static` 76 files and 67 asset references, full Chrome suite (`--workers=3`) 202/202. GitHub Pages: `BASE_PATH=/kai-chocolate` build, `pnpm verify:static /kai-chocolate` 76 files and 67 asset references, full suite 202/202. The first root run was 200/202: the V2.11 page-length budget (now measured without the plate's deliberate hold, and the hold itself capped at 1.9 screens) and a new plate test that read the drawing before the scrub had caught up (now waits for it to settle). New: `tests/plate.spec.ts` (7 tests: the mould's structure and caption, the static and reduced-motion drawing, the wide hold drawing both ways, the camera's turn and resting pose matching the static page, phones with no hold and no overflow, the burin cue silent until sound is on). Not run: Safari, Firefox, physical phones, screen readers; nobody has listened to the burin cue in place.

### Honest assessment

This is the most visible change since the supplied photographs arrived in V2.10: a new picture, in a register the film did not have (an engraver's proof of the bar rather than another photograph), built from the brand's own vocabulary (copper hairlines, the 113-degree facet lines, the foil light) and from the canonical mould the photographs are checked against. It gives the closing line something to answer: the bar is crafted on screen, then "Crafted for the Moment." The risks are real and are the owner's call: the plate shows the bar again right after the last shot (I judged that the change of register, photograph to drawing, makes it a new moment rather than a repeat), and on desktop it adds about two screens of scroll to the close (1,806 px at 1440 × 900, +14%), most of it the hold itself. Phones lose almost nothing (+5%). If it does not land, it is one component and one runtime block to remove. Sound: unchanged apart from the burin cue; C or D is still the owner's listening decision.

Evidence (ignored, local, `artifacts/v219-review/`): `compare/close-before-after-1440.jpg` and `compare/close-before-after-390.jpg` (the close in V2.18 and V2.19 at the same scroll distances), recordings `plate-desktop-1440x900.webm`, `plate-phone-390x844.webm` and `close-before-v218-1440x900.webm`, `v219-build/`, `proto/` (the geometry alone, the turn studies, the resting plate and a foil-light frame), `frames/` (passages through the plate at 1024 × 640, 1440 × 900, 1920 × 1080 and 390 × 844, with contact sheets), logs. Tools: `proto.mjs`, `bounds.mjs`, `plate.mjs`, `still.mjs`, `perf.mjs`, `montage.py`, `serve.mjs`.

Commits: `db2f9b0` (implementation); documentation is the commit that adds this section.

Preview: `http://127.0.0.1:4219/` (`pnpm preview --host 127.0.0.1 --port 4219`).

## KAI V2.18 — Final creative direction and sensory mastering

Branch `feat/kai-v2-18-final-creative-direction` starts from V2.17 at `0d2e5ea`; the tree was clean. V2.17 is untouched as the baseline; its build is `artifacts/v217-review/v217-build/`, and V2.17's sound plays again by setting `SOUND_DESIGN = 'v217-c'` in `src/lib/sound/config.ts`.

### Creative review of V2.17

Method: the whole page was toured in a real Chrome by mouse wheel at 1440×900 and 390×844 (half a screen per step, a screenshot after each settle; `artifacts/v218-review/review/tour/`, contact sheets `review/sheet-*.jpg`), and the Edition was read in all its sighted states. Findings, by the brief's eight areas:

- Storytelling, motion, depth, typography and mobile: the film is one directed piece from the title card to the engraved KAI. Every chapter has its own composition and camera, the photography is the strongest element, and phones have their own holds and crops. I found no gap that a new section, effect or camera move would close without repeating something the site already does; every candidate I could name is a variation on a technique already used (holds, apertures, leaders, sticky crops) or one already rejected (pointer tilt, parallax, 3D, facet apertures, extra seals).
- Interaction feedback, the Edition: the leader and the room's light answered a sighted credit, but the credit itself did not change, so the line, the object and the words did not quite read as one. The illumination (0.36, shaped to the object) and the timing (640 ms draw, 520 ms ring) read well and are kept.
- Sound: direction C's music was built from five detuned sawtooth copies per note through one filter (the "supersaw"), whose static, regularly beating timbre is the most recognisable electronic construction there is; the bell was a set of fixed sine partials and the plucked note a triangle with two sines.
- Final brand impression: the close (credits, "Crafted for the Moment.", the copper lockup, the cocoa footer) is complete.

### What changed (implementation commit)

1. Sound, direction D (`v218`, provisional default): C's score, cue timing, balance and mastering chain unchanged, played on organic instruments. In `src/lib/sound/cinema.ts`:
   - `bowed()`: a section of three players per note in place of the ensemble. Each plays a bowed-string waveform (Helmholtz motion bowed about a seventh from the bridge: harmonics falling as 1/n with a notch near every seventh) through a body of seven narrow, irregular resonances and dips (282 Hz to 3.35 kHz, the air, wood and bridge modes of a viola or cello). Each player has their own vibrato (4.7 to 5.8 Hz, 8 to 15 cents) that starts 0.35 to 0.75 s into the note, the section drifts a few cents together, and the bow adds a little rosin noise near 3 kHz. Vibrato sweeping harmonics across the body resonances is what makes a string sound alive.
   - `modalBell()`: the copper bell as a struck object: seven modes (hum, prime, twelfth and inharmonic upper modes), each a pair of frequencies 0.6 to 2.4 Hz apart so it beats as a real bell does, the higher modes dying first, and a short bright strike.
   - `plucked()`: the Texture note as a Karplus-Strong string (a soft, low-passed burst plucked a fifth of the way along, circulating in a one-period delay line that loses its highs on every pass).
   - The snap, crunch, burin, foil, pour, breath tones, hall and mastering are C's, unchanged. Direction D is level-matched to C.
2. The Edition credit answers its leader (`FinalReveal.svelte`, wide screens): while an object is sighted its headline takes the leader's copper and the other two credits step back to 80% (their smallest text stays above 4.5:1; tested), over 420 ms; no transition under reduced motion. Nothing changes at rest, on touch screens or on phones.

Rejected: feathering the Midnight Ritual photograph into the cocoa ground (`proto/ritual-compare.jpg`): the photograph's dark table met the cocoa as a muddy band and the plate lost the wrapper at its left edge; the hard editorial edge is stronger. No other visual opportunity met the bar of being materially stronger than V2.17.

### Sound measurements

Journey renders (40 s, same chain as the site, 24-bit 48 kHz; `artifacts/v218-review/sound/measurements.json`, sheet `sound/compare-C-D.png`):

| Render            | Integrated | True peak | LRA     | < 250 Hz | 2–5 kHz | Centroid |
| ----------------- | ---------- | --------- | ------- | -------- | ------- | -------- |
| C (V2.17)         | −23.9 LUFS | −2.5 dBTP | 14.5 LU | 27.5%    | 5.7%    | 762 Hz   |
| D (V2.18 organic) | −23.4 LUFS | −2.4 dBTP | 14.9 LU | 19.4%    | 9.2%    | 917 Hz   |

Loudest 400 ms per moment, C → D: opening −18.9 → −18.1, philosophy −25.2 → −24.3, geometry −21.5 → −21.8, snap −23.5 → −23.3, Depth −22.8 → −21.0, Softness −21.2 → −20.7, Texture −23.4 → −23.9, Liquid −21.5 → −22.1, resolution −18.9 → −18.6 LUFS. The spectrogram shows D's upper harmonics moving (vibrato through the body) where C's are flat lines. I also tried to measure "aliveness" as the variation of each harmonic's level over time (`tools/alive.py`); it did not separate the two designs (median 2.45 dB for C, 2.3 dB for D, because the supersaw's beating also moves levels), so I make no measured claim that D sounds more organic: that is the owner's listening decision. The cue timing is unchanged (`sync/cues-1440x900.json`), and live in Chrome every cue plays with sound on and no page error (`tools/live-errors.mjs`).

Where synthesis stops: D removes the most electronic construction, but no model makes a listener believe a real chocolate snapped or a real almond cracked. I recommend not refining synthetic sound further. The precise recording and asset specification (formats, loudness, 10 recorded assets with how to record each, a commissioned 40 s string or piano-and-strings cue in D with stems, licensing and the acceptance listening test) is in the Claude doc "KAI Midnight Caramel: sound recording and audio asset specification". Using recordings would need the owner's approval as a new phase, because no audio file may be requested today.

### Impact

Accessibility: the credits' text, `dl` structure and reading order are unchanged; the receding credits stay above 4.5:1; the sound control is unchanged (off by default, one `aria-pressed` button). Performance: JavaScript 324,507 → 328,234 bytes; no new requests or media. With sound on, the bed runs 9 oscillators and 9 vibrato oscillators (C ran 15 oscillators) plus 7 peaking filters per section; the plucked note renders a 2.6 s buffer once, on first use. Page height is unchanged.

### Verification (this laptop, Chrome channel)

`pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 53/53. Root: `pnpm build`, `pnpm verify:static` 76 files and 67 asset references, full Chrome suite (`--workers=3`) 196/196. GitHub Pages: `BASE_PATH=/kai-chocolate` build, `pnpm verify:static /kai-chocolate` 76 files and 67 asset references, full suite 196/196. `pnpm verify:assets` matched all seven originals and the five supplied photographs. Test changes: `tests/precision.spec.ts` checks the sighted credit (copper headline, others at 0.8, their terms at or above 4.5:1, rest restored); `tests/sound.spec.ts` counts at least one new source for the snap (the organic room answer brings its own noise source); the unit test knows `v218`. Not run: Safari, Firefox, physical phones, screen readers, and no one has listened to direction D yet.

### Recommendation

Stop creative iteration here. Eighteen versions have taken every chapter through composition, motion, light, interaction and sound; my review found one small visible refinement (the Edition credit) and one sound change whose value only listening can confirm. With the existing photographs, film and procedural audio, the remaining gains are marginal and would start to repeat the site's own techniques. The next work that would raise the perceived quality is not creative: recorded and licensed sound (specified), and Phase 4 quality assurance (Safari, Firefox, physical phones, screen readers, network), followed by the outstanding publication-rights review.

Evidence (ignored, local, `artifacts/v218-review/`): `review/tour/` and contact sheets (V2.17 at 1440×900 and 390×844), `edition/` (V2.17 and V2.18 rest and sighted states, `compare-1440x900-before-after.jpg`), `proto/` (rejected Ritual feather), `sound/wav/` (C and D journeys and per-cue renders, `KAI-C-journey.wav`, `KAI-D-journey.wav`), `sound/compare-C-D.png`, `sound/measurements.json`, `sync/`. Tools: `tour.mjs`, `montage.py`, `proto.mjs`, `edition.mjs`, `render.mjs`, `analyse.py`, `compare.py`, `alive.py`, `sync.mjs`, `live-errors.mjs`.

Commits: `26d5cd0` (implementation); documentation is the commit that adds this section.

Preview: `http://127.0.0.1:4218/` (`pnpm preview --host 127.0.0.1 --port 4218`).

## KAI V2.17 — Precision annotation and cinematic sound mastering

Branch `feat/kai-v2-17-cinematic-sound-mastering` starts from V2.16 at `a7602c7`; the tree was clean. V2.16 is untouched as the baseline; its build is `artifacts/v217-review/v216-build/`, and its sound plays again by setting `SOUND_DESIGN = 'v216'` in `src/lib/sound/config.ts`.

### Annotation (commit `b04d9c7`)

What was wrong in V2.16 (reproduced at 1280×720, 1440×900, 1920×1080, 1920×940 and 2560×1080, `artifacts/v217-review/before/`): the sighting hairline was a separate CSS line rising from the bottom of the photograph at the object's percentage, ending 9% below the object's centre on empty background, while each credit had its own short register mark below it, so the two read as disconnected segments. On any window wider than the photograph (a 1920 screen under browser toolbars is 1920×940) the shot was capped at the screen's height and sat at the left with an empty band beside it, while the credits spread across the full width: the hairline and the register mark were then far apart (194 px for Inside at 1920×940, 552 px at 2560×1080), the user's "unexplained horizontal offsets". The sighting veil was 0.52 dark everywhere outside a fixed ellipse.

What changed:

- One SVG layer (`.edition-leaders`) over the shot and its credits, in the plate's own pixels. Each credit has one path: a straight rise from its register mark, then one angled run at the bar's engraving angle (23° off the vertical; up to about 30° only where a credit stands close beneath its object) onto the detail its headline names, ending at a 4.5 px copper ring: the wrapper's copper peaks, just under the KAI emboss, the golden caramel. Anchors are stored in the photograph's pixels and mapped through object-fit, object-position and the live entrance transform, re-measured on resize, layout change, image load and for 1.2 s after scrolling (the scroll camera's scrub eases on after the last event).
- One look for all three: 1 px copper, square caps, mitred knee; at rest only the register mark (the same length as V2.14's) is drawn; sighting draws the line in 640 ms and closes the ring at 520 ms; leaving retracts it in 380 ms. Reduced motion: no animation.
- Light: the veil is 0.36 (was 0.52), shaped to each object's own pool (mapped from the photograph), clear to 62% of its radius, so the sighted object keeps its full light and the rest of the shot stays legible.
- Alignment: on wide screens the shot and its credits share one centred width (`min(100%, 100svh × 1672/941)`), so the credit grid always spans the photograph itself; where the shot is narrower than the screen its sides feather out over 6%. Screens at 16:9 or taller are unchanged.
- Unchanged: the credits' text, roles, `dl` structure, the phone ledger and tall-phone hold, touch screens (no sighting), no-JS (the CSS register marks remain). Rejected: a ring at rest on every object (decoration on the photograph at rest), a horizontal elbow under the shot (reads as a chart callout), keeping the hairline from the frame's foot (cannot meet the register mark without a second segment).

Evidence: `before/` and `after/` (rest and all three sighted states at 1280×720, 1440×900, 1920×1080, 1920×940 and 2560×1080), side-by-side sheets `compare/edition-{1440x900,1920x940,2560x1080}-before-after.jpg`, recordings `rec/edition-before-1440x900.webm`, `rec/edition-after-1440x900.webm` (desktop, pointer reading each credit) and `rec/edition-after-phone-390x844.webm` (phone credits passage). Tests: `tests/precision.spec.ts` (6 tests: one continuous path per credit landing within 2 px of its detail at 1024×640 to 2560×1080 and 1920×940, identical stroke, angle limit; rest state; the leader tracking the settling photograph and a resize; reduced motion and phones; no-JS marks; centred width on wide screens). `tests/flagship.spec.ts` now reads the light's position in pixels.

### Sound (commit `624d7e6`, provisional, pending the owner's listening)

Assessment of V2.16 (`src/lib/sound/voices.ts` and `artifacts/v216-review/sound/journey.wav`, measured with `tools/analyse.py`, BS.1770 K-weighted and gated, 4× oversampled true peak): integrated −30.9 LUFS, true peak −4.7 dBTP, 66.6% of energy below 250 Hz (33% below 120 Hz), 0.6% above 2 kHz, spectral centroid 291 Hz, loudness range 9.9 LU. These match the owner's measurement. Causes: the room was a D2/A2 drone through a 420 Hz low-pass, which laptop and phone speakers (little below about 150 to 200 Hz) cannot play; the Tasting notes were near-sine mallets at 147 to 330 Hz (the "electronic beep" quality: no harmonics, no attack noise); the snap's 1.26 kHz tone and 170 Hz weight read as a wooden knock, and at −27 LUFS short-term it was quieter than the Tasting notes (−22.5), so cue loudness was inverted; the reverb damped everything above about 1 kHz, so every cue was dull and close; no limiter or make-up gain, so the master sat 5 dB under full scale doing nothing. Synchronisation was already right (the snap fires on the macro's crack frame; the resolution at 80% of the foil fill) and is kept.

Redesign (`src/lib/sound/cinema.ts`, original procedural synthesis only; no recordings, samples, Suno, paid APIs or downloads):

- Music in the midrange: an ensemble of five detuned voices per note through a slowly moving low-pass (a muted string section heard down a hall), voiced D3 to E5; organic passages use breath tones (pink noise through narrow band-passes on a note's harmonics). One key: D, open fifth and ninth; D major (with added ninth) only at the resolution.
- Opening: a slow ensemble swell from dark to warm with rising air. Philosophy (new cue, as its title arrives): a high, quiet A4/D5 line. Geometry (new cue): a burin's fine scrape travelling up 4.2 to 7.6 kHz and three small copper glints. Perfect Break: a high, short snap (double fracture, plate modes 2.3 to 9.8 kHz, crumbs over 120 ms, a faint 420 Hz body, no wooden tock), with the hall answering it and a low breath of the room after. Tasting: Depth a bowed low fifth, Softness a gliding F♯4/A4/D5 swell (the caramel stretch), Texture an almond crunch and one soft plucked E5; each a swell, none a strike; a new choice releases the last. Liquid: three moving bands of pink noise (the fold) over a warm G/D/A swell. Final Reveal (on the foil fill): a struck copper bell (D5 with A5), the D major add9 bloom, the burin's last stroke.
- Mastering: high-pass 38 Hz, low shelf −4 dB at 180 Hz, −2 dB at 350 Hz, +3 dB at 2.8 kHz, high shelf +2.5 dB at 8 kHz, low-pass 16 kHz (synthetic fizz near Nyquist caused intersample overs), glue compression 2:1, make-up, limiter 20:1 from −5 dB, ceiling 0.8. A generated hall with early reflections and a three-band decay replaces the dark room.
- Rules kept and tightened: off by default, created only inside the visitor's press, never from scrolling, cool-downs, never two scroll cues within 1.4 s, silent while flung; new: after a jump the passed moments stay silent for 1.5 s (a scrubbed timeline could cross the resolution late after a jump; found by `tools/dbg-cues.mjs`).
- Switch: `src/lib/sound/config.ts` names the design: `v217-c` (default), `v217-a`, `v217-b`, `v216` (V2.16's voices exactly as shipped, through `score.ts`) or `off` (no control, no audio context). One line and a rebuild.

Measurements of the 40 s journey renders (same chain as the site, 24-bit 48 kHz; `artifacts/v217-review/sound/measurements.json`, sheet `sound/compare-journeys.png`):

| Render                 | Integrated | True peak | LRA     | < 250 Hz | 2–5 kHz | Centroid |
| ---------------------- | ---------- | --------- | ------- | -------- | ------- | -------- |
| V2.16                  | −30.9 LUFS | −4.7 dBTP | 9.9 LU  | 66.6%    | 0.4%    | 291 Hz   |
| A Cinematic Atmosphere | −22.2 LUFS | −2.8 dBTP | 13.7 LU | 29.9%    | 5.6%    | 676 Hz   |
| B Organic Material     | −23.8 LUFS | −2.4 dBTP | 15.8 LU | 25.3%    | 2.3%    | 684 Hz   |
| C Hybrid Luxury        | −23.9 LUFS | −2.5 dBTP | 14.5 LU | 27.5%    | 5.7%    | 762 Hz   |

Loudest 400 ms per moment in C: opening −18.9, philosophy −25.2, geometry −21.5, snap −22.8 (a 30 ms transient: its peak, not its 400 ms loudness, is what is heard), Depth −22.8, Softness −21.2, Texture −23.4, Liquid −21.5, resolution −18.9 LUFS. The bed sits about 12 to 15 LU under the cues. Per-cue renders and their measurements are in `sound/wav/` and `sound/cue-measurements.json` (V2.16's in `sound/v216-cue-measurements.json`). C is provisional because it measures as the most balanced (brightest centroid, the snap and materials clear, the music present but under them), not because it is loudest; A is the loudest.

Synchronisation evidence (`sync/cues-1440x900.json` and a screenshot at every cue): philosophy as its title arrives, geometry once (announced twice by the observer 190 ms apart, the second suppressed by the engine), the snap on the frame the macro's crack opens, Tasting on each choice, Liquid as the photograph enters, the resolution at foil ink 0.73 (80% of the lockup's scroll). The film and its controls are untouched.

Limits of judging audio without listening: I cannot hear. Loudness, peaks, spectra and timing are measurable and are in range, but "luxurious", "cheap", "electronic" or "startling" are perceptual: sawtooth ensembles can sound synthetic, a procedural snap can sound like a click, and a hall can sound washy; none of that shows in a spectrum. The WAVs need a listen on headphones and on a laptop and a phone speaker before audio is accepted. If procedural synthesis does not reach the bar, the professional route is licensed recordings: a close-miked tempered dark-chocolate snap (several takes, 96 kHz), almond crunch and nut-shell foley, foil and paper wrapper handling, a burin or engraving tool on copper sheet, small copper or bronze bell and singing-bowl strikes, thick chocolate or caramel pour and stir foley, room tone of a quiet wood-panelled room, and a short commissioned string or piano-and-strings cue (around 40 s, stems) in D, licensed for web use.

### Other review (item 7)

Reviewed the closing shot's lighting, motion continuity, typography and interaction feedback. Kept only what beat V2.16: the gentler, object-shaped sighting light, the drawn leader and ring, the centred shot on wide windows with feathered sides, and the jump guard for late cues. Nothing else was found that was clearly stronger without adding decoration, so the rest of the film is unchanged.

### Impact

Accessibility: the leaders and ring are `aria-hidden`; the credits' text, `dl` terms and reading order are unchanged; no new controls; the sound control is unchanged (one `aria-pressed` button, keyboard and touch, off by default; WCAG 1.4.2). Performance: JavaScript 307,858 → 324,507 bytes (+5.3 KB gzip); no new requests or media; the leaders re-measure only while the shot is near the screen. With sound on, direction C runs about 17 oscillators and two noise sources for the bed, and short-lived voices per cue (up to about 30 oscillators at the resolution, all scheduled to stop). Page height is unchanged at 16:9 and taller screens.

### Verification (this laptop, Chrome channel)

`pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 53/53. Root: `pnpm build`, `pnpm verify:static` 76 files and 67 asset references, full suite (`--workers=3`) 194/195 then 195/195 on a rerun (the one failure, `immersive.spec.ts` "arrows travel their own way", is a hover timing flake that passed 3/3 alone and 53/53 with its neighbours repeated). GitHub Pages: `BASE_PATH=/kai-chocolate` build, `pnpm verify:static /kai-chocolate` 76 files and 67 asset references, full suite 191/195 on a run slowed to 12 minutes by load (two timing tests, one tracking test and one cue test), then 195/195 on a rerun. The final `pnpm check` caught a type error in the new test file, fixed in the documentation commit. `pnpm verify:assets` matched all seven originals and the five supplied photographs. Not run: Safari, Firefox, physical phones, screen readers.

### Is V2.17 better?

The annotation: yes, measurably. Each line is one continuous leader from its credit to the exact detail it names, at every tested size, and the offset of up to 552 px on wide windows is gone. The sound: on every objective measure it is better suited to laptops and phones (8 to 9 LU louder at a safe peak, energy moved out of the sub-bass into the midrange, a crisp snap instead of a knock, consistent cue levels) and it now scores the philosophy and geometry chapters. Whether it reads as a luxury advertisement is a listening judgement I cannot make; it is integrated provisionally and can be switched to A, B, V2.16 or off in one line.

Commits: `b04d9c7` (annotation), `624d7e6` (sound); documentation is the commit that adds this section.

Preview: `http://127.0.0.1:4217/` (`pnpm preview --host 127.0.0.1 --port 4217`).

## KAI V2.16 — The Sound of Midnight

Branch `feat/kai-v2-16-multisensory-finishing` starts from V2.15 at `d45e395` (implementation `38de507`); the tree was clean. V2.15 is untouched as the baseline; its build is `artifacts/v216-review/v215-build/`.

Assessment of V2.15 (wheel-scrolled journeys at 1440×900 and 390×844, Tasting states; `artifacts/v216-review/review/`). The visual film is complete: the title-card hero, signature, kinetic philosophy, Geometry → macro → break, the Tasting viewfinder, Contrast, Liquid, the Ritual and the engraved edition are one directed piece, and the photography is already the strongest element. The remaining weakness is not visual: a campaign whose copy promises "a delicate snap", "a slow ribbon" and "the crunch" is entirely silent, so the multisensory claim is made only in words. Smaller notes, measured and left alone: the Ritual → Moment boundary has a hue step of at most 3 RGB units (invisible); on phones the Liquid title waits in a dark field for its once-only entrance (by design since V2.6).

Creative direction: one key and one room. Every sound is synthesised in the browser and shares an open fifth on D (D, A, E) and one generated dark reverb, so the cues read as one score rather than effects. The fifth stays unresolved through the story and resolves to D major only as the KAI foil fills.

What changed (implementation `7fcd8d5`, phone-header fix `f8d94c3`):

- `src/lib/sound/voices.ts`: the midnight room (a breathing low fifth with an octave for small speakers, and banded pink-noise air); the snap (rendered sample by sample: one main crack and a second failure within 2 ms, five seeded micro-fractures over 34 ms, a damped 1.26 kHz "tock" and faint weight; about 60 ms); felted mallet notes for Depth, Softness and Texture (D3, A3, E4, almond crumbs after Texture); the Liquid pour (a resonant, viscous low-pass swell of pink noise; the room warms with it); the resolution (D major bloom, a burin's breath of high noise, one struck copper note D6 with inharmonic bar partials); a soft confirmation on enable. Master: high-pass 32 Hz, gentle glue compression, generated frequency-damped room.
- `src/lib/sound/engine.ts`: one AudioContext created inside the visitor's press; scroll cues only on the way down, cool-downs (snap 4 s, Liquid 9 s, resolution 12 s), never within 1.4 s of another, silent while the page is flung (over 5,200 px/s or a jump of 1.5 screens); a new Tasting note releases the last; a hidden tab fades and suspends; off fades and suspends; `close()` on leaving.
- `src/lib/sound/cues.ts` and three cue points: the runtime sounds the snap as the macro's crack opens (held sequence) and the resolution at 80% of the lockup's foil (wide) or when the foil sweep starts (phones); the Tasting Ritual sounds a choice; other screens and reduced motion use intersection fallbacks in the control.
- `SoundControl.svelte`: the wrapper's copper horizon as the control. Off, its peaks lie almost flat on the label's baseline ("Sound OFF"); on, they rise and move with the real output level ("Sound ON"; still under reduced motion). One `aria-pressed` button named "Sound" (Enter, Space, touch, 44 px). It sits in the header, docks at the lower left once the header and the film are gone (tone-aware, no box), on phones only while sound is on (it stays under the finger after turning off until the visitor scrolls on), and rests on the footer's top edge so the footer links are never covered. Without scripts or Web Audio it never appears; its slot keeps the header layout.

Sound levels (offline render through the site's own chain, `artifacts/v216-review/sound/levels.json`; peak / loudest 400 ms, dBFS): room −27.5 / −34.2; snap −5.4 / −32.6 (transient); Tasting notes −13.8 / −24.8; pour −13.3 / −27.2; resolution −16.9 / −26.2; enable −22.5 / −30.3. No clipping.

Prototyped or considered and rejected: a copper glint along the crack at the snap (paints light on the photograph, breaking the subtractive-light rule, and repeats the existing seam); audio-reactive photographs or a visualiser (flicker, gimmick); hover, scroll-tick or edition-sighting sounds (game-like); a melody or music bed (competes with reading, and is where procedural synthesis stops sounding professional); remembering "on" for the next visit (unexpected playback, and blocked by autoplay policy anyway); docking on phones while off (it sat over the Tasting caption in the review captures); a fix for the Ritual → Moment hue step (at most 3 RGB units). No other visual or motion change was found that beat V2.15 without repeating a vocabulary it already uses, so V2.15's visuals are kept unchanged.

Evidence (ignored `artifacts/v216-review/`): `review/` (V2.15 journeys and Tasting states), `sound/` (24-bit WAVs and spectrograms: `journey.wav` is the whole score in 40 s; `snap`, `snap-in-room`, `taste`, `pour`, `resolve`, `room`, `welcome`), `control/` (header off and on, docked at 1440×900 and 390×844, 320 header, cue reports), `compare/header-{1440,390}-before-after.jpg`, silent recordings `rec/sound-{1440x900,390x844}.webm` (Playwright records picture only). Tools: `render-sound.mjs`, `spectro.py`, `sound-check.mjs`, `rec-sound.mjs`, `heights.mjs`.

Page height, V2.15 → V2.16: 320×700 10,157 → 10,164 and 390×844 9,974 → 9,981 (the phone header gains 7 px for the control); 768, 1440 and 1920 unchanged. No horizontal overflow.

Performance: JavaScript 294,911 → 307,858 bytes (+5.1 KB gzip); no new requests and no audio files. With sound off nothing is created and nothing runs (verified by instrumenting AudioContext across a full scroll). With sound on: one context, about 15 oscillators for the room and short-lived voices per cue; the meter reads one 512-sample analyser per frame only while on.

Accessibility: one new button with a constant name and `aria-pressed`, visible ON/OFF text and the site's focus ring; keyboard and touch tested; off by default, no autoplay, no sound from scrolling alone; a visitor can stop all sound from the header at any time and from the docked control while it plays (WCAG 1.4.2). Reduced motion keeps the meter still; cues still follow the visitor's own choices.

Verification (this laptop, Chrome channel): `pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51. Root: `pnpm build`, `pnpm verify:static` 76 files and 67 asset references, full suite (`--workers=3`) 188/188. GitHub Pages: `BASE_PATH=/kai-chocolate` build, `pnpm verify:static /kai-chocolate` 76 files and 67 asset references, full suite 188/188 (both re-run after the phone-header fix). `pnpm verify:assets` matched all seven originals and the five supplied photographs. `tests/sound.spec.ts` adds seven tests; the one changed assertion is the page's button count in `tests/smoke.spec.ts` (3 → 4, now also asserting the sound control is off). Not run: Safari, Firefox, physical phones, screen readers.

Remaining limitations: I could not listen to the sound; quality was judged from offline renders, spectrograms and levels, so the WAVs need a human ear (headphones and a laptop speaker) before this is called finished. iOS plays Web Audio silent when the ring/silent switch is on. The low fifth is felt more than heard on phone speakers. Safari and Firefox are untested. The photographs' publication rights remain unreviewed; the film's star-mould bar still differs from the canonical mould.

Is V2.16 stronger than V2.15? Visually it is V2.15 plus one control, so nothing regresses. It is stronger only if the sound passes a listening test: it adds the one dimension V2.15 lacked, in a form that can never surprise a visitor. If any cue sounds cheap, each is independent and can be removed in one line, or the control can be dropped to restore V2.15 exactly.

Commits: `7fcd8d5` (implementation), `f8d94c3` (phone header); documentation is the commit that adds this section.

Preview: `http://127.0.0.1:4216/` (`pnpm preview --host 127.0.0.1 --port 4216`).

## KAI V2.15 — The art of indulgence

Branch `feat/kai-v2-15-art-of-indulgence` starts from V2.14 at `0e9b861`; the branch, its three commits and a clean tree were verified first. V2.14 is untouched as the baseline; its build is `artifacts/v215-review/v214-build/`.

Assessment of V2.14 (wheel-scrolled journeys at 1440×900 and 390×844 and exact closing frames, `artifacts/v215-review/before/`). The experience is mature: the title-card film, signature, kinetic philosophy, the Geometry → macro → break camera, the Tasting viewfinder, Contrast and Liquid form one directed piece, and none of them was judged improvable by another effect without repeating a vocabulary already used. The remaining weaknesses were all in the last two minutes. (1) The edition read as a nine-row ledger: every value was set at the same size, so nothing led, and "Midnight Caramel" was set large in the title and again as a value. (2) The note said "as printed on the wrapper" although half the facts are read off the bar. (3) The closing KAI lockup simply rose into place; the ending used none of the product's own material language. (4) A visible horizontal line remained where the Liquid wave's cocoa met the Midnight Ritual, because the Ritual's room shade started at full strength on its top edge. Phones shared (1) and (3).

What changed (one implementation commit):

- Edition hierarchy: a small kicker names "The Midnight Caramel Edition"; each entry leads with one headline value in the display serif (Midnight Caramel, Eight sculptural panels, Golden caramel), followed by its two quieter credits. Phones: headline line plus one credit line. The note now reads "Read from the wrapper and the bar of a fictional design. *Imagined, not a tasting claim." Same nine approved facts; only the wrapper's order changed (edition first). The pieces' column ends at 94 instead of 98 so the larger headline clears the chapter index at 1024.
- Engraved to foil: the copper KAI is cut in fine parallel lines at 113° (the bar's facet engraving) and fills to solid foil as it lands, scrubbed on wide screens and played once on phones and tablets. The mask exists only while forming; at rest, without scripts and under reduced motion the lockup is V2.14's plain foil.
- The Ritual's room shade starts below its top edge, so the seam is gone.

Prototyped and rejected (`artifacts/v215-review/proto/`, `proto/engrave-angles.jpg`: accepted, vertical, coarse): vertical engraving (parallel to the stems, so the I and the K's stem vanish) and a 0.11em period (reads as a broken, striped logo). Considered and not built: overlapping the end slate onto the darkened last shot (it would cover the credits V2.14 placed there), a WebGL or canvas shader pass on the photographs (V2.8 and V2.12 already showed synthetic depth and pointer effects read as less real than the photography), and new phone-only interactions (the V2.13 eyepiece and V2.14 held shot already use the phone's vertical space; more sticky regions would start to hold the page).

Evidence (ignored `artifacts/v215-review/`): `before/` (V2.14 journeys `j1440/`, `j390/`, sheets, closing sequence `seq/`, `sizes/`, `hover/`), `after/` (`seq/`, `phone/`, `engrave/`, `sizes/` at all seven sizes, `hover/`), `compare/` (`edition-1440-before-after.jpg`, `edition-wide-after.jpg`, full-page captures of both builds at 1440×900 and 390×844), recordings `rec/closing-{1440x900,390x844}.webm` against `rec/v214-closing-*.webm` and `rec/reduced-closing-1440x900.webm`, measurements `sizes/` and `perf/`. Scripts in `tools/` (`engrave.mjs` is new; `evidence.sh` reruns everything).

Page height, V2.14 → V2.15: 320×700 10,138 → 10,157; 390×844 9,947 → 9,974; 768×1024 11,105 → 11,184 (+0.7%); 1024×768 10,693 → 10,714; 1366×768 12,079 → 12,106; 1440×900 13,335 → 13,363 (+0.2%); 1920×1080 16,094 → 16,085.

Performance (headless Chrome on this laptop, one full wheel scroll): image requests and bytes identical (1440×900 nine and 1,405,202; 390×844 nine and 454,972). Frame interval median 6.1 ms in both builds; p95 12.1 → 12.0 ms at 1440 and 6.3 ms at 390. The mask is one CSS gradient on one element, present only while the lockup forms.

Accessibility: no new targets or tab stops; the headline values keep their `dt` terms for assistive technology; the kicker still names the group "The Midnight Caramel Edition". The engraved state lowers the lockup's coverage only while it moves; at rest the lockup is solid foil (at least 4.6:1 on espresso as before). Reduced motion and no-JavaScript never engrave. 320px at 200% text failed once during this phase (the kicker's rule was a fixed flex item) and was fixed before commit.

Verification (this laptop, Chrome channel): `pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51. Root base: `pnpm build`, `pnpm verify:static` 75 files and 66 asset references, full Playwright suite (`--workers=3`) 181/181. GitHub Pages base: `pnpm build:pages`, `pnpm verify:static /kai-chocolate` 75 files and 66 asset references, full suite with `BASE_PATH=/kai-chocolate` 181/181. After the last CSS fix (the pieces' column) the affected specs (flagship, indulgence, art-direction, smoke: 45 tests) passed again at both bases and static output was re-verified. `pnpm verify:assets` matched all seven originals and the five supplied photographs. `tests/indulgence.spec.ts` adds five tests; the only changed assertion is the wrapper's fact order in `tests/flagship.spec.ts`. Not run: physical phones, Safari, Firefox, screen readers (Phase 4).

Remaining limitations: the engraving is most visible during the approach and is gone at rest by design, so a visitor who jumps to the end sees V2.14's lockup; the Contrast → Liquid cut stays a hard cut by choice; sound stays deferred; the supplied photographs' publication rights are unreviewed; the film's star-mould bar differs from the canonical mould.

Is V2.15 materially stronger than V2.14? Moderately, and only in the ending: the credits now read as an editorial composition with a clear lead, the signature finally uses KAI's own material (engraving becoming foil), and the last visible seam is gone. The rest of the site is unchanged because it was already the stronger design. Further creative iteration on this codebase has reached diminishing returns: the next real gains need new inputs (licensed sound, a photograph matching the film's mould, real-device review), not another effects pass.

Commits: implementation `38de507b721bd43142b71cd992f2a26f4a33c5af`; documentation is the commit that adds this section.

Preview: `http://127.0.0.1:4215/` (`pnpm preview --host 127.0.0.1 --port 4215`).

## KAI V2.14 — Flagship luxury experience

Branch `feat/kai-v2-14-flagship-luxury-experience` starts from V2.13 at `99e8648` (implementation `0b70990`); the branch, both commits and a clean tree were verified first. V2.13 is untouched as the baseline; its build is `artifacts/v213-review/v213-build/`.

Assessment of V2.13 (wheel-scrolled journeys and exact scroll frames at 1440×900 and 390×844, closing frames at every size; `artifacts/v214-review/before/`). First impression, identity and the first half are agency grade: the title-card film, the signature package, the kinetic philosophy and the Geometry → macro → break camera are one directed piece, and the Tasting viewfinder is a real instrument. The second half is where the experience became ordinary. Product understanding stopped at sensory notes: the visitor never learned what the product is (edition, format, construction) in one place, and "See the complete bar" led to a photograph with no information. Liquid met the Midnight Ritual on a hard horizontal edge, a visible seam between espresso and cocoa. The Ritual ended in about 300px of empty cocoa before the closing folio. The ending was three stacked parts (photograph, then line, then KAI), and its dusk began while the photograph was still being looked at. Tasting → Contrast and Contrast → Liquid already hand over in darkness and were judged sound. On phones the journey is well paced but the ending repeats the same shape, and nothing there is designed for a phone in particular.

What changed:

- The Midnight Caramel Edition, the closing shot's credits (`.edition` in `FinalReveal.svelte`, no new section). Three entries, The wrapper (KAI Chocolate, Midnight Caramel, 70 g as printed), The bar (eight sculptural panels, one KAI emboss, dark chocolate) and Inside (golden caramel, roasted almonds, and "Depth, softness, texture*"), under the title "The Midnight Caramel Edition" and the note "As printed on the wrapper of a fictional design. *Imagined, not a tasting claim." On wide screens each entry's left edge stands under its object's centre in the photograph (37%, 56%, 78%), with a copper register mark rising into the photograph's dark foot. Pointing at an entry (fine pointers only) dims the room around its object and climbs a copper hairline to it; nothing is drawn at rest and every fact is always printed.
- Phones: the credits are one serif line each, terms kept for assistive technology. On tall phones (the V2.13 eyepiece condition) the shot holds at the top of the screen with CSS sticky while the credits pass beneath it, and, exactly while it is held, the camera slides within the 1.3:1 crop to the wrapper, the bar and the broken pieces (push at most 1.14x the frame, about 1.1x the source on a 3x phone) and returns to the whole before the line. It starts and ends on the resting frame and is absent under reduced motion. The V2.13 Tasting eyepiece is unchanged.
- The ending as one composition: photograph, then its credits, then the dusk, then "Crafted for the Moment." and the copper KAI. The dusk now begins when the shot's foot passes 52% of the screen, so the product is fully lit while its credits are read. No logo was added.
- Liquid → Midnight Ritual: the wave's foot fades into cocoa (desktop and phones). The last occasion is 30svh on wide screens (was 42svh).

Prototyped and rejected (`artifacts/v214-review/proto/`): a facet (diamond) aperture opening Liquid in place of the ellipse (`proto/liquid-aperture.jpg`, `protoA-build`, top row prototype, bottom row V2.13): most of it plays below the fold, and where seen its straight edges cut across the wave and repeat the Geometry cut one chapter later. Considered and not built: a specification card grid and leader lines drawn on the photograph at rest (both put a diagram over the final product shot). An early phone ledger with a term column was replaced by single serif lines (`proto/edition-phone.jpg` against `proto/edition-phone-b.jpg`): it added 640px instead of about 490px and read as a table.

Evidence (ignored `artifacts/v214-review/`): V2.13 journeys and boundary frames in `before/` (`sheet-1440.jpg`, `sheet-390.jpg`, `seam-liquid-ritual.jpg`, `seam-ritual-reveal.jpg`, `before/phone/`); V2.14 in `after/` (`seq/` exact frames of Liquid → Ritual and Ritual → Reveal, `hover/` the sighting at 1024×768, 1440×900 and 1920×1080, `phone/` the held shot at 390×844 and 320×700, `sizes/` the closing at all seven sizes, `j1440/` and `j390/` journeys); full-page captures `compare/v213-full-*.jpg` and `compare/v214-full-*.jpg`; recordings `rec/closing-{1440x900,390x844}.webm` with `rec/v213-closing-{1440x900,390x844}.webm`, `rec/journey-{1440x900,390x844}.webm` and `rec/reduced-closing-1440x900.webm`, with frame sheets `compare/rec-*.jpg`; measurements `sizes/` and `perf/`. Scripts are in `tools/` (`edition.mjs` is new; `evidence.sh` reruns everything).

Page height, V2.13 → V2.14: 320×700 9,620 → 10,138 (+5.4%); 390×844 9,454 → 9,947 (+5.2%); 768×1024 10,639 → 11,105 (+4.4%); 1024×768 10,523 → 10,693 (+1.6%); 1366×768 11,880 → 12,079 (+1.7%); 1440×900 13,146 → 13,335 (+1.4%); 1920×1080 15,882 → 16,094 (+1.3%). The added length is the credits; the shorter Ritual tail pays for part of it on wide screens. No horizontal overflow at any size, also at 200% text.

Performance (headless Chrome on this laptop, one full wheel scroll): 1440×900 nine image requests and 1,405,202 bytes in both builds; 390×844 nine and 454,972 bytes in both; no new request. Frame intervals median 6.1 ms and p95 6.2 ms in both builds at both sizes.

Accessibility: the credits are a labelled group of description lists, readable without JavaScript, motion or a pointer; the section's heading is still "Crafted for the Moment.". The sighting and hairline are `aria-hidden`, render only for fine pointers and add no target or tab stop. The held phone shot keeps native touch scrolling. Reduced motion removes the camera, the entrances and the dusk; the transitions on the sighting are removed too.

Verification (this laptop, Chrome channel): `pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51. Root base: `pnpm build` succeeded, `pnpm verify:static` verified 75 files and 66 asset references, and the full Playwright suite (`--workers=3`) passed 176/176. GitHub Pages base: `pnpm build:pages` succeeded, `pnpm verify:static /kai-chocolate` verified 75 files and 66 asset references, and the full suite with `BASE_PATH=/kai-chocolate` passed 176/176. `pnpm verify:assets` matched all seven originals and the five supplied photographs. `tests/flagship.spec.ts` adds eight tests (approved facts only and the imagined mark, credits beneath their objects at 1024, 1440 and 1920, the pointer sighting, none on touch, phone lines with hidden terms at 320 and 390, the held shot and its camera, reduced motion, and the cocoa foot). No existing assertion was changed. Not run: physical phones, Safari, Firefox, screen readers (Phase 4).

Remaining limitations: the phone camera only slides within the existing crop, so it frames rather than magnifies; short phones (375×667) keep the credits below the shot without a hold; the Tasting → Contrast and Contrast → Liquid boundaries are unchanged by choice; sound stays deferred; the five supplied photographs' publication rights are unreviewed; the film's star-mould bar differs from the canonical mould.

Is V2.14 stronger than V2.13? Yes, materially in the ending and in product understanding: the visitor now leaves knowing exactly what the product is, read off the photograph itself, and the last two chapters flow without a seam. The first half is deliberately V2.13.

Commits: chapter choreography `dcecf2e83847b515388edd3c50f7e9b0ca2f576e`; product presentation and tests `d532b9d17713a0f4ee4d0ab84d3e31fa8836f9ad`; documentation is the commit that adds this section. There is no separate mobile commit: the phone composition is part of the edition.

Preview: `http://127.0.0.1:4214/` (`pnpm preview --host 127.0.0.1 --port 4214`).

## KAI V2.13 — The multisensory luxury experience

Branch `feat/kai-v2-13-multisensory-experience` starts from V2.12 at `e016ea1`; the branch, HEAD and a clean tree were verified first. V2.12 is untouched as the baseline and its build is kept in `artifacts/v213-review/v212-build/`.

Assessment of V2.12 (wheel-scrolled journeys at 1440×900 and 390×844, the Tasting Ritual frame by frame after each selection at four sizes, and the closing passage at exact scroll positions; `artifacts/v213-review/before/`). The campaign is already strong where it is cinematic: the film, the Geometry → macro → break camera, the contrast pan and the closing dusk. What still separated it from an exceptional agency site was the one place the visitor acts on the product. The Tasting Ritual read as a photograph beside a list: the reticle was small and carried a numbered tag like a hotspot, and the camera inside the piece moved without any optical event, so the inspection felt like switching slides. On phones narrower than about 360px the third control sits a screen below the photograph, so the visitor chooses a detail without seeing it happen. The closing (Ritual → Reveal → end slate → footer) has no dark gap and hands the photograph's dusk directly to the line and the copper KAI; I judged it already strong. Sound: no licensed audio exists locally. The motion language (`.kai-line`, `.kai-arrow`, the folio's facet) is consistent; adding to it would have been decoration.

What changed:

- The Tasting plate is a viewfinder. Approaching a control (hover or focus) sights its detail on the broken bar: two copper hairlines cross at the detail's mark, stopping short of it, with brighter index ticks at the frame and the plate's corners set in from its edges, at 0.6. Choosing the detail goes inside the piece through the V2.11 diamond aperture; the finder is fully drawn, its corners close in and the hairlines travel with the camera to the reticle. The reticle's numbered tag is gone; the caption's folio carries the number.
- A rack focus: each new detail brings the interior photograph into focus as the camera arrives (blur 7px to none over 640ms), once per selection, always ending on the unfiltered photograph; absent under reduced motion.
- Phones, the eyepiece: on tall phones (`max-width: 40rem`, aspect ratio at most 1:2) the photograph and caption stay at the top of the screen with CSS sticky while the three controls pass beneath them, and let go with the list (about one screen). Nothing is held or scrolled for the reader; keyboard focus has a scroll margin so it never lands beneath the plate. Short phones (375×667), landscape, tablets and desktop keep the V2.12 flow.

Sound (designed, deferred). The only audio file in the project folder is `Refined Moments.mp3` (469,719 bytes, SHA-256 `EFDDD8D2…2FC16`, unchanged): a Suno free-plan output with no licence document, recorded since Phase 0 as private and excluded. It is not suitable; nothing was downloaded, generated or purchased, and no audio element, control or dependency was added. The control concept is in DESIGN_SYSTEM.md: a text "Sound" toggle after the header navigation, off by default, `aria-pressed`, a quiet atmosphere bed and one recorded snap on an explicit Tasting selection only, never on scroll, the film always muted. It needs licensed recordings approved by the user.

Prototyped and rejected (`artifacts/v213-review/proto/`): (A) a focus plane, a masked backdrop blur away from the detail (`proto/focusplane-off-vs-on.jpg`); it softened the almonds and caramel the visitor came to see and read as a low-quality photograph. (B) a copper peak seal beneath the end slate (`proto/rejected-peak-seal-1440.jpg`); it repeated the Midnight Ritual's horizon two screens earlier, sat off the lockup's axis and competed with KAI, so the V2.12 ending is kept. The intermediate builds `protoA-build` (finder, rack focus and focus plane), `protoB-build` (without the plane and tag), `protoC-build` (sighting added) and `protoD-build` (eyepiece) are kept beside the final build.

Evidence (ignored `artifacts/v213-review/`): before and after Tasting states at 1440×900, `compare/tasting-{rest,near0,0-900,1-900,2-900,2-090}-1440.jpg` (V2.12 above, V2.13 below); phones `compare/tasting-390-v212-vs-v213.jpg` and the 320×700 eyepiece `proto/eyepiece-320-390.jpg`; every frame in `before/inspect/` and `after/inspect/` (0, 90, 200, 360 and 900ms after each press, and Escape) at 1440×900, 1024×768, 390×844 and 320×700, with reduced motion in `reduced/inspect/`; recordings `rec/tasting-{1440x900,390x844}.webm` with `rec/v212-tasting-{1440x900,390x844}.webm`, `rec/ritual-to-reveal-1440x900.webm`, `rec/journey-{1440x900,390x844}.webm` and `rec/reduced-journey-1440x900.webm`, with frame sheets `compare/tasting-rec-*.jpg` and `compare/journey-rec-v213-390.jpg`; journeys `before/j1440-sheet.jpg`, `before/j390-sheet.jpg` and `after/`; the V2.12 closing `before/close-v212.jpg`; full-page captures `compare/v212-full-*.jpg` and `compare/v213-full-*.jpg`. Scripts are in `tools/` (`inspect.mjs`, `proto-seal.mjs` and `vidtail.py` are new).

Page height: unchanged at every size (1440×900 13,146px, 1920×1080 15,882, 1366×768 11,880, 1024×768 10,523, 768×1024 10,639, 390×844 9,454, 320×700 9,620). No horizontal overflow.

Performance (headless Chrome on this laptop, one full wheel scroll): 1440×900 nine image requests and 1,405,202 bytes in both builds; 390×844 nine and 454,972 bytes in both; no new request (the finder is CSS gradients, the focus pull a filter on the existing image). Frame intervals median 6.1 ms and p95 6.3 ms in both builds at both sizes. Built JS 291,394 bytes against 290,879; CSS 71,115 against 68,545; HTML 31,015 in both.

Accessibility: the finder is decorative (`aria-hidden`) and adds no target; controls, announcements, arrow keys and Escape are unchanged; the eyepiece keeps native touch scrolling and adds a focus scroll margin. Reduced motion removes the glide, the corners' close and the rack focus. Without JavaScript the plate is the plain photograph (the finder renders only once enhanced).

Verification (this laptop, Chrome channel): `pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51. Root base: `pnpm build` succeeded, `pnpm verify:static` verified 75 files and 66 asset references, and the full Playwright suite (`--workers=3`) passed 168/168. GitHub Pages base: `pnpm build:pages` succeeded, `pnpm verify:static /kai-chocolate` verified 75 files and 66 asset references, and the full suite with `BASE_PATH=/kai-chocolate` passed 168/168. `pnpm verify:assets` matched all seven originals and the five supplied photographs. `tests/multisensory.spec.ts` adds five tests (sighting and crossing, a single focus pull that ends unfiltered, nothing over the full-screen cut, the phone eyepiece at 320×700, and the flow kept at 375×667, 768×1024 and 1440×900). No existing assertion was changed. During development, one focused run at three workers had two load-timing failures in `tests/immersive.spec.ts` that passed on rerun and in both full suites (the known parallelism flake). Not run: physical phones, Safari, Firefox, screen readers.

Remaining limitations: sound needs licensed recordings; the interior photograph is 1672 pixels, so the inspection still frames rather than magnifies; the eyepiece is absent on short phones such as 375×667, where the third control still sits below the photograph; the five supplied photographs' publication rights are unreviewed; the film's star-mould bar differs from the canonical mould.

Is V2.13 stronger than V2.12? Yes, in the one place that matters most and nowhere else: the product examination now behaves like an optical instrument on desktop and works on tall phones. Everything else is deliberately V2.12.

Commits: optical exploration and tests `0b709900554dc029d6c7a1e5ea47543879cf8a51`; documentation is the commit that adds this section.

Preview: `http://127.0.0.1:4213/` (`pnpm preview --host 127.0.0.1 --port 4213`).

## KAI V2.12 — Immersive interaction and cinematic finishing

Branch `feat/kai-v2-12-immersive-interaction` starts from V2.11 at `b802f77685825379772fb8fd409395e421e17a03`; the branch, HEAD and a clean tree were verified first. V2.11 is untouched as the baseline and its build is kept in `artifacts/v212-review/v211-build/`.

Assessment of V2.11 (frame by frame at exact scroll positions with `tools/seq.mjs`, plus the V2.11 review evidence). As a creative director: the signature sequence was strong until the snap, then lost its nerve; about 0.4 of a screen of the break's rise was an empty dark frame with the photograph sliding down, and the heading only appeared once the photograph had landed. As a motion designer: the survey lamp (0.7) muddied the bar's own key light; the macro arrived as a hard-edged card; the halves showed the rectangles of their boxes as they parted; the room's veil (0.94) left a two-tone dark band against the break's espresso. As a customer: the detail notes were set across the copper leaders that pointed at them, and the closing shot simply scrolled away. As a recruiter: the chapter index read as boxes over the photographs and lost contrast on the cream Geometry spread. As a first-time phone visitor: the phone journey was sound; V2.12 does not change phone layout or length.

What changed:

- Geometry → macro → break: a lighter survey lamp (0.5) and detail lamp (0.55); the veil goes to full espresso; the macro's edge is feathered during the approach; the detail notes stand at the feet of their leaders in two columns. The snap parts the caramel half 1.5 times as far, so the caramel is found first, and each half falls into shadow along its direction of travel instead of showing its box. The broken bar now holds the whole screen (1.06x to 1.03x) until 0.74 of the chapter's rise, then a tilt-then-pull-back settle lands it in its plate by 0.985; the chapter heading, mark and description ride directly above the photograph's top edge, so the passage never shows an empty dark frame.
- Chapter index: an editorial folio. Ticks at the right edge; the current chapter's tick ends in a facet with its number at the edge, arriving from the direction of travel; cocoa and espresso over cream, copper and cream over dark chapters; on hover or focus an espresso panel is ruled in with every name and number. No box over the photographs at rest.
- Tasting Ritual: hovering or focusing a control rings its mark on the photograph before anything is chosen; ArrowUp and ArrowDown move between the three controls and wrap; Escape returns to the whole break with focus kept. The three elements, announcements and the fictional qualification are unchanged.
- One microinteraction language: links draw a copper line (V2.11 `.kai-line`), and arrows travel their own direction (`.kai-arrow`): Discover the details ↓, See the complete bar ↘ along the facet diagonal, Back to top ↑ (accessible name still "Back to top").
- Closing: as the final shot leaves for the end slate, the room darkens around the product (a scrubbed radial dusk that only takes light away); fully lit while centred; absent under reduced motion.

Prototyped and rejected (`artifacts/v212-review/proto/`, `proto/depth-signature.jpg`, `proto/depth-reveal.jpg`): (A) a pointer lamp that takes light away around the pointer; it darkened the wrapper whenever the pointer moved off it and made the photography depend on the mouse. (B) a perspective tilt of up to 2.5° towards the pointer; it read as a floating card with trapezoid edges, the plastic look the brief excludes. (C) layered parallax of the photograph against its frame; on a flat photograph it was barely perceptible and added nothing. Depth is instead carried by the scroll camera (1.06x → 1.03x → 1x, and the halves falling into shadow). Also rejected during development (`seq/v212a` to `v212h`): an earlier or a later settle on its own (both still left empty frames), and a heading that waited for the photograph to land.

Evidence (ignored `artifacts/v212-review/`): `compare/settle-v211-v212.jpg` (the break's rise, V2.11 above and V2.12 below, at identical scroll positions); the full 30-frame sequences `seq/v211-sheet.jpg` and `seq/v212-sheet.jpg`; the closing `seq/close211-sheet.jpg` and `seq/close212-sheet.jpg`; the chapter index on dark and cream, collapsed and open, `index-compare.jpg`; full-page captures `compare/v211-full-*.jpg` and `compare/v212-full-*.jpg`; journeys at 320×700, 768×1024, 1024×768, 1366×768 and 1920×1080 in `sizes/`; reduced motion in `reduced/`; recordings in `rec/`: `geometry-macro-break-1440x900.webm` with `v211-geometry-macro-break-1440x900.webm`, `tasting-{1440x900,390x844}.webm`, `ritual-to-reveal-1440x900.webm` with `v211-ritual-to-reveal-1440x900.webm`, `ritual-to-reveal-390x844.webm`, `journey-{1440x900,390x844}.webm` and `reduced-journey-1440x900.webm`. Scripts are in `tools/`.

Page height (V2.11 → V2.12): 1440×900 13,185 → 13,146px; 1920×1080 15,910 → 15,882; 1366×768 11,887 → 11,880; 1024×768 10,524 → 10,523; 768×1024, 390×844 and 320×700 unchanged (10,639, 9,454 and 9,620). Scroll distance did not grow (the Geometry section is 39px shorter at 1440 because the notes are now positioned rather than stacked). No horizontal overflow at any size.

Performance (headless Chrome on this laptop, one full wheel scroll): 1440×900 nine image requests and 1,405,202 bytes in both builds; 390×844 nine requests and 454,972 bytes in both. No URL was requested twice. Frame intervals at 1440×900: median 6.1 ms and p95 6.3 ms in both, one frame over 33 ms in both. Built JS 290,879 bytes (106,013 gzipped) against 287,890 (104,920); CSS 68,545 against 65,417; HTML 31,015 against 30,521. The shade, feather, lift and dusk are composited properties on existing layers; no layout shift is introduced.

Accessibility: the chapter index keeps real link names, `aria-current="location"`, decorative numbers and 44×32px targets; its collapsed number is espresso on cream and cream on espresso, both above 7:1. The tasting controls gain arrow-key movement and Escape, with focus never lost; the near-mark ring is decorative. Arrows are `aria-hidden`. Reduced motion removes every new transition and the dusk; holds remain desktop-only CSS sticky with nothing interactive inside.

Verification (this laptop, Chrome channel): `pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51. Root base: `pnpm build` succeeded, `pnpm verify:static` verified 75 files and 66 asset references, and the full Playwright suite (`--workers=3`) passed 163/163. GitHub Pages base: `pnpm build:pages` succeeded, `pnpm verify:static /kai-chocolate` verified 75 files and 66 asset references, and the full suite with `BASE_PATH=/kai-chocolate` passed 163/163. `pnpm verify:assets` matched all seven originals and the five supplied photographs. One existing assertion changed: the break's settling check in `tests/break-sequence.spec.ts` now samples at 0.12 of a screen instead of 0.5, because the photograph is held as the whole screen through the earlier moment by design; it still asserts that nothing is under or across the photograph. `tests/immersive.spec.ts` adds eight tests (no empty frame through the settle at 1024, 1440 and 1920; notes at their leaders' feet; the folio's tone, position and opening; the tasting instrument; arrow directions; the closing dusk). One run had a flaky arrow test under load (a hover intercepted while the page scrolled); the test now hovers before scrolling and scrolls instantly, and it passed in three consecutive runs and in both full suites. Not run: physical phones and tablets, Safari, Firefox, screen readers, 200% zoom by hand; the new tests were not run against V2.11.

Remaining limitations: the 1672-pixel sources still limit any closer push; the five supplied photographs' provenance and publication rights are unreviewed; the film's star-mould bar differs from the canonical mould; the folio samples its tone at one point, so on a frame split between cream and a photograph it follows the surface at its middle.

Commits: motion and tests `309248513f96c19485c90c8378cee30f4b8f8160`, experience and tests `990b7ba7ec49997b87dbd67dc5100a766a809d68`; documentation is the commit that adds this section.

Preview: `http://127.0.0.1:4212/` (`pnpm preview --host 127.0.0.1 --port 4212`).

## KAI V2.11 — Cinematic mastering and signature interactions

Branch `feat/kai-v2-11-cinematic-mastering` starts from V2.10 at `2c4ab55cd28d3c6b3e2d7a9f4a0f854da497bc82`; the branch, HEAD and a clean tree were verified first. V2.10 is untouched as the baseline and its build is kept in `artifacts/v211-review/v210-build/`. Commits are listed at the end of this section.

Review of V2.10 (wheel-scrolled at 1440×900 and 390×844, with checks at 1024×768 and 1920×1080; `artifacts/v211-review/before/`): (1) during the held cut the heading "The perfect break" was seen beneath and across the full-screen stage, a live rendering fault and not a capture artefact; (2) the diagonal wipe cut "Before the break." in half; (3) the contrast hold was 240vh with a lamp at 0.82, so several frames were nearly black and others repeated; (4) the philosophy hold repeated near-identical frames; (5) the Ritual → Reveal handover showed a large black frame with "01:00 The moment"; (6) phones saw the Three Elements photograph four times; (7) the desktop page was 17.9 screens long; (8) the timecodes 00:12–01:00 implied a one-minute playback clock.

What changed:

- Geometry → macro → break (hold 110vh, was 170vh): the room darkens as light going down, with no curtain edge; the survey, notes and the approach into KAI-IMG-07 keep V2.10's matched framing (the bar never past 1.9×); the macro then covers the screen while a light runs along the engraving and two leaders are drawn. The snap: a copper crack along a facet groove at 43°, the slope of the caramel seam in KAI-IMG-06, left of the emboss so the letters stay whole; the halves part along the normal, each leaning 3.2° away, slowly at first so the caramel is found in a narrow gap; the break shows only where neither half lies (an even-odd clip of the screen), arrives at 1.06× and settles to 1× as the gap opens; the two edges of the gap are drawn in copper and fade as they leave. The parting runs into the chapter's first rise, then the stage settles into its plate, and the heading, side notes and caption come up only as the settling photograph clears each one, so nothing is ever under or across it.
- Art of Contrast (hold 100vh, was 240vh): one continuous camera with a dwell at each element, a softer travelling key light (0.7, a 14vmax window and 30vmax feather), words that enter from the far side and leave with the travel, and a return to the whole for "Firm against fluid. Smooth against crisp." / "Together, in one bite." Phones: one 4:3 frame of the whole photograph pans from shell to almonds as it crosses the screen, with a copper ruler naming all three; the three `h3` elements follow.
- Tasting Ritual: a diamond (facet) aperture that answers at once and settles in about 0.6 s, an optical reticle of four copper corners and a fine cross, and captions ruled in from the direction of travel. The three elements, buttons, touch, keyboard, announcements and the fictional qualification are unchanged.
- Chapter numbers 01–05 replace the timecodes; the intertitles carry none; each rule is drawn once. A chapter index (`ChapterIndex.svelte`) of copper ticks sits at the right edge on screens of at least 1024×640, waits beyond the edge while the film is on screen (keyboard focus still shows it), names the current chapter with `aria-current="location"` and is plain fragment navigation. It needs scripts to know the reader's place; without them it is not shown and the header and footer navigation serve. Links in the header, footer and index draw a 1px copper line in from the left on hover or focus and let it leave to the right.
- Pacing: philosophy hold 50vh (was 110vh), ritual occasion rows 42svh (was 62svh), reveal top padding trimmed. The Midnight Ritual's night now falls to a warm ember (`rgb(68 37 23)`) that the closing shot opens on.

Considered and rejected: the V2.10 diagonal wipe, kept as the comparison (it reads as a slide transition and cut the closing line; `rec/v210-geometry-macro-break-1440x900.webm`); a first snap in which the gap opened in about one frame followed by a long still of the whole break (the parting is now the held moment); clipping the stage to the gap polygon (it left dark slivers at the corners as the halves moved; replaced by the even-odd complement of the two halves); one settle variable for all of the chapter's words (the side notes still overlapped; each group now has its own clearance); an earlier settle (it pushed the stage off screen, leaving empty dark frames); a centre-out curtain for the room's darkening (it showed hard cream panels mid-frame); an "Experience again" control (it would duplicate "Back to top" or change film playback, so it was not added).

Defect found and fixed during verification: after the snap, the expanded macro frame widened the page by 80px at 1440 (scrollWidth 1520) for the rest of the page; the held Geometry now clips horizontal overflow and the second half is removed once the snap completes.

Evidence (ignored `artifacts/v211-review/`): before and after wheel-scrolled journeys `before/j1440-*.jpg`, `before/j390.jpg`, `after/j1440-a.jpg`, `after/j1440-b.jpg`, `after/j390.jpg`; the Geometry → macro → break sequence frame by frame in `compare/geo-macro-break-1440.jpg`; full-page captures `compare/v210-full-*.jpg` and `compare/v211-full-*.jpg` (held passages show as empty runway in a full-page capture); journeys at 320×700, 768×1024, 1024×768, 1366×768 and 1920×1080 in `sizes/` with sheets; reduced motion in `reduced/` (`r1440.jpg`, `r390.jpg`); recordings in `rec/`: `geometry-macro-break-1440x900.webm` with `v210-geometry-macro-break-1440x900.webm`, `three-elements-{1440x900,390x844}.webm`, `tasting-{1440x900,390x844}.webm`, `ritual-to-reveal-{1440x900,390x844}.webm`, `journey-{1440x900,390x844}.webm` and `reduced-journey-1440x900.webm`. Development frames are in `dev/`, scripts in `tools/`.

Page height (V2.10 → V2.11): 1440×900 16,144 → 13,185px (−18.3%, 14.7 screens); 1920×1080 19,454 → 15,910 (−18.2%); 1366×768 14,419 → 11,887 (−17.6%); 1024×768 13,038 → 10,524 (−19.3%); 768×1024 10,680 → 10,639; 390×844 10,878 → 9,454 (−13.1%); 320×700 10,803 → 9,620 (−11.0%). The 20–25% target was approached but not forced: the remaining length is the chapters' own content and the two shortened holds.

Performance (headless Chrome on this laptop, one full wheel scroll): 1440×900 nine image requests and 1,405,202 bytes in both builds; 390×844 nine requests and 454,972 bytes (V2.10: 503,024). No URL was requested twice and no photograph at two widths. Frame intervals at 1440×900: median 6.1 ms in both, p95 12.0 ms (V2.10: 11.9), four frames over 33 ms in both; at 390×844 median 6.1, p95 6.3 and one frame over 33 ms in both. Built JS 287,890 bytes (104,747 gzipped) against 281,724 (102,468); CSS 65,417 against 58,693; HTML 30,523 against 29,140. No layout shift is introduced: the index is fixed, the link line is a background, and every hold is native scroll.

Accessibility: one new landmark, `nav` "Chapters", after `main`, with real link names, decorative numbers (`aria-hidden`), `aria-current`, a visible focus ring and 44×32px targets; it never covers the film's controls (hidden and inert to the pointer while the film is on screen). Holds remain CSS sticky with nothing interactive inside, desktop-only and absent under reduced motion. The 200% text, reduced-motion, no-JavaScript and fragment tests pass.

Verification (this laptop, Chrome channel): `pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51. Root base: `pnpm build` succeeded, `pnpm verify:static` verified 75 files and 66 asset references, and the full Playwright suite (`--workers=3`) passed 155/155. GitHub Pages base: `pnpm build:pages` succeeded, `pnpm verify:static /kai-chocolate` verified 75 files and 66 asset references, and the full suite with `BASE_PATH=/kai-chocolate` passed 155/155. `pnpm verify:assets` matched all seven originals and the five supplied photographs. The first full run after implementation had 38 failures, all reviewed: assertions on V2.10 timings, timecodes, the diagonal wipe, the break lamp, image counts, the reveal background and the cinema-only sensory stagger were rewritten to assert the V2.11 behaviour (the stagger tests now run on a short screen, and a new test checks that the notes have no second entrance in the held sequence); the overflow failures were the real defect above, fixed in the code. `tests/mastering.spec.ts` adds eight tests (index, keyboard, absence on phones and without scripts, link line, tasting direction, phone pan, page length). Asset references fell from 76 to 66 because the three phone crops of KAI-IMG-10 were removed. Not run: physical phones and tablets, Safari, Firefox, screen readers, 200% zoom by hand.

Remaining limitations: the 1672-pixel sources still limit any closer push; the five supplied photographs' provenance and publication rights are unreviewed; the film's star-mould bar differs from the canonical mould; the chapter index overlays the right edge of full-screen photographs while they are on screen.

Commits: motion and tests `febaf01dd6fc8db3d0973acb3f9b43c02023daab`, experience and tests `3851e904d78009ff9d56aaa61b915e133bc81ef3`, documentation `c8ab0d29c701a1e81d53370d03518664b35fcbd0`.

Preview: `http://127.0.0.1:4211/` (`pnpm preview --host 127.0.0.1 --port 4211`), verified with a 200 response carrying the chapter index and the five chapter numbers.

## KAI V2.10 — Cinematic sensory experience

Branch `feat/kai-v2-10-cinematic-sensory-experience` starts from V2.9 at `56832ae37424c78a4e93032edc854c90776f6275`; branch, HEAD and a clean tree were verified first. V2.9 is untouched as the comparison baseline and its build is kept in `artifacts/v210-review/v29-build/`. Commits are listed at the end of this section.

Assets: the user supplied five photographs with the brief (KAI-IMG-06 Signature Break, 07 Surface Macro, 08 Caramel Interior, 09 Midnight Ritual, 10 Three Elements). They were copied byte-for-byte to the project root, inspected and hashed (ASSET_INVENTORY.md), and published only as 20 WebP derivatives (480, 800, 1200 and 1672 px). Nothing was generated, retouched or uploaded. Each source is 1672 × 941, so no camera move enlarges a photograph past about 1.22× on screen; where the story goes closer it changes photograph. Publication rights stay pending.

V2.9 weaknesses this phase answers: the closest view of the bar was a light on the whole-bar photograph, not a closer look; the cut went from the canonical bar to a star-mould break; the Tasting Ritual inspected a crop of the same break; "Three elements. One experience." was a line inside the Tasting list rather than an idea with its own picture; the Midnight Ritual was type only.

Creative direction, "Sculpture to Sensation, in photographs": every chapter after the film moves closer to the product and then back out to people. (1) Geometry: in one native-scroll hold (runway 170vh, was 80vh) the V2.9 light surveys the whole bar; then the camera moves towards the emboss and, as the bar reaches 1.9×, the surface macro opens around the same point through a soft mask, matched in size and position, and settles to its own scale; a second light runs along the engraving, and two copper leaders and notes replace the copy. (2) The cut: the canonical break (KAI-IMG-06) arrives on the facet diagonal behind the copper seam, dark at first, and a band of light opens across the caramel. (3) The Tasting Ritual inspects KAI-IMG-06 and opens a circular lens of the interior photograph at the selected element. (4) The art of contrast (new, `#contrast`): on wide screens the Three Elements photograph holds full-bleed for 240vh while the camera visits the shell, the caramel and the almonds under one lamp, each with its word (Dark, Golden, Roasted), then pulls back to the whole for "Firm against fluid, smooth against crisp. Together, in one bite." Phones give each element its own 4:5 frame of the same download. (5) The Midnight Ritual is set beside its photograph; on wide screens the photograph is sticky and the lamp's three framings become three camera positions on the table before the room falls dark into the close. The film, its playback, the hero and the five timecodes are unchanged; the new chapter carries no timecode; the footer links it.

Considered and rejected: a hard-edged circular iris for the macro handoff (it read as a collage; replaced by a soft radial mask); enlarging the whole-bar photograph to reach the engraving (the macro is a real closer photograph, so the bar stops at 1.9×); the first contrast layout, with the title and the harmony words set over the products (they hid the chocolate; now smaller, vh-capped and over a floor of shadow); two first ritual framings that were too alike (re-aimed at the wrapper, the broken pieces and the whole table); keeping "Three elements. One experience." inside the Tasting list (it now opens its own chapter, so it is not said twice); any WebGL or shader treatment (the photographs carry the depth, and V2.8 showed procedural rendering reads as graphics).

Evidence (ignored `artifacts/v210-review/`): full-page comparisons `compare/v29-full-*.jpg`, `compare/v210-full-*.jpg` and side-by-side sheets `compare/side-by-side-1440x900.jpg`, `compare/side-by-side-390x844.jpg` (held passages appear as empty runway in a full-page capture); V2.10 at 320×700, 768×1024, 1024×768, 1366×768 and 1920×1080 in `sizes/`; reduced motion in `reduced/` (sheet `reduced-sheet.jpg`); wheel-scrolled recordings in `rec/`: `geometry-to-macro-1440x900.webm`, `geometry-to-break-1440x900.webm` (with `v29-geometry-to-break-1440x900.webm`), `tasting-1440x900.webm`, `tasting-390x844.webm`, `three-elements-1440x900.webm`, `three-elements-390x844.webm`, `midnight-ritual-1440x900.webm`, `midnight-ritual-390x844.webm`, and full journeys `journey-*.webm` with `v29-journey-*.webm`. Development frames are in `dev/`. Scripts are in `tools/`.

Performance (headless Chrome on this laptop, one full wheel scroll each): at 1440×900, nine image requests and 1,405,202 bytes (V2.9: six and 911,572); at 390×844, nine and 503,024 bytes (V2.9: six and 280,732). No URL was requested twice and no photograph was fetched at two widths; the contrast chapter's four frames share one source. Frame intervals: median 6.1 ms in both builds; p95 12.0 ms (V2.10) and 12.1 ms (V2.9) at 1440×900, 6.3 ms in both on phones; frames over 33 ms: 2 vs 3 (desktop) and 1 vs 2 (phone). Every scrubbed timeline is position-locked to native scroll and idle when not scrolled. The page is longer: 16,144 px against 10,997 px at 1440×900 (Geometry hold +90vh, the contrast hold, the ritual's photograph and occasion rows), and 10,878 px against 7,011 px on phones.

Accessibility: no new control; the Tasting buttons, announcements and fictional qualification are unchanged and the interior lens is `aria-hidden` and decorative. Holds are CSS sticky with nothing interactive, native scroll throughout, desktop-only, absent under reduced motion. The phone element frames and the harmony words are decorative and hidden from assistive technology; the element words are real `h3` headings. Reduced motion and no JavaScript show every chapter in its resting layout, including the macro as Geometry's second plate.

Verification (all on this laptop, Chrome channel): `pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51. Root base: `pnpm build` succeeded, `pnpm verify:static` verified 75 files and 76 asset references, and the full Playwright suite (`--workers=3`) passed 147/147. GitHub Pages base: `pnpm build:pages` succeeded, `pnpm verify:static /kai-chocolate` verified 75 files and 76 asset references, and the full suite with `BASE_PATH=/kai-chocolate` passed 147/147. `pnpm verify:assets` matched all seven originals and the five supplied photographs. The first root run after implementation had 28 failures, all reviewed: they were assertions about V2.9 layout, copy and timing that V2.10 changes on purpose (selectors, image counts, the Geometry timeline, the ritual photograph) and were rewritten to assert the new behaviour, plus two test-helper fixes (an `img.decode()` that never settles for a lazy image now times out after 2 s, and hidden phone frames are skipped). One real defect was fixed in the code, not the test: on wide screens the ritual lamp's moves no longer matched the taller occasion rows. `tests/photographic.spec.ts` now checks the whole V2.10 Geometry sequence at three sizes. `scripts/verify-static.mjs` and `scripts/verify-originals.mjs` now include the supplied set. Not run: physical phones and tablets, Safari, Firefox, screen readers, 200% zoom by hand (the existing large-type hold test still passes).

Remaining limitations: the 1672-pixel sources limit any further push-in; the five photographs' provenance and publication rights are unreviewed; the film's star-mould bar still differs from the canonical mould in the opening; the page is about 45% longer on desktop.

Commits: experience `e2cf6d1c3f9fc751f44b3c36f2d3cebc02cfc664`, motion and tests `eb9601487f4eae4bff6cc3eb29a6c1ccd279988a`, documentation `9525adc04138f1c6b3b026c4d414834a0f8e3ff3`.

## KAI V2.9 — Cinematic photographic experience ("From Sculpture to Sensation")

Branch `feat/kai-v2-9-cinematic-photographic-experience` starts from V2.8 at `098833350770b00455ca221ad3742f6c7b77b469`; the branch, HEAD and a clean tree were verified first. V2.8 is untouched as the comparison baseline and its build is kept in `artifacts/v29-review/v28-build/`. Implementation commit: `39199fd1dbd4899e8c4a628d1cc2f50142958511`.

Assets: KAI-IMG-06, 07, 08 and 09 were not supplied (not in the project folder, the repository, the user's Desktop, Downloads, Pictures or Documents, or the project library). Nothing was approved or rejected; the sequence was built from the approved set. Without IMG-07 there is no genuine macro photograph to cut to, and V2.4 established that a crop of the bar is not a magnification, so the "camera push" stays at the existing 1.06× and the detail is told with light and notes instead. Without IMG-06 the cut still lands on the star-mould break photograph. Without IMG-08 and IMG-09 the Tasting Ritual and the Midnight Ritual keep their V2.8 treatment, as the brief asks.

Creative direction: the Geometry → break passage plays as one directed product shot instead of a held frame followed by a wipe. (1) The whole canonical bar at rest. (2) The room darkens from the bar's axis, the frame closes on it and the camera pushes in slightly. (3) The survey: a raking light crosses the bar on the cut's diagonal; the lamp only takes light away, so the band shows the photograph's own highlights panel by panel, led by a hairline copper ray. (4) As the room settles, "Eight panels." is set to the left of the bar, and when the light reaches the emboss a copper leader is drawn to it and "One emboss." is set on the right. (5) The ray leaves the bar on the right and comes back as the copper edge of the diagonal cut, which crosses the whole screen. (6) The broken bar holds as a full-screen stage and settles into its plate. (7) The Tasting Ritual, unchanged. All of it is scrubbed by native scroll inside the existing 80vh hold, so the page is exactly as long as V2.8 (Geometry at 3,085px and the break passage ending at 7,153px at 1440×900; 1,357 → 4,112px at 390×844, identical in both builds). Phones and screens without the hold get the same light once, about 1.5 s, on native scroll.

Considered and not shipped: a deeper camera push (it would upscale the 1672px source beyond 1:1 at 1440 and above); painting a copper highlight onto the facets (it would contradict the photograph's own light; V2.8 rejected this too); a cross-dissolve between the bar and the break (the moulds differ and the brief forbids morphing incompatible photographs).

Evidence (ignored `artifacts/v29-review/`): intermediate frames of the sequence `frames/signature/` (19 at 1440×900, 13 at 1920×1080) and contact sheets `frames/try2-sheet.jpg`; before/after stills at 320×700, 390×844, 768×1024, 1024×768, 1366×768, 1440×900 and 1920×1080 in `shots/` with sheets in `compare/` (`desktop-*.jpg`, `mobile-all.jpg`); wheel-scrolled recordings of Geometry → Liquid, forward and back, `rec/before-1440x900.webm`, `rec/after-1440x900.webm`, `rec/before-390x844.webm`, `rec/after-390x844.webm`. Scripts: `seq.mjs`, `compare.mjs`, `passage.mjs`, `perf.mjs`, `grid.py`.

Performance (headless Chrome on this laptop, wheel-scrolling Geometry → break, two runs each): median frame interval 6.1 ms in both builds; p95 12.0–13.6 ms (V2.8) and 12.4–18.3 ms (V2.9); frames over 33 ms 2–5 (V2.8) and 4–7 (V2.9). The survey repaints a masked layer over the bar while it moves, which shows as a slightly higher p95; no phone or other GPU was measured.

Verification (all on this laptop, Chrome channel): `pnpm check` 0 errors and 0 warnings (V2.8 HEAD had one svelte-check error in `tests/sculptural.spec.ts`, an `offsetHeight` on an `HTMLElement | SVGElement`; fixed with a cast, no assertion changed); `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51; `git diff --check` and `git diff --cached --check` clean. Root base: `pnpm build` succeeded, `pnpm verify:static` verified 55 files and 46 asset references, and the full Playwright suite (`--workers=3`) passed 147/147, including five new tests in `tests/photographic.spec.ts`. GitHub Pages base: `pnpm build:pages` succeeded, `pnpm verify:static /kai-chocolate` verified 55 files and 46 asset references, and the full suite with `BASE_PATH=/kai-chocolate` passed 147/147. No existing test expectation was changed. `pnpm verify:assets` matched all seven originals; both canonical masters matched by SHA-256. Not run: physical phones and tablets, Safari, Firefox and screen readers.

Remaining limitations: the mould conflict (canonical bar → star-mould break) is still visible at the cut; the sequence has no true macro image; the Rituals are unchanged because their photographs are missing.

## KAI V2.8 — Sculptural 3D product study and luxury lighting

Branch `feat/kai-v2-8-sculptural-product-experience` starts from V2.7 at `9b77198ff97f9de96e465759b5c2ddc916ed3696` (implementation `82152c2`); the branch, HEAD, a clean tree and no staged files were verified first. V2.7 is untouched as the comparison baseline; its build is kept in `artifacts/v28-review/v27-build/` and was recorded before any change.

What V2.7 still lacked, from recordings of the whole site at 1440×900 and 390×844: (1) every product image is a flat photograph seen from one angle, so the page never shows the bar as an object; (2) the Geometry photograph and the break photograph show two different moulds (the canonical eight-panel pyramid mould with lined halves and the KAI emboss, against a radial star mould that the film shares), so a dimensional cut between them exposes the mismatch; (3) while the philosophy card held, unread manifesto words rested at 18% (1.6:1), so the manifesto was readable only at the scroll position the light had reached; (4) the hold was decided once at start; (5) the Midnight Ritual's three occasions sat on one even cocoa ground and ended on a hard cocoa-to-espresso edge before the close.

### Real-time 3D: prototyped, measured, not shipped

A procedural Midnight Caramel bar was built in raw WebGL2 with no library (`artifacts/v28-review/proto/kai3d.js`, 17,103 bytes, 6,421 gzip). Geometry: 2 × 4 panels (pitch 1), each a four-faced pyramid (rise 0.105) with chamfered borders into V-grooves (depth 0.065), a ledge rim with an outer bevel and straight sides (thickness 0.2); a dense grid displaced in the vertex shader by an analytic height field, so facets and creases are exact per pixel. Detail: in every panel one diagonal half carries engraved lines (period 0.0175) parallel to the dividing diagonal, filtered by pixel footprint so they never alias, and KAI is engraved as a signed-distance stroke font in the lower triangle of the second panel on the right. Material: dark-chocolate albedo, GGX-like rectangular softbox reflections (warm key, copper rim strip), warm wrap diffuse, cavity darkening, low-frequency tempering waviness, ACES tone mapping; the floor fogs into the page's espresso. Rendering is on demand only; DPR capped at 1.75; context loss and disposal handled.

- Concept A, sculptural stage (`proto/stage.html?concept=a`): the bar at three-quarter view beside the Geometry copy; the key light follows the pointer so the highlight walks across the facets; drag turns the bar within limits (mouse and pen only, touch keeps native scrolling), with a Reset view button; the camera settles from above as the stage rises. Recordings: `proto-rec/concept-a-1440x900.webm`, `concept-a-390x844.webm`; stills `a-1440-1-rest … 4-reset`.
- Concept B, dimensional study (`?concept=b`): a 340vh sticky passage; the camera grazes the surface past the KAI emboss, slides along the facets, rises to the whole bar and settles in plan view, with the existing copy ("Eight panels." "One emboss." "Before the break.") set beside it; a diagonal copper seam then cuts to the approved break photograph. Recordings `concept-b-1440x900.webm`, `concept-b-390x844.webm`; stills `b-1440-02 … 97`.
- Measured on this laptop (Intel UHD Graphics, Direct3D 11, headed Chrome, render plus a 1-pixel readback per frame, 180 frames): median 10.6 ms (p95 13.4) at 1440×900, 13.2 ms (p95 16.0) at 1920×1080, 7.8 ms (p95 11.0) at 390×844 viewport, all at DPR 1. No phone or other physical device was measured. Estimated, not measured: the module would add about 7 KB gzip to a lazily loaded chunk; Three.js 0.187.0 (current on npm, 21 MB unpacked) would add an estimated 120–170 KB gzip for an equivalent scene and is not needed for this geometry.
- Verdict: rejected for production. Side by side (`compare/photo-vs-render.png`, `compare/study-vs-break.png`) the render is geometrically faithful but reads as clean CG: flat, uniform facet highlights, engraved lines shallower and lower in contrast than the photograph's, no micro-texture or subsurface warmth, a synthetic floor. Concept B's cut also puts the canonical mould beside the star-mould break photograph. The brief's rule applies: a 3D bar less real than the photography is not kept. What a professional model would need is in `artifacts/v28-review/ASSET_DIRECTION.md` (modelled mould, scanned PBR textures, HDR studio lighting, glTF with KTX2 or a path-traced sequence). Integrating any rendering engine also needs your approval.

### Shipped (no new dependency, media or WebGL)

- Philosophy, readable throughout: unread manifesto words now rest at 55% (5.3:1 on espresso) instead of 18%, so the reading light is emphasis, not a gate; the statement finishes assembling when the card's top is a quarter of the way up the screen, before the hold begins. Frame sheets `compare/philosophy-before-1440.jpg` and `philosophy-after-1440.jpg`.
- Philosophy hold follows the window: the fit is re-measured after a resize (180 ms debounce) and, if the answer changes, the motion variant is rebuilt and ScrollTrigger refreshed (V2.7 waited for the next media-query change). At default text the held card fits at every cinema size tested (1024×640 to 2400×650); it stops fitting at 300% text, which is what the test uses.
- The Midnight Ritual, one lamp for three occasions: a warm pool of light (a fixed radial gradient moved, scaled and faded only) finds each occasion beside its title, low and warm after dinner, smaller and paler for the quiet interval (a second, cream-white pool takes over), broad and warm across the table for sharing; then night falls from below so the chapter's foot is espresso by the time it is 70% down the screen and the close begins without an edge. Phones get the same on native scroll (narrower travel); reduced motion and no JavaScript show the V2.7 static chapter (lamp and night transparent, no inline styles). Stills `after/ritual/` and `baseline/ritual/`, recordings `after/rec/ritual-*`, sheets `compare/ritual-*`.
- Page length unchanged: 10,097px (11.2 screens) at 1440×900 and 6,167px (7.3 screens) at 390×844, every section the same height as V2.7.

Rejected or deferred: the procedural 3D bar (above); a scroll-driven raking light over the Geometry photograph (it would light pixels the photograph's own light contradicts; fake photographic depth); transparent cut-out layers for parallax (distorts the product); a lifestyle photograph in the Ritual (needs a new, approved asset). Five new assets are proposed with copy-ready prompts in `ASSET_DIRECTION.md`; the first is a canonical-mould break photograph to resolve the mould conflict. None was generated or integrated.

Verification (all run on this laptop, Chrome channel, Windows 11): `pnpm check` 0 errors and 0 warnings; `pnpm lint` passed; `pnpm format:check` passed; unit tests 51/51 passed; `git diff --check` clean. Root base: `pnpm build` succeeded, `pnpm verify:static` verified 55 files and 46 asset references, and the full Playwright suite passed 142/142 (including the five new tests in `tests/sculptural.spec.ts`). GitHub Pages base: `pnpm build:pages` succeeded, `pnpm verify:static /kai-chocolate` verified 55 files and 46 asset references, and the full suite with `BASE_PATH=/kai-chocolate` passed 142/142. `pnpm verify:assets` matched all seven protected originals and both canonical masters by SHA-256; `static/` and `src/lib/media` have no diff. The WebGL2 frame timings above come from one Intel UHD laptop GPU at DPR 1 and are not a claim about other devices. Not run: physical phones and tablets, Safari, Firefox and screen readers.

Timing-test independence (V2.8 follow-up): the `chrome-timing` project (@timing frame-timing test) is now the main `chrome` project's teardown instead of its dependent, with one worker. It still runs after the main suite and alone, but it is no longer skipped when a main-suite test fails. A throwaway probe config with a deliberately failing main test confirmed that the teardown project still ran and reported. `playwright test --project=chrome-timing` runs it on its own (1 passed). After the change, the full suite passed 142/142 at the root base and 142/142 with `BASE_PATH=/kai-chocolate`.

## KAI V2.7 — Brand storytelling and kinetic typography

Branch `feat/kai-v2-7-brand-storytelling` starts from V2.6 at `4766ab78c3a517b6d2783545e233e74796d772df` (implementation `09ec86d`); the expected branch, HEAD, a clean tree and no staged files were verified first. V2.6 is untouched as the comparison baseline; its build is kept in `artifacts/v27-review/v26-build/` and both builds were captured with the same scripts. Implementation commit: `82152c2e3c751048036dbb8e9d0c40b366e49807`.

What V2.6 told a visitor, and what it did not (reviewed by wheel-scrolling the whole V2.6 site at 1440×900 and 390×844, and reading every line of copy):

1. Nothing said what KAI stands for. The only brand sentence was the tagline; every other line described a photograph ("Copper lettering catches the light", "Light traces the ridges").
2. Midnight Caramel's three components appeared only as three short notes in the Tasting Ritual list ("Deep, rich character.", "Golden sweetness.", "A satisfying crunch."), with no idea joining them.
3. There was no human moment: no occasion, nobody eating it, nothing between the product and "Crafted for the Moment." The close asserted a moment the page never described.
4. The photography carried the whole story and every chapter had the same shape: chapter mark, title, photograph, one paragraph. Five times in a row.
5. Type never moved in a way that meant anything: headings were wiped or lifted in, the same as photographs. The film was the only moving element a visitor would remember.

Concept: the campaign keeps its five timecoded shots and gains two intertitles, title cards cut between shots as in a film, set in type rather than photographed and carrying no timecode. The first tells the visitor what KAI believes before the product is taken apart; the second gives the product an evening before the end slate. The timecodes stay as they were: they mark the five shots, not real time, and adding numbers for the intertitles would have implied a longer "minute" (a renumbered chapter system was considered and rejected for that reason).

Structure, before → after: Opening · 00:12 Signature · 00:24 Geometry · 00:36 The break · 00:48 Liquid · 01:00 The moment → Opening · 00:12 Signature · **The KAI philosophy** · 00:24 Geometry · 00:36 The break (with **Three elements**) · 00:48 Liquid · **The Midnight Ritual** · 01:00 The moment. The rhythm now reads: cinematic opening, brand introduction, architectural precision, dramatic product discovery, fluid movement, emotional storytelling, confident conclusion. Header navigation is unchanged (three links); the footer index lists all seven chapters.

New copy, exactly as published, and why it is there:

| Where                | Copy                                                                                                                                                                                                                          | Purpose                                                                                                                                                                                                                                 |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Philosophy mark      | The KAI philosophy                                                                                                                                                                                                            | Names the card as the brand's point of view, not a product shot.                                                                                                                                                                        |
| Philosophy heading   | Some moments are worth keeping.                                                                                                                                                                                               | The brand idea in one line; it sets up "Crafted for the Moment." at the end.                                                                                                                                                            |
| Philosophy manifesto | KAI is built on contrast. Deep cocoa and golden caramel. A clean snap, then a slow ribbon. The dark of midnight, the warmth of copper. Midnight Caramel is imagined for a single moment, and asks only that you stay with it. | Gives the brand a personality (contrast) built only from established facts: dark chocolate, golden caramel, the break, the caramel ribbon in the photograph, the midnight name and the copper packaging. "Imagined" keeps it a concept. |
| Tasting statement    | Three elements. One experience.                                                                                                                                                                                               | Joins the three components into one product idea before they are inspected one by one.                                                                                                                                                  |
| Element qualities    | Depth · Softness · Texture                                                                                                                                                                                                    | One word each for dark cocoa, caramel and roasted almond: what each brings, without invented percentages or origins.                                                                                                                    |
| Ritual mark          | The Midnight Ritual                                                                                                                                                                                                           | The lifestyle chapter, named from the product.                                                                                                                                                                                          |
| Ritual heading       | Make the moment your own.                                                                                                                                                                                                     | Hands the moment to the visitor before the close claims it.                                                                                                                                                                             |
| Ritual intro         | Midnight Caramel is imagined for the small pauses in an ordinary day. There is no right way to enjoy it, only the moment you choose.                                                                                          | Frames the occasions as suggestions of a fictional campaign, not product claims.                                                                                                                                                        |
| Occasion I           | After dinner. A sweet conclusion to the evening, once the plates are cleared and the conversation slows.                                                                                                                      | An occasion, told as a scene.                                                                                                                                                                                                           |
| Occasion II          | A quiet interval. A small moment to yourself. One piece, no hurry, nothing else asking for your attention.                                                                                                                    | The private moment.                                                                                                                                                                                                                     |
| Occasion III         | Made for sharing. Break it along the facets and pass it across the table. Richer moments, better together.                                                                                                                    | The shared moment; "Richer moments, better together" is the line printed on the wrapper itself.                                                                                                                                         |
| Footer               | Philosophy · The ritual                                                                                                                                                                                                       | Direct links to the new chapters.                                                                                                                                                                                                       |

No percentages, nutrition, certifications, origins, processes, prices, awards, history, testimonials or reviews were added; the sensory words stay framed as imagined.

The kinetic typography sequence (The KAI philosophy). On wide screens (≥1024 × 640) with motion, and only where the held card fits the screen (checked when motion starts), the card holds through a 110vh runway (CSS sticky; no GSAP pin; no controls inside). (1) As the card rises, "Some moments" slides in from the left and "are worth keeping." from the right, each word from its own distance and each line closing up behind its leading word, so the sentence is visibly set as the visitor scrolls; "keeping." turns copper last. (2) Held, the manifesto is read with the scroll: every word rests at 18% and comes up in reading order, so the light travels through the sentence at the visitor's pace. (3) From 30% of the hold the wrapper's copper peaks are drawn across the foot of the card, horizon first. (4) The statement lifts 4vh as the card lets go and Geometry rises. Frame sequences: `after/frames/ph-*` at 1440×900, 1366×768, 1920×1080, 1024×640, 390×844 and 320×700; recordings in `after/rec/philosophy-*`.

Other motion. The Midnight Ritual: the heading rises line by line behind a mask, the copper peaks draw along the horizon, and the three occasion titles cross the page like lines of a score (drifting toward their numerals, alternating sides on wide screens), with the occasion nearest the middle of the screen at full light and the others at half, so the three are met one at a time; copper rules are drawn by scroll. Tasting Ritual: the statement is cut in sentence by sentence; selecting an element sets its quality large beside the folio as the ring arrives. V2.6 sequences (the receding opening, the Signature window, the held Geometry-to-break stage, Liquid and the close) are unchanged and still pass their tests; the film's element, playback and controls are untouched.

Phones and tablets (below 1024px or shorter than 640px): no hold anywhere. The philosophy statement assembles on native scroll (smaller travel), the manifesto is lit as the paragraph passes through the screen and the peaks are drawn with it; the peaks keep their size because the line art is sliced, not scaled. Occasions stack (numeral, title, sentence) and drift only toward their numerals; the Tasting caption puts the folio and quality on one line and the announcement beneath, with its height reserved. Reduced motion and no JavaScript show every word at full light, no transforms and the line art drawn.

Concepts rejected: (a) three brand pillars under the manifesto ("Contrast / Precision / The moment"), written and not built: a third triad beside the three elements and three occasions, and it described the site's structure rather than the brand; (b) a photograph in the Ritual (the unused KAI-IMG-02 packaging or KAI-IMG-03 whole-bar originals): they were replaced by the canonical images in Phase 3.9B and would repeat the product the close shows a screen later, so the chapter is set in type; (c) a first draft of the assembly where the first word travelled furthest: in its frames "Some" ran into "moments" in flight, so lines now close up behind their leading word (the draft frames were overwritten by the fix and are not retained); (d) a symmetric drift of the occasion titles (±8vw): at 1440×900 "A quiet interval" ran into its numeral, so titles now drift toward their numerals and stop short, and a test checks it at every scroll step; (e) a renumbered chapter system or new timecodes (see above); (f) adding the new chapters to the header (three links kept clear; the footer lists everything).

Measured: scrollable length at 1440×900 grew from 6,894px (7.7 screens) to 10,097px (11.2 screens): the philosophy card is 1,890px including its 990px held runway and the Ritual 1,313px; at 390×844 from 4,393px (5.2 screens) to 6,167px (7.3 screens), with no held scroll (philosophy 591px, Ritual 1,007px, the Tasting Ritual +132px for the statement and qualities). Every other chapter is the same height as in V2.6.

V2.6 timing failure, investigated. The failing test (`sensory stagger has distinct starts…`) reproduced 3 of 12 times on the unchanged V2.6 build even alone with one worker (`artifacts/v27-review/v26-stagger-isolated.log`). An instrumented copy (`stagger-diag.spec.ts.txt`) logged every animation frame: in each failure a single frame of about 150 ms arrives right after the test's deep jump, with no long task on the main thread (the renderer decoding and rasterising the photographs it has just reached). GSAP schedules the three notes 100 ms apart, but a 150 ms frame shows two of them starting in the same sample, so the frame-sampled starts collapse to 0 ms apart. The motion was correct; the measurement began while the renderer was catching up. Fix, with the assertion unchanged (still > 20 ms between starts): the test now waits until the photographs near the jump are decoded and eight consecutive frames are under 34 ms before it scrolls, and it is tagged `@timing` and runs in its own Playwright project after the main suite, so sibling browsers cannot starve its frames. Results: alone, 40 of 40 passes (before: 9 of 12); with the settle but under three parallel workers it still failed 3 of 40, which is why it now runs alone. If the main suite fails, the timing project does not run (Playwright dependency), and the report shows it as not run.

Verification (all run on this laptop): Svelte/TypeScript 0 errors and 0 warnings; ESLint and Prettier passed; 51 Vitest tests passed. Root and `/kai-chocolate` production builds passed static verification (55 files, 46 asset references each, unchanged from V2.6). The Chrome suite passed 137/137 at the root base and 137/137 at `/kai-chocolate` (three workers; 136 main tests then the timing test alone). New `tests/storytelling.spec.ts` (13 tests): order and exact copy of the new chapters, no timecodes on intertitles and the five timecodes unchanged, no images or controls in the intertitles, footer links land on both; the philosophy assembly from both sides, landed statement, half-read manifesto with a still card, drawn peaks, all words lit at release and identical frames on reverse at 1024×768, 1440×900 and 1920×1080; no hold at 390×844, 768×1024 and 1366×600, or under reduced motion, where every word is at full light with no inline styles; occasion titles never reaching their numerals at any scroll step at 1440×900; the quality word on selection with the announcement and caption height unchanged at 390×844; no overflow and full opacity without JavaScript at 320 to 1920px. `tests/sensory.spec.ts` now expects eight sections. All seven originals and both canonical masters (wrapper `149A338C…D13A2`, bar `ED30433D…1D394`) matched their hashes; `static/` and `src/lib/media` have no diff; `git diff --check` and `git diff --cached --check` were clean.

Performance and accessibility observations: the new motion animates transform, opacity, colour and SVG stroke offset only; no layout property is scrubbed and no photograph is added, so image bytes are unchanged. The philosophy runway is the only new held scroll and every point of it changes the type. While a visitor is mid-hold, unread words sit at 18% opacity and dimmed occasion titles at 50% (3.3:1, display size); these are transient reading states, never the resting layout, and reduced motion and no JavaScript show everything at full contrast. Headings remain h2 per chapter and h3 per occasion; the word spans are inline, so the statement and manifesto are read as plain sentences (tested by exact text). Frame timing on real devices, Safari, Firefox, physical touch devices and screen readers remain Phase 4 work.

Evidence (ignored, local, `artifacts/v27-review/`): `before/` (V2.6) and `after/` (V2.7) walk recordings at 1440×900 and 390×844; `after/rec/` philosophy passages at 1440×900, 1366×768, 1920×1080, 1024×768, 768×1024, 390×844 and 320×700 and Ritual passages at 1440×900, 1920×1080 and 390×844 (scrolled down and back up), with `before/rec/` V2.6 recordings of the same stretches; `after/frames/` kinetic frame sequences; `after/shots/` every chapter at rest at 320, 390, 768, 1024, 1366, 1440 and 1920; `after/reduced/` reduced-motion pages at 1440×900 and 390×844; `after/tasting/` and `before/tasting/` Tasting Ritual interaction recordings; `compare/` contact sheets cut from the recordings and frames. Scripts: `serve.mjs`, `shots.mjs`, `frames.mjs`, `walk.mjs`, `passage.mjs`, `tasting.mjs`, `stagger.mjs`, `capture-all.sh`, `sheet.py`, `vidsheet.py`.

Subjective: that the campaign now has a voice and an evening, and that the philosophy sequence is a memorable moving element besides the film. Objectively observable: two new chapters with the copy above, the three qualities, the held, word-by-word philosophy sequence with drawn peaks at the stated sizes, the score-like Ritual, and their absence of motion under reduced motion and without JavaScript. Remaining limitations: the hold is decided when motion starts (a window resized to a much shorter height keeps it until the next media-query change); the occasion spotlight leaves two titles at half light at any moment; the page is longer, by two intertitles and one held runway. My recommendation is to keep V2.7.

## KAI V2.6 — Advanced scroll choreography

Branch `feat/kai-v2-6-advanced-scroll-choreography` starts from V2.5 at `a099b2a01f24be43093dfeb89cad785848dc5000` (implementation `e751a8d`), clean tree and no staged files verified. The V2.5 branch is untouched as the comparison baseline; its build is kept in `artifacts/v26-review/v25-build/` and both builds were captured with the same scripts.

How it was reviewed: V2.5 and V2.6 were browsed with the mouse wheel from the first film frame to the footer at 1440×900 and 390×844 and recorded (`before/`, `after/`). Each passage (opening to Signature, Geometry to the break, Liquid to the footer) was recorded while scrolled down at about 1000px/s and back up (`passage.mjs`), and contact sheets were cut from the recordings themselves at fixed time steps (`vidsheet.py`, `compare/rec-*.jpg`), so motion was judged in flight, not from settled frames. Position-locked frame sequences (`frames.mjs`) give the representative intermediate frames.

Why V2.5 still felt conventional:

1. Every chapter still arrived the same way: a section scrolls in and something inside it eases a few percent (a wipe, a 1.05 push-in, an 8–12vh lift). Composition never changed: the page was the same layout before, during and after each animation.
2. The signature cut was a slide-over. At real scroll speed the 16vh seam and the 12vh photo lag pass in about half a second, so the break reads as the next section arriving, and the broken bar is first seen at its plate size.
3. The film-to-Signature handoff left the opening in place: the title card simply scrolled away under a wrapper that faded up.
4. A defect found in the baseline walk: on phones and tablets the Signature shade's entrance ended at opacity 1, so the wrapper photograph rested completely dark (V2.5 at 390×844, `before/`). The once-only helper treated every opacity as resting at 1.

Storyboard (wide screens, motion allowed; the character of each chapter in brackets):

- 00:00 → 00:12, the advertisement becomes the editorial [restrained]. As the visitor leaves the hero, its stage falls behind the scroll (45% of the hero height) and recedes (scale 1 → 0.8, opacity 1 → 0.25), so Signature rises over it like a curtain; "Midnight" leaves to the left and "Caramel" to the right (30vw), and the credits lift away. Only the stage that holds the film moves: the film element, playback and controls are never touched, so the passage is identical whether the film plays, is paused, has ended, has failed or is the reduced-motion still. The CSS opening titles are never written to (their inner words move).
- 00:12 Signature [dimensional]. The wrapper is first seen alone through a window the width of the package (inset 35.5% each side); the room opens around it as it rises, the shade lifts and the shot settles from 1.16, while "The" and "signature" travel in from the edges (12vw) to flank it: the opposite of the hero's departing words.
- 00:24 → 00:36 the signature sequence [precise, then dramatic]. Geometry holds (CSS sticky, last row on screen) through an 80vh runway. (1) The bar opens from its ruled slit as before. (2) The room goes dark: an espresso veil spreads outward from the bar's axis instead of fading, so the cream never passes through grey, while the wide shot closes to a portrait frame on the bar (inset 0 19.5% 0 21%) and pushes in to 1.06. (3) "Before the break." turns copper as its score line draws, and the title steps aside. (4) The cut: the broken bar cuts in over the held bar as a full-screen stage, behind a wipe on the facet diagonal. (5) The climax: the broken bar fills the screen's width, centred, while the intact bar leaves beneath it. (6) The chapter rises under the stage on native scroll, the stage settles into its plate (scale and position interpolated from the screen to the plate's live rectangle), "break" snaps home and the Tasting Ritual marks fade in only once the photograph is in its plate.
- 00:48 Liquid [fluid]. The frame opens from a soft ellipse on the crest of the wave (curves, where Geometry was cut with straight edges); the camera follows the wave up and to the right (±3% across, ±3.5% vertical, scale 1.14 → 1.10 so no edge shows); the title drifts down into place, the paragraph rises later and "to flow" travels against "From form". The scrub lags (1.4–1.6s), the one chapter that keeps moving after the scroll stops.
- 01:00 The moment [confident]. The last shot opens from a deep letterbox (22% top and bottom) to the full frame while settling back from 1.18, by scroll position; the line rises word by word; the copper KAI rises into place and its foil highlight is carried by the scroll, then the functional footer follows on ordinary scrolling.
- Tasting Ritual: the other marks step back while one detail is traced; the detail's name is ruled in from the left as the ring arrives; buttons answer a press at once (a 0.25rem nudge, 160ms); selection, announcements and timing are unchanged, no lens, nothing over the caramel or almonds.

Phones and tablets (below 1024px or shorter than 640px) have their own short, once-only cuts: the hero words leave outward and the film's stage recedes a little (scale 0.9, scrubbed, no parallax), the wrapper opens from the same package-width window, Geometry is ruled in, the broken bar arrives behind the same facet-diagonal wipe, Liquid opens from an ellipse and the closing shot from a letterbox. Nothing is held and no runway is added. Reduced motion and no JavaScript show the static layout.

Prototypes for the signature sequence (both built in the real page, `PROTO=facets|stage` in the capture scripts, recorded at 1440×900):

- A, facet slats: the V2.5 slide-over and seam, with the broken bar assembled from four slats cut on the facet diagonal (temporary clones of the plate image, removed at rest). Rejected: in the recording the slats finish inside the plate-sized frame within about a third of a second, so at real scroll speed it reads as V2.5 again; it also duplicated the photograph four times during the transition.
- B, full-screen stage: accepted. The recording shows a held, unmistakable climax where the broken bar fills the screen for about a screen's height of scrolling before it settles, and the sequence is visibly a change of composition, not of easing. It uses the one photograph: no clones.

Also rejected: fading the cream room to espresso (the midpoint is a muddy taupe in the frames; replaced by the spreading veil); pointer-responsive parallax on the wrapper (not built: the shot's dark edges would show a gap at any useful travel and it reads as a stock effect); scrubbing the KAI letter spacing (layout per frame).

Measured: scrollable height at 1440×900 grows by the longer runway (V2.5 runway 35vh → 80vh). Animated properties: transform and opacity on the stage, words and photographs; clip-path on four frames (the Signature window, the bar's portrait frame and the veil, the stage's diagonal wipe, the Liquid ellipse and the closing letterbox) and one text colour. One layout read per frame during the settle (the plate's rectangle). The break photograph now loads at full width (`sizes="100vw"`) so the full-screen stage is never shown above its source size: 1672px WebP (170 KB) instead of 1200px (111 KB) at 1440px.

Frame timing (`perf.mjs`, 1440×900, headless Chrome on this laptop, each passage scrolled in 24px steps, three runs): the median frame is about 6.1 ms in both builds. Geometry to Liquid, the signature sequence: V2.5 worst frames 104.7, 29.3 and 10.9 ms (five frames over 33 ms in its first run); V2.6 26.7, 6.7 and 6.9 ms, none over 33 ms. V2.6 hero to Geometry: 30.0, 6.6 and 53.8 ms (one frame over 33 ms); Liquid to the footer: 26.2, 42.5 and 13.8 ms (one frame over 33 ms); V2.5 worst frames in those two passages were at most 13.9 ms. The occasional long frame in V2.6 is new on the opening and closing passages and is recorded as such; this is not a real-device measurement.

Defect fixed: the once-only helper now takes an optional resting pose, so the Signature shade on phones and tablets rests transparent (the V2.5 photograph rested completely dark at 390×844).

Subjective: that the opening now visibly recedes into Signature, that the signature sequence reads as one change of composition with a held climax, and that each chapter has its own character. Objectively observable: the receding stage and departing words, the package-width window, the held Geometry with veil, portrait frame, copper line and full-screen stage, the Liquid ellipse and the scrubbed closing letterbox are present at the stated sizes and absent under reduced motion and without JavaScript; no photograph is duplicated at rest or in transition. My recommendation is to keep V2.6.

Evidence (ignored, local, `artifacts/v26-review/`): `before/` (V2.5) and `after/` (V2.6) walk recordings at 1440×900 and 390×844; `after/rec/` passage recordings (opening, cut, close) at 1440×900, 1024×768, 1920×1080 and 390×844, and the cut at 1366×768 and 768×1024, the opening at 320×700; `proto/` recordings of both prototypes; `compare/` contact sheets cut from the recordings; `after/frames/` intermediate frames; `after/reduced/` reduced-motion frames at 1440×900 and 390×844. Scripts: `walk.mjs`, `passage.mjs`, `frames.mjs`, `perf.mjs`, `vidsheet.py`, `sheet.py`, `debug.mjs`.

Verification: Svelte/TypeScript 0 errors and 0 warnings; ESLint and Prettier passed; 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 46 asset references). The Chrome suite passed 124/124 at `/kai-chocolate` with three workers; at the root base 123/124, the one failure being the known sensory-stagger timing sensitivity (two starts in one delayed animation frame), which passed 5 of 6 isolated reruns. Test changes: `tests/break-sequence.spec.ts` now checks the hold, portrait frame, veil, copper line, score, the full-screen stage (wider than 95% of the viewport, centred, never a pointer target, marks hidden), the settle, the landed plate with no transform or clip, identical frames on reverse and rest restored above the sequence at 1024×768, 1440×900 and 1920×1080; phones, short screens, resizing and reduced motion have no staging; new opening tests check that the stage recedes and the words leave on native scroll at 1440×900 and 390×844 without writing to the CSS opening titles, the Signature window at 1440×900 and that the wrapper is never left in shadow at 390×844 and 768×1024; the aperture test checks the Geometry slit and the scrubbed closing letterbox. All seven originals and both canonical masters (wrapper `149A338C…D13A2`, bar `ED30433D…1D394`) matched their hashes; `static/` and `src/lib/media` have no diff.

Not covered: Safari, Firefox, physical touch devices, real-device frame timing and screen readers remain Phase 4 work.

## KAI V2.5 — Cinematic motion

Branch `feat/kai-v2-5-cinematic-motion` starts from V2.4 at `18f4fb0cec523d63af33d03c9a2de475401575f0` (implementation `540d460`), clean tree verified. The V2.4 branch is untouched as the comparison baseline; its build is kept in `artifacts/v25-review/v24-build/` and every comparison was captured from both builds with the same scripts.

How it was reviewed: both builds were browsed with the mouse wheel from the first film frame to the footer at 1440×900 and 390×844 and recorded (`before/`, `after/*.webm`), with a frame mid-entrance and at rest after each step (`walkframes/`, sheets in `compare/`). The Geometry-to-break passage was captured as fixed-position frame sequences at 1024×768, 1440×900, 1920×1080 and 390×844 (`proto/`, `frames.mjs`), as were the Signature handoff and the Liquid-to-Final passage. The Tasting Ritual was recorded while each detail was selected by pointer and by keyboard, with frames 90, 260 and 700 ms after each click (`ritual.mjs`). Reduced motion was captured chapter by chapter.

V2.4 motion weaknesses, seen in the walks:

1. One pattern everywhere. Five chapter titles wiped up from the baseline with the same 0.85 s ease, three wide shots opened with the same uniform aperture and copy rose 14px from 78% opacity in every chapter. Geometry, the break and the conclusion moved alike.
2. No signature moment. Geometry and the break met at a hard cream-to-espresso edge; "Before the break." had no motion consequence, so the story's turning point was the least animated passage on the page.
3. Liquid's ±24px drift and the break photograph's 8px lift were too small to notice while scrolling; the Final Reveal ran the same aperture as Geometry, only slower.
4. The handoff from the film to Signature was a plain edge: the wrapper appeared already lit.

Accepted (commit `e751a8d404ad923b10fb50316042dfdf1ff1d9c1`):

- Signature sequence, Geometry to the break (screens at least 1024px wide and 640px tall, motion allowed). Geometry holds still with its last row on screen, using CSS `position: sticky` on native scroll (no GSAP pin, no `pin-spacer`), for a 35vh runway: the bar dollies in (scale 1 to 1.05), a copper score line draws under "Before the break." and the cream ground dims. The break chapter then slides over the held Geometry on ordinary scrolling. Its leading edge is a copper-edged diagonal seam that is steep as it enters and closes flat as it lands; the broken bar rises a little slower than its chapter (12vh) and opens on the same diagonal; "break" holds back and snaps into place as the seam closes. The two photographs are never morphed or joined: the seam is an editorial cut. Every pose is a function of scroll position (`scrub: true`), so fast, reverse and fragment navigation always land on the same frame, and the sequence ends exactly where a `#break` link leaves the page (below the 1.5rem scroll padding). The Tasting Ritual controls are never inside the held region. Because a sticky element reports its held position, a `#geometry` link clicked from below is sent to the chapter's flow position and still updates the URL.
- Phones, tablets and short screens: no held passage. The cut is one 0.8–0.95 s diagonal reveal of the broken bar as it enters, with the score line drawn as "Before the break." arrives.
- Signature (from 1024px): a scrubbed handoff from the film. The wrapper starts in the film's darkness (an espresso shade at 92%) and comes up as it rises, the shot settles back from 1.12 and "The" and "signature" open outward around the package; their opacity never changes. The film is not touched, so the handoff is the same whether it is playing, paused, ended, unavailable or replaced by the reduced-motion still. Below 1024px the same story is a once-only entrance.
- Geometry: precise and architectural. The bar opens from a ruled horizontal slit like a mould parting (1.15 s, expo); on phones it is ruled in from the left. The title is ruled in from the left. The photograph is never scaled on entrance, so it stays sharp.
- Liquid: slow and fluid, the one chapter whose scrub lags the scroll (1.6 s desktop, 0.8 s phones). The wave drifts ±4% inside its frame (the scale stays above 1 + 2 × drift so no edge is ever uncovered) and "to flow" drifts against "From form" on wide screens. The title pours in from above.
- Final Reveal: calm. A letterbox opens on the last shot while it settles back (scrubbed), "Crafted for the Moment." rises word by word, the product line follows and the copper foil sweep is slower (2.2 s). Nothing waits: the footer is reachable at any time.
- Tasting Ritual: the ring now focuses on arrival (closing from 1.7× and transparent onto the detail in 560 ms, after the locator starts moving). Structure, buttons, announcements, caption and finale link are unchanged; no lens.

Measured: page height at 1440×900 grows by the runway (scrollable 6172 → 6489px); at 390×844 by 13px (the score line). Controlled scrolling of the whole sequence at 1440×900 in headless Chrome on this laptop (24px per frame, three runs): V2.4 median 6.1 ms and worst 10.7 ms per frame; V2.5 median 6.0 ms and worst 17.3 ms; no frame over 33 ms in either (`perf.mjs`). Animated properties are transform, opacity and two clip-paths (the Geometry slit and the photograph's diagonal); the seam itself is a scaled element of fixed shape. This is not a real-device measurement.

Rejected or not pursued: a GSAP pin (it reparents the chapter into a spacer and adds blank scroll); a seam drawn by animating the break chapter's own clip-path (it would repaint the whole chapter every frame); splitting the intact-bar photograph along a crack (it would pretend the two photographs are one object); holding on phones (a narrow bar and a long index of notes leave nothing worth holding).

Subjective: that the held passage, seam and snap read as one memorable cut and that the chapters now feel distinct. Objectively observable: the held passage, seam, dimming, score line, layered Liquid type, letterbox and word-by-word close are present at the stated sizes and absent under reduced motion and without JavaScript. My recommendation is to keep V2.5.

Evidence (ignored, local, `artifacts/v25-review/`): `before/` and `after/` walk recordings at 1440×900 and 390×844, Tasting Ritual recordings and frames, reduced-motion frames; `walkframes/` and `compare/` sheets; `proto/` sequence frames and logs. Scripts: `walk.mjs`, `frames.mjs`, `perf.mjs`, `ritual.mjs`, `sheet.py`, `debug.mjs`.

Verification: Svelte/TypeScript 0 errors and 0 warnings; ESLint and Prettier passed; 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 46 asset references). The Chrome suite passed 119/119 at both bases with three workers. Test changes follow the new choreography: the aperture test now checks the Geometry slit (no scale) and the Final letterbox, and that the closing shot is 1:1 at rest; the Signature image is a scrubbed unit from 1024px, so the once-only list excludes it there; the Geometry "stays still" check became "scrolling down and back returns exactly to rest"; two fixtures that clone live markup now strip inline animation styles, as a third already did. New `tests/break-sequence.spec.ts` (5 tests): the held Geometry, score line, seam and covering at 1024×768, 1440×900 and 1920×1080, identical frames on reverse, no pin-spacer; `#break` and `#geometry` navigation, fast jumps, hit-testable and keyboard-reachable tasting controls; no held passage on phones, tablets, short screens, after a resize or under reduced motion. Timing sensitivity: the sensory stagger test reads start times from animation frames, and in one single-worker run two starts fell in the same delayed frame; 5 of 5 later repeats and both full runs passed. All seven originals and both canonical masters matched their hashes; `static/` and the media JSON have no diff.

Not covered: Safari, Firefox, physical touch devices, real-device frame timing and screen readers remain Phase 4 work.

## KAI V2.4 — Editorial refinement

Branch `feat/kai-v2-4-editorial-refinement` starts from V2.3 at `c4d51efa62d9f259ae27e33905e6393d7546bf8a` (clean tree verified). The V2.3 branch is untouched as the comparison baseline; its build was kept in `artifacts/v24-review/v23-build/` and captured beside V2.4 with the same scripts.

How it was reviewed: Signature, Geometry and the Tasting Ritual were captured from both builds at 320, 390, 768, 1024, 1440 and 1920px (section and viewport frames at rest, and the Tasting Ritual in its default, hover, focus and three selected states, `capture.mjs`), then composed side by side (`compare/*.jpg`, `pair.py`). Both builds were also browsed with the mouse wheel from the first film frame to the footer at 1440×900 and 390×844, saving a frame mid-entrance and at rest after each step (`walk/`), and V2.4 was recorded (`recordings/`). How large the V2.3 lens shows the photograph was measured from layout (`lens.mjs`, `before/v23-lens-magnification.txt`).

Strengths retained: the full-bleed film title card, the Midnight Minute timecodes, the flanked Signature wrapper, the cream Geometry spread as the quiet passage, the Tasting Ritual's ring, warm light, index and announcements, the full-bleed liquid and the Final Reveal with its copper lockup. None of these changed.

Weaknesses, all confirmed in the captures:

1. Repeated imagery. Each close-up is a crop of the photograph beside it, never a magnification. Signature shows the wrapper at 0.48–0.92× its wide shot, directly beneath the same lettering; Geometry at 0.95–0.96× on desktop, right beside the bar, and 1.28–1.35× on phones (V2.3 measurements). The Tasting Ritual lens shows the photograph above it at 0.32–0.57× while idle (dimmed) and 0.54–0.96× with a detail selected, so even a selected detail is smaller than in the photograph the ring already marks.
2. Weak type–photo relationship. On desktop the Signature copy sat beside the thumbnail at the left, away from the wrapper and the title; the Geometry copy floated at the bottom of a narrow column under the close-up, with an empty band between them.
3. Copy that restates itself. Geometry said "before the first snap breaks the stillness" directly above the closing line "Before the break."; Signature ended on a generic "offering a first glimpse of the contrast within".

Accepted (commit `540d460067b3c1fb6cf726dc5052a5ccf1f50ae3`):

- Signature: the close-up is removed and the copy stands beneath the wrapper like a plaque. From 1024px it shares the stage's columns, so it sits under the package between "The" and "signature"; on phones and tablets it follows the photograph at full width instead of beside a 104–131px thumbnail.
- Geometry: the close-up is removed and the whole bar is the spread. From a 60rem container it runs from the screen's left edge to the frame's right margin at its full source ratio, capped at one screen's height minus 6rem and at its 1672px source width (so never upscaled): 719→973px wide at 1024, 1014→1368px at 1440, 1266→1672px at 1920 (+32–35%); at 1920 it now reaches the screen edge instead of stopping 64px short. "Eight panels. One emboss." labels the copy beneath it and "Before the break." closes the same row. Phones and tablets keep the same full-width shot without the close-up.
- Tasting Ritual: the lens is removed. The selection already lives in the photograph (ring, warm light, numbered tag) and the caption beneath names it. The prompt now has the same label-and-line shape as a selected detail ("Three details" over "Select one to trace the break."), so on phones the reserved caption no longer leaves an empty band in the default state, and its height is identical in all four states (new test at 320, 390, 768 and 1440px). The three details, buttons, `aria-pressed`, the status announcements, touch, keyboard, reduced motion and the no-JavaScript list are unchanged.
- Copy: Signature now reads "Copper lettering catches the light against espresso, a first hint of the contrast inside."; Geometry reads "Light traces the ridges; shadow settles into the facets of a surface still whole." No product facts were added.
- The unused `CloseUp` component, its `.closeup` styles and the close-up entrance in the motion runtime are removed. Every other entrance is unchanged.

Measured (V2.3 → V2.4): images on the page 9 → 6 with JavaScript and 8 → 6 without. Page height 320px 5492→5157, 390px 5477→5224, 768px 6813→6330, 1024px 5335→5340, 1440px 7157→7072, 1920px 8732→8649. At 1440: Signature 1324→1207, Geometry 1163→1342, Break 1252→1104. No horizontal overflow at any width (`after/measure.json`).

Rejected or not pursued:

- Keeping the Geometry close-up on phones only. It is the one close-up larger than its wide shot (1.3×) and makes the KAI emboss easier to read at 390px, but it still repeats four of the eight panels shown just above it, and the emboss is visible in the wide shot. Removing it is the trade-off of this phase; a real detail view needs a macro photograph (new media, separate approval).
- A tighter phone crop of the bar to enlarge it: the bar spans about 24–77% of the frame width, so a square crop would leave about 1% margin, and Geometry has shown the full source frame since Phase 3.9B. Considered, not built.
- A larger selected-detail lens: to magnify at 3× it would have to be wider than half the photograph, a second large image beside the first. Not built.
- Re-aiming the Signature close-up (rejected in V2.3) was not repeated.

Objectively observable: each photograph is shown once; the desktop bar is 32–35% wider and seen whole within one screen; the Signature copy sits under the wrapper; the phone caption keeps one height without an empty band; the page is shorter at every audited width except 1024px (+5px). Subjective: that the plaque and the larger bar read as more deliberate and more editorial than the inserts. My recommendation is to keep V2.4 and move to release preparation.

Evidence (ignored, local, `artifacts/v24-review/`): `before/` and `after/` raw captures and `measure.json`; `compare/` side-by-side V2.3 | V2.4 for each section, viewport and Tasting Ritual state at six widths; `walk/` wheel-scroll frames for both builds at 1440×900 and 390×844; `recordings/` V2.4 walks. Scripts: `capture.mjs`, `pair.py`, `lens.mjs`, `walk.mjs`.

Verification: Svelte/TypeScript 0 errors and 0 warnings; ESLint and Prettier passed; 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 46 asset references; V2.3 had 56 because the close-ups added references). The Chrome suite passed 114/114 at both bases with three workers, including playback, autoplay rejection, final frame, reduced motion and no-JavaScript. Test changes follow the approved removal: image counts 9/8 → 6/6 with no decorative image; the Break test checks the caption beneath the photograph instead of the lens; the Geometry close-up test became a test that the bar starts at the screen edge, fills at least 85% of the width, is never wider than its source and fits one screen at 1024, 1440 and 1920px; the close-up ratio test became a Signature plaque test; the default status text is "Three details · Select one to trace the break."; and a caption-height test was added. In the first full runs the motion-download-failure test read a hero credit at 0.7 opacity at both bases: it checks opacity immediately after navigating, inside the V2.3 CSS opening sequence (credits settle from 70% over 350–950 ms). It passed 6/6 alone; it now waits for each element to settle to 1, which still fails if anything stays faded. All seven originals and both canonical masters matched their hashes; `static/` and the media JSON have no diff.

Not covered: Safari, Firefox, physical touch devices and screen readers remain Phase 4 work; touch was exercised through Chrome at phone widths and the existing tap regression. Audio remains deferred.

## KAI V2.3 — Creative finishing

Branch `feat/kai-v2-3-creative-finishing` starts from V2.2 at `328721507260a0795def73e3244405a37ed5adae` (clean tree verified). The V2.2 branch is untouched as the comparison baseline; its build was kept in `artifacts/v23-review/v22-build/` and captured beside V2.3 with the same scripts.

How the site was reviewed: in Chrome, from the first film frame to the footer. A visitor walk scrolled the page with the mouse wheel in half-screen steps at 1440×900 and 390×844, saving a frame mid-entrance and at rest after each step (`before/walk*`, `before/v22-1440-rest-*.jpg`, `before/v22-1440-mid.jpg`, `before/v22-390-rest.jpg`). The first seconds of a visit were recorded with an empty cache through a screencast from navigation, unthrottled and on a 9 Mbps, 60 ms link (`firstload.mjs`). Close-up magnification was measured from layout at seven sizes (`magnify.mjs`).

Overall assessment of V2.2: strong. The full-bleed title card makes the film the first thing seen; the chapters alternate dark wide shot, cream editorial spread, dark interactive plate, full-bleed liquid and a closing shot with an end slate, so the scroll has a clear rhythm; the copper, Instrument Serif and still timecodes hold it together as one campaign; the entrances are short and never lag the scroll in the mid-entrance frames; the Final Reveal and copper KAI lockup close it like a commercial. None of these needed redesign.

Three remaining weaknesses, ranked:

1. Confirmed defect, fixed: the hero name blinked on load. The page is prerendered, so the title was painted at rest; when the motion runtime started it clipped the words away and wiped them in again. On the 9 Mbps link "Midnight" and "Caramel" were fully visible at 525 ms, cut away at 884 ms and back at 1134 ms; unthrottled, "Caramel" was full at 441 ms and cut at 566 ms (`compare/firstload-slow-1440.jpg`, `compare/firstload-fast-1440.jpg`). The credits and header also dimmed back to 70% when scripts arrived.
2. Confirmed by measurement, not changed: the close-ups are crops, not magnifications. The Signature insert shows the wrapper at 0.48–0.92× the size of its own wide shot (0.50× at 390px, 0.88× at 1440px), so on phones it is a thumbnail of the lettering just seen; the Geometry insert is 0.95–0.96× on desktop and 1.28–1.35× on phones; the idle Tasting Ritual lens shows a dimmed 0.40–0.57× copy of the photograph above it (`before/v22-closeup-magnification.txt`). The 1672px sources already render at about 1:1 in the wide shots, so no framing can reveal finer detail. Prototype: the Signature close-up re-aimed at the hatched copper peaks (x 49%, y 66%, 4.2×) instead of the wordmark (`proto/closeup-sheet-*.jpg`, `compare/signature-closeup-*.jpg`). Rejected: on desktop those peaks sit directly above the insert at the moment it is seen, and on phones it is still a 104–131px thumbnail, so it is a lateral move, not an improvement. A real remedy needs either a macro photograph (new media, separate approval) or removing the Signature insert (a layout decision for the user).
3. Subjective, not changed: before any selection the Tasting Ritual lens repeats the photograph directly above it, dimmed. The brief keeps the Tasting Ritual unless a concrete issue is found; this is a preference, recorded for the user's decision.

Also observed and left as they are: on the 9 Mbps link the poster paints top-down for about 0.4 s before the film fades in (the browser's incremental image paint; changing it would touch the protected poster fallback), and for one frame before autoplay starts the control reads "Play film" (pre-existing playback-control state, protected).

Implemented (commit `69b6dca98b708355cbda3e04e285c705fba9c5bf`):

- The opening title sequence is CSS keyframes in `StaticHero.svelte` and `SiteHeader.svelte` that start with the first paint: the words rise 1 s out of a clip window (Caramel 180 ms later), and the tagline, description, CTA, wordmark and navigation settle from 70% opacity after 350 ms. The clip window reaches past the line box and the fill mode is `backwards`, so nothing stays clipped or offset when the animation ends. The GSAP hero block (and its `performance.now() < 1200` gate) is removed from `runtime.ts`; every chapter entrance is unchanged.
- Result in the same captures: Resting heroes and the phone capture (`compare/firstload-slow-390.jpg`: V2.2 name visible at 471 ms, cut at 882 ms, back by 1252 ms) confirm the same. V2.3 never shows the name at rest before it rises; "Midnight" rises from 638 ms and both words are settled by 914 ms on the 9 Mbps link, about 220 ms earlier than V2.2 finished its second reveal. Unthrottled the words rise once from first paint (`compare/firstload-*.jpg`, `compare/load390/`).
- Resting layout unchanged: the hero measurements at 320×720, 390×844, 768×1024, 1024×768, 1366×768, 1440×900 and 1920×1080 match V2.2 (`compare/hero/`), and the 200%-text and reduced-motion heroes match too.
- Reduced motion: no animation (tested). Without JavaScript the same CSS sequence plays and ends on the resting layout (tested); a blocked or failed motion script can no longer leave the name hidden or show it twice, because scripts never touch it.
- Tests: new `tests/opening.spec.ts` (3 tests). The first checks that the words and credits carry the CSS sequence, end unclipped and unshifted, and that no script writes a style to them; it fails on V2.2 (verified by stashing the change and rerunning) and passes on V2.3. No existing test was changed.

Objectively observable: the hero name appears once on load instead of appearing, vanishing and reappearing. Subjective: none; the resting design is identical. My recommendation is to keep V2.3 and proceed to final QA.

Evidence (ignored, local, `artifacts/v23-review/`): `before/` (V2.2 walks, sheets, first-load frames, magnification), `proto/` (close-up variants), `compare/` (first-load sheets V2.2 vs V2.3 at 1440 and 390, Signature close-up comparisons at seven sizes, `hero/` resting heroes, 200% text and reduced motion for both builds), `recordings/` (full visitor walks for both builds at 1440×900 and 390×844, starting from the first frame). Scripts: `walk.mjs`, `firstload.mjs`, `closeup-proto.mjs`, `magnify.mjs`, `sheet.py`.

Verification: Svelte/TypeScript 0 errors and 0 warnings; ESLint and Prettier passed; 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 56 asset references). The Chrome suite passed 113/113 at both bases with three workers, including playback, autoplay rejection, final frame, reduced motion and no-JavaScript. All seven originals and both canonical masters matched their hashes; `static/` and the media JSON have no diff.

Not covered: Safari, Firefox, physical touch devices and screen readers remain Phase 4 work; touch was exercised through Chrome's layout at phone widths and the existing tap regressions, not on a device. Audio remains deferred.

## KAI V2.2 — Immersive cinematic opening

Branch `feat/kai-v2-2-immersive-cinema` starts from V2.1 at `14b152deaecaf9e83f9b7853ad0b1ee4afec4db7` (clean tree verified). The V2.1 branch is untouched as the comparison baseline; its build was kept in `artifacts/v22-review/v21-build/` and captured beside V2.2 with the same scripts, during real playback.

What the browser showed in V2.1: on desktop the film still sat in a centred stage with page margins on both sides, 61–66vw wide on 16:9 laptops (817px at 1280×720, 896px at 1366×768). "Midnight" and the tagline reserved a row above the frame and "Caramel" and the CTA a row below it, so the film was height-bound.

Film map first: a contact sheet and a brightness composite of the whole film (`artifacts/v22-review/filmmap/`) show the product touching every frame edge at some point (the wrapper near the top at 2–3 s, the broken bar at the left edge at 8–13 s, the splash across the full width at 15 s). The frame therefore cannot be cropped without hiding product. The only product-free zones across all 20 seconds are the top-left corner the masking overlay darkens and the overlay's solid lower band (below 88% of the height).

Two concepts were built in the real page and compared with the film playing:

- A, full-bleed title card (kept): the stage is the film frame itself, as wide as the first screen allows with the whole frame visible. Every word sits inside the frame on the two safe zones, sized in container units of the frame.
- B, immersive editorial (rejected): a left editorial rail with the stacked name, tagline and CTA, and the film bleeding off the right edge. The rail takes the width the film needs: at 1440×900 the film shrank to 1037px (72vw), smaller than V2.1's 1124px, and the product read as secondary. Evidence: `compare/concepts-1440x900.png`, `compare/concepts-1366x768.png`; the B source is kept as `artifacts/v22-review/StaticHero.concept-b.svelte`.

Implemented (commit `695aa757c511bd78272deeec047ae65b3e0726ec`):

| Viewport  | V2.1 film         | V2.2 film         | Width gain | V2.2 scale of source | CTA on first screen |
| --------- | ----------------- | ----------------- | ---------- | -------------------- | ------------------- |
| 320×720   | 320×181 (100vw)   | 320×181 (100vw)   | 0%         | 0.34× of 936×528     | yes → yes           |
| 390×844   | 390×220 (100vw)   | 390×220 (100vw)   | 0%         | 0.42×                | yes → yes           |
| 768×1024  | 691×390 (90vw)    | 768×433 (100vw)   | +11%       | 0.82×                | yes → yes           |
| 1024×768  | 921×520 (89.9vw)  | 1024×578 (100vw)  | +11%       | 0.82× of 1248×704    | yes → yes           |
| 1280×720  | 817×461 (63.8vw)  | 1127×636 (88vw)   | +38%       | 0.90×                | yes → yes           |
| 1366×768  | 896×505 (65.6vw)  | 1213×684 (88.8vw) | +35%       | 0.97×                | yes → yes           |
| 1440×900  | 1124×634 (78.1vw) | 1440×812 (100vw)  | +28%       | 1.15×                | yes → yes           |
| 1440×760  | 876×494 (60.8vw)  | 1198×676 (83.2vw) | +37%       | 0.96×                | yes → yes           |
| 1920×1080 | 1407×794 (73.3vw) | 1766×996 (92vw)   | +26%       | 1.42×                | yes → yes           |
| 1920×900  | 1088×614 (56.7vw) | 1447×816 (75.4vw) | +33%       | 1.16×                | yes → yes           |

- Placement: "Midnight" and "Crafted for the Moment." sit in the darkened top-left corner; "Caramel" on the right of the solid lower band; the description and "Discover the details" on its left. Words align with the header's wordmark and navigation margin where the frame allows. The playback control keeps its corner position and stays the topmost element under the pointer (tested at 600 and 1000px heights).
- Full product visibility during playback: checked on seeked frames at 0.5, 3, 8, 12, 15 and 17 s and the final still at 390×844, 1280×720, 1366×768, 1440×900 and 1920×1080. No word covers the product in any of them; in the final still "Midnight" ends left of the wrapper. The masking overlay is unchanged.
- Enlarged text: the credits start at the band and run downward, so at 200% text the description and CTA extend below the film instead of rising over the product (`after/v22-hero-1440x900-text200.png`).
- Tablets: the film runs edge to edge as on phones; the stacked title rows of V2.1 are unchanged below 1024px.
- Navigation: unchanged clean chapter names; timecodes stay still beside chapter headings, and none sits on or beside the film.
- Sharpness trade-off: at 1920×1080 the film is shown at 1.42× its 1248px source (V2.1: 1.13×). In the screenshots the softening is visible only on close inspection of the facets; the 1440×900 case is 1.15×.
- Page length: at 1440×900 the page is 7,157px (8.0 screens) and at 390×844 5,477px (6.5 screens), the same as V2.1. Hiding both close-ups would save 87px (about 1%) at 1440 and adds 42px at 390 because the copy reflows; they share a row with the copy instead of adding height. The close-ups are not what makes the page long, so no chapter was cut or shortened.

Objectively observable: a 26–38% wider desktop film on every audited laptop and desktop size, edge to edge at 1024×768 and 1440×900, with the CTA still on the first screen and no word over the product. Subjective: that the opening now reads as a cinematic title card rather than a video in a box. My recommendation is to keep V2.2.

Evidence (ignored, local, `artifacts/v22-review/`): `compare/hero-*` V2.1 vs V2.2 with the film playing at 320×720, 390×844, 768×1024, 1024×768, 1280×720, 1366×768, 1440×900, 1440×760, 1920×1080 and 1920×900; `compare/frame-*` for six seeked times and the final still at 390×844, 1366×768, 1440×900 and 1920×1080; `compare/concepts-*`; `compare/full-1440.png`; `after/` reduced-motion and 200%-text heroes; `recordings/` hero-to-Signature recordings for both versions at 1440×900 and 1366×768 and V2.2 at 390×844; `filmmap/`. Measurements: `before/v21-hero-motion.json`, `after/v22-hero-*.json`. Scripts: `filmmap.mjs`, `contact.mjs`, `hero.mjs`, `frames.mjs`, `rec.mjs`, `length.mjs`, `fullpage.mjs`, `sheet.py`.

Reduced motion and no JavaScript: with reduced motion the poster takes the same full-bleed composition with no video request (`after/v22-hero-*-reduced.png`); the composition is CSS only, and the no-JavaScript regression still passes.

Verification: Svelte/TypeScript 0 errors and 0 warnings; ESLint and Prettier passed; 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 56 asset references). The Chrome suite passed 110/110 at both bases with three workers, including playback, autoplay rejection, final frame, reduced motion and no-JavaScript. The V2.1 desktop stage tests encoded the V2.1 layout (film at most 92vw, words overhanging the frame) and were replaced by V2.2 tests at 1280×720, 1366×768, 1440×900 and 1920×1080 that check the film width, the whole frame on the first screen, every word inside its safe zone and the CTA in view. All seven originals and both canonical masters matched their hashes; `static/` and the media JSON have no diff.

Not covered: Safari, Firefox, physical devices and screen readers remain Phase 4 work. Audio remains deferred.

## KAI V2.1 — Cinematic hero and editorial navigation

Branch `feat/kai-v2-1-cinematic-hero` starts from V2 at `de8d6a6b0d8a66ae94586b34f8e8370703db0520` (clean tree verified). The V2 branch is untouched as the comparison baseline; its build was kept in `artifacts/v21-review/v2-build/` and captured beside V2.1 with the same scripts.

What the browser showed in V2: on desktop the film was height-bound because "Midnight" and "Caramel" each reserved a full title row above and below it, so the film was only 46–69vw wide (990px at 1440×900, 1193px at 1920×1080) and the type dominated. The "00:00 Midnight" slate sat right beside the playing film, where it read as a stuck playback clock, and the header and footer links carried timecodes that implied a one-minute film that is really about 20 seconds long. Chapter timecodes also counted up on scroll like a running clock.

Implemented (commit `87e126d701ae74e0456ffe35dd8602151253a6c0`):

- Desktop film (from 1024px): the heading is a subgrid of the stage rows and each word overhangs the frame edge by 0.38 of its line, "Midnight" into the dark masked top-left corner and "Caramel" into the dark lower band. The rows they no longer reserve go to the film. The diagonal concept, title sizes, tagline and CTA are kept; the description now runs on one line beside "Caramel". Measured in Chrome with the film playing:

| Viewport  | V2 film           | V2.1 film         | Width gain | V2.1 scale of source | CTA on first screen |
| --------- | ----------------- | ----------------- | ---------- | -------------------- | ------------------- |
| 1024×768  | 856×483 (83.6vw)  | 921×520 (89.9vw)  | +8%        | 0.74× of 1248×704    | no → yes            |
| 1280×720  | 710×400 (55.5vw)  | 817×461 (63.8vw)  | +15%       | 0.65×                | yes → yes           |
| 1366×768  | 774×437 (56.7vw)  | 896×505 (65.6vw)  | +16%       | 0.72×                | yes → yes           |
| 1440×900  | 990×558 (68.8vw)  | 1124×634 (78.1vw) | +14%       | 0.90×                | yes → yes           |
| 1440×760  | 742×418 (51.5vw)  | 876×494 (60.8vw)  | +18%       | 0.70×                | yes → yes           |
| 1920×1080 | 1193×673 (62.1vw) | 1407×794 (73.3vw) | +18%       | 1.13×                | yes → yes           |
| 1920×900  | 874×493 (45.5vw)  | 1088×614 (56.7vw) | +24%       | 0.87×                | yes → yes           |

The film keeps its 1248:704 ratio everywhere (tested). It is never shown above 1.13× its source width in CSS pixels, so it stays as sharp as V2 at 1440 and is only slightly softer at 1920×1080. The suggested 80–90vw was not reached on 16:9 and 16:10 desktops: at 1920×1080 an 85vw film would be about 920px tall, which pushes "Caramel" and the CTA below the fold. I chose to keep the whole opening on the first screen; the film still grows by the 15–25% the brief named as a starting point.

- What the words cover: across five seeked film times (0.5, 5, 10, 15 and 19.5 s) and the final still, "Midnight" sits over the masked corner and background glow only, with the "g" descender clear of the package in the final frame, and "Caramel" sits inside the solid lower band. The small in-film "KAI Chocolate" signature is hidden on desktop because "Caramel" takes that position. The masking overlay itself (corner gradient and lower band) is unchanged, so the concealment is identical to V2.
- Timecodes: the "00:00 Midnight" slate is removed from the hero at every width, because beside the real film it read as a playback readout. Header and footer links use clean chapter names. Timecodes remain beside chapter headings (00:12–01:00) as still editorial marks; the counting animation is removed, so no clock runs anywhere. The slide-in of each chapter mark is kept. Native anchors, link names and focus behaviour are unchanged.
- Chapter-number alternative: I rendered the chapter marks as 01–05 for comparison (review only, `artifacts/v21-review/compare/alt-chapter-signature-*.png`). The numbers read as a sparse list and lose the Midnight Minute identity, while the timecodes, once they are off the navigation and away from the film, read clearly as editorial marks. I kept the timecodes.
- Mobile and tablet: the film size is unchanged at 320, 390 and 768px. Removing the slate lifts the tagline, description and CTA by 41px at 320 and 390px. No horizontal overflow at any audited width; inline playback, controls and touch targets are unchanged.
- Tests: added V2.1 regression tests for the desktop film stage at 1280×720, 1440×900 and 1920×1080 (minimum film width, word overhang limited to the masked margins, CTA on the first screen) and for clean navigation with still timecodes. No existing test was changed or weakened.

Objectively observable: larger desktop film (table above); hero CTA now in view at 1024×768; no timecodes in navigation or beside the film; still timecodes. Subjective: that the overhanging words feel more cinematic, like titles laid on a picture, and that the film now leads. My recommendation is to keep V2.1.

Evidence (ignored, local, `artifacts/v21-review/`): `compare/` holds V2 vs V2.1 side by side: `hero-*` at 320×720, 390×844, 768×1024, 1024×768, 1280×720, 1366×768, 1440×900, 1440×760, 1920×1080 and 1920×900 (real playback with the film playing, not posters); `frame-*` at 1440×900 and 1920×1080 for five seeked film times and the final still; `reduced-hero-*`; `text200-hero-*`; `nav-*` and `footer-*` at 1440, 390 and 320px; `alt-chapter-signature-*`. `recordings/` holds hero-to-Signature recordings for both versions at 1440×900 and 390×844. Measurements are in `before/v2-hero-motion.json` and `after/v21-hero-motion.json`. Scripts: `hero.mjs`, `frames.mjs`, `nav.mjs`, `rec.mjs`, `compose.py`.

Reduced motion and enlarged text: with reduced motion the hero shows the poster in the same V2.1 composition with no video request. At 200% text the desktop film keeps the existing minimum width and the hero scrolls; each title word stays on one line and nothing overflows.

Verification: Svelte/TypeScript 0 errors and 0 warnings; ESLint and Prettier passed; 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 56 asset references). The Chrome suite passed 109/109 at both bases with three workers, including the video playback, autoplay-rejection, final-frame and reduced-motion regressions. All seven originals and both canonical masters (`149A338C…D13A2`, `ED30433D…1D394`) matched their hashes; `static/` and the media JSON have no diff.

Not covered: Safari, Firefox, physical devices and screen readers remain Phase 4 work. Audio remains deferred.

## KAI V2 — Creative reinvention

Branch `feat/kai-v2-creative-reinvention` starts from Phase 3.14 at `77e9838`. The baseline was clean, and the Phase 3.14 branch is untouched as the comparison baseline. Its build was kept in `artifacts/v2-review/baseline-build/` and captured beside the V2 build with the same scripts.

Phase 3.14 limitations found in the browser:

1. Every chapter used the same grammar: a roman-numeral folio, a heading, a paragraph and one photograph beside or below it. The rhythm was tidy but read as a well-made product landing page rather than a directed campaign.
2. The film sat beside a block of copy over a gradient, so the opening looked like a hero banner with a video in it.
3. Each photograph appeared once, at one framing. The product details the brand is about (the copper lettering, the KAI emboss, the caramel bridge) were never shown close.
4. The Tasting Ritual was strong in behaviour but visually an ordinary photograph with a list beside it.
5. Light/dark alternation (dark, cream, dark, cocoa, cream, espresso) gave contrast but no pacing between immersive and quiet moments.

Concept, "The Midnight Minute": the site is cut like one commercial, timecoded from 00:00 (the film, Midnight) to 01:00 (the final shot, the Moment). Each product chapter is covered like a film edit, with a wide shot and a close-up of the same approved photograph. Storyboard: 00:00 Midnight (title sequence around the film) → 00:12 Anticipation (the sealed wrapper as a monument, title flanking it, lettering close-up) → 00:24 Geometry (quiet cream spread, whole bar plus emboss close-up, "Before the break.") → 00:36 The break (Tasting Ritual with a moving close-up lens) → 00:48 Indulgence (title set inside the full-bleed wave) → 01:00 The moment (full-width final shot, end slate, copper KAI lockup) → cocoa footer.

Implemented (commit `12fa82d0c1788213e2670d71293d56749dfa9b1c`):

- Opening: "Midnight" and "Caramel" bracket the film on a diagonal, the first above its left edge and the second below its right edge in copper. Each word owns a reserved row, so no type crosses the film; the tagline and the 00:00 slate answer "Midnight", the description and cue answer "Caramel". The film frame is sized by the stage (1060px wide at 1440×900). On phones the film runs edge to edge between the two words and the credits follow. The video component's script, sources, overlay, poster, final frame and control semantics are unchanged; only its frame width variable and the control's corner position changed.
- Navigation: header and footer links carry their chapter timecode (aria-hidden, so link names are unchanged). The header wordmark sets KAI in copper, tracked like the wrapper.
- Signature (00:12 Anticipation): from 1024px the wrapper fills the screen width and the title is split around it, "The" left and "signature" right in the dark negative space, clear of the package (37–63% of the frame, now tested). A square close-up of the copper lettering overlaps the bottom of the shot beside the paragraph and "Still sealed.". Phones get a 4:5 crop of the package with the title above.
- Geometry (00:24): the one cream spread. Whole bar at full ratio bleeding off the left, a square close-up of the KAI emboss with "Eight panels. One emboss." beside it, then "Before the break." as a large closing line that hands over to the dark Break.
- Tasting Ritual (00:36): the wide photograph, dots, ring and warm light are kept. A close-up lens beneath it (the same photograph through a square window) starts on the whole break and glides to 3× on the selected detail over 720ms; the status beside it names the detail in words. The lens is decorative (aria-hidden, empty alt) and only rendered with JavaScript. Buttons, aria-pressed, status text, touch, keyboard, no-JavaScript list and the "See the complete bar" link are unchanged.
- Liquid (00:48 Indulgence): the title and paragraph are set inside the full-bleed wave above a scrim from 1024px; below that the title reads on espresso above a tall 4:5 or 4:3 frame.
- Final Reveal (01:00 The moment): the master photograph runs the full screen width at its source ratio (1.3:1 crop below 1024px, as before), fading into espresso. Then the end slate: "Crafted for the Moment.", the copper-foil KAI and "Chocolate — Midnight Caramel" tracked beneath. The element reads as "KAI Chocolate — Midnight Caramel". The footer is now a separate cocoa band holding only the disclosure and navigation.
- Close-ups: a new `CloseUp.svelte` scales the existing WebP derivatives uniformly inside a clipped window. They request the same `sizes` as their wide shot, so the browser reuses one download.
- Motion: the opening words rise from their line (1s, staggered); chapter titles wipe up from their baseline; wide shots open like an aperture (inset 5–8% to 0) while the photograph settles from 1.05–1.08; close-ups cut in just after; timecodes tick on from the previous chapter's time; the foil highlight sweeps once. All are once-only, owned by `gsap.matchMedia`, and restored by revert (timecode text included). Liquid keeps its scrubbed drift. No pins, no scroll-linked film, no loops.

Objectively observable: new composition in every chapter; title type now beside the film instead of over it; three close-ups and a moving lens; full-width final shot; footer separated by colour; timecodes; aperture and wipe reveals; page heights (before → after) 320px 5032→5533, 390px 5020→5518, 768px 5929→6885, 1024px 5197→5473, 1440px 6801→7187, 1920px 7904→8748. Subjective: that the diagonal title sequence, the flanked wrapper and the end slate feel more bespoke and more cinematic than Phase 3.14. My recommendation is to keep V2: it is immediately distinguishable from 3.14 at every width and reads as one coordinated campaign. The longer page is the main cost.

Evidence (ignored, local, `artifacts/v2-review/`): `compare/` holds side-by-side Phase 3.14 vs V2 full pages at all six widths, reduced-motion full pages at 1440 and 390px, and viewport shots of each chapter, the Tasting Ritual with caramel selected and the end at 1440 and 390px. `before/` and `after/` hold the raw captures, `chapters/` holds motion and reduced-motion viewport shots (V2 also at 320, 768, 1024 and 1920px), and `recordings/` holds before and after wheel-scroll recordings at 1440 and 390px. Scripts: `capture.mjs`, `shots.mjs`, `compose.py`, `overflow.mjs`, `sw.mjs`.

Verification: Svelte/TypeScript reported 0 errors and 0 warnings; ESLint and Prettier passed; 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 56 references). The Chrome suite passed 105/105 at both bases with three workers. During development the browser review found real enlarged-text regressions (hero tagline colliding with "Midnight" at 768px, footer links, Geometry and Signature close-up rows, Tasting Ritual caption and liquid/signature grid minimums at 200% text); all were fixed before the final runs. Test changes follow the approved redesign: image counts (9 with the decorative lens, 8 without JavaScript), section-specific image selectors, Geometry close-up beside the bar instead of copy beside it, the closing shot full width with a dark end slate and cocoa footer, the lockup moved from footer to reveal, the hero title checked per word against the film edges, aperture clipping on the frame rather than the image, and the signature phone image now 1200w at 390px (800w at 320px). Added tests: flanked Signature title never covers the package, close-ups keep the source ratio and fill their window, Break lens sits below the photograph. All seven originals and both canonical masters matched their hashes; `static/` and media JSON have no diff.

Not covered: Safari, Firefox, physical devices and screen readers remain Phase 4 work. Audio remains deferred.

## Phase 3.14 — Cinematic art direction

Branch `feat/phase-3-14-cinematic-art-direction` starts from Phase 3.13 at `da5bf0d`. The baseline was clean. The 3.13 build was kept in `artifacts/phase314-review/baseline-build/` and captured beside the new build with the same script at 320, 390, 768, 1024, 1440 and 1920px.

Phase 3.13 weaknesses found in the browser:

1. The closing shot was the weakest moment. At 1440px the product photograph was a 900px print inside a passe-partout, and the wrapper and bar filled under half of it. At 390px the bar was about 200px tall. The frame read as a gallery print, not the last shot of a commercial.
2. The brand signed off three times in a row: a KAI mark between rules in the reveal, then the giant cream KAI in the footer. Neither looked like the copper-foil lockup on the actual wrapper.
3. Earlier chapters already work as a sequence (film, copper thread, folios I–V, light and dark cuts). No change there was clearly better in review, so they were left alone. Priority B changes are therefore limited to the closing sequence.

Concept, "the closing shot": cream title card, the complete product as the closing shot, the product line, then a cut to an espresso end card where KAI appears in the wrapper's copper-foil lockup. Four reveal prototypes were injected into the unchanged 3.13 build (`trials/`): wide (kept), full-bleed letterbox, left-aligned film titles and an espresso closing. The dark closing was striking but merged with the footer, the flaw that sank the 3.10A KAI Score proposal. Details and rejected options are in DESIGN_SYSTEM.md.

Implemented:

- Final Reveal: no passe-partout and no second KAI mark. The photograph is unframed at full frame width, capped at 84rem. Image size before to after: 1440px 928→1296px wide; 1920px 928→1344px; 768px 691→768px. Below 1024px it runs edge to edge as a centred 1.3:1 crop that keeps the wrapper, bar and caramel pieces and trims the almond bowl. The product is about 1.6× larger at 390px. At 1024px the gain is small (frame removed, same width). Both copy strings are unchanged.
- End card: copper-foil KAI over tracked CHOCOLATE, as on the wrapper. The footer copy, navigation and layout below it are unchanged.
- Motion: the closing photograph settles from 1.05 to 1 inside its frame (1.6s), and the foil highlight sweeps once across KAI. Both run once. Reduced motion shows the final state with no transform, and the highlight stays at rest.

Section heights (1440px): reveal 1002→1092, footer 396→421, page 6686→6801. At 1024px the page is 72px shorter. No horizontal overflow at any width.

Evidence (ignored, local, `artifacts/phase314-review/`): `compare-page-*`, `compare-closing-*`, `compare-reveal-*` and `compare-reduced-reveal-*` at all six widths. `before/` and `after/` hold the full-page, reveal and reveal-to-footer captures, with motion and reduced motion. `recordings/` holds before and after wheel-scroll recordings of the whole page at 1440 and 390px. `frames/` holds timed motion samples. `trials/` holds the four prototypes.

Verification: Svelte/TypeScript reported 0 errors and 0 warnings. ESLint and Prettier passed, and 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 46 references). The Chrome suite passed 103/103 at both bases with three workers. The first full run found a real regression at 200% text: the reveal crop used a rem container query that switched on at wide screens, and tracked CHOCOLATE overflowed at 320px. Both were fixed (media query; viewport-capped size) and the run repeated. Test changes: the closing-frame test now expects the unframed full-width shot, no reveal KAI mark and the title card plus shot within 900px, and its height limit moved from 1040 to 1120px. The static ratio check applies to the reveal only from 1024px. Two tests were added, for the narrow crop and for the end-card lockup and reduced-motion foil. No other assertion was removed. All seven originals and both canonical masters matched their hashes. `static/`, media JSON, video components, the hero and Perfect Break have no diff.

Not covered: Safari, Firefox, physical devices and screen readers remain Phase 4 work. Audio remains deferred.

## Phase 3.13 — Final creative refinement

Branch `feat/phase-3-13-final-creative-polish` starts from Phase 3.12 at `389c3a207657b158864e2d3bbc4f615e902ec04e`. The baseline was clean. The 3.12 build was kept in `artifacts/phase313-review/baseline-build/` and captured beside each trial with the same script at 320, 390, 768, 1440 and 1920px.

Three refinements were trialled and all three are retained:

1. Hero-to-Signature continuity. Normal scrolling showed a clear problem at 1440 and 1920px: the copper thread stopped about 100px below the chapter edge and left roughly 330px (1440) and 440px (1920) of empty column before the folio. The thread now belongs to the Signature copy column and runs from the chapter edge into the folio rule. No spacing changed: section heights are identical at 768, 1440 and 1920px. At 320 and 390px the thread meets the folio 9px sooner, so Signature is 9px shorter. The empty band under the hero cue at 768px comes from the hero's own minimum height and was left alone because the hero layout is protected.
2. Tasting Ritual photograph. The 3.12 selection light laid 50–62% espresso over everything outside a 10% circle, which flattened the shell highlights, the almond and the stone. It is now a warm multiply vignette (clear to 14%, then about 0.83 to 0.65 brightness). The surroundings recede a little and keep their colour and highlights. The copper ring, numbered tag, caption and pressed row still identify the selected detail. Timing and reduced-motion behaviour are unchanged.
3. Mobile hierarchy. At container widths of 40rem and below, the caption detail drops from 21.6px to 19.2px serif and the folio from about 2.25rem to 1.85rem, so the detail names (24px) lead. A full copper rule now opens the notes. The reserved caption height is constant across all four states: 96px at 390px and 121.6px at 320px. The 3.12 caption grew from 116 to 124px on selection at 320px and pushed the notes down. Tablet and desktop captions are unchanged.

Evidence (ignored, local): `artifacts/phase313-review/before/`, `after/` and `trials/` hold transition, Tasting Ritual state, photo and mobile-caption captures plus layout measurements. `compare-*.png` puts the key pairs side by side. `recordings/` holds before and after Chrome recordings at 1440 and 390px (wheel scroll through the hero into Signature, then three selections; touch taps at 390).

Verification: Svelte/TypeScript 0 errors and 0 warnings. ESLint and Prettier passed. 51 Vitest tests passed. Root and `/kai-chocolate` builds passed static verification (55 files, 46 references). The Chrome suite passed 101/101 at both bases with three workers, with no test changes. All seven originals and both canonical masters matched their hashes. `static/`, media JSON, video components and the hero have no diff. At 320 and 390px with 200% root text there is no horizontal overflow with reduced motion or with scripts blocked; blocked scripts leave three plain note rows and no buttons, and reduced motion leaves the light with no transition. Targets remain 48px tall on phones and 44px elsewhere.

Not covered: Safari, Firefox, physical devices and screen readers remain Phase 4 work.

## Phase 3.12 — Flagship luxury experience upgrade

Branch `feat/phase-3-12-luxury-experience-upgrade` starts from Phase 3.11 at `7b8353706714893fc50f00261b77aeb1fbe1ab7f`. The baseline was clean and matched.

Weaknesses addressed: the hero ended in an unmarked espresso gap before a second dark split layout. Every chapter repeated a heading, paragraph and image arrangement. The Tasting Ritual read as an annotated photograph, with small numbered disks over the food and a separate note list. Liquid was a reduced copy of the Signature split. The closing frame resembled the chapters before it.

Implemented: a serif hero tagline with a copper rule; a copper discovery cue and thread into Signature; a warm glow behind the wrapper; copper chapter folios I–V; a larger Signature spread that bleeds to the edge; a redesigned Tasting Ritual (see DESIGN_SYSTEM.md); a full-bleed Liquid photograph; and a centered Final Reveal with a passe-partout plate. The Tasting Ritual controls now use the handover wording: Dark chocolate shell, Golden caramel filling and Roasted almond texture. The approved Dark Cocoa, Caramel and Roasted Almond notes remain as each row's term and description. GSAP adds one once-only folio entrance and keeps a constant fill scale on the Liquid drift. The other entrances are unchanged.

Section heights at 1440px, before to after: Signature 1004→1053, Geometry 859→966, Break 985→1085, Liquid 748→1292, Final Reveal 875→1002. The hero and footer are unchanged. Liquid's growth is the deliberate full-bleed pause. At 390px the Break grows 1003→1144 because the detail rows are 44px+ touch targets. Built CSS grew by about 7.3 KB uncompressed, JavaScript by 2.1 KB and HTML by 1 KB. No requests were added.

Evidence (ignored, local): `artifacts/phase312-review/before/` and `after/` contain full-page, transition, Break and Final Reveal captures at 390, 768, 1440 and 1920px, plus 320 and 1024px after captures. Tasting Ritual captures cover each selected state and a mid-transition frame. `artifacts/phase312-review/recordings/` holds matched before and after Chrome recordings at 1440 and 390px. The recordings show the hero-to-Signature glide, three selections and the finale link. Note that Playwright element screenshots of tall sections can show the fixed skip link. In the live page it stays at y = -91px until focused.

Verification: Svelte/TypeScript had 0 errors and 0 warnings. ESLint and Prettier passed, and 51 Vitest tests passed. Both the root and `/kai-chocolate` builds passed static verification (55 files, 46 references). All seven originals and both canonical masters matched their hashes. The Chrome suite passed 101/101 at root and 101/101 at `/kai-chocolate` with three workers. Two tests were updated for the intended design change: the Tasting Ritual control names and the Final Reveal composition (centered, image above identity, ≥60% width, under 1040px tall at 1440). No assertion was removed.

At default parallelism the root suite failed 2–4 tests per run on this machine. The failures were timing-sensitive motion tests ("sensory stagger has distinct starts", "chapter motion settles … 768/1024px", "Perfect Break … 390px", "cinematic playback 1440px", "record optional-motion startup"). Each passed in repeated isolated reruns. The unmodified Phase 3.11 build failed in the same way in back-to-back runs (99/101 and 100/101, including "sensory stagger has distinct starts"). These are recorded as pre-existing load flakiness, not regressions. One real regression was found and fixed during the phase: a CSS opacity transition on the note rows fought GSAP's entrance, so the dimming moved to the rows' children.

Not covered: Safari, Firefox, physical touch devices and screen readers remain Phase 4 work. Audio remains deferred and Refined Moments.mp3 is untouched.

## Phase 3.11 — The Tasting Ritual

Phase 3.9B remains available at `8c49f1900d6949cfd5950a89b5048561db1b8bac`. The new local branch uses the existing Perfect Break still as a product map. Read the full cross-section, select a numbered point to trace the shell, caramel or almond, then follow the chapter link to see the complete bar. The selected marker, a locator inside the photograph, an underlined sensory term and a live caption stay in sync. Selecting an active point clears it. Native buttons preserve focus order and touch access. Reduced motion changes the locator immediately. The original sensory notes and Final Reveal link remain available without JavaScript.

Visual comparison at 390 and 1440px supports keeping the trial. The full source aspect ratio adds context around the broken halves and keeps the markers aligned to the food as the viewport changes. The original crop has more close-up impact. The trial trades some of that scale for an interaction that links what visitors read to what they see. No media or dependencies were added. GSAP retains its existing chapter entrance behavior. The 320ms marker travel is local CSS and runs only on selection.

The matched Chrome recordings, initial and selected screenshots and media-delivery observations are in `<local evidence folder, not in Git>/kai-phase-311/`. The trial and baseline requested the same media at 390 and 1440px in the matched reduced-motion sessions. Selecting all three points left the photograph's document position and dimensions unchanged. The page's compressed JS and CSS grew by about 1.2 KiB combined. At 320, 390, 768, 1024, 1440 and 1920px and at both normal and 200% root text, the targets measured at least 44 × 44px, did not overlap, and the keyboard activation kept visible focus without horizontal overflow. Those measurements are local Chrome observations. Physical-device, assistive-technology and cross-browser testing remain Phase 4 work. Film, original media, canonical photography and soundtrack status carry forward unchanged.

Svelte/TypeScript, ESLint, Prettier and 51 Vitest tests passed. The full root Chrome suite passed 101 tests. The targeted sensory, cinematic and smoke suites passed 41 at `/kai-chocolate`, including autoplay, pause/resume, replay, final-frame and fallback coverage at both bases. Each production build passed static verification with 55 files and 46 checked references. The root build was restored. All seven original hashes and both canonical master hashes matched. Existing presentation assets and video code have no diff from Phase 3.9B.

## Phase 3.9B — Canonical product photography trial

The local trial started from Phase 3.7D at `6d46f6e11052356b41af54b2c512bc265cfcfa7b`. Retain both candidates for review. Signature's centered, nearly face-on wrapper improves the readability of KAI and Midnight Caramel. The eight-panel bar in Geometry makes the scored pattern and single emboss visible and aligns with the Final Reveal. The alternate packaging-only outcome would keep the pyramid mold in Geometry, and the bar-only outcome would keep the botanical wrapper mismatch between Signature and Final Reveal. Retaining both baseline photos would favor continuity with the early film and sacrifice the improvement in the static chapters.

The film opening still shows the botanical wrapper and mid-film still shows deeper faceting. Both new photographs are closer to the closing shot. Perfect Break remains the source for the caramel and almond interior and still has its own shell pattern. Typography, copy, colors, all seven sections, the existing assets and film behavior were preserved. Audio remains deferred.

No candidate master or existing image derivative was modified. The established WebP workflow encodes the two externally stored, SHA-256-pinned masters into new responsive files. At 1× DPR the selected wrapper/bar widths were 800/480 at 320 and 390px, 800/800 at 768 and 1024px, 1200/1200 at 1440px, and 1672/1672 at 1920px. The two selected files total 67,094 bytes at 390px (previously 47,976) and 245,420 at 1440px (previously 143,654). Geometry’s fine ridges and textured stone account for most of the increase. The largest Geometry file is 286,726 bytes. Confirm high-DPR and slower-network delivery on real devices in Phase 4.

Chrome comparison evidence is in `<local evidence folder, not in Git>/kai-phase-39b/`. The 24 baseline/trial observations covered 320, 390, 768, 1024, 1440 and 1920px at normal and 200% root text, including 600px-tall viewports, no JavaScript and reduced motion. All images decoded with no missing requests or horizontal overflow. Delaying both trial images did not change the measured image or downstream chapter boxes at 390 or 1440px. Live GSAP samples showed Signature’s existing scale/lift/opacity transition at both widths. Geometry stayed static at 390px. At 1440px the first active sample measured a 7.81% left inset on empty scenery, with no product clipping or residual mask.

Svelte/TypeScript returned zero warnings and errors. ESLint, Prettier, 51 Vitest tests and two Python source-protection tests passed. The root and `/kai-chocolate` production builds each passed static verification with 55 files and 46 checked asset references. Each base passed all 99 Chrome tests, including movie autoplay, pause/resume/replay, fallback, natural completion, no JavaScript, reduced motion, keyboard and GSAP. The local root build was restored. The two external master hashes and all seven protected original hashes matched. Existing WebPs, film sources, stills and fonts are byte-identical to the baseline.

Phase 4 should add Safari and Firefox, physical-device and assistive-technology review, and network testing at higher DPR. Publication remains gated by artwork/fine-print review, source and generated-output rights review, and the separately unresolved media rights documented in ASSET_INVENTORY.md.

## Phase 3.7D — Final motion and interaction refinements

The implementation starts from Phase 3.7B at `70c8cda035ba216251d843c858d8395aeed99fd6` on `feat/phase-3-7d-final-motion-polish`. The Phase 3.7C audit found a right-side Geometry mask that briefly removed the end of the bar, a visible opacity dip on Perfect Break, and a footer return link that skipped the header.

- Geometry now releases a shallow left-edge inset through background scenery on desktop. The faceted frame is preserved and the inner mask clears at rest. Mobile shows the full static photograph. The two adjusted photo entrances start as they cross the viewport edge and skip the starting pose when reached by a deep link or fast jump that already exposes the photo.
- Perfect Break lifts the figure and its image together at full opacity and scale. The existing headline, supporting copy and paired, once-only sensory notes retain their timing.
- Back to top now points to the existing header through `#page-top`. Its `tabindex="-1"` lets the native fragment take focus without adding a regular Tab stop. Scroll position is zero, and the next Tab enters the header. The existing root scroll padding supports the other chapter links and stays in place.

Before evidence is in `<local evidence folder, not in Git>/kai-phase-37c/`. Phase 3.7D measurements, comparison screenshots and recordings are in `<local evidence folder, not in Git>/kai-phase-37d/`. The frame sheets reproduce the measured live CSS poses at a common scroll position so the whole visible composition can be compared. The native wheel recordings preserve playback timing. Existing hero media, typography, seven chapters, copy and disclosure carry forward. Audio remains deferred pending rights review.

Chrome frame observations at 320, 390, 768, 1024, 1440 and 1920px covered normal and 200% text and heights down to 600px. Perfect Break stayed at effective opacity 1 with the image aligned to its moving figure. At normal text size the measured first active lift was about 3.8px at 390px and 7.6px at 1440px. At approximately 250ms this had fallen below 0.1px and 0.5px respectively. Geometry at 1440px measured about 7% left inset on the first active sample and under 1% at 250ms, with no right inset. Its computed image clip was none at rest. No horizontal overflow was observed in the twelve viewport and text combinations.

Implementation commit `b192e58603f14b807383ec25f93d1321065f9973`. Svelte/TypeScript reported zero errors and warnings. ESLint, Prettier, 51 unit tests and 99 Chrome tests at each of `/` and `/kai-chocolate` passed. This includes first-frame, resize, reduced-motion, fast/reverse-scroll, once-only, no-JavaScript, touch and native keyboard focus checks. The existing autoplay, pause/resume/replay, natural-ending, poster and playback-failure checks passed. The root and subpath production builds each verified 47 files and 46 asset references against the publication allowlist. The root build was restored, and all seven original media SHA-256 hashes and sizes matched. Git whitespace checks passed.

Phase 4 still needs Safari and Firefox, physical mobile devices, assistive-technology review and performance profiling under representative device and network conditions.

## Phase 3.7B — Luxury Editorial

Implemented the approved Direction A from the clean Phase 3.6B baseline `d705642b8f41a5db8c81fdc6d8782fd3ebc5a436` on `feat/phase-3-7b-luxury-editorial`. The seven-section sequence now has warm cream at Geometry and Final Reveal, with the espresso Break and existing cocoa Liquid transition between them.

- Geometry enlarges the asymmetric photograph and keeps its faceted corner in empty background. The larger desktop frame trims vertical scenery and keeps the complete bar. Narrow viewports contain the image at its native proportions. Copy precedes the photograph on mobile in the same order as the HTML.
- Perfect Break places the headline above the caramel photograph and pairs the photograph with a vertical sensory column on desktop. The intentional edge crop protects the central caramel bridge and almond pieces. Tablet and mobile stack the image and notes in a continuous reading order.
- Final Reveal uses the established tagline above a larger uncropped photograph. A smaller KAI signature and the established product identification support the full ensemble. The actual footer remains a separate section.
- GSAP keeps its existing ownership, timings, once-only behavior and fallbacks. Geometry and Final heading selectors follow the new markup. Their cream-field text remains fully opaque during entrances. Hero, Signature, Liquid, footer, typography, palette, editorial copy and asset identities carry forward.

Chrome review covered 320, 390, 768, 1024, 1440 and 1920px with short heights down to 600px and 200% text. The 320px Geometry heading keeps its longest word intact at 200%. Cream and espresso give about 15.9:1 contrast. Full-page and chapter comparisons show the stronger light/dark rhythm and more prominent complete product, while retaining the established opening. The narrowest enlarged-text Break takes extra vertical space as its text and notes reflow.

Evidence is external at `<local evidence folder, not in Git>/kai-phase-37b/`. The comparison files `comparison-1440-chapters.png`, `comparison-390-chapters.png`, `comparison-1440-page.png` and `comparison-390-page.png` pair the two phases. The baseline full-page capture can show the existing skip link during Chromium full-page capture. The final review hides the unfocused link for screenshots only. The site retains its normal keyboard behavior.

Interim Chrome runs found responsive source rounding in the narrow Geometry crop and a missed sampling window in a mask-interruption test. Containing narrow images preserves the entire source. The mask test now waits for fonts, crosses the trigger directly and samples the actual active mask before changing the viewport or motion preference. The cleanup assertions and separate native-scroll coverage remain in place.

Implementation commit: `4371a5e67220b3f7823c82c3b9461545cfbe4d5b`. Final Svelte/TypeScript check reported zero errors and warnings. ESLint and Prettier passed. Vitest passed 51 tests across five files. Installed Chrome passed 94 of 94 tests at each of `/` and `/kai-chocolate`, including the existing video, keyboard, GSAP and fallback suites. Both production builds and static checks passed with 47 files and 46 asset references each. The root build was restored. The seven original sizes and SHA-256 hashes matched, and static verification confirmed the exact approved delivery assets. Worktree and staged whitespace checks passed. Main stayed at `d5a1086990c65658f44a6e478343d5da124ea98d`.

The packaging and bar artwork inconsistencies documented in Phase 3.7A remain visible. Next validation should prioritize real phones and Safari, keyboard and screen-reader reading order, and approval of a canonical product reference before any new imagery. The silent film, poster and final still remain the approved versions. Soundtrack use remains deferred while publication rights are unresolved.

## Phase 3.6B � cinematic chapter storytelling

Preflight verified clean feat/phase-3-6a-sensory-storytelling at f8d64cb5dfb864d95bf8b1d97d9bbb37cb0e1f89. Created feat/phase-3-6b-cinematic-storytelling from that exact HEAD. main remains d5a1086990c65658f44a6e478343d5da124ea98d; no remote, merge, push, deployment or history rewrite. Implementation commit: e0627ec04dff44303866696be0a17584c4d7c431. Documentation is a separate local commit; its final hash is reported in the handoff/Git log.

Observed baseline weaknesses: most text used the same .75s vertical entrance; the Geometry parallax and Break .985�1 scrub scale were barely noticeable during natural scrolling. The new sensory information was entirely static. These are motion/art-direction judgements based on actual before recordings, not functional defects. Existing film, static layout, native scrolling, reduced-motion and once-only intent already worked.

Implemented storyboard:

- Anticipation: preserve the hero opening, photograph/video sources, player, overlays and controls exactly.
- Identity: package photo gets a readable .85s lift/scale/exposure; title and supporting copy enter on their own visible positions. Desktop travel28px, mobile14px.
- Discovery: replace Geometry's continuous parallax with one short directional edge mask (.85/.65s desktop/mobile,18/6% initial right inset), clear clipping at completion, and use a complementary horizontal title entrance. No competing image transform or exposed moving edge.
- The Break: strengthen the complete image's finite reveal (.95/.75s, scale.97/.985,16/8px lift), then emphasize the heading and sensory sentence/header through short own-entry transitions. Keep the caramel/almonds and existing title layout clear.
- Sensory detail: move each whole ordered-list item, keeping term/description paired. Desktop18px/.6s with.1s indexed offsets; mobile10px/.55s with.07s offsets. Each item waits for its own visible entry on tall/enlarged mobile content. Completed items do not replay on reverse scrolling, repeated navigation or breakpoint changes.
- Flow: preserve the already effective liquid-image drift (�18/6px, scale.99�1) and soft text entrance. No added mask/loop/lighting effect.
- Resolution: calm .9s complete-ensemble lift with short title/identity entrances, preserving the paired desktop and stacked mobile layout. Footer stays static.

Architecture: only src/lib/motion/runtime.ts changes in production. Keep the lazy client action, context/matchMedia lifecycle, reduced variants and WeakSet completion intent. Finite paused timelines are created in the owned context before callbacks. Pending units retain resting CSS; entry prepares starting poses before delayed movement, avoiding a first-frame stagger jump. Above-viewport/focused content settles. Revert cleans styles and owned diagnostic attributes; repeated stop is safe. No page content is globally hidden, no focus movement, pins, scroll hijacking, infinite loops, extra library or video/GSAP coupling.

Changed files (exact): AGENTS.md; src/lib/motion/runtime.ts; tests/chapter-motion.spec.ts (new); tests/motion.spec.ts; tests/art-direction.spec.ts; tests/sensory.spec.ts; README.md; PROJECT_PLAN.md; PROJECT_STATUS.md; DESIGN_SYSTEM.md. ASSET_INVENTORY.md is unchanged. Existing components, page copy, layouts, IDs, navigation, header, footer, video components/policy, typed media manifest, static/, fonts, package.json, pnpm-lock.yaml and global CSS have zero diff. GSAP/ScrollTrigger remain3.15.1; no dependency install.

Evidence outside the repository:

Root: <local evidence folder, not in Git>/kai-phase-36b/

- before/390-journey.mp4, before/768-journey.mp4, before/1440-journey.mp4: actual baseline Chrome wheel scrolling through Signature, Geometry, Break, sensory band, Liquid and final.
- after/390-journey.mp4, after/768-journey.mp4, after/1440-journey.mp4: matched final-code journeys, not still-image slideshows. Timestamp maps in each W-timeline.json and original timed frames in frames-W/ retain capture evidence.
- before/ and after/: W-{signature,geometry,break,sensory,liquid,reveal}-{early,middle,rest}.png for W390/768/1440. Scroll position and event timing differ slightly during real browser input; these are observational comparisons, not pixel-identical performance benchmarks.
- after-notes/{390,768,1440}-journey.mp4 and corresponding sensory early/middle/rest PNGs: fresh-page isolated note entrances. The main journey can trigger notes during the Break exit, so these supplementary clips make the actual sequence easier to inspect.
- inspector/: desktop/tablet/mobile fold and page sheets (seven images), report.json. All seven sheets and representative before/after timed entrance frames were opened and reviewed.
- performance.json: local native-wheel/RAF/CLS measurements with optional runtime enabled and blocked,390/1440px.
- Project artifacts/phase36b-*.log contain actual CLI output; test-results/ contains ignored Playwright evidence. All temporary evidence stays out of commits/public output.

Visual comparison (author assessment): the mask gives Geometry a brief discovery gesture rather than more image drift. The Break has a more legible arrival and the notes now create an observable, paired three-beat continuation. The strongest difference is temporal hierarchy, not a changed resting layout. Desktop notes can stagger together; stacked mobile text is revealed only as it is reached. Complete product frames and existing negative space remain. Hero remains the dominant visual moment; the effective Liquid contrast and static footer were intentionally retained. Source artwork continuity and the limits of animating static photography remain; no invented physical chocolate action is attempted. Design8.2, usability8.3, creativity7.6, content8.4; weighted8.13. These are internal art-direction judgements, not awards/user-study findings.

Verification record:

- New Geometry-progression and sensory-once regressions were observed failing against baseline before implementation. First-frame sampling later exposed a delayed-note pose jump; the additional regression failed, then passed after preparing owned poses at timeline entry.
- A focused interim54-test run had47 passes/7 failures: six new viewport cases assumed scrollIntoViewIfNeeded crossed the88% activation line or expected paused rather than the protected video's static reduced-motion state; one partial-failure fixture inherited live diagnostic attributes. Correct tests cross the actual line, verify explicit pause intent through the static/re-enabled state, and strip inherited fixture state. No production playback logic or assertion gate was weakened. Corrected new chapter suite17/17 passes.
- Final pnpm check:0 errors/0 warnings; pnpm lint and pnpm test pass (51 unit tests/5 files). pnpm format:check passes. Both pnpm build / pnpm verify:static and pnpm build:pages / pnpm verify:static /kai-chocolate pass:47 files/46 references at each base. Root build was restored after subpath verification. Build output only reports the existing NO_COLOR/FORCE_COLOR environment warning.
- Full root Chrome suite94/94 passes (runner1.6m), and the full prefixed Chrome suite94/94 passes (runner1.6m), including17 new chapter tests at each base. Existing motion/art-direction/sensory assertions specific to retired Geometry parallax or static notes were replaced with completion, unclipping, real retained-Liquid scrub and preference-reset checks. No fallback/video test was removed or skipped.
- Coverage actually exercises six widths320/390/768/1024/1440/1920,600px-short viewports,200% enlarged text, semantic content/reading order, paired notes, native wheel/fast/reverse scroll, repeat chapter links, resize, active-mask interruption, pending-stagger reduced-motion changes, initial reduced motion, no-JavaScript, module failure and partial setup failure. Repeated real mount/stop cycles verify no later style writes, residual masks or owned diagnostic attributes. Keyboard navigation/focus and section targets remain covered.
- Video regressions execute actual muted inline autoplay, pause/resume/replay, full natural completion and final still, poster/rejection/network/decoding/timeout/codec fallbacks, visibility and explicit user-intent handling, reduced-motion source avoidance and no-JavaScript static hero. Protected source files and delivery bytes remain unchanged; no audio element/control/MP3 enters public output.
- Static verification enforces exact approved publication image/video/font bytes and notices, resolves assets under each base, and excludes private originals. Seven source names, sizes and SHA-256 hashes match ASSET_INVENTORY.md. No original/derivative/font binary is modified or staged.
- Independent fresh-context read-only reviewer found no blocker. Its suggested mid-animation breakpoint/reduced-motion coverage was added and passed. Final time-zero pose preparation was reviewed again without a blocker; reviewer did not claim to rerun tests.
- Inspector0 failures/3 reviewed warnings: preserve required cream;13 measured fluid sizes reflect existing responsive roles; proper-name h1 has an explicit visible18px product description. No new decoration or visual exception is introduced.

Local performance observations: optional dynamic GSAP/runtime chunk118653 bytes (118.65KB), build-reported gzip46.32KB, versus prior116.02/45.61KB. The separate default-zlib measurement in performance.json is45932 bytes; compression settings differ, so use build-reported figures for the before/after comparison. Route JS17.91/7.10KB and page CSS10.06/2.61KB remain unchanged. The small runtime increase is lazy-loaded and not requested for initial reduced motion. Native-wheel sampling in installed desktop Chrome at390/1440px, runtime enabled/blocked, observed no frames over50ms; p95 RAF intervals6.2�6.3ms. Observed CLS was.00017227 at390px and.00002854 at1440px in both modes. These are single local headless runs without CPU/network throttling, not real-device frame-rate or startup benchmarks. Existing startup-observation browser coverage records actual video startup and resources without imposing an artificial performance threshold. The prefixed suite observed playback at512.2ms with optional motion and539ms when blocked in this one sequential sample; this does not establish a speed improvement or a controlled network benchmark. Real film autoplay remains verified independently. Lifecycle tests check repeated mounts and post-destroy writes; no heap-profile proof of absence of all memory leaks is claimed.

Remaining limits/gates: Chrome emulation only, not Safari/Firefox/iOS or physical mobile certification; no screen-reader audit or controlled network/thermal benchmark. Existing very narrow200% headings may wrap within words under the preserved overflow policy. Dreamina presentation/overlay permission remains user-reported and not independently verified; publication-rights review remains a deployment gate. Suno soundtrack rights remain unresolved; optional explicitly enabled audio is deferred and not implemented. No deployment or Phase3.6C work has begun.

Recommended Phase3.6C, subject to separate approval: real-device/Safari reduced-motion and playback checks; keyboard/screen-reader review; slower-device timing and startup profiling; remove/shorten any reveal that real users find distracting. Keep existing video/media, once-only content and native scroll, and resolve publication rights before deployment. No additional effects are required merely to show technical complexity.

## Phase 3.6A — luxury storytelling and sensory experience

Preflight matched exactly: clean feat/phase-3-5b2-signature-art-direction at f10bc2f788f71dad0760f3e8b62186de6c65d51b, no remotes; main remains d5a1086990c65658f44a6e478343d5da124ea98d. Created feat/phase-3-6a-sensory-storytelling there. No merge, push, history rewrite, remote or deployment.

Implementation commit: `c2fbc98c958d1f1b7bcb08ea94cfba69893f5c5f`. Documentation is a separate local commit; its final hash is reported in Git log and the handoff.

Implemented a meaningful editorial layer within the existing seven sections, not a new gallery/layout overhaul. Hero retains anticipation and accurate ingredient identity; Signature introduces the midnight mood/copper contrast; Geometry makes the facets an invitation to discovery; Perfect Break names snap/caramel/almond texture and adds a compact sensory profile; Liquid invites the moment to linger; the unchanged ensemble/tagline concludes that invitation. Footer retains the fictional-brand/independent-portfolio disclosure. All established headings, captions and navigation labels remain unchanged.

Exact wording changes (line breaks normalized):

- Signature before: "Copper lettering and espresso tones frame Midnight Caramel."
- Signature after: "Midnight Caramel begins in shadow. Copper lettering catches the light against espresso tones, offering a first glimpse of the contrast within."
- Geometry before: "Faceted dark chocolate, defined by light."
- Geometry after: "Light traces the ridges; shadow settles into the facets. A sculptural surface to explore, before the first snap breaks the stillness."
- Perfect Break before: "Beneath the dark chocolate shell: caramel and roasted almond pieces."
- Perfect Break after: "A delicate snap. A ribbon of golden caramel. The crunch of roasted almonds."
- Liquid before: "Sharp facets give way to flowing chocolate."
- Liquid after: "Glossy chocolate folds into sweeping curves. Warm highlights linger on the surface, letting the moment last a little longer."
- New header/context: "Sensory notes" / "An imagined tasting profile."
- New ordered notes: "01. Dark Cocoa" / "Deep, rich character."; "02. Caramel" / "Golden sweetness."; "03. Roasted Almond" / "A satisfying crunch."
- Retained hero: "Midnight Caramel", "Crafted for the Moment.", "Dark chocolate, caramel and roasted almond pieces."; retained final: "Crafted for the Moment." and "KAI Chocolate — Midnight Caramel". Existing footer and "Before the break." caption remain verbatim.

The notes are creative descriptors for a fictional product, not actual taste-test findings. Dark Cocoa describes the established dark chocolate; no additional ingredient, manufacturing process, certification, award or commercial claim was introduced. The imagined-profile qualifier is visible, not only documented.

Presentation/architecture:

The existing Break caption area becomes a wrapping editorial band. Its primary sentence sits beside a native ordered list on wide screens. Each list item contains a semantic term/description pair; decimal-leading-zero copper markers communicate sequence, cream carries reading text. Smaller containers use compact rows; rem-based flex items wrap to a stack when text needs more room. A 32rem note-container threshold gives sufficiently wide layouts three columns. No cards, icons, dividers, new color panels or major sections. Heading/primary-p/image relationships and every media source remain intact.

A local readonly typed array supplies the three terms/descriptions. Semantic dt/dd and an inline context span deliberately avoid the existing .break-copy p animation selector. Browser checks confirm new containers/items/terms/descriptions stay opacity1/transform none while the existing runtime operates. No GSAP, scroll, playback, hero, final, footer, global CSS or dependency changes. The static .sensory-note hooks are preparation only; Phase 3.6B is not implemented.

Actual responsive evidence:

Chrome before/after captures at 320x740,390x844,768x1024,1024x768,1440x900 and1920x1080 show no horizontal overflow or page exceptions. Normal/enlarged text at600px height was also checked. At 1440px Break grows1052.19→1106.39px and at 1920px1339.94→1394.14px:54.20px additional height for all new sensory information. Signature/Geometry/Liquid retain their prior desktop heights. At1024px Break grows865.63→946.22px; at 768px650.16→825.42px; at 390px456.16→649.72px; at 320px472.78→823.13px. Narrow growth is genuine stacked content, not a spacer or fixed-height scene. New paragraphs fit the established bounded text measures; the images remain dominant.

The first fixed-column mobile note layout visibly overlapped at200% text and failed320/390px regressions. Wrapping rem-based flex rows corrected it; the tests were retained and strengthened with term/description bounding-box overlap assertions. Enlarged text is allowed to expand vertically; existing long display headings can wrap within words at 320px rather than being clipped or silently reduced. Element screenshots can displace the pre-existing fixed skip-link; normal viewport behavior and existing keyboard checks remain the authority, as documented in Phase 3.5B.2.

Verification:

- Missing-note browser regression failed against baseline, then passed after implementation. First enlarged-text pass:2 failures/6 passes, exposing the mobile column issue. Corrected focused suite:8/8 passed, including the strengthened overlap assertions.
- pnpm check:0 errors/0 warnings. pnpm lint, pnpm format:check and pnpm test passed;51 unit tests/5 files.
- Root pnpm build and pnpm verify:static passed:47 files/46 references, approved media/font hashes and notices only. Full root Chrome suite:77/77 passed (runner reported 1.2m); focused final content suite8/8 passed in 12.5s. No existing tests were removed, weakened or skipped.
- Prefixed pnpm build:pages and pnpm verify:static /kai-chocolate passed:47 files/46 references. Full prefixed Chrome suite:77/77 passed (runner reported 1.1m).
- Coverage includes six-width native list semantics/heading structure,100%/200% text and600px-high no-JavaScript content, label/description separation, complete visible profile, no audio/video requests in disabled-playback contexts, static notes during motion, live reduced-motion changes, existing native scrolling/reversal/cleanup/loader failure and keyboard/navigation checks.
- Existing video regressions actually execute muted inline autoplay, pause/resume/replay, full natural completion/final still, poster/autoplay-rejection/network/decoding/timeout fallbacks, visibility/user-intent protection and no-JS/reduced-motion avoidance. Regressions passed at both bases; all video components, policy and media bytes are unchanged.
- Independent read-only review found no blocker. Its optional overlap-coverage suggestion was implemented and passed. No unsupported product assertion or accidental note animation was found.
- Visual inspector:0 failures/3 reviewed warnings. Retain the mandated cream palette;13 measured fluid font sizes include the new small note-term role; the proper-name h1 has the explicit18px product description. Seven generated fold/page sheets were opened and reviewed. Reused existing photographic direction, seed1920725742; no new imagery/stock/font assets or direction redraw.
- Original integrity:all seven exact audited names, sizes and SHA-256 hashes match. Static output verification enforces unchanged delivery media/font hashes. No original/private soundtrack enters the build. Protected paths have zero Git diff:static/, media metadata/policy, font binaries, motion runtime, hero/header/footer/final, video components, package/lock and global CSS.
- Staged name/text and whitespace checks passed before local commits; only intentional source/tests/documentation are included.

Build footprint:route JS17.91KB raw/7.10KB gzip versus the preceding Phase 3.5B.2 route16.74/6.57KB. Current page CSS10.06/2.61KB versus9.04/2.38KB. GSAP chunk remains116.02/45.61KB and media/font payloads are unchanged. No new network dependency or animation work was introduced. These are build measurements, not a controlled device/network performance benchmark.

Exact modified files (ten):AGENTS.md; README.md; PROJECT_PLAN.md; PROJECT_STATUS.md; DESIGN_SYSTEM.md; src/lib/components/sections/Signature.svelte; src/lib/components/sections/Geometry.svelte; src/lib/components/sections/PerfectBreak.svelte; src/lib/components/sections/LiquidIndulgence.svelte; tests/sensory.spec.ts (new). ASSET_INVENTORY.md remains unchanged because identities, derivatives and rights status did not change.

Evidence outside repository:

<local evidence folder, not in Git>/kai-phase-36a/

before/:four affected chapters at all six widths, full390/1440 and metrics.json. after/:matching chapters/full pages, enlarged-text Break captures and final metrics.json. inspector/:seven desktop/tablet/mobile fold/page sheets and report.json. Build/browser logs remain ignored under artifacts/; test traces/screenshots remain ignored under test-results/.

Future Phase 3.6B recommendations only:consider a short once-only entrance for the sensory header and a restrained list-item stagger; animate each term/description as one unit, preserve full content before JavaScript, reuse existing context/matchMedia cleanup and completed-intent behavior, and disable movement under reduced motion. Coordinate chapter text/photo entrances without delaying reading or seeking/restarting the film. No new motion sequence is implemented now.

Audio remains deferred; no MP3, audio element, toggle, playback logic or soundtrack dependency was added. Future optional music still requires explicit user interaction, separately approved video/audio coordination and finalized publication rights. Dreamina authorization remains user-reported/not independently verified; publication clearance remains open. Browser evidence is Chrome, not Safari/iOS/Firefox/physical devices or a formal screen-reader audit. No Phase 3.6B/4/5, merge, push, remote or deployment has begun.

## Archived Phase 3.5B.2

## Phase 3.5B.2 — signature art direction

Baseline verified exactly: clean feat/phase-3-5b-visual-editorial at322cbc6f0ab700ae7522cb1eb5ffaad6ad2f6fc5; main remains d5a1086990c65658f44a6e478343d5da124ea98d. Created feat/phase-3-5b2-signature-art-direction from that HEAD. No remote, merge, push, history rewrite or deployment.

Implementation commit: `0589897cb25ddc9a1a7c26c3a91b7c61b78fbc84`. Documentation is a separate local commit; its final hash is available in Git log and the handoff.

Actual changes:

- Perfect Break: the existing title now shares the empty upper-left photographic field on containers>=68rem, with a localized neutral radial scrim. The caramel bridge/almonds remain unobstructed; the whole source composition remains visible. Narrow/enlarged-text layouts place the title above the complete image and the description below. DOM heading/description/image order remains logical. The first linear scrim trial had a visible rectangular boundary and was rejected; the final radial fade is transparent at its edges.
- Geometry: a>=56rem container switches to an image-left/copy-right study. A2.15:1 image box trims empty background/stone while preserving full horizontal coverage and the bar's vertical bounds. Smaller containers use the entire original landscape composition; mobile stays full bleed. Existing focal metadata, source files and±3/8px motion remain unchanged. Live scrolling exposed clipping in the first overflow-hidden frame; a failing regression reproduced it, and removing unnecessary frame clipping restored intact image movement.
- Final Reveal: a wrapping20rem/30rem flex composition pairs the tagline with the complete product ensemble. A local smaller heading scale and balanced padding replace two separated desktop stages. No absolute-positioned text, crop, CTA or new interaction. At1440x900 the section is642.59px rather than1286.34px; at1920x1080 it is811.30px rather than1618.25px. The complete closing composition now fits those viewport heights. At390x844 it is531.27px versus505.77px; mobile was deliberately not forced shorter.
- Signature and Liquid retain their existing image scale/color-block treatments after browser review. Hero, header, video components, navigation, footer, GSAP runtime, global styles, fonts and brand colors are unchanged.
- Editorial changes:none. Every visible heading/body/label is retained. The final em dash uses an equivalent HTML entity; rendered wording remains "KAI Chocolate — Midnight Caramel". The fictional disclosure remains unchanged. No developer/technology content or fabricated claims were added.

Observed browser evidence and design assessment:

Chrome was inspected at320x740,390x844,768x1024,1024x768,1440x900 and1920x1080, plus600px-high layouts at100%/200% text. Normal motion was inspected through actual wheel scrolling, reversal and captured parallax states; static comparisons use reduced motion. No horizontal overflow or page exceptions appeared in the six final screenshot samples. The16 new regressions verify three composition outcomes,12 no-JavaScript normal/enlarged-text combinations and a live parallax-edge case. Geometry's full-frame fallback is explicitly asserted when its desktop query is inactive. Existing keyboard/focus/native-navigation and initial/live reduced-motion behavior remains covered.

Author judgement: the Break title and caramel now form one memorable image rather than an image followed by a caption block. Geometry changes visual perspective without pretending the available source is a new macro photograph. The final image and tagline read together as a closing advertisement. Mobile remains deliberately simpler. Those aesthetic judgements are supported by screenshots, not claimed as objective scores or external approval. Full visual rubric/limits are in DESIGN_SYSTEM.md.

A conservative1440px background sample over the entire Break heading rectangle measured at least8.16:1 cream contrast. Existing solid palette contrast is unchanged. Narrow320px/200% text can wrap long words under the existing overflow policy, but headings remain visible and scrollable with no clipping; this is not a claim of perfect two-line wrapping at every text enlargement. One element screenshot included a displaced fixed skip-link; an actual viewport capture and DOM inspection confirmed the unfocused link remained offscreen (bottom−75.39px), not a live heading obstruction.

Verification (completed results):

- Baseline pnpm test:51/51 unit tests. Final pnpm check:0 errors/0 warnings; pnpm lint and pnpm format:check passed; pnpm test:51 tests in5 files passed.
- Three layout tests were observed failing against the baseline, then passing after implementation. The parallax-edge test failed with geometry-window as its clipping ancestor, then passed after the scoped correction. No existing assertions were removed or weakened.
- The first new no-JavaScript test harness timed out on Playwright addStyleTag's load event despite loaded fonts/images. A focused diagnosis confirmed the harness issue; synchronous root font-size assignment corrected it. No application workaround was added.
- Root pnpm build and pnpm verify:static:passed,47 files/46 asset references. Final root pnpm test:e2e --workers=3:69/69 passed in46.3s.
- Prefixed pnpm build:pages and pnpm verify:static /kai-chocolate:passed,47 files/46 asset references. Final prefixed Chrome suite:69/69 passed in41.5s.
- Video regressions actually execute muted inline autoplay, pause/resume/replay, full-duration natural completion/final still, poster/autoplay-rejection/network/decode/timeout fallbacks, visibility/user-intent protection, reduced-motion no-download and no-JavaScript fallback. All passed in both final root and prefixed suites; video implementation/source/delivery bytes were not changed.
- Frontend inspector:0 failures/3 reviewed warnings with approved palette and photo-legibility treatment. Mandated cream is retained;12 measured fluid sizes serve existing roles plus the Break/closing hierarchy; the proper-name h1 has the explicit18px ingredient description. Static taste lint separately flags the radial gradient; its documented neutral-photo-legibility exception applies. It is not a decorative background. Seven inspector sheets were opened and reviewed.
- pnpm verify:assets:all seven exact original names/sizes/SHA-256 match. Static verification also validates all approved derivative/font hashes and notices, and excludes original/private soundtrack files. Git diff is empty for static/, media/manifest/policy metadata, font binaries, video components, GSAP runtime, hero/header/footer, Signature/Liquid, package/lock files and global CSS.
- Git whitespace and staged name/text review passed before the local commits. No original, binary, secret, generated output or test evidence is included.

Performance observations (local, not a device/network benchmark):

No dependencies, runtime effects or media bytes were added. Route JS is16.74KB raw/6.57KB gzip versus Phase3.5B.1's16.40/6.53; page CSS is9.04/2.38KB. The separate GSAP chunk remains116.02/45.61KB. During actual wheel scrolling/reversal,390px recorded CLS0.0001723,383 sampled frame intervals, median6.1ms/p95 6.1ms/max18.2ms;1440px recorded CLS0.00002854,396 intervals, median6.1ms/p95 6.2ms/max24.1ms. Both preserved the explicit video pause and had no overflow. These single local samples cannot establish causal speed improvements or certify low-power phones or slow networks.

Exact modified files (nine):

- AGENTS.md
- src/lib/components/sections/PerfectBreak.svelte
- src/lib/components/sections/Geometry.svelte
- src/lib/components/sections/FinalReveal.svelte
- tests/art-direction.spec.ts (new)
- README.md
- PROJECT_PLAN.md
- PROJECT_STATUS.md
- DESIGN_SYSTEM.md

ASSET_INVENTORY.md stays unchanged: no media/rights metadata changed. Original and optimized image/video/poster/final assets remain byte-for-byte intact. No soundtrack, audio element/control, playback coordination or audio dependency was added. Future optional user-enabled audio remains deferred pending licensing and separately approved behavior.

Evidence outside repository:

<local evidence folder, not in Git>/kai-phase-35b2/

- before/:affected sections at six requested widths, full390/1440, metrics.json; captured after actual motion/scroll inspection. Earlier Phase3.5A/B.1 records remain alongside this directory.
- after/:three affected sections at each width, corresponding text200-short captures, full390/1440, normal-motion Geometry frames, contrast background/region and scroll-observations.json. Actual enlarged-text viewport evidence distinguishes element-capture artifacts from application behavior.
- inspector/:desktop/tablet/mobile folds, four page sheets and report.json. Root/prefixed build and Chrome logs remain ignored in artifacts/.

Remaining limits: Chrome only; no physical Safari/iOS/Android/Firefox validation, controlled low-bandwidth test or formal assistive-technology audit. Existing packaging/bar artwork continuity differences remain; no source alteration was authorized. Dreamina presentation authorization remains user-reported/not independently verified, and publication clearance remains a deployment gate. Suno soundtrack rights remain unresolved. No Phase4/5, audio or publishing work is authorized by this completion.

## Archived Phase 3.5B.1

## Phase 3.5B.1 — luxury visual and editorial refinement

Verified starting state: clean feat/phase-3-cinematic-motion at f03a08b9a4d71dcf9ed6970703c64c6230849a63, no remotes. Created feat/phase-3-5b-visual-editorial there. Main remains d5a1086990c65658f44a6e478343d5da124ea98d; no merge, push, history rewrite or deployment.

Implementation commit: `392ab25753debc1b216366f45ea1194a34695846`. Documentation is a separate local commit; see Git log for its final hash.

Implemented only the approved hero responsiveness, chapter copy and small Perfect Break spacing refinement. Instrument Serif, Manrope, palette, seven sections, static architecture, GSAP runtime and every media byte remain unchanged. No dependency install or lockfile change.

Visual findings (actual Chrome screenshots):

- At 1000px/900px height, the old 128px headline and1093.36px hero become 72px and881.69px. At 1001px the headline stays 72px and the hero 800px. The unwanted 56px type jump is gone; the remaining81.69px section-height difference is the deliberate stacked-film/desktop-overlay layout change, not a claimed continuous-height transition.
- Phone 390px/844px hero remains 716px; heading changes74.1→72px. Desktop 1440px/900px remains93.6px heading/800px hero, and 1920px/1080px uses 112px/980px. Short 1000px/600px hero expands naturally to881.69px rather than clipping; tall 1000px/1100px uses 972px. No overflow or page exceptions in screenshot samples.
- The first tablet grid trial broke title words at 200% text / 768px. A failing regression reproduced it; wrapping flex with 16rem bases stacks at enlarged text and retains two-line title. Default tablet title/message remains side by side. No global typography change.
- Full-page390/1440 comparisons show clearer chapter differentiation and fewer repetitive paragraphs. Perfect Break's existing full-width photograph already strongly exposes the caramel/almonds; retained its framing and reveal. Reduced copy gap56→40px desktop/32→24px mobile connects image and text without new effects. Final/footer remain deliberately unchanged.

Editorial changes (line breaks normalized):

- Hero description: "Dark chocolate with caramel & roasted almonds." → "Dark chocolate, caramel and roasted almond pieces."
- Existing hero anchor: "Explore the chocolate" → "Discover the details"; same destination, no new interaction.
- Signature: "Midnight Caramel. A dark chocolate bar with caramel and roasted almonds, wrapped in the warmth of copper." → "Copper lettering and espresso tones frame Midnight Caramel." Removed the generic secondary "A contrast, inside and out."
- Geometry: "Angular planes catch the light. A faceted surface gives the chocolate its distinctive silhouette." → "Faceted dark chocolate, defined by light." Caption "The surface, before the break." → "Before the break."
- Perfect Break: "A dark chocolate shell opens to caramel and roasted almonds. A closer look at what lies within." → "Beneath the dark chocolate shell: caramel and roasted almond pieces."
- Liquid heading "Liquid indulgence" → "From form to flow"; body "A different expression of chocolate. Flowing contours and copper-lit highlights, held in a single moment." → "Sharp facets give way to flowing chocolate."
- Hero product heading, established Signature/Geometry/Break headings, final "Crafted for the Moment." and fictional-brand disclosure are preserved. No manufacturing or commercial claims added.

Changed files:

- src/lib/components/StaticHero.svelte
- src/lib/components/sections/Signature.svelte
- src/lib/components/sections/Geometry.svelte
- src/lib/components/sections/PerfectBreak.svelte
- src/lib/components/sections/LiquidIndulgence.svelte
- tests/refinement.spec.ts (new:11 browser regressions)
- tests/cinematic.spec.ts and tests/smoke.spec.ts (updated text expectations only)
- AGENTS.md, README.md, PROJECT_PLAN.md, PROJECT_STATUS.md, DESIGN_SYSTEM.md

ASSET_INVENTORY.md remains unchanged because names, hashes, derivatives and rights status have not changed.

Verification:

- The breakpoint regression failed before implementation (56px discontinuity), then passed. Enlarged tablet test failed at 768px before wrapping flex, then passed.
- pnpm check:0 errors/0 warnings. pnpm lint and pnpm test passed;51 unit tests/5 files. pnpm format:check passed after documentation updates.
- Root pnpm build and pnpm verify:static passed:47 files/46 asset references, exact approved public hashes/notices, no original/private audio. Final root Chrome suite:53/53 passed in45.3s.
- Prefixed `pnpm build:pages` and `pnpm verify:static /kai-chocolate` passed: 47 files / 46 references. Prefixed Chrome suite: 53/53 passed in 47.4s, including actual playback, no-JS and correct media URLs.
- Chrome includes 320/390/768/1000/1001/1024/1440/1920px short/tall control hit-testing and framing;200% tablet text; established focus/keyboard/headings/navigation/no-JS/font fallback; initial/live reduced motion; rapid/reverse native scrolling and GSAP cleanup/failure fallback. Existing natural20.2s ending, pause/resume/replay, rejection/network/timeout/decode/visibility behavior all pass. These are actual playback tests, not video-element existence checks.
- pnpm verify:assets:all seven original names/sizes/SHA-256 match. Git diff is empty for all static assets, fonts, video components/policy, media configuration, GSAP runtime, package/lock files, global CSS, final reveal and footer. Both unstaged and staged whitespace checks passed before the local commits.
- Independent read-only review found no scope/logic blocker; it identified an arrow encoding artifact, corrected with an HTML entity. No video/motion redesign was required.

Evidence outside the repository:

<local evidence folder, not in Git>/kai-phase-35b1/

before/:hero390/1000/1001/1440, Perfect Break390/1440, full pages390/1440. after/:all eight requested widths plus short/tall 1000px;200% tablet text; Signature/Liquid/Break390/1440; full390/1440; film390 at 5s and1440 at 15s; natural final state. Static comparisons use reduced motion and the identical poster; live frames are separate evidence. Discarded stale-preview captures were replaced from a fresh production preview; a capture-script section-ID typo was corrected and rerun. Automated test artifacts/logs remain ignored under test-results/ and artifacts/.

Preservation/future scope:

No original or derivative media was generated, replaced, recompressed or edited. Poster/final assets and desktop/mobile film are unchanged. No audio element, music toggle, audio dependency, public soundtrack or audio track was added. Future optional audio requires confirmed Suno publication rights, explicit user activation, accessible sound on/off, separately approved pause/end coordination, and preserved muted video/reduced-motion/silent content. No future behavior is implemented now.

Remaining risks/optional finishing work: source artworks still differ in packaging/bar geometry; final-reveal scale, footer polish and optional return-to-film remain deferred. Dreamina overlay authorization remains user-reported/unverified and publication rights a deployment gate. Chrome viewport/text simulation does not certify Safari/iOS/Firefox, physical touch devices or slow-network performance. No new performance benchmark is claimed. Phase 4 or additional features require approval.

## Archived Phase 3 — cinematic scroll storytelling

Git preflight passed exactly: clean feat/phase-2-cinematic-hero at d5a1086990c65658f44a6e478343d5da124ea98d; main at 9999f515fe7fc8f822ce95e6b99c80fdf0d2edae and confirmed ancestor. Under explicit approval, main was fast-forwarded to Phase 2 without a merge commit and feat/phase-3-cinematic-motion was created there. No Phase 3 merge, remote, push or deployment.

Implementation:

- Added only GSAP 3.15.1 from https://registry.npmjs.org, with exact package pin and genuine pnpm-generated lockfile integrity. ScrollTrigger is bundled in GSAP; no smooth-scroll library, UI framework or transitive package was added. Frozen offline install passed from the verified package cache.
- A client Svelte action gates dynamic import by reduced-motion preference and cancels pending mounting on destroy. A separate runtime owns scoped gsap.context and matchMedia. Destruction removes its listener and reverts media/context. Setup exceptions revert partial work; import rejection leaves static content.
- Hero/nav entrance is .55s,4–8px,.85–1 opacity, only if enhancement arrives within1.2s at the top. It never targets the video or controls. Packaging image/headline/supporting copy enter with a small stagger; geometry scrubs3px mobile/8px desktop each way; break scales .985–1; liquid translates6px mobile/18px desktop each way and scales .99–1; final ensemble/tagline enter calmly. Footer stays static.
- All entrances stay readable, start on viewport entry and run once. A scoped WeakSet preserves completed entrance intent through reverse scrolling and breakpoint rebuilds. Native scrolling/anchors/document flow are unchanged. No pinning, snapping, scroll seeking, canvas, blur, loops, global will-change or animation of layout properties.
- Mobile threshold <=768px, desktop >=769px. Live reduced motion reverts transformations/opacity; initial reduced motion avoids the runtime request entirely. Phase 2 independently retains its no-source static alternative. No source media or derivative bytes changed; asset inventory/licensing records are preserved.
- Final publication inspection caught stripped upstream license comments in Vite output. Enabled Rolldown legal-comment retention and added a failing-then-passing public-output regression. Static verification now requires GSAP/ScrollTrigger/Observer publisher notices in the bundled runtime; direct version pins and notice checks must be reviewed together on upgrades. No additional notice asset or media was introduced.
- Ruling: explicit Tailwind source('./') confines utility discovery to app src. Non-application test text was generating unrelated utilities and changing CSS between checks. Final global CSS is7.23KB versus7.93KB during broad detection. This is build isolation, with no font/token/layout redesign.
- Independent read-only review found no blocking defect. Suggested coverage for completed entrances across breakpoints, cleanup after actual resize/scroll, and preferences during pending import was added. Browser sampling checks multiple frames after each breakpoint for unwanted opacity replay.

## Phase 3 verification evidence

- `pnpm check`: zero errors/warnings. `pnpm lint`, `pnpm format:check` and `pnpm test` passed; 51 unit tests in 5 files. The lifecycle suite was observed failing before implementation, then passed, including pending import disposal, cleanup idempotence, reduced-motion download avoidance, rejection fallback and deduplication.
- Root production build and `pnpm verify:static`: passed,47 files and46 checked references. Prefixed `pnpm build:pages` and `pnpm verify:static /kai-chocolate`: passed with the same counts and exact public-media allowlist.
- Chrome root suite:42/42 passed. The strengthened multi-frame no-replay assertions passed at root; final root and prefixed runs also passed after notice retention was enabled. Final prefixed suite:42/42 passed, including those multi-frame assertions.
- Browser coverage includes320/390/768/1024/1440/1920px, actual down/up/rapid scrolling, transformation progress, mid-page reload, responsive changes, initial/live reduced motion, runtime fetch rejection, real GSAP context cleanup and inertness after real resize/scroll, keyboard navigation, no-JavaScript content, enlarged text/font fallback, and no console errors/overflow in normal scenarios.
- All Phase 2 film regressions passed: native muted inline autoplay, pause/keyboard resume/replay, poster/error/timeout/decode fallbacks, no reduced-motion requests, visibility/user-intent protection, overlay geometry, final still and uninterrupted full-duration20.2s playback. No video seek/restart is triggered by the motion runtime.
- `pnpm verify:assets`: all7 exact original names, sizes and SHA-256 hashes match. Public-media static verification checks derivative hashes and font notices. No original or private audio appears in output; no media/manifest/inventory change is staged.
- Visual evidence: native-scroll captures at six widths; geometry/liquid at25/50/75% progress for390/768/1440px; film frames0/5/10/15/20s and final state; inspector desktop/tablet/mobile fold and full-page sheets. Ignored evidence paths: artifacts/phase3-screenshots/, artifacts/phase3-review/ and .taste-skill/phase-3-review/.
- Frontend inspector reports0 failures,2 reviewed warnings: ten fluid measured text sizes retained from the editorial system, and a proper-name heading with an explicit visible18px chocolate description. Existing palette and user-required film gradients remain documented exceptions. No scroll-motion exception was used in Phase 3.

## Phase 3 performance observations and limits

Production motion runtime including GSAP/ScrollTrigger and retained upstream notices is 116.02 KB raw /45.61 KB gzip in a separate dynamic chunk. Route node is 16.64 KB /6.63 KB gzip versus Phase 2's 15.96 KB /6.38 KB: about 0.68 KB raw /0.25 KB gzip growth outside the optional runtime. Initial reduced motion skips the runtime request; no-JavaScript uses static HTML. Module work occurs after mounting rather than blocking SSR or film setup.

Observed local film-playing times across successive Chrome runs varied with concurrent workload:312ms enabled vs300ms blocked;530ms vs403ms;264ms vs271ms. This is not a controlled causal benchmark and does not prove zero overhead. One root native-scroll sample recorded median6.3ms,95th12.8ms and maximum35.3ms frame intervals with motion, versus6.1/9.8/15ms blocked. A prefixed sample recorded6.0/6.9/9ms versus6.1/6.6/7.4ms. Both recorded CLS about0.000045; the small value was identical with/without motion. Samples use this desktop Chrome/display, a short90-frame native-scroll loop and local files; they cannot certify lower-powered phones, CPU throttling or network performance. Raw observations are retained with screenshots.

A later busy-host run observed1855ms enabled vs986ms blocked; scroll95th intervals19.6ms vs26.1ms, maxima52.1ms vs41.9ms, CLS0.000581 vs0.000045. This variability is retained in root-post-review evidence rather than discarded. It reinforces that the optional chunk has real download/CPU cost and needs controlled constrained-device profiling in Phase 4; no claim of zero regression or guaranteed startup timing is made.

The full photographic campaign and film remain dominant; imagery framing and text readability survive the sampled transitions. Author visual assessment: design8, usability8, creativity7, content8, weighted7.8/10. Motion is intentionally restrained rather than a reason to prolong scrolling; footer effects were omitted. Physical Safari/iOS/Android and controlled constrained-device profiling remain outstanding. Existing Dreamina publication-rights gate and private Suno status remain unresolved; no deployment is authorized.

## Phase 3 files

Created (4): src/lib/motion/action.ts; src/lib/motion/runtime.ts; tests/motion.spec.ts; tests/unit/motion.test.ts.

Modified (12): AGENTS.md; DESIGN_SYSTEM.md; PROJECT_PLAN.md; PROJECT_STATUS.md; README.md; package.json; pnpm-lock.yaml; src/app.css; src/routes/+page.svelte; vite.config.ts; scripts/verify-static.mjs; tests/unit/media.test.ts.

Implementation commit: `16b813ee0d14bd23a3372c021c98060f77383116`. Documentation is committed separately after staged inspection/whitespace checks; exact hashes and final clean branch are reported in the handoff. main stays at d5a1086990c65658f44a6e478343d5da124ea98d.

## Recommended Phase 4 — proposal only

With separate approval: inspect physical Safari/iOS/Android and keyboard/screen-reader behavior; profile CPU/network/paint on constrained devices and compare optional-runtime scheduling; assess font/LCP/CLS and video request policies; review remaining source/artwork/publication rights; make only evidence-based polish adjustments. No audio, deployment or new features should be inferred from this proposal.

## Archived prior progress

## Archived Phase 2 — cinematic hero

- Preflight matched clean `feat/phase-1-static-design` at 9999f515fe7fc8f822ce95e6b99c80fdf0d2edae. Confirmed main ancestry, fast-forwarded main without a merge commit under explicit authorization, and created `feat/phase-2-cinematic-hero` from it. Phase 2 does not merge back into main.
- Preserved the five photographic chapters, footer, fonts and package pins. Added native silent play-once film, poster/final still, separate overlay and accessible Play/Pause/Replay control. No video-player library, audio, GSAP, remote or deployment.
- A motion/support/visibility gate attaches one viewport-appropriate MP4 only on the client. Reduced-motion, unsupported and no-JavaScript sessions attach no video source. Film starts muted inline, has no native controls or loop, and holds its final still. Errors/autoplay rejection/timeouts leave usable static content and an explicit retry control.
- Automatic document/intersection suspension is separate from explicit user pause; the latter survives visibility and motion preference changes. Async play completions are guarded on detach/disposal. Initial source selection is mobile up to 768px and remains stable during a viewing session.
- Downloaded the official-linked Gyan portable FFmpeg 9.0.2 archive into ignored artifacts and verified its provider checksum. No global installation, PATH, registry, network configuration or package dependency changes. Encoded 7,618,528-byte desktop and 3,800,719-byte mobile Main-profile H.264 files, CFR24, yuv420p, fast-start; extracted 53,438-byte poster and 90,954-byte final WebPs. Source/derivative comparisons and metadata are in ASSET_INVENTORY.md and the typed public manifest.
- Actual source-contact sheets showed top-left AI badge and lower-right Dreamina mark. Separate CSS gradients/branding align with the complete rendered film rectangle at every tested width. Encoded video and still pixels retain the original marks; CSS presentation authorization is user-reported, not independently verified. Publication rights remain an open deployment gate. Suno remains private.
- Browser verification discovered and fixed replay readiness after seeking; screenshot review corrected control/signature overlap, contrast backing and mobile signature margin. Independent read-only review found no blocker and one minor ended/preference Replay-label defect; a new browser test was observed failing before the fix and passes afterward.

## Phase 2 verification evidence

- `pnpm check`: 0 errors, 0 warnings.
- `pnpm lint`, `pnpm format:check`, `pnpm test`: passed; 45 tests across 4 unit files. Playback-policy and exact-hash MP4 publication regressions are included.
- `pnpm build` and `pnpm verify:static`: passed at `/`, 46 files and 46 checked references; exact allowlist, font notices and original/private-media exclusion checked.
- Root Chrome suite: 29/29 passed, including natural uninterrupted 20.2s play-once completion; 320/390/768/1024/1440/1920px; pause, keyboard resume, replay, autoplay rejection, network/decode/15s timeout failures, unsupported codec, reduced motion and live preference changes, visibility/intersection behavior, no-JavaScript, enlarged text, fallback fonts and navigation.
- `pnpm build:pages` and `pnpm verify:static /kai-chocolate`: passed, same 46 files/references. Final prefixed Chrome suite: 29/29 passed, including the full-duration film and all regressions.
- Final visual inspector: 0 failures, 2 reviewed warnings (fluid typography generates ten measured sizes; the proper-name heading has an explicit visible 18px product description). Requested gradients, approved palette and deferred scroll animation are documented exceptions. A preview-inspector attempt used a mismatched base configuration and rendered a 404; it was discarded and rerun against the matching root build. Final desktop/tablet/mobile fold and full-page sheets were inspected.
- Rendered sequences at 0/5/10/15/20s were reviewed at 390/768/1440px. Full-width/end-state screenshots cover all six requested widths. Evidence is retained under ignored `artifacts/phase2-screenshots/`, `artifacts/phase2-review/` and `.taste-skill/`.
- Both derivatives verified by ffprobe: exactly one H.264 stream, no audio, Main level3.1, yuv420p, 485 frames at24fps. MP4 atom checks verified moov precedes mdat. All seven original filenames/sizes/SHA-256 hashes match before and after implementation.
- Initial failing browser runs and temporary formatting failures were investigated and corrected; they are not counted as successful checks. Browser rejection/visibility/unsupported cases use deterministic injected conditions; native successful playback and full-duration completion run against actual Chrome decoding.

## Phase 2 changed files

Created (12):

- scripts/optimize-video.py
- src/lib/components/CinematicVideo.svelte
- src/lib/components/CinematicOverlay.svelte
- src/lib/components/VideoPlaybackControl.svelte
- src/lib/media/playback-policy.ts
- src/lib/media/video-derivatives.json
- static/media/video/kai-midnight-desktop.mp4
- static/media/video/kai-midnight-mobile.mp4
- static/media/video/kai-film-poster.webp
- static/media/video/kai-film-final.webp
- tests/cinematic.spec.ts
- tests/unit/playback-policy.test.ts

Modified (12):

- AGENTS.md
- ASSET_INVENTORY.md
- DESIGN_SYSTEM.md
- PROJECT_PLAN.md
- PROJECT_STATUS.md
- README.md
- playwright.config.ts
- scripts/verify-static.mjs
- src/lib/components/StaticHero.svelte
- src/lib/media/manifest.ts
- tests/smoke.spec.ts
- tests/unit/media.test.ts

No original asset, font, package manifest or lockfile changed. Local commit hash and final clean branch state are reported in the handoff; main stays at the verified Phase 1 commit. No Phase 3 work is authorized.

## Phase 2 limitations and next boundary

Chrome desktop automation is real, but physical Safari/iOS/Android, native OS tab/background behavior and constrained-network devices are not certified. No independent Dreamina license document or Suno publication clearance exists. The landscape source has finite 1248px resolution; preserve composition rather than claiming 4K fidelity. Screenshots are samples, not proof of every intermediate generated frame. Perceptual image quality was visually reviewed, not measured as lossless.

Phase 3 proposal only: plan GSAP chapter entrances and restrained geometry/break/liquid transitions, install GSAP only when approved, keep text/static compositions available before enhancement, use matchMedia/reduced-motion cleanup, and verify keyboard, performance and both base paths. Do not implement Phase 3 or publish without the next instruction.

## Archived prior progress

## Archived Phase 1 ledger

- User approved static visual storytelling only. Reused the clean `feat/phase-1-static-design` branch already created in the preceding authorized Git handoff, at 17d6fea94c3d93d6242f1caed393d5e961c97b61. main and feat/phase-0-foundation remain at that foundation HEAD; this phase does not merge or rewrite history.
- Read all six project documents, inspected existing config/tests and ran the unchanged baseline suite: 26/26 tests passed. All seven original source hashes matched before implementation.
- Implemented a still hero, five individually composed product chapters and minimal footer; navigation is native and all content works without JavaScript. The route imports only public derivative definitions from the central typed manifest. There is no video/audio element, playback, watermark overlay, GSAP, backend, store, payment action or deployment.
- Ruling: replace the Phase 0 Cormorant font proposal with the user's Phase 1 Instrument Serif proposal after license/weight inspection and actual desktop/mobile font specimens. Instrument Serif 400 plus Manrope variable 400–600, Latin WOFF2, 45,160 bytes total. OFL 1.1 notices and exact font/notice hashes are retained. Georgia/system fallbacks are tested; unused italic is not downloaded.
- Used existing Pillow 12.3.0/WebP support, with no added package or system dependency. Generated 20 WebPs at 480/800/1200/1672px, quality 88, method 6 and Lanczos resize: 1,449,166 bytes total. No source image, MP4 or MP3 was changed or copied into public assets. All actual derivative dimensions, sizes and SHA-256 hashes are in image-derivatives.json.
- Image generator protection now validates all five exact audited PNG filenames/hashes before creating output directories or metadata. Changed and renamed synthetic fixture sources were observed failing before the fix, then passed the two source-protection regressions. `--check` verifies real sources without writing anything. App builds/tests consume committed derivatives and do not require the private originals or Python.
- Independent review findings were addressed in one fix pass: tablet hero sources now account for cover scaling (768x900 selects 1672px, not 800px); publication checks permit only deliberate exact-hash media and known build paths, reject all unapproved formats/remote resource URLs/inline media, and require correct OFL notices. Seven targeted publication regressions were first observed failing, then passed.
- Visual review corrected enlarged-text footer overflow, tablet image softness and excess small type sizes. All five requested widths plus 1920px are represented by actual Chrome screenshots. The inspector at 1440/768/390 reported 0 failures and one manually reviewed name-only-title warning: the visible 18px product description explicitly names dark chocolate, caramel and roasted almonds. Approved palette and static-only exceptions are documented in DESIGN_SYSTEM.md. No stock or generated product imagery was introduced.
- A small code-authored K favicon fixes the browser's missing-icon request without adding an external logo or icon package.
- Package versions and pnpm-lock.yaml are unchanged from the verified foundation. Original-source licensing statements are preserved; Phase 1 local-build permission applies only to the deliberate derivatives, not independent ownership clearance or deployment approval.

## Phase 1 verification evidence

- `pnpm test`: 37/37 tests passed in 3 files, including source preservation, exact public media, source-size prefixes, font notices and nonlocal-resource regressions.
- `python scripts/test_optimize_images.py`: 2/2 source-protection tests passed using synthetic files in isolated temporary directories.
- `python scripts/optimize-images.py --check`: five exact audited source names/hashes verified; no files written.
- `pnpm check`: 0 errors and 0 warnings after implementation/review corrections.
- Root production build and `pnpm verify:static`: passed, 42 files and 50 checked references, no original/private media. OFL notices accompany both fonts.
- Final root `pnpm test:e2e`: 9/9 Chrome tests passed, including 320/390/768/1024/1440/1920px; actual 480px narrow/1672px tablet-cover/1672px wide source selection; missing-font fallback; keyboard anchors; no console/HTTP errors; no JavaScript/reduced motion; 20px/32px root text at 320/512/1024px.
- GitHub Pages-prefixed production build and `pnpm verify:static /kai-chocolate`: passed, 42 files and 50 checked references. Final prefixed Chrome suite: 9/9 passed, including the same responsive, accessibility, font and actual image-selection checks as root.
- Final `pnpm check`, `pnpm lint`, `pnpm format:check`, `pnpm test`, Python source-protection tests and `pnpm verify:assets` passed. All seven original hashes remain unchanged; package.json and pnpm-lock.yaml have no changes.
- All root responsive captures are retained in ignored `artifacts/phase1-screenshots/`; frontend inspector fold/page sheets and logs are under ignored `.taste-skill/`. No test artifact will be committed.
- Initial browser errors were investigated rather than suppressed: missing favicon; Playwright style injection in a JavaScript-disabled context (split into separate tests); and real 200% footer overflow (fixed). An early preview attempt started before an ongoing build finished and did not run tests; the completed root build was subsequently tested successfully. These attempts are not counted as passing tests.

## Phase 1 remaining decisions and limits

- Chrome coverage only, including simulated mobile widths; native browser zoom UI, physical devices, Firefox and WebKit are not claimed tested. Half-width 512px reflow and 200% text are tested separately.
- The Latin font subsets suit the English campaign; expanding language/italic coverage needs a deliberate font review.
- IMG-01/IMG-02 packaging artwork differs; preserve the supplied assets rather than silently editing branding. Public provenance/rights are not independently verified.
- Dreamina watermark/presentation authorization stays user-confirmed; review publication and mobile safe regions in Phase 2. Suno remains private pending licensing review. FFmpeg is still unavailable on PATH and was not needed in this phase.
- Phase 2 proposal: optimize separate video derivatives after tooling/rights checks, replace only StaticHero's media slot with a modular muted inline video, separate overlays and accessible pause control, poster/final-frame fallback, play-once state, and reduced-motion still-first behavior. No Phase 2 work is authorized by this record.
- Implementation committed as `1f8cb0b3f6ff352bb0080df247d8c6cca0e0f348` after staged review and verification. This documentation closeout records the results. Final clean-tree verification follows its commit and is reported in chat. main remains 17d6fea94c3d93d6242f1caed393d5e961c97b61; no merge, remote, push or deployment occurred. Phase 1 is complete; Phase 2 has not started.
- The protected image generator was rerun after review fixes and reproduced all 20 original derivative dimensions, sizes and hashes exactly. The production build was restored to `/`; final static output and original-media checks passed again.
- Both upstream OFL notices contain one trailing-space line. They are preserved byte-for-byte, with a narrowly scoped .gitattributes blank-at-eol exception only for those notices; all remaining whitespace checks passed. No legal notice or font bytes were silently modified.

## Phase 1 exact file changes

39 added files and 15 modified files relative to the approved foundation; 73 tracked files total, including 22 deliberate WebP/WOFF2 binaries. package.json and pnpm-lock.yaml are unchanged. Generated builds, dependencies, test artifacts/screenshots, font specimens and all seven originals are excluded from Git; source tests are committed.

### Added

- `scripts/optimize-images.py`
- `scripts/test_optimize_images.py`
- `src/lib/assets/fonts/instrument-serif-latin-400.woff2`
- `src/lib/assets/fonts/manrope-latin-variable.woff2`
- `src/lib/components/ProductImage.svelte`
- `src/lib/components/SiteFooter.svelte`
- `src/lib/components/SiteHeader.svelte`
- `src/lib/components/StaticHero.svelte`
- `src/lib/components/sections/FinalReveal.svelte`
- `src/lib/components/sections/Geometry.svelte`
- `src/lib/components/sections/LiquidIndulgence.svelte`
- `src/lib/components/sections/PerfectBreak.svelte`
- `src/lib/components/sections/Signature.svelte`
- `src/lib/media/font-assets.json`
- `src/lib/media/image-derivatives.json`
- `static/favicon.svg`
- `static/fonts/instrumentserif-OFL.txt`
- `static/fonts/manrope-OFL.txt`
- `static/media/images/kai-break-1200.webp`
- `static/media/images/kai-break-1672.webp`
- `static/media/images/kai-break-480.webp`
- `static/media/images/kai-break-800.webp`
- `static/media/images/kai-liquid-1200.webp`
- `static/media/images/kai-liquid-1672.webp`
- `static/media/images/kai-liquid-480.webp`
- `static/media/images/kai-liquid-800.webp`
- `static/media/images/kai-master-1200.webp`
- `static/media/images/kai-master-1672.webp`
- `static/media/images/kai-master-480.webp`
- `static/media/images/kai-master-800.webp`
- `static/media/images/kai-packaging-1200.webp`
- `static/media/images/kai-packaging-1672.webp`
- `static/media/images/kai-packaging-480.webp`
- `static/media/images/kai-packaging-800.webp`
- `static/media/images/kai-whole-1200.webp`
- `static/media/images/kai-whole-1672.webp`
- `static/media/images/kai-whole-480.webp`
- `static/media/images/kai-whole-800.webp`
- `tests/unit/responsive-images.test.ts`

### Modified

- `.gitattributes`
- `.gitignore`
- `AGENTS.md`
- `ASSET_INVENTORY.md`
- `DESIGN_SYSTEM.md`
- `PROJECT_PLAN.md`
- `PROJECT_STATUS.md`
- `README.md`
- `scripts/verify-static.mjs`
- `src/app.css`
- `src/lib/media/manifest.ts`
- `src/routes/+layout.svelte`
- `src/routes/+page.svelte`
- `tests/smoke.spec.ts`
- `tests/unit/media.test.ts`

## Archived Phase 0 ledger (historical state at completion)

- Read-only audit reviewed; Phase 0 implementation approved.
- Pre-implementation verification: exactly seven original files, no directories, no Git repository; all seven audited SHA-256 hashes matched.
- Git initialized with `main`. Eight text files reviewed and committed as baseline `e11fe3aaeff3bae703ebc23b6e0a00b72b8cab49`; all seven originals verified ignored. Working branch: `feat/phase-0-foundation`.
- Ruling: execute directly in the existing directory on a feature branch, as explicitly requested. No extra worktree.
- Ruling: keep the implementation plan and progress ledger in the requested PROJECT_PLAN.md and PROJECT_STATUS.md rather than adding separate workflow artifacts.
- Official registry metadata verified through pnpm outside the network-restricted sandbox. TypeScript latest (7.0.2) is incompatible with Kit's ^6.0.0 peer and TypeScript ESLint's <6.1.0 range; selected verified 6.0.3 instead. Node types are pinned to the verified Node 24 line.
- Sandbox metadata lookup failed with `ERR_PNPM_META_FETCH_FAIL: GET https://registry.npmjs.org/@sveltejs%2Fkit: fetch failed`; the identical escalated registry request succeeded. This isolates the connectivity limitation to the sandbox.
- Initial sandbox install failed before fetching with `EPERM: operation not permitted, symlink` while registering the project in pnpm's sandbox store. Approved escalated installation succeeded using the official registry. No global configuration was changed.
- Initial installation used `--ignore-scripts` because application configuration did not yet exist. `pnpm prepare` was subsequently executed successfully; checks and production builds verified the native dependencies in use. Frozen installation succeeded.
- pnpm initially added a recent-release exception for Prettier 3.10.1. Replaced it with the verified compatible 3.9.10 release and removed the temporary generated workspace exception; pnpm regenerated the lockfile normally. No lockfile was hand-edited.
- SvelteKit 3 rejected the legacy svelte.config.js and generated-tsconfig layout during setup. Corrected to the verified installed API: configuration inside the Vite plugin and `$app/tsconfig` inheritance. Subsequent checks and builds passed.
- Independent read-only review identified verification and reflow gaps. Added failing regressions before fixing manifest identity loss/duplication and inline-media detection. Removed the body minimum width, tested 20px default text at 320px, and compared resolved home-link URLs. All findings were addressed; no deferred review findings.
- Application foundation committed as `5d19507442fe8cbd9a9381e491480500d596df06`. This documentation closeout records verified results. `main` remains at the baseline; no merge, remote, push, or deployment occurred.

## Environment

Node.js 24.13.0; pnpm 11.22.0; Git 2.52.0.windows.1; PowerShell 7.6.9; Windows x64. Git identity is configured. Audited Git defaults: initial branch `master` (overridden explicitly for this repository), autocrlf=true (repository attributes enforce LF).

FFmpeg/ffprobe are unavailable on PATH. pnpm's global-bin listing reported a sandbox-specific PATH issue during the audit. Terminal npm-registry lookups previously failed DNS resolution. Neither problem has been silently repaired.

## Verification state

- `pnpm install --frozen-lockfile --registry=https://registry.npmjs.org/`: passed (approved outside-sandbox execution).
- `pnpm prepare`: passed.
- `pnpm check`: passed, 0 errors and 0 warnings.
- `pnpm lint`: passed.
- `pnpm format:check`: passed.
- `pnpm test`: passed, 26 tests in 2 files. Base-path tests were first observed failing (15/18); targeted boundary regressions were also first observed failing before fixes.
- `pnpm build` and `pnpm verify:static`: passed for `/`. Latest generated build is restored to root for local use.
- `pnpm build:pages` and `pnpm verify:static /kai-chocolate`: passed. Each build contained 16 files; all 13 inspected application references resolved, with no source/private media or inline media data URLs.
- `pnpm verify:assets`: passed, all seven original sizes and SHA-256 hashes match the audit.
- `pnpm test:e2e`: 2/2 Chrome smoke tests passed at `/`, and 2/2 passed with `BASE_PATH=/kai-chocolate`. Tests covered 320, 390, 768, and 1440px widths; enlarged default text; keyboard skip navigation; resolved home links; no console/page or HTTP errors; no media/font requests; no-JavaScript reading; and reduced-motion context.
- Desktop/mobile screenshots were inspected. They show the minimal placeholder and system font fallback, with no product sections or animation. Screenshots/results remain ignored under test-results/.
- Sandbox browser attempt timed out waiting for its preview server; a direct loopback diagnostic returned `EACCES`. The same smoke suite passed outside the sandbox with installed Chrome. No browser download was required.
- Git staged-file/name/numstat inspection and `git diff --check` / `git diff --cached --check`: passed before application commit. No original media, font binary, environment file, credential pattern, generated build, dependency, or test artifact was staged.

Browser coverage is Chrome only; Firefox, WebKit, and real mobile-device tests were not executed. Tooling emitted inherited NO_COLOR/FORCE_COLOR notices; no application errors were observed.

## Pinned direct dependencies

All 20 packages are development/build dependencies; there are no added runtime dependencies.

- @sveltejs/kit 3.2.0; svelte 5.57.3; @sveltejs/vite-plugin-svelte 7.3.1; @sveltejs/adapter-static 4.0.1.
- vite 8.3.8; typescript 6.0.3; @types/node 24.19.2; svelte-check 4.7.8.
- tailwindcss 4.3.5; @tailwindcss/vite 4.3.5.
- eslint 10.14.0; @eslint/js 10.0.1; eslint-plugin-svelte 3.24.1; typescript-eslint 8.72.2; globals 17.14.0; eslint-config-prettier 10.1.8.
- prettier 3.9.10; prettier-plugin-svelte 4.1.1; vitest 5.1.0; @playwright/test 1.65.0.

## Final source files and structure

34 tracked text files, including the baseline. The complete grouped source tree is recorded in README.md. Baseline created .gitignore, .gitattributes, and all six project documents. Foundation added 26 files: .node-version, .npmrc, .prettierignore, .prettierrc.json, eslint.config.js, package.json, playwright.config.ts, pnpm-lock.yaml, tsconfig.json, vite.config.ts, vitest.config.ts, scripts/build-pages.mjs, scripts/verify-originals.mjs, scripts/verify-static.mjs, src/app.css, src/app.d.ts, src/app.html, src/lib/config/base-path.js, src/lib/media/manifest.ts, src/routes/+layout.svelte, src/routes/+layout.ts, src/routes/+page.svelte, static/.nojekyll, tests/smoke.spec.ts, tests/unit/base-path.test.ts, tests/unit/media.test.ts.

Foundation also updated README.md, DESIGN_SYSTEM.md, ASSET_INVENTORY.md, PROJECT_PLAN.md, and PROJECT_STATUS.md. The baseline AGENTS.md and Git protection rules required no further changes. Generated node_modules/, .svelte-kit/, build/, and test-results/ are ignored. No media or font derivative exists.

## Outstanding decisions

- Cormorant Garamond/Manrope OFL 1.1 license files were inspected; actual font suitability testing and font-asset inclusion remain deferred. Phase 0 uses working system fallbacks only.
- Confirm final mobile video framing and overlay safe regions in a later phase.
- Dreamina authorization is user-confirmed, not independently verified; publication checks remain outstanding.
- Suno soundtrack publication remains unapproved and excluded from public builds.
- Choose the actual GitHub Pages repository/base path and deployment workflow only when deployment is authorized.

## Archived Phase 0 boundary

Phase 0 implementation and verification are complete. Keep `feat/phase-0-foundation` unmerged and preserve this working directory. The in-place branch and requested project documents were used as authorized; no extra worktree or workflow-artifact cleanup is required. Phase 1 proposal is limited to approving typography and static responsive art direction, then separately authorized image derivatives and image-led sections. Do not begin until instructed.
