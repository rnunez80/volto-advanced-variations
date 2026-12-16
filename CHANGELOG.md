# Changelog

All notable changes to `volto-advanced-variations` will be documented in this file.

## [0.10.10] - 2026-12-16

### Unified Bottom Carousel Controls Bar (`AdvancedCarouselBlockTemplate.jsx`, `Advanced.css`)
- Moved previous/next arrows, play/pause button, and pagination dots into a centered `.yc-carousel-controls-bar` in normal flow below the slides (`arrows={false}`, `dotsClass="yc-carousel-controls-bar"`), preventing controls from overlapping slide text, dates, or card edges across full-width, multi-column, row, tablet, and mobile layouts.
- Enabled dot wrapping (`flex-wrap: wrap`) inside `.slick-dots-container`, added optional chaining on `sliderRef` controls, removed obsolete floating side-arrow offsets, and preserved WCAG 2.5.8 touch targets and mobile `backdrop-filter: none` optimization.

## [0.10.9] - 2026-12-11

### Event Calendar Badge Formatting (`sharedUtils.jsx`, `Advanced.css`)
- **Short Month & Year Display (`getEventCard`):** Formatted event card `startMonth` as short month + year (e.g., `Dec 2026`) instead of full month name without year, and added `white-space: nowrap;` in `Advanced.css` to prevent month/year text from wrapping.

## [0.10.8] - 2026-11-19

### Accessible Touch Targets & Mobile INP Optimization (`Advanced.css`)
- **WCAG 2.5.8 / Axe `target-size` Compliance:**
  - Increased `.advancedView .slick-prev` and `.advancedView .slick-next` to `32px × 32px` (`16px` icon), adjusted mobile/tablet (`<= 991px`) offsets to `-12px`, and added `touch-action: manipulation`.
  - Increased `.advancedView .slick-dots-container .playpause` (and fallback `.advancedView > .playpause`) to `28px × 28px` (`14px` icon) with `touch-action: manipulation`.
  - Updated `.advancedView .slick-dots-container .slick-dots li button` to `24px × 24px` transparent touch targets (`gap: 0`) while preserving the compact `6px × 6px` (`16px × 6px` active) visual dot via `button::before`.
- **Mobile Compositor Performance:**
  - Disabled `backdrop-filter: blur(6px)` on carousel arrows and `.slick-dots-container` at `<= 991px` with a `rgba(15, 23, 42, 0.75)` fallback to avoid mobile GPU readback stalls.

## [0.10.7] - 2026-11-14

### Modern & Consistent Advanced Carousel Controls (`AdvancedCarouselBlockTemplate.jsx`, `Advanced.css`)
- **Accessible SVG Arrow & Play/Pause Buttons (`AdvancedCarouselBlockTemplate.jsx`):**
  - Replaced legacy `react-slick` icon-font arrows with custom `CarouselPrevArrow` and `CarouselNextArrow` `<button type="button">` components using `@plone/volto/components` `Icon` (`left-key.svg`, `right-key.svg`) with `aria-label`, `title`, and `disabled` / `aria-disabled` attributes matching `ImageGallery`.
  - Replaced the base64 `<Image>` in `.playpause` with `<Icon name={isPlaying ? pauseSVG : playSVG} size="16px" />` and `aria-pressed`.
- **Discreet Glassmorphic Styling & Side-Padding Placement (`Advanced.css`):**
  - Styled `.advancedView .slick-prev`, `.advancedView .slick-next`, and `.slick-dots-container` consistently with Image Gallery (`rgba(15, 23, 42, 0.55)`, `backdrop-filter: blur(6px)`, `1px solid rgba(255, 255, 255, 0.28)`, `opacity: 0.9`, `--yc-color-primary` hover/focus-visible), and added `filter: none !important;` on `.slick-prev` / `.slick-next` to prevent theme `invert(1)` overrides.
  - Sized `prev`/`next` buttons to `20px × 20px` (`12px` icon) and positioned them outside the image in the `1.5rem` (`21px`) side padding/gutter (`left: -21px` / `right: -21px`), while keeping full-bleed carousels inset.

## [0.10.6] - 2026-11-11

### Row & Column Side Padding Alignment (`Advanced.css`, `MosaicListing.css`)
- **Mosaic Listing Side Padding Alignment (`MosaicListing.css`):**
  - Removed extra `padding: 0 20px` and `max-width: 1400px` from `.mosaic-listing` so standalone and row-nested mosaic listings align flush with the `1.5rem` horizontal gutter of rows, columns, and adjacent blocks.
- **Slider & Carousel Side Padding Alignment (`Advanced.css`):**
  - Removed horizontal slide padding (`padding-left: 0 !important; padding-right: 0 !important;`) from `.advancedSlider .slick-slide` when `slidesToShow === 1` (single-slide carousels and carousels inside `.row-column` / `.block.row`), preventing `12px` inset misalignment inside columns and rows.
  - Added `margin-left: -12px; margin-right: -12px;` compensation on multi-slide `.slick-list` containers so outer cards align flush with the container edge while preserving `24px` (`12px` per side) inter-slide gaps.

## [0.10.5] - 2026-10-29

