# Developer Experience User Guide

[![Ministry of Justice Repository Compliance Badge](https://github-community.service.justice.gov.uk/repository-standards/api/developer-experience-user-guide/badge)](https://github-community.service.justice.gov.uk/repository-standards/technical-standard/repositories/ministryofjustice/developer-experience-user-guide)

User-facing documentation for services provided by the Ministry of Justice Developer Experience team, built with the Government Digital Service's [tech-docs-gem](https://github.com/alphagov/tech-docs-gem).

Internal-facing documentation and runbooks belong in the [Developer Experience documentation](https://ministryofjustice.github.io/developer-experience-documentation/), not this repository.

# Developing

## Requirements

- Docker

## Previewing locally

Running the following command will run your technical documentation site locally using [ministryofjustice/tech-docs-github-pages-publisher](https://github.com/ministryofjustice/tech-docs-github-pages-publisher), allowing you to access it by visiting <http://127.0.0.1:4567> in your browser

```bash
make preview
```

## Checking links locally

This repository includes a GitHub Actions workflow that uses [Lychee](https://github.com/lycheeverse/lychee) for checking links.

To perform this locally, you will either need to use the dev container or install Lychee, and the run:

```bash
make link-check
```

# Publishing

This repository includes a GitHub Actions workflow ([`.github/workflows/publish.yml`](.github/workflows/publish.yml)) for publishing to GitHub Pages when merging to `main`.

The site will eventually be served from <https://user-guide.developer-experience.justice.gov.uk/>. Until DNS and the GitHub Pages custom domain are configured, `host` in [`config/tech-docs.yml`](config/tech-docs.yml) uses the default GitHub Pages URL. Update `host` when the custom domain is live.
