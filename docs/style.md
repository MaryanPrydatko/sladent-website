# Style

Rewritten 4 Dec 2026 after Maryan picked the home hero modelled on Nova Dental (nova-dental-dev.webflow.io). The earlier print references (Ukrainian Type Calendar, Readeat, L-Cartin) gave the plain type and the hairlines; the warmth, the soft edges and the serif accent come from Nova. Copy rules live in `docs/writing.md`.

## Space

- Warm paper, lots of air. One idea per section, and on a phone you always know where to look.
- Photos have no hard edges: either rounded, or faded into a page colour taken from the photo itself (the home hero fades Yaroslav's portrait into his own wall).
- Sections are separated by space or by a change of colour (paper, wall, and the one dark band for the microscope on the home page), not by boxes.
- Home sections open on a hairline: the section name on the left, a link to read more on the right. Lists use hairlines between items.
- People get room: portraits large, cropped the same, names under them.

## Type

- Fixel (Display 700 for headings, Text for body). Ukrainian Cyrillic set with care.
- One serif accent per heading at most: Playfair Display italic on a few words (`<em>` inside a heading), for example «з 2008 року». Never for body text, never a whole heading.
- Flush left, sentence case, no letterspaced caps.
- Numbers are type: hours, years, the rating.

## Colour

- Paper #f5f2ec (the page), wall #cbc3bb (the colour behind Yaroslav, used for the hero and the booking block), ink #151515, ink-2 #3b3b3b for secondary text on the wall, grey #6a6a6a on paper.
- Clinic red #D81F27 only for the booking button and the logo. Pressed #b2141b.
- Ink as a background only for the footer and the microscope band, with paper text.

## Shape and motion

- Radius: pills for buttons and round icon buttons, 1rem to 1.5rem for photos and panels, nothing square.
- Buttons: red for booking, outlined ink for the phone number next to it.
- No shadows, gradients (except a photo fading into its wall), glass or textures.
- Motion: one entrance in the hero. With a mouse, sections rise in as they scroll into view, tied to the scroll (CSS `animation-timeline: view()`). Phones get no scroll-tied motion, since it made scrolling lag. Content is fully visible without JavaScript, without support, and with reduced motion.
- The header never changes colour while scrolling on phones: Safari tints the status bar from it and the tint lags.

## Banned

- More than one sans family, more than one serif accent per heading, more than one accent colour.
- Card grids of icons, bento tiles, stat strips, marquees, badges, tick lists as decoration.
- Floating chips or text over faces.
- Ornament of any kind, including embroidery motifs.
- Emoji and dashes in copy (ranges use «до» or "to"). Review quotes keep the patient's own punctuation.
- Claims the clinic has not confirmed.
