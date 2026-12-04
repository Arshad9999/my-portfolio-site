# Portfolio recommendations

The portfolio uses static HTML and native browser modules. Serve the repository with `python3 -m http.server 8000`, then visit `http://localhost:8000/recommendations/`. Relative URLs support the GitHub Pages project subdirectory.

## Files

| Path | Purpose |
| --- | --- |
| `data/recommendations.js` | Product records, store destinations, review copy, feature flags and artwork paths |
| `gear.js` | ProductCard, FeaturedGearStrip, InlineBlogProduct, automatic insertion and catalog filters |
| `blog/index.html`, `freelancer/index.html` | Short URLs that forward to the existing portfolio pages |
| `recommendations/index.html` | Catalog, disclosure, accessible controls and sharing metadata |
| `media/gear/{logitech-mx-master-3s,keychron-v1,sony-wh-1000xm5,portronics-hub-charger,samsung-t7-shield,hostinger-web-hosting}.svg` | Six generic product illustrations |
| `styles.css` | Catalog, cards, responsive grids, light card surfaces, navigation and focus states |
| `index.html`, `freelance.html` | Featured strips and navigation |
| `blog.html`, `vibe-coding.html` | Navigation and an example inline keyboard callout in the essay |
| `RECOMMENDATIONS_GUIDE.md` | Maintenance and embed reference |

## Add or update an item

Duplicate an object in `data/recommendations.js`. Give it a unique, stable `id` and `slug`. The slug identifies blog embeds and affiliate click attributes. Enter the product name, brand, one-line tagline, a brief hands-on description, category, use-case tag, and a price tier of Budget, Mid-Range or Premium. New categories appear in the filter automatically. Search covers the name, brand, tagline, description and use-case tag.

Set `featuredOnHome` and `featuredOnFreelancer` as needed. Strips take the first four matching records in file order. Set `verdictBadge` to `Personal Daily Driver` to include an item in the daily-driver filter, or use another verdict or null. Use a personal score out of five and an ISO date for `lastUpdated`. Each starter has `sampleReview: true`. Confirm your own experience, replace the sample description, score and verdict, then set it to false. Update the catalog intro when all samples are gone.

### Store URLs and artwork

Paste the complete HTTPS affiliate URL into the matching store field. For a Cuelinks tracking URL, select the field for the final merchant (Amazon India → amazon, Flipkart → flipkart, partner brand → official). Preserve the tracking parameters. Use null to remove a button. A URL containing REPLACE_LINK displays a disabled Pending button. A configured button opens in a new tab, carries sponsored link attributes and exposes the store and slug for analytics.

| Starter items | Fields to replace |
| --- | --- |
| MX Master 3S, Keychron V1, Sony WH-1000XM5, Portronics hub and charger, Samsung T7 Shield | Each has amazon = https://amzn.to/REPLACE_LINK and flipkart = https://fktr.in/REPLACE_LINK |
| Hostinger Web Hosting | official = https://example.com/REPLACE_LINK |

The Portronics entry describes two accessories. Choose a specific bundle or split it into two records before linking separate models. Replace each illustration at the path listed above if you have your own or licensed product imagery. The included illustrations work as shipped. Set image to a repository-relative path or null. Missing and failed images show a brand monogram.

## Embed in an HTML page

Load the module once. Root-level pages use the following path. For a page one directory deeper, use ../gear.js.

```html
<script type="module" src="gear.js"></script>
```

Place the relevant marker inside main or within an article.

```html
<!-- Home -->
<div data-featured-gear="home"></div>

<!-- Freelance -->
<div data-featured-gear="freelancer"></div>

<!-- Blog article -->
<div data-inline-product="logitech-mx-master-3s"></div>
```

For programmatic insertion on a root-level page, the equivalent named imports return DOM nodes. Empty strips and unknown product slugs return null. Unknown slugs also warn on localhost.

```html
<div id="gear-slot"></div>
<script type="module">
  import { FeaturedGearStrip, InlineBlogProduct } from './gear.js';
  const widget = FeaturedGearStrip('home');
  // Or use FeaturedGearStrip('freelancer') or InlineBlogProduct('logitech-mx-master-3s').
  if (widget) document.querySelector('#gear-slot').replaceWith(widget);
</script>
```
