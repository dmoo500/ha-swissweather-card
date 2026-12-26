# Release Notes

## [2.1.7] - 2026-12-26

### Changed
- Updated development dependencies. No configuration changes are required.

## [2.1.6] - 2026-12-11

### Changed
- Updated the build and release checks. No configuration changes are required.

## [2.1.4] - 2026-12-05

### Changed
- Search for entities in the visual editors using Home Assistant's selector, with separate suggestions for likely matching sensors.
- Updated installation guidance for Home Assistant Marketplace; HACS remains supported on older Home Assistant versions.

## [2.1.4b1] - 2026-12-05

### Changed
- Search for entities in the visual editors using Home Assistant's selector, with separate suggestions for likely matching sensors.

## [2.1.3] - 2026-11-25

### Changed
- Choose whether daily high or low temperatures appear first across the Full Card, Forecast Diagram Card, and Animated Background Card.

### Fixed
- Display a daily low temperature of 0° correctly.

## [2.1.3b1] - 2026-11-24

### Changed
- Choose whether daily high or low temperatures appear first across the Full Card, Forecast Diagram Card, and Animated Background Card.

### Fixed
- Display a daily low temperature of 0° correctly.

## [2.1.2] - 2026-11-22

### Changed
- Updated dependencies and development tools.

## [2.1.1] - 2026-11-06

### Fixed
- Display ranked warning labels in Home Assistant's language instead of internal keys.
- Keep warning text, links, and expand buttons readable on light red and orange backgrounds in dark themes.
- Allow the Full Card's UV section to be moved with the chart-order buttons or the `uv` entry in `chart_order`. Existing configurations retain the previous position and visibility.

### Changed
- Update integration links and editor guidance to MeteoSwiss Forecast & Warnings.
- Mark legacy warning sensors as deprecated, while keeping existing configurations and editor selections supported. For new setups, prefer ranked sensors; migrate only when replacement sensors are available.

## [2.1.1b4] - 2026-11-06

### Fixed
- Allow the Full Card's UV section to be moved in the chart order, while preserving its previous position for existing configurations.

## [2.1.1b3] - 2026-11-06

### Changed
- Mark the legacy weather-warning sensor as deprecated in the editors. Existing configurations and the sensor selector remain supported.
- Recommend ranked sensors from MeteoSwiss Forecast & Warnings for new setups. Switch only after the replacement sensors are available.

## [2.1.1b2] - 2026-11-06

### Fixed
- Keep warning text, links, and expand buttons readable on light red and orange backgrounds in dark themes, in both the warning card and Full Card.

## [2.1.1b1] - 2026-11-06

### Fixed
- Display ranked warning states using Home Assistant's localized entity-state formatter.
- Update README links to the current MeteoSwiss Forecast & Warnings integration repository.

## [2.1.0] - 2026-11-06

### Added
- Add a standalone UV Index card and an optional UV section in the Full Card, with current readings, daily maximum, intensity colours, and sensor timestamps.
- Support numeric UV sensors from other integrations, including OpenUV; document its API key and update requirements. SwissWeather itself does not currently supply UV data.
- Add README badge checks to pre-commit, local validation, and CI, including the TypeScript major version.

### Changed
- Bundle visual-editor form controls instead of depending on Home Assistant's internal forms and switches. Existing configuration fields, entity-domain filtering, and limits remain available.
- Target ES2022 in the production build to match the documented browser requirement.

### Fixed
- Report missing, unavailable, and invalid UV values without confusing them with zero.
- Correct the maintenance badge link to this repository.
- Normalize underscore-separated locales for UV number and timestamp formatting.
- Keep editor dropdown selections synchronized with configuration changes after user interaction.
- Reuse editor entity lists and rendered options so unrelated sensor updates do not rebuild large dropdowns.
- List likely matching UV, wind, sunshine, warning, and pollen sensors first while keeping all allowed sensors selectable.

