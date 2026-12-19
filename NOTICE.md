# Notice

PostEleos is a modified version of **Postiz** (https://github.com/gitroomhq/postiz-app),
Copyright (C) Gitroom and the Postiz contributors, licensed under the GNU Affero General
Public License v3.0 (see [LICENSE](LICENSE)).

Changes made for PostEleos, starting from upstream commit `ed3eeb6` (2026-12-18):

- Product name, logo, favicon, browser-extension name and brand colours changed to PostEleos.
- Sign-in page: Postiz customer counts and testimonials replaced with a plain feature list.
- Billing pages: Postiz customer counts and promo video removed.
- Terms, privacy and source-code links made configurable (`TERMS_URL`, `PRIVACY_URL`,
  `SOURCE_CODE_URL`); a source-code link is shown on the sign-in page.
- Docker Compose builds the image locally and uses PostEleos service names.

The mechanical parts of the rebrand are in `rebrand/apply.mjs`. The full history of changes
is in this repository's git log.

PostEleos is distributed under the same licence, AGPL-3.0. It is not affiliated with or
endorsed by Postiz or Gitroom.
