# Shortcodes available in Koralyte

There are a few extra shortcodes available in this theme.

## figure

This overrides Hugo's default `figure` shortcode with captions and responsive images using `srcset` for serving
appropriately sized images based on the user's device and screen resolution. Note that `srcset` generation requires
Hugo's image optimization, which is turned off by default (`disableImageOptimization = true`).

| Parameter     | Description                                                    |
| ------------- | -------------------------------------------------------------- |
| `src`         | Image source.                                                  |
| `alt`         | Alt text for accessibility.                                    |
| `caption`     | Caption displayed below the image.                             |
| `nozoom`      | Disable zooming on click.                                      |
| `href`        | Wrap the image in a link.                                      |
| `target`      | Link target when `href` is set (defaults to `_blank`).         |
| `class`       | CSS classes for the `<img>` element.                           |
| `figureClass` | CSS classes for the `<figure>` element.                        |
| `default`     | Use Hugo's built-in shortcode (uses `link` instead of `href`). |

```hugo
{{< figure src="image.jpg"
    alt="Alt text for this image"
    caption="Caption for this image"
>}}
{{< figure src="image.jpg" nozoom=true >}}
```

I've created two helper classes to help with figure sizing, which can be applied via the `class` and `figureClass`
parameters:

- `max-w-65ch` limits the image to 65 characters wide
- `center-figure` centers the image

TODO: should these be replaced with Tailwind classes instead? `max-w-[65ch]` and `mx-auto`?

```hugo
{{< figure src="image.jpg" class="max-w-65ch" figureClass="center-figure" >}}
```

## katex

Enables KaTeX math rendering on the page. Place once anywhere in the content and then math rendering is enabled for the
page.

```hugo
{{< katex >}}

Inline: \(y = x^2\)

Block:
$$
\int_0^t x\,dx = \frac{t^2}{2}
$$
\[
\int_0^s e^{x}\,dx = e^{s} - 1
\]
```

## youtubeLite

A lightweight YouTube embed that is significantly faster than the official `<iframe>`.

- `id`: YouTube video ID
- `label`: Optional play button label (defaults to "Play video")
- `params`: Optional YouTube player query parameters (e.g., "start=10").

```hugo
{{< youtubeLite id="abcdefghijk" label="Watch the demo" params="start=10" >}}
```

## details

A collapsible `<details>` element. The `title` parameter sets the summary Markdown text (defaults to "Click to expand").

These get automatically expanded if the user tries to print the page in their browser.

```hugo
{{< details title="Click to see details" >}}
Here is some **Markdown** content.
{{< /details >}}
```

## rawhtml

Renders inner content as raw HTML without Markdown processing. Useful for embedding custom HTML that Hugo would
otherwise escape.

```hugo
{{< rawhtml >}}
<div class="custom-class">
  <p>Raw HTML content here.</p>
</div>
{{< /rawhtml >}}
```
