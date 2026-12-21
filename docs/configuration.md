# Koralyte configuration settings

The default configuration is provided in [hugo.toml](../hugo.toml). Override it in your site's `hugo.toml` or `config`
directory.

A description of most options is provided below.

If you want to use the theme defaults without copying them into your site configuration, Hugo will merge `params` deeply
and `menus` shallowly by default. For other categories, you would have to explicitly enable this, e.g.,

```toml
[markup]
  _merge = "deep"

[outputs]
  _merge = "shallow"
```

You can actually set `_merge` at the root of the configuration to apply to all categories, but Hugo's documentation
warns that this is insecure.

## Root-level site settings

Copy these directly into your site configuration. Hugo will not use them by default.

| Key                      | Recommended default | Description                              |
| ------------------------ | ------------------- | ---------------------------------------- |
| `baseURL`                | Your site's URL     | Absolute URL of your site.               |
| `defaultContentLanguage` | `"en"`              | Default content language.                |
| `enableRobotsTXT`        | `true`              | Whether to generate `robots.txt`.        |
| `enableEmoji`            | `true`              | Enable emoji shorthand in content.       |
| `summaryLength`          | `0`                 | Automatic summary length (disabled if 0) |

## `[params]`

| Key                             | Default     | Description                                                           |
| ------------------------------- | ----------- | --------------------------------------------------------------------- |
| `defaultAppearance`             | `"light"`   | Default website to `"light"` or `"dark"` mode.                        |
| `autoSwitchAppearance`          | `true`      | Follow OS dark mode preference, if provided by the browser.           |
| `enableSearch`                  | `true`      | Enable client-side search bar.                                        |
| `enableCodeCopy`                | `true`      | Enable copy buttons on code blocks.                                   |
| `disableImageZoom`              | `false`     | Disable zoom-to-click on images.                                      |
| `disableTextInHeader`           | `false`     | Hide site title text in the site header.                              |
| `enableStyledScrollbar`         | `true`      | Enable custom Tailwind scrollbar.                                     |
| `fingerprintAlgorithm`          | `"sha512"`  | SRI hash algorithm for CSS/JS bundles.                                |
| `mainSections`                  | `["posts"]` | List of content sections used for recent articles on homepage.        |
| `description`                   | -           | Site meta description and schema description.                         |
| `keywords`                      | -           | Site meta keywords and schema keywords.                               |
| `robots`                        | -           | Site-level robots meta tag.                                           |
| `smartTOC`                      | `true`      | Use smart table of contents that scrolls with the page.               |
| `smartTOCHideUnfocusedChildren` | `false`     | Collapse inactive nested table-of-contents entries.                   |
| `showAppearanceSwitcher`        | `true`      | Show light/dark mode toggle in header.                                |
| `thumbnailAspectRatio`          | `1.5`       | Article card thumbnail aspect ratio preference (decimal or fraction). |
| `copyright`                     | -           | Copyright text (where `{ year }` is replaced with the current year).  |
| `images`                        | -           | Default social image paths or URLs.                                   |
| `xml`                           | `true`      | Whether to include pages in `sitemap.xml` by default.                 |

Note: `thumbnailAspectRatio` is a preference, but the thumbnail height can grow taller on list pages when article titles
or summaries are extremely long (most likely on tablet devices).

## `[params.footer]`

| Key                    | Default | Description                          |
| ---------------------- | ------- | ------------------------------------ |
| `showMenu`             | `true`  | Show the footer menu with tags link. |
| `showCopyright`        | `true`  | Show author copyright notice.        |
| `showThemeAttribution` | `true`  | Show "Hugo & theme" attribution.     |
| `showScrollToTop`      | `true`  | Show scroll-to-top button.           |

## `[params.homepage]`

| Key                | Default     | Description                                |
| ------------------ | ----------- | ------------------------------------------ |
| `showRecent`       | `false`     | Show recent articles on homepage.          |
| `showRecentItems`  | `6`         | Number of recent items to show on homepage |
| `showMoreLink`     | `false`     | Include "show more" link on homepage.      |
| `showMoreLinkDest` | `"/posts/"` | Destination of "show more" link.           |

## `[params.article]`

Options marked "Yes" below can be overridden per page in the front matter.

| Key                       | Default | Description                                  | Per-page |
| ------------------------- | ------- | -------------------------------------------- | -------- |
| `showDate`                | `true`  | Show publication date.                       | Yes      |
| `showDateUpdated`         | `true`  | Show last updated date.                      | Yes      |
| `showAuthor`              | `true`  | Show author in article.                      | Yes      |
| `showDraftLabel`          | `true`  | Show "Draft" badge on draft articles.        | -        |
| `showHeadingAnchors`      | `true`  | Show anchor links on headers.                | Yes      |
| `showPagination`          | `true`  | Show previous/next article links.            | Yes      |
| `invertPagination`        | `false` | Reverse previous/next order.                 | Yes      |
| `showReadingTime`         | `true`  | Show estimated reading time.                 | Yes      |
| `readingSpeed`            | `200`   | Words per minute for reading time estimate.  | -        |
| `showTableOfContents`     | `true`  | Show table of contents.                      | Yes      |
| `showTaxonomies`          | `true`  | Show taxonomy terms (tags).                  | Yes      |
| `showRelatedContent`      | `true`  | Show related articles at end of post.        | Yes      |
| `relatedContentLimit`     | `3`     | Max number of related articles to show.      | -        |
| `externalLinkForceNewTab` | `true`  | Whether to open external links in a new tab. | Yes      |

