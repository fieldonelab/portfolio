[English](README.en.md) | [한국어](README.md)

# Field One Lab portfolio

[Repository diagram](docs/구조도.md)

This repository hosts the portfolio of projects that Field One Lab develops and publishes on GitHub.

- **Website** — https://portfolio.fieldonelab.com
- **Site generator** — [Eleventy](https://www.11ty.dev/) (MIT). Project cards are maintained in `src/_data/works.json`. Private tools use `"private": true` and `privateNote`, omit the repository URL and are excluded from link checks.
- **Build** — Run `npm ci && npm run check && npm run build`.
- **Verify project cards** — Run `npm run check:links` with network access. It checks that repositories and READMEs return HTTP 200, compares image hashes with the originals when a repository-relative `source` is supplied, checks files referenced by reproduction commands, looks for reported metrics in the README, and checks the build output and sitemap.
- **Documentation** — [Generator comparison](docs/benchmark.md), [candidate projects](docs/roadmap.md) and [deployment and domains](docs/deploy.md).
- **Contact** — contact@fieldonelab.com · https://fieldonelab.com
- **License** — The site code uses the [MIT License](LICENSE). Project images and text follow the license in the respective project repository.

When updating the Korean README, update README.en.md in the same change.
