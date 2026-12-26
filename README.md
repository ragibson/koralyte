# Koralyte

An elegant, minimalist Hugo theme for creating clean websites and blogs. It is designed to be simple and have a strong
focus on clean code, maintainability, and alignment with best practices.

_All_ code is human reviewed or human written.

This theme powers my personal website: <https://ryanagibson.com/>.

## Features

- Dark/light mode with system preference detection
- Client-side search
- Tailwind CSS v4
- Smart scrolling table of contents
- Code blocks with copy buttons
- Responsive figures with click-to-zoom
- KaTeX math rendering
- YouTube video embeds
- Google Analytics support

See [docs/shortcodes.md](docs/shortcodes.md) for a list of available shortcodes.

## Requirements

- Hugo Extended v0.169.0+
- Node.js 22+ (only if you need to rebuild CSS)
- pnpm 11+ (only if you need to rebuild CSS)

## Installation

### Option 1 - Git submodule

```bash
git submodule add --depth 1 https://github.com/ragibson/koralyte.git themes/koralyte
echo 'theme = "koralyte"' >> hugo.toml
```

### Option 2 - Hugo module

```bash
hugo mod init github.com/<your-username>/<your-site>
```

Then set the theme in `hugo.toml` and fetch the module.

```toml
[[module.imports]]
  path = "github.com/ragibson/koralyte"
```

```bash
hugo mod get github.com/ragibson/koralyte
hugo server
```

## Configuration

The default configuration is provided in [hugo.toml](hugo.toml). Override it in your site's `hugo.toml` or `config`
directory.

See [docs/configuration.md](docs/configuration.md) for details on using the theme's configuration options.

## Development

The repository contains everything needed to build the theme. If you need to rebuild CSS or work on the theme itself,
see [docs/maintaining.md](docs/maintaining.md).

## Background

This theme was visually inspired by the Blowfish Hugo theme (which is itself a fork of Congo), but Koralyte's repository
is >200x smaller on disk and generates smaller, faster pages. As of v2.0.0, Koralyte also fixes ~70 Blowfish bugs,
despite Koralyte having a smaller set of features.

I migrated away from Blowfish after frequently experiencing broken features, declining code quality from AI rewrites
that greatly weakened my trust in the project, a repository
[bloated by lacking content practices](https://ryanagibson.com/posts/shrink-git-repo/), and its license
[replacing Congo's copyright notice with its own](https://github.com/nunocoracao/blowfish/commit/10bf07a7b7a5c9cac9e7246de179b9edc46ae4e6),
despite the MIT license requiring the original notice to be preserved.

Both upstream themes are credited in [LICENSE](LICENSE). Based on a code provenance calculation for v2.0.0:

- ~3.5% of the codebase is from Blowfish
- ~1.5% of the codebase is from Congo