### Validation
- 60 regression tests pass. TypeScript, lint, formatting, README badge checks, production build, and HACS validation pass.

## [2.1.0b1] - 2026-11-01

### Added
- Try the new UV Index card on its own or enable the UV section in the Full Card. Display a current reading and an optional daily maximum with intensity colours and sensor update times.

### Changed
- Visual editors now use bundled controls instead of Home Assistant's internal forms and switches.
- The card targets ES2022 browsers, and README badge checks help keep project links and the TypeScript version correct.

### Setup and limitations
- UV requires a numeric sensor from another integration; SwissWeather does not currently provide UV data. OpenUV is one option, but requires an API key and an update automation.
- The UV card displays sensor readings, not an hourly or multi-day forecast. The Full Card's UV section is disabled by default.
- This is a beta. Test the updated editors with your existing configuration before using them on your main dashboard.

## [2.0.2] - 2026-10-31

### Added
- Highlight the active interval in tooltip-enabled daily and hourly charts so pointer, touch, and keyboard selections can be identified in the plot.

### Fixed
- Preserve active and keyboard-focused interval highlights across chart resizing with stable forecast interval identifiers.
- Match selection highlights to both the interval and displayed reading when forecast values change.
- Use English text for missing or not-yet-loaded translations instead of displaying known translation keys.

### Tests
- 44 regression tests pass, including stable selection across resizing, changed forecast readings, and production translation fallback with interpolation.

## [2.0.2b1] - 2026-10-31

### Added
- Show a borderless translucent highlight for the interval matching the displayed tooltip in daily, temperature, wind, and precipitation charts.
- Keep selection highlights synchronized with pointer, touch, keyboard focus, and tooltip dismissal; retain the separate keyboard focus outline.

### Fixed
- Fall back to English for missing or not-yet-loaded UI translations, including interpolation values, while reporting keys missing from English.

### Tests
- 42 regression tests pass; browser checks cover selection highlights and Escape dismissal in all four charts and English fallback for unsupported languages.

## [2.0.1] - 2026-10-30

### Added
- French translations for cards, editors, warnings, pollen, and chart tooltips, based on the contribution in Discussion #145 and completed for the current translation keys.

### Fixed
- Match background-card automatic height to the Sections sizing contract, contain overflow within explicit row allocations, and stack/scale content for narrow cards.
- Keep background-card conditions, daily min/max, and sunrise/sunset separate from forecast tiles using a responsive content layout shared by photo and SVG backgrounds.

## [2.0.1b2] - 2026-10-30

### Fixed
- Advertise automatic Sections height when no row count is configured; preserve explicit row allocations and scroll overflowing content inside the card.
- Stack weather conditions below the temperature in narrow cards using a container query, including on desktop dashboards.
- Scale large temperature text to the card width so signed decimal readings do not overflow.

### Tests
- 39 regression tests pass. Browser checks cover 18 photo/SVG layout cases at desktop width, including 240px cards, -12.5° at a requested 96px font size, and automatic/fixed row allocations.

## [2.0.1b1] - 2026-10-30

### Added
- Add complete French translations based on Discussion #145, including current tooltip and forecast retry messages.
- Test all 190 French translation keys, interpolation variables, regional locales, and English fallback.

### Fixed
- Separate background-card weather details and forecast tiles with a responsive layout for photo and SVG scenes.
- Let card content grow beyond the configured minimum height when narrow widths or larger temperature text require more room.

### Tests
- 37 regression tests pass; browser checks cover French text and 144 background layout combinations without overlapping content.

## [2.0.0] - 2026-10-30

### Added
- Accessible daily and hourly chart tooltips with mouse, touch, and keyboard interaction.
- Explicit retry actions, a 20-second forecast timeout, and opt-in forecast diagnostics.
- Regression tests for chart behavior, forecast requests, translations, and Lit reactivity.