### ADA Contrast & Dark Mode Accessibility
- **Mosaic Listing ADA Contrast & Accessibility (`MosaicListingBlockTemplate.jsx`, `MosaicListing.css`):**
  - Updated amber background combo from low-contrast `#C47600` (which yielded 3.5:1, failing WCAG AA) to rich bronze amber `#854400`, ensuring white text achieves 7.5:1 contrast (WCAG AAA >= 7.0:1).
  - Enforced pure white text (`#ffffff !important;`) and subtle text-shadows on card titles, descriptions, and dates in both light and dark modes, preventing dark mode global paragraph styles (`#cbd5e1`) from degrading contrast on card panels.
  - Added dark mode high-contrast styles for section headers (`.mosaic-listing__header`: `#f1f5f9 !important;`, 14.8:1 contrast) and more links (`.mosaic-listing__more-link a`: `#60a5fa !important;`, 7.2:1 contrast).
  - Reinforced pill button definition with `border: 2px solid rgba(255, 255, 255, 0.75) !important;` for crisp delineation across all card panel color variants.

## [0.10.4] - 2026-10-29

### Campaign Redesign for Mosaic Listing
- **Headline & Typography:**
  - Aligned mosaic listing card titles to York College's bold brand typography (`Poppins` / `DM Sans`), uppercase styling, and crisp letter tracking.
  - Set all titles and descriptions to high-contrast pure white (`#ffffff`) on brand color backgrounds.
- **Campaign Pill Buttons:**
  - Replaced Semantic UI rectangular button overrides with sleek, rounded pill buttons (`border-radius: 9999px`) featuring directional arrow animation and hover lift.
- **Dynamic Geometric Shard Facets:**
  - Added dynamic angled linear gradients and shard facets (`::before` and `::after`) across card panels to match the York College promotional campaign artwork.
- **Date Validation:**
  - Added epoch date filter (`isValidDate`) to prevent invalid timestamps (e.g. "Dec 30, 1969") from displaying on cards without published dates.
- **Responsive Layout:**
  - Enhanced layout handling on mobile and tablet devices with stacked card flow.
- **Clean Card Presentation:**
  - Removed top-left corner brand badge and bottom campaign watermark to keep focus cleanly on card content and call-to-action buttons.

## [0.10.3] - 2026-10-29

### Carousel Controls & Layout Alignment
- **Full-Width Carousel Arrow Layout Alignment (`Advanced.css`):**
  - Updated navigation arrow positioning for full-width carousels outside rows (`.has--block-width--full`, `.has--stretch--stretch`, `.stretch`) to use `left: max(20px, calc((100% - var(--layout-container-width, 1440px)) / 2 + 20px))` and `right: max(20px, calc((100% - var(--layout-container-width, 1440px)) / 2 + 20px))`.
  - Rather than being pinned to the far outer edges of wide viewports (e.g. 1920px+), arrows now remain adjacent to the carousel cards and aligned with the page layout boundary.

## [0.10.2] - 2026-10-29

### Responsive & Layout Improvements
- **Mobile Responsiveness for Advanced Listing:** Made `AdvancedListingBlockTemplate` and `CommonItemRenderer` fully responsive on mobile viewports (`max-width: 767px`):
  - When `imageSide` is set to `left` or `right`, inner columns now stack vertically on mobile with the image repositioned to the top (`order: -1`) and full-width (`100%` / `twelve wide mobile`), with text content stacked neatly underneath.
  - On desktop and tablet viewports, maintains side-by-side layout with configured column widths (`imageWidth` and `12 - imageWidth`).
  - Added `.advanced-item-inner` container rules to eliminate negative margin horizontal overflow on mobile screens.

## [0.10.1] - 2026-10-29

### Bug Fixes & Improvements
- **Row & Column Containment for Carousel Controls:** Enforced relative positioning context on `.advancedView`, `.advancedSlider`, and `.slick-slider` when inside row columns (`.row-column`, `.block.row`, `.columns-view`), containing navigation arrows (`.slick-prev`, `.slick-next`) within the active column boundary instead of escaping to the outer row or viewport edges.
- **Unified Dots & Play/Pause Controls:** Integrated pagination dots and the play/pause button into a single `.slick-dots-container` rendered via `appendDots`, ensuring the pause button and slide dots are cleanly aligned and centered horizontally at the bottom of the carousel.
- **Standalone Viewport Positioning:** In full-width carousels outside rows, positioned arrows cleanly within the visible viewport bounds (`left: 20px; right: 20px;`) rather than overflowing negative offsets off-screen.

## [0.10.0] - 2026-10-24

### Bug Fixes & Compatibility
- **SSR & Observer Cleanup:** In `FadeInSection`, added defensive checks for `domRef.current` and `IntersectionObserver` availability during SSR, and properly invoke `observer.disconnect()` on unmount.
- **Dependencies:** Moved `react-slick` and `slick-carousel` directly into `dependencies` to ensure reliable resolution across pnpm workspaces.
- **Volto 19 Compatibility:** Updated `peerDependencies` to support `@plone/volto` 17, 18, and 19 (`>=17.0.0 || >=18.0.0-alpha.0 || >=19.0.0-alpha.0`).

## [0.9.0] - 2026-09-12

### Features
- **Auto-Scrolling Infinite List / Table:** Implemented auto-scrolling infinite list and table functionality for `AdvancedTable` component tailored for digital signage displays.
- **Title Header Sizing:** Enhanced title header sizing options and typography controls.

## [0.8.0] - 2026-05-15

### Features
- **Advanced Table Variation:** Display items in a configurable table layout with customizable columns based on selected options.
- **Advanced List Marker Variation:** Custom list marker styling options (None, Disc, Circle, Square, Decimal, Roman, Alpha).

## [0.7.0]

### Features
- **Advanced List Variation:** Added list variation supporting ordered list (OL), unordered list (UL), and unstyled bullet lists.
