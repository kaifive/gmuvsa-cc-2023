# Cast bios

Drop each main cast member's bio file here. Filename convention:

```
public/cast/<actor-name-kebab>.pdf
public/cast/<actor-name-kebab>.jpg   (once converted)
```

For example:
- `alexander-nguyen.pdf`
- `courtney-le.pdf`
- `sophia-nguyen.pdf`
- `cece-doan-ha.pdf`
- `dylan-dasig.pdf`
- `shaq-tantu.pdf`

Then in `src/lib/show-config.ts`, set the `bio` field for each `mainCast` entry to the public path, e.g.:

```ts
{ actor: "Alexander Nguyen", character: "Russell Nguyen", bio: "/cast/alexander-nguyen.pdf" }
```

The Cast section will render a "View Bio →" link that opens the file in a new tab.

## Format notes

PDFs work fine for the "View Bio" link — browsers have built-in PDF viewers. Once converted to JPG/PNG we can swap the link for an inline image or a lightbox modal.

If you want a printable program-style layout, keep PDFs. If you want inline previews on the page itself, convert to JPG at ~1200px wide.