### Changed
- Unified daily diagram and hourly temperature/wind/precipitation tooltips in one controller with shared interaction, accessible targets, and top-left tooltip styling.
- Modularized cards, charts, weather effects, and shared forecast utilities.
- Removed visible temperature/wind point markers, clarified wind direction arrows, and standardized hourly heading spacing.
- Reorganized the README and corrected installation, configuration, and development guidance.
- Require Node.js 22.18.0+ for development and run regression tests on that minimum in CI.
- Update the marked runtime dependency and development dependencies; align the TypeScript ESLint parser and plugin versions.

### Fixed
- Keep hover-only chart tooltips reachable across headings and empty chart areas, while preserving focused-reading fallback and explicit dismissal.
- Dismiss hover-only chart tooltips with document-level Escape and preserve focused readings when pressing tooltip text.
- Keep hourly tooltip readings stable while hovering or clicking their text instead of passing pointer events through to underlying intervals.
- Restore the upper fog band by referencing the existing SVG stroke gradient.
- Prevent continuous background-card forecast requests after empty/error responses and ignore stale results after entity changes.
- Preserve keyboard-focused chart tooltip details when the pointer crosses axes or background areas or leaves the chart, while honoring Escape dismissal.
- Isolate background card stacking and keep current weather/forecast content above decorative scenes without leaking z-index into the dashboard.
- Keep reduced-motion weather symbols visible in a paused scene.
- Refresh standalone chart headings and no-data messages after language changes.
- Omit unavailable precipitation metrics from tooltips instead of presenting them as zero, preserving explicit zeros and supported fallback fields.
- Restored reactive forecast rendering by preserving Lit property setters.
- Kept daily and hourly forecasts independent, including usable data when one request fails.
- Filtered daily diagram data by the displayed calendar dates and hid empty hourly headings.
- Restored responsive sizing after reconnect and improved weather animation/reduced-motion handling.
- Initialized standalone hourly card languages and completed Italian forecast failure text.
- Localized daily forecast diagram tooltip precipitation labels using the selected Home Assistant language, both standalone and in the Full Card.

## [2.0.0b6] - 2026-10-30

### Changed
- Unified daily diagram and hourly temperature/wind/precipitation tooltips in one shared controller with consistent top-left styling and accessible interaction.

### Fixed
- Keep tooltip text hoverable and preserve focused readings on pointer exit while honoring Escape dismissal.
- Localize daily diagram precipitation labels and refresh standalone chart text after language changes.
- Omit unavailable precipitation metrics instead of reporting false zeros; preserve explicit zeros and supported fallback fields.
- Isolate background card stacking and keep reduced-motion weather symbols visible.
- Prevent background forecast retry loops and discard stale responses after entity changes.
- Restore the upper fog band by reusing the defined SVG gradient.

### Tests
- Expanded regression coverage to 30 tests, including forecast lifecycle, missing metrics, shared tooltip interaction, and fog SVG references.

## [2.0.0b5] - 2026-10-30

### Changed
- Added consistent space above the Full Card's hourly forecast heading regardless of chart order or compact mode.
- Reorganized the README around installation, card selection, configuration, interaction, and troubleshooting.

### Fixed
- Load the Home Assistant language for standalone hourly cards and provide the Italian forecast failure message.
- Add shared mouse, touch, and keyboard tooltip interaction to hourly temperature, wind, and precipitation charts.
- Align the development Node.js minimum with the test/build tooling (22.18.0+) and run regression tests on that minimum in CI.

## [2.0.0b4] - 2026-10-30

### Changed
- Hid point markers on the hourly temperature and wind lines while retaining invisible tooltip targets.
- Replaced the wind diagram's dot-ended direction indicators with clear arrowheads and shafts, matching the direction metric.

## [2.0.0b3] - 2026-10-30

### Added
- Added opt-in forecast diagnostics and an explicit retry action for standalone hourly cards.
- Added a 20-second timeout for forecast requests and regression coverage for Lit reactivity.

