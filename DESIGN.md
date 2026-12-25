# ORDHANI design inventory and asset sources

The supplied screens.zip is preserved. Its extracted contents are in design-reference/stitch_ordhani_luxury_saree_maison. Each screen has code.html, screen.png and a local images directory. The accompanying ordhani_design_system.md governs the shared visual system.

| Export | Pixels | Main layout |
| --- | --- | --- |
| Homepage | 1280 × 6924 | Announcement, centred wordmark, lower-left campaign text, asymmetric 2+3 edits, four favourites, mirrored craft features, campaign, quotes, burgundy newsletter, footer |
| Mobile homepage | 390 × 3467 | Icon navigation, centred portrait crop, stacked actions, two full-width edits, paired product cards, heritage, subscription |
| Collection | 1280 × 2477 | Wide editorial banner, horizontal filters, six 3:4 photographs in three columns |
| Product detail | 1280 × 2234 | Breadcrumb, vertical thumbnail strip, portrait, purchase options, craft and care accordions, three recommendations |
| Shopping bag | 1280 × 1025 | Quantity and removal beside each item, tinted summary on right |
| Checkout | 1280 × 1325 | Minimal return header, numbered client, address, shipping and payment sections, order summary |

## Visual system

Libre Bodoni Regular sets the wordmark, headlines and product names. Alata Regular sets text, tracking, navigation and prices. Both are served locally via Fontsource under their bundled OFL licenses. Display text ranges from approximately 32px on phones to 64–86px on desktops. Uppercase labels use 10–12px type. The layout uses 4–5% outer margins, 18–40px gutters and 50–120px section spacing. Square edges, fine dividers and 3:4 or 4:5 crops repeat across routes.

Ivory #F8F3EA is the canvas, espresso #251C19 the ink, burgundy #481725 the action and invitation colour, gold #B59660 a rule accent and emerald #174638 the stock colour. Cards, responsive photos, quantity steppers, save buttons, summaries, dialogs and navigation are shared. Mobile preserves the first two featured stories and adds the requested craft, campaign, reviews and gallery content. The desktop hero shifts the portrait right to keep the title on a darker field.

## Photography

All imagery comes from the supplied exports. [Contact sheet](qa/assets.png) and [per-file dimensions](qa/inventory.md) follow the same sequence, left to right, five per row. The IDs map to image_N.png in each export. The public folder contains 480px and native-width WebP derivatives of 14 distinct sources. No remote imagery is required.

| IDs | Content or equivalent |
| --- | --- |
| h1 | Burgundy palace campaign |
| h2–h6 | Ivory silk, seated bridal, Banarasi, handwoven ivory and festive emerald portraits |
| h7–h10 | Royal, Midnight, Heritage and Emerald product portraits |
| h11–h13 | Artisan, gold brocade detail and ivory courtyard campaign |
| m1–m6 | h1, h2, h3, h7, h10, h11 |
| c1–c7 | h13, h7, h8, h9, h10, h2, h6 |
| p1–p6 | h7, unique Royal rear view p2, h12, h8, h9, h10 |
| s1–s2 and x1–x2 | h7 and h9 in bag and checkout |

Only Royal has a separate reverse photograph. Other galleries offer a closer crop of the supplied portrait. The gallery is a local editorial selection. Icons come from lucide-react. The masked word animation uses the [GSAP SplitText mask API](https://gsap.com/docs/v3/Plugins/SplitText/masks/).
