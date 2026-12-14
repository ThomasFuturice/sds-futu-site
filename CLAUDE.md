This app uses the sds-futu design system. Before writing UI, read
node_modules/sds-futu/guidelines/Guidelines.md and follow its reading order.

## Design system boundary

- The design system lives in a separate repo at `../sds-futu` and is consumed
  here as the published `sds-futu` npm package. The guidelines in
  `node_modules/sds-futu/guidelines/` match the installed version: treat them
  as the source of truth for this app.
- Never edit `node_modules/sds-futu`. Design-system changes belong in the
  `../sds-futu` repo; `../sds-futu` is readable here for reference only.
- Build UI only from `sds-futu` components and tokens. No raw colour, spacing,
  radius or font values. If a needed component or token is missing, flag it
  as a design-system gap instead of building a one-off here.

## Upgrading sds-futu

When the `sds-futu` version in package.json changes, re-read the guidelines
before touching UI, and check what changed between versions (release notes if
present, otherwise `git log`/diff of `guidelines/` and `src/` in `../sds-futu`).