### Fixed
- Prevented JavaScript class fields from shadowing Lit reactive setters, restoring chart updates after forecasts arrive.
- Filtered hourly diagram data by the displayed calendar dates instead of a fixed 168-hour slice.
- Hid the hourly forecast heading until hourly data is available.
- Restored tooltip pointer access through the temperature overlay and added keyboard activation and dismissal.

### Changed
- Removed visible temperature point markers while preserving the line and tooltip targets.
- Removed noisy development console logs; targeted forecast logs can be enabled explicitly.

## [2.0.0b2] - 2026-10-30

### Added
- Added desktop and touch tooltips to the daily forecast chart.

### Fixed
- Prevented standalone hourly forecast cards from remaining in a loading state after empty or failed requests.
- Kept available hourly forecasts when the daily forecast request fails.
- Restored chart size observation after a card reconnects.
- Made rain, drizzle, and hail particles fall through the full scene.
- Paused SVG background animations immediately when reduced motion is enabled.

## [2.0.0b1] - 2026-10-30

### Added
- Added focused tests for chart ordering, responsive chart sizing, forecast requests, and weather effects.
- Added reduced-motion support for animated backgrounds.

### Changed
- Refactored card, chart, warning, and animated-background code into smaller reusable modules.
- Stabilized generated weather-scene variations so clouds, stars, and particles do not jump on rerender.
- Refined the photo-style weather backgrounds and reduced the frequency and intensity of lightning flashes.

### Fixed
- Positioned the hourly forecast heading according to the configured chart order.
- Allowed hourly charts to render when daily forecast data is unavailable.

## [1.10.9] - 2026-09-05

### Fixed
- Reused stable forecast date formatter callbacks to avoid unnecessary chart updates during renders.

## [1.10.8] - 2026-09-05

### Added
- Added Italian (`it`) translations contributed by the community.

### Fixed
- Localized weekday abbreviations in the 7-day forecast using the Home Assistant UI language.

## [1.10.7] - 2026-09-04

### Fixed
- Added English fallback translations for unsupported Home Assistant UI languages.

## [1.10.6] - 2026-09-03

### Fixed
- Fixed malformed HTML/SVG closing tags that could prevent the card from rendering in Home Assistant 2026.9.

## [1.9.0] - 2026-05-04