## `[params.list]`

| Key           | Default | Description                         |
| ------------- | ------- | ----------------------------------- |
| `showSummary` | `true`  | Show content summary in list views. |

## `[params.taxonomy]`

| Key             | Default | Description                                                  |
| --------------- | ------- | ------------------------------------------------------------ |
| `showTermCount` | `true`  | Show number of items per term (tag) in taxonomy (tags) list. |

## `[params.sitemap]`

| Key             | Default                | Description                            |
| --------------- | ---------------------- | -------------------------------------- |
| `excludedKinds` | `["taxonomy", "term"]` | Content kinds to exclude from sitemap. |

## `[params.social]`

| Key       | Default | Description                                                   |
| --------- | ------- | ------------------------------------------------------------- |
| `twitter` | -       | User handle for the `twitter:site` meta tag (without the `@`. |

## Author and social links

In your site's configuration, you can also set your personal information to be used across the website.

```toml
[params.author]
  name = "Your Name"
  headline = "A short tagline"  # optional
  image = "img/author.jpg"  # optional, relative to assets/ or a URL
  bio = "A short biography"  # optional, can contain Markdown
  email = "...@..."  # optional, included in RSS metadata in plaintext
  links = [  # optional, social media icon links
    { github = "https://github.com/..." },
    { envelope = "mailto:...@..." },  # obfuscated in the rendered HTML
    # and so on
  ]
```

`links` entries render with the icons in `assets/icons`. You can add more in `assets/icons/`.

Importantly, the `email` setting in the author parameters does NOT get obfuscated since it gets included in RSS feeds
(managingEditor, webMaster, author). The `envelope` (or `email`) entry in `links` gets obfuscated in the page source so
that it doesn't appear in the site's plain text to avoid some bot scraping attempts.

- **Social:** `bluesky`, `envelope`, `github`, `google-scholar`, `ko-fi`, `linkedin`, `orcid`, `researchgate`, `rss`,
  `x-twitter`, `youtube`
- **UI:** `bars`, `chevron-down`, `moon`, `search`, `sun`, `xmark`

## Language parameters

You can set the following under, e.g., `[languages.en.params]`:

| Key          | Description                             |
| ------------ | --------------------------------------- |
| `dateFormat` | Date format (defaults to `:date_long`). |

## Front matter

Each page has optional parameters in the front matter:

| Key                 | Description                                                                      |
| ------------------- | -------------------------------------------------------------------------------- |
| `description`       | Meta description and JSON-LD description (would take precedence over `summary`). |
| `keywords`          | Comma-separated or list of page keywords for JSON-LD metadata.                   |
| `externalUrl`       | External link used in lists and search (excludes the page from the sitemap).     |
| `images`            | Featured image paths or URLs, used for cards, RSS, and social metadata.          |
| `hideFeatureImage`  | Hide the page's feature image.                                                   |
| `excludeFromSearch` | Exclude the page from the search index and sitemap.                              |
| `robots`            | Override the site-level robots meta tag.                                         |
| `showSummary`       | Override `params.list.showSummary`.                                              |
| `xml`               | Override `params.xml` for `sitemap.xml` per page.                                |

If no `images` is specified, images from the page bundle matching `*feature*`, `*cover*`, or `*thumbnail*` will be used
instead.

## Menus

Header and footer navigation is configurable in `hugo.toml`.

- These settings go in the `[[menus.main]]` and `[[menus.footer]]` sections of `hugo.toml`.
- `pre` lets you use an icon name to render an icon beside the label.
- `parent` on `menus.main` lets you create nested dropdown menus.Configure header (`[[menus.main]]`) and footer
  (`[[menus.footer]]`) navigation in your site's `hugo.toml`.

```toml
[[menus.main]]
  name = "Posts"
  pageRef = "/posts"
  pre = "rss"
  weight = 10

[[menus.main]]
  identifier = "more"
  name = "More"
  weight = 20

[[menus.main]]
  name = "Tags"
  pageRef = "/tags"
  parent = "more"
  weight = 10
```

## Google Analytics

Google Analytics is included automatically in production builds via Hugo's built-in:

```toml
[services.googleAnalytics]
  id = "G-XXXXXXXXXX"
```

## Extension hooks

There are a few files that you can override in your website and the theme will automatically use them.

- **`layouts/_partials/extend-head.html`** is appended to the website header if it exists.
- **`assets/css/custom.css`** is appended after the theme's CSS if it exists.
