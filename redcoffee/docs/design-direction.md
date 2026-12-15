# REd.Coffee — Design Direction & Reference Notes

## Purpose

Create an original premium coffee experience for REd.Coffee. The references below inform information architecture and experience principles only. Do not copy proprietary text, logos, layouts pixel-for-pixel, or assets.

## Reference observations

### Onyx Coffee Lab

Public pages reviewed:
- https://onyxcoffeelab.com/
- https://onyxcoffeelab.com/en-int/pages/our-story

Observed patterns:
- The homepage connects brand positioning to specific coffee offerings, origin details, education, hospitality, and subscription / cafe pathways.
- The Our Story page explains the coffee journey through sourcing, roasting, wholesale, and cafes rather than treating the product as an isolated object.
- It supports its stated values with concrete examples and proof points, including producer relationships, roast tracking, transparency, and education.

REd.Coffee application:
- Build a narrative from the coffee plant and harvest through processing and future product forms.
- Keep each interaction connected to a real user task or meaningful story.
- Avoid unsupported performance claims, awards, producer names, or product availability.

### Tim Wendelboe

Public pages reviewed:
- https://timwendelboe.no/
- https://timwendelboe.no/blogs/transparency
- https://timwendelboe.no/pages/responsibility

Observed patterns:
- Farm pages and coffee listings make origin relationships central to the product story.
- Transparency reporting explains buying relationships and publishes the prices paid for green coffee.
- Coffee lots can be differentiated by harvest, variety, quality, and other traceable characteristics.

REd.Coffee application:
- Design future lot pages around immutable lot identity, origin, variety, processing history, available quantity, and verified status.
- Publish financial / sourcing transparency only when real figures and permission to disclose are available.
- Distinguish confirmed data from experiments, estimates, and information not yet collected.

## Current implementation

- Full-screen opening screen: enter / skip, no forced timer.
- Homepage story sequence: origin, process, lot philosophy, collection preview, transparency.
- Scroll progress indicator and reveal-on-scroll motion.
- Thai / English toggle, responsive mobile navigation, collection category filters.
- Informational lot modal with explicit no-sale / no-reservation disclosure.

## Interaction specification

| Component | Trigger | Behavior | End state / reversal |
|---|---|---|---|
| Opening screen | Enter or Skip, or Escape | Dismisses the full-screen intro | Homepage is revealed; no auto-dismiss timer |
| Navigation | Tap / click a section item | Smooth-scrolls to the section | Mobile menu closes after selection |
| Reading indicator | Page scroll | Progress bar scales with document scroll | Returns to zero at page top |
| Story reveals | Section enters viewport | Content fades and rises into view once | Remains visible; reduced-motion users see static content |
| Language toggle | Tap / click EN or TH | Switches interface copy | Toggle can be used repeatedly |
| Collection filters | Select category | Shows matching category card(s) | Select All to restore the full set |
| Lot information | Select lot CTA | Opens an informational dialog | Close button, backdrop click, or Escape closes it |

## QA boundary

Not yet verified in a real browser:
- Visual fidelity at common mobile, tablet, and desktop viewport sizes.
- External image and font availability / loading behavior.
- Keyboard focus trapping and screen-reader behavior for dialogs.
- Performance, Core Web Vitals, and production build.
- Cross-browser scroll and animation behavior.

The current website is an improved front-end prototype, not a production commerce system.