### Added
- **New `swissweather-pollen-card`** — standalone card showing Swiss pollen levels from [izacus/hass-swissweather](https://github.com/izacus/hass-swissweather) sensors.
  - Supports 7 pollen types: Birch, Grasses, Alder, Hazel, Beech, Ash, Oak.
  - Per-type enable/disable toggle in the Visual Editor.
  - Level sensor (NONE/LOW/MEDIUM/STRONG/VERY_STRONG) and optional raw particle sensor per type.
  - Overall severity badge (highest active level) with collapsible detail grid.
  - Color-coded levels via CSS custom properties for theming.

### Changed
- **Translation namespace refactor** — translation keys are now grouped by card scope:
  - `warning.*` — warning card display strings and entity config
  - `hourly_charts.*` — all hourly/daily chart display strings and editor config
  - `bg_card.*` — background card display and editor config (forecast_mode, sunrise/sunset)
  - `forecast_diagram.*` — forecast diagram editor config
  - `pollen.*` — pollen card types, levels, and editor config
  - `config.*` stays the full card namespace (full card may still mix all namespaces)

## [1.8.1] - 2026-04-15

### Added
- Translation files split into per-language JSON files (`src/translations/de.json`, `src/translations/en.json`) — easier to maintain and extend with new languages.

### Fixed
- Missing `7d_forecast` translation key — the full card showed `[7d_forecast]` as literal text instead of "7-Tage-Prognose" / "7-day forecast".

### Changed
- Rebuilt artifact with vite 8.0.8 (`@oxc-project/runtime` 0.123 → 0.124).

## [1.8.0] - 2026-04-15

### Added
- **Ranked warning model support** — full compatibility with mastameista's `hass-swissweather` fork (API v2).
  - New `primary_warning_entity`, `secondary_warning_entity`, `tertiary_warning_entity` entity pickers in the full card Visual Editor.
  - Auto-detection: if `has_warning` attribute is present on the primary entity, the ranked model is used; otherwise falls back to the legacy aggregated sensor (izacus/hass-swissweather).
  - Warning count shown in the section title ("2 weather warnings active").
  - +N badge on the primary slot only shows warnings hidden beyond secondary/tertiary slots.
  - Expand/collapse per warning slot with validity period, HTML text, and links.
  - Icons derived from `warning_type`; color from `icon_color` (yellow/orange/red/violet/gray).
  - Null-text handling for warnings without text (e.g. avalanche bulletins — links still render).
- **Standalone `swissweather-warning-card`** — dedicated card showing only weather warnings, configurable with the three ranked entities independently of the full weather card.

### Changed
- Warning rendering logic extracted into a shared utility (`src/utils/warning-renderer.ts`) — single source of truth used by both the full card and the standalone warning card.
- Async translation loading fixed: warning title now appears immediately on first render.

### Fixed
- Warning section layout on the full card (title and list were rendering side-by-side due to leftover `display: flex`).
- Expand button on the full card now triggers re-render correctly (missing `requestUpdate()`).
- Expand button stays pinned to the right in narrow layouts (4-section dashboard view).

### Migration Notes
- Existing configs with `warning_entity` continue to work unchanged (legacy fallback).
- To use the ranked model, configure `primary_warning_entity` (and optionally secondary/tertiary) in the Visual Editor. No `warning_entity` is needed.

### Acknowledgements
- Many thanks to [@mastameista](https://github.com/mastameista) for the idea, implementation input, and thorough beta testing of the ranked warning model across b1–b4.

## [1.7.0] - 2026-03-28

### Added
- New standalone cards for hourly charts: temperature, precipitation, sunshine, and wind.
- Daily forecast diagram standalone card.
- Rebuilt hourly charts (temperature, precipitation, sunshine, and wind) with SVG-based rendering.
- Added chart grid lines and improved chart readability/visual structure.
- Automatic forecast inclusion in effective `chart_order` when forecast is enabled.

### Changed
- Standalone cards now use responsive sizing with propagated width/height to chart and SVG containers.
- Standalone chart styling was compacted (reduced inner spacing, consistent border/margin handling).
- Updated chart visual design and layout behavior across all rebuilt hourly charts.
- Forecast rendering logic was aligned so `show_forecast` and `compact_mode` behave consistently.
- Changelog screenshot filenames were renamed to version-related names.

### Fixed
- Standalone cards no longer get stuck on loading in forecast fetch scenarios.
- Grid row handling for standalone cards now uses consistent defaults and metadata.
- Removed remaining fixed-height behaviors that caused clipping/oversizing in sections.
- Fixed bottom-gap issues in standalone charts and standalone forecast diagram.
- Full-width chart host behavior for standalone cards.
- Visual editor defaults for forecast/chart toggles and persisted config handling.
- Removed/cleaned debug logs introduced during beta troubleshooting.

### Migration Notes
- Older configs without `forecast` in `chart_order` continue to work; `forecast` is auto-added when `show_forecast` is enabled.
- If legacy dashboard sections show outdated sizing, open the card editor once and save to refresh stored grid options.

## [1.6.0] - 2025-10-16

### Added
- new "sub" cards are available
  * Animated Background Card
  * Daily Forecast Diagram Card

## [1.5.2] - 2025-09-07

### Fixed
- fixed displaying daily forecast (non compact mode)

## [1.5.1] - 2025-09-04

### Fixed
- missing show_location entry on visual editor
- fixed fog animate svg icon

### Added
- description on visual editor configuration

## [1.5.0] - 2025-09-02

### Fixed
- some configuration details was removed in visual editor (like show_temperature, forecast_hours)
- sunset and sunrise displaying was 1 hour to late

### Added
- a little bit more structure in the Visual Editor
- configurable order of charts incl. forecast

### Changed
- structure of chart code changed

## [1.4.2] - 2025-09-01

## Fixed
- show the right animated weather image for lightning-rainy
- namimg of "lightning-rainy" is adjusted

## [1.4.1] - 2025-08-30

### Fixed
- disabled some debug logs
- correcting the isday handling to show the right partly cloudy
- adjusted some documentations

## [1.4.0] - 2025-08-28

### Added
- Compact mode for the daily forecast
- Display hourly temperature as a line chart
- Display hourly precipitation and precipitation probability as bar charts in the same chart

<img src="docs/images/changelog_v1.4.0_compact_mode_forecast.png" width="250" />

### Changed

- Use night and day variants for the partly cloudy icon
- Use extreme rain icon for pouring
- Show precipitation probability in the precipitation chart

## [1.3.1] - 2025-08-24

- the github release workflow have uploaded the zip file with version number, but not the js file itself
- with this changes it should be available via HACS again (the last 2 version 1.2.0 and 1.3.0 are not working)

## [1.3.0] - 2025-08-23

### Added
- compact mode of additional informations of the day (like windspeed or humidity)

<img src="docs/images/changelog_v1.3.0_compact_mode.png" width="250" />

## [1.2.0] - 2025-08-22

### Added
- redesigned the warning display
- collapsible warning description

<img src="docs/images/changelog_v1.2.0_warning_01.png" width="250" />

<img src="docs/images/changelog_v1.2.0_warning_02.png" width="250" />
---

### Added

## [1.1.0] - 2025-08-21

### Added
- Visual Editor: Added options for `show_wind` and `enable_animate_weather_icons`
- Animated weather icons can be enabled/disabled

### Fixed
- TypeScript and ESLint errors in CI/CD workflows

### Removed
- Deprecated `precipitation_entity` option (was not using)
- Unused files and non-HACS relevant files from the repository

### Other Changes
- adjusted documentations
- added more screenshots

---

## [1.0.0] - 2025-08-17

### ✨ Features
- **Initial release** of the SwissWeather Card
- **TypeScript-based implementation** for better developer experience
- **Home Assistant 2025.8+ compatibility**
- **Modern Lit Elements 3.x** with decorators

### 🎨 Design
- **Responsive layout** for mobile and desktop
- **Glassmorphism effects** for a modern look
- **Accessibility standards** (WCAG 2.1)

### 📊 Functionality
- **Weather warnings** with color-coded alert levels (1-5)
- **7-day weather forecast** with icons and temperatures
- **Wind compass** with graphical direction indicator
- **Precipitation chart** for 6h forecast
- **Sunshine duration** and UV index
- **Humidity, pressure, visibility**

### 🔧 Technical
- **ES2022** target for modern browsers
- **Yarn 4+** package manager with PnP
- **ESLint + Prettier** for code quality
- **Strict TypeScript** for type safety

### 📦 HACS Integration
- **HACS-compatible structure**
- **Automatic updates** via HACS
- **Easy installation** with one click

### 🌐 Localization
- **German translations** for all UI elements
- **Local date formats** (Sun, Mon, Tue, etc.)

### 🔌 Integrations
- **hass-swissweather** integration (recommended)
- **Generic weather** entities

### 📱 Responsive Design
- **Mobile-first** approach
- **Touch-friendly** interface
- **Adaptive layouts** depending on screen size
- **Optimized performance** on all devices

---

## Roadmap

### 🔄 Version 1.x.0
- [ ] **chart ordering** add configuration to ordering charts
