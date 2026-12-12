# Contributing

Thanks for helping improve Learn Intune Visually.

## Ways to help

- Report an inaccuracy, unclear step or accessibility problem by opening an issue.
- Suggest a new topic for a diagram.
- Propose a fix through a pull request.

## Guidelines

- Keep each module a single self-contained `index.html` with no external scripts, fonts, images or network calls.
- Use only public information. Do not include confidential, tenant-specific or personal data.
- Do not copy Microsoft documentation text or images verbatim; explain concepts in your own words.
- Keep the visual style consistent with the existing modules and keep content keyboard accessible.
- Add a short `README.md` in each new module folder and list it in the root README and landing page.
- Add the module's folder, then add one entry to `modules.json` (`folder`, `title`, `summary`, and `date` as ISO 8601 with offset, e.g. `2026-12-10T13:44:08+05:30`). The GitHub Action regenerates and commits `feed.xml`; to preview locally run `node scripts/build-feed.mjs`.

By contributing you agree that your contribution is licensed under the [MIT License](LICENSE).
