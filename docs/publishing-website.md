# Publishing the ViperOnText website

The website uses static HTML, CSS, JavaScript and local assets. The repository
is public, and GitHub Pages is configured to publish `main /docs` at the URLs
below. A Pages deployment does not submit the website to Google Search Console.

| Setting | Published configuration |
| --- | --- |
| Repository | `https://github.com/josua/viperontext` |
| Default branch | `main` |
| Pages publishing folder | `/docs` |
| Website | `https://josua.github.io/viperontext/` |
| Sitemap | `https://josua.github.io/viperontext/sitemap.xml` |

## Preview locally

From the repository root:

```shell
python -m http.server 4187 --bind 127.0.0.1 --directory docs
```

Open `http://127.0.0.1:4187/` in a browser. Stop the local server with Ctrl+C.
Python is only needed for this optional local preview or the synchronization
script below; the deployed website needs no Python runtime, package install,
external font service, model API, or build step.

## Publish with GitHub Pages

1. Publish the reviewed repository to `josua/viperontext` on branch `main`.
2. In the repository's **Settings → Pages**, choose **Deploy from a branch**,
   then **main** and **/docs** as the source.
3. Keep `docs/index.html` at that folder's top level and retain `docs/.nojekyll`.
4. Wait for the Pages deployment to finish, then inspect the public site.
5. Set the repository's About website to the final Pages URL.

These are the relevant [GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site).
If the repository name, owner or final URL changes, update the canonical,
Open Graph and Twitter URLs and JSON-LD in `index.html`, all repository links,
`sitemap.xml`, and this guide. Preserve the final repository name's letter case
in the Pages path.

## Prepare Google Search Console

After the public URL serves the final page successfully:

1. Select an existing Search Console property that covers the URL, or add a
   **URL-prefix property** for `https://josua.github.io/viperontext/`.
2. Complete Google's ownership verification using an offered method. If HTML
   tag verification is selected, insert the **exact token supplied for that
   property** as a `google-site-verification` meta element in `index.html`,
   then redeploy. Do not copy a token from another project or invent one.
3. Submit the full sitemap URL in the property's **Sitemaps** section.
4. Inspect the final homepage URL with **URL Inspection**, run **Test live URL**,
   review its indexability, and use **Request indexing** when available.
5. Review the indexing report later; a sitemap submission or crawl request is
   not a guarantee of inclusion or a publication-time promise.

See Google's [ownership verification guide](https://support.google.com/webmasters/answer/9008080),
[sitemap guide](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap),
and [URL Inspection instructions](https://support.google.com/webmasters/answer/9012289).

The prepared page has an English language declaration, a descriptive title
and meta description, one main heading, crawlable HTML content, a canonical
URL, Open Graph/Twitter metadata, and WebSite/WebPage JSON-LD. It describes a
documentation project rather than claiming a downloadable standalone runtime.
The requested Search Console HTML verification meta tag is retained. No
analytics identifier is included.

The sitemap lists the landing page. Fragment links are not separate pages.
The guides are linked to their repository views and are not represented as
additional published HTML pages in this sitemap. A `robots.txt` inside a
project subdirectory is not a site-root robots policy; none is added here.

## Keep the examples synchronized

The source examples live in the repository's top-level `examples/` folder.
After editing an example used by the website, run:

```shell
python scripts/sync-website-examples.py
```

This refreshes the static code example, embedded example data and downloadable
copies under `docs/assets/examples/`. It does not modify the canonical examples
or submit a generation. Review the resulting changes before publishing.
The `EXAMPLES` registry also controls the tab labels and initial selection.
Graphics examples appear first; the earlier specialized examples remain accessible.
The script versions the CSS and JavaScript URLs from their content hashes so
previous visitors receive updated example controls after a deployment.

Website text and explanatory diagrams follow CC BY 4.0. Interface code and
technical examples follow MIT, as described in [Licensing](../license.md).
