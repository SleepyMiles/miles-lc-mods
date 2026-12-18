# Miles's mod site

A Thunderstore-style site (GitHub Pages, `main` branch, `/docs`) for Lethal Company mods that can't go on Thunderstore.
Miles Mod Manager (repo `SleepyMiles/SleepyMiles-Mod-Manager`) reads it as a second mod source. Miles doesn't code: explain results in plain words.

## Publishing a mod (automatic)

Miles normally uses the app's upload page. It creates a release tagged `<ModName>-<version>` with one `<ModName>-<version>.zip`.
`.github/workflows/publish.yml` runs on each published release (or by hand with `workflow_dispatch` + `tag`) and runs
`tools/update_index.py`, which checks the manifest and updates:

- `docs/mods.json`: the site's list (also used by the old Gale helper).
- `docs/api/v1/`: what the app reads: `package-listing-index.gz` → a content-hashed `packages-<hash>.json.gz`,
  `versions.json` (every version ever published, so profile codes pinning old versions still work), and `markdown/`.
- `docs/mods/<ModName>/`: icon, README and CHANGELOG.

The bot commits the result. Pages deploys within a couple of minutes. Don't hand-edit `docs/api/v1/` or `versions.json`.
Fix the script and re-run the workflow instead.

Rules the script enforces: the manifest `name` uses `[A-Za-z0-9_]` and must stay the same between versions, the version is
plain semver, and the tag and file name match `<name>-<version>`.

**Games:** a mod is for Lethal Company unless its manifest says `"game": "repo"` (R.E.P.O.). The list is in
`tools/build_app_index.py` (`GAMES`). `mods.json` entries carry `game`; the app reads Lethal Company's mods from `api/v1/`
(older app versions look there) and R.E.P.O.'s from `api/v1/repo/` (Miles Mod Manager 1.1.1+). The site's game switch
shows each game's mods.

## Other files

- `docs/index.html`: the site. Its main download button points at the latest Miles Mod Manager installer.
- `docs/app-config.json`: `logWebhook` = base64 of the Discord webhook for the app's "Send logs". Change it here if it's reset.
- `helper/`: the old Gale helper (`milesmods://` links). Optional now.
