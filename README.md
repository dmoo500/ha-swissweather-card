# SwissWeather Home Assistant Card

[![Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-blue.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![Latest release](https://img.shields.io/github/v/release/dmoo500/ha-swissweather-card)](https://github.com/dmoo500/ha-swissweather-card/releases)
[![License](https://img.shields.io/github/license/dmoo500/ha-swissweather-card)](LICENSE)
[![Issues](https://img.shields.io/github/issues-raw/dmoo500/ha-swissweather-card)](https://github.com/dmoo500/ha-swissweather-card/issues)
[![GitHub stars](https://img.shields.io/github/stars/dmoo500/ha-swissweather-card)](https://github.com/dmoo500/ha-swissweather-card/stargazers)
[![GitHub watchers](https://img.shields.io/github/watchers/dmoo500/ha-swissweather-card)](https://github.com/dmoo500/ha-swissweather-card/watchers)
[![GitHub last commit](https://img.shields.io/github/last-commit/dmoo500/ha-swissweather-card)](https://github.com/dmoo500/ha-swissweather-card/commits/main)
[![Maintenance](https://img.shields.io/badge/Maintained%3F-yes-green.svg)](https://github.com/dmoo500/ha-swissweather-card)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-blue?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Swiss weather at a glance: forecasts, warnings, sunshine, wind, pollen, and optional UV readings on your Home Assistant dashboard. Inspired by the SwissWeather app, built with TypeScript, Lit, and responsive SVG charts.

Use the **Full Card** for an overview or combine **standalone cards** to build your own layout. An experimental animated-background card is also included.

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Requirements and weather data](#requirements-and-weather-data)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Available cards](#available-cards)
- [Configuration](#configuration)
- [Chart interaction](#chart-interaction)
- [Updating and beta releases](#updating-and-beta-releases)
- [Troubleshooting](#troubleshooting)
- [Development and contributing](#development-and-contributing)
- [Links and acknowledgements](#links-and-acknowledgements)

## Features

| Feature | What you get |
| --- | --- |
| Weather overview | Current conditions, temperature, wind, humidity, pressure, and optional sunshine sensor readings |
| Daily forecast | Up to seven days, weather icons, and minimum/maximum temperatures; compact SVG diagram |
| Hourly charts | Temperature, precipitation amount/probability, sunshine duration, and wind speed/direction |
| Chart interaction | Daily diagram and hourly temperature, precipitation, and wind tooltips for mouse, touch, and keyboard |
| Weather warnings | Color-coded severity levels, hazard icons, and support for legacy or ranked warning sensors |
| Pollen | Seven pollen types, severity badge, collapsible details, and optional particle counts |
| UV Index | Current UV index and optional daily maximum from numeric sensors, with five intensity categories |
| Presentation | Visual editors, configurable chart order, compact mode, and optional animated weather icons |

Available data depends on your weather integration; installing the card does not create weather or sensor entities.

## Screenshots

<table>
  <tr>
    <th>Full overview</th>
    <th>Minimal layout</th>
    <th>Warnings and forecast</th>
  </tr>
  <tr>
    <td><img src="docs/images/desktop_max.png" alt="Full SwissWeather overview" width="250"></td>
    <td><img src="docs/images/desktop_minimal.png" alt="Minimal weather layout" width="250"></td>
    <td><img src="docs/images/desktop_warn_forecast.png" alt="Weather warnings and forecast" width="250"></td>
  </tr>
  <tr>
    <th>Temperature diagram</th>
    <th>Pollen summary</th>
    <th>Pollen details</th>
  </tr>
  <tr>
    <td><img src="docs/images/desktop_temp.png" alt="Temperature diagram" width="250"></td>
    <td><img src="docs/images/pollen.png" alt="Collapsed pollen card" width="250"></td>
    <td><img src="docs/images/pollen_extended.png" alt="Expanded pollen card" width="250"></td>
  </tr>
</table>

Screenshots illustrate example configurations and may differ from the latest beta.

## Requirements and weather data

- **Home Assistant 2025.8+** is the recommended baseline.
- Use a current browser with ES2022, custom elements, and SVG support.
- Forecast cards need a `weather.*` entity supporting `weather.get_forecasts`. Hourly charts require hourly forecasts; daily views require daily forecasts.
- Sunshine duration, precipitation probability, and wind bearing appear only if the integration supplies them.
- Warning and pollen cards need the corresponding sensor entities.
- UV cards need a numeric `sensor.*` entity from another integration; the checked SwissWeather integration and ranked-warning fork do not expose UV data.

Recommended integration: [hass-swissweather](https://github.com/izacus/hass-swissweather). Ranked warning sensors from [MeteoSwiss Forecast & Warnings](https://github.com/mastameista/ha-meteoswiss-forecast-warnings) are also supported. Other Home Assistant weather integrations can be used, but may not provide every field.

## Installation

### Home Assistant Marketplace

For Home Assistant 2026.11 and newer:

1. Open **Settings → Marketplace** and search for **SwissWeather Card**.
2. If the repository is not in the catalog, select **Add from link** and enter `https://github.com/dmoo500/ha-swissweather-card`. Adding custom repositories requires a GitHub connection.
3. Install the card and reload your browser.
4. If you manage dashboard resources in YAML or the resource was not added automatically, add it under **Settings → Dashboards → Resources** or in your YAML configuration:
   - URL: `/local/community/ha-swissweather-card/swissweather-card.js`
   - Type: **JavaScript module**

Resource management may require advanced mode in your Home Assistant profile.

On Home Assistant versions before 2026.11, use [HACS](https://hacs.xyz/) instead. Add the repository under **HACS → Custom repositories** as a dashboard/Lovelace repository and install it. The HACS resource URL is `/hacsfiles/ha-swissweather-card/swissweather-card.js`.

### Manual installation

1. Download `swissweather-card.js` from [Releases](https://github.com/dmoo500/ha-swissweather-card/releases).
2. Copy it to `/config/www/swissweather-card.js`.
3. Add a dashboard resource:
   - URL: `/local/swissweather-card.js`
   - Type: **JavaScript module**
4. Reload the browser, then add a card.

Use either the Marketplace/HACS resource or the manual resource, not both.

## Quick start

Open **Edit dashboard → Add card** and search for **SwissWeather**. Choose the overview or a standalone card, select your entities, and configure the display in its visual editor.

For a minimal Full Card, use:

```yaml
type: custom:swissweather-card
entity: weather.home
location: Zurich
```

Replace `weather.home` with an existing weather entity.

## Available cards

All variants are included in the same JavaScript resource.

| Card | YAML `type` | Purpose |
| --- | --- | --- |
| Full Card | `custom:swissweather-card` | Current weather, warnings, and configurable forecast sections |
| Daily Forecast Diagram | `custom:swissweather-forecast-diagram-card` | Standalone daily SVG diagram |
| Temperature | `custom:swissweather-temperature-card` | Hourly temperature line |
| Precipitation | `custom:swissweather-precipitation-card` | Hourly amount and probability bars |
| Sunshine | `custom:swissweather-sunshine-card` | Hourly sunshine duration with optional sun markers |
| Wind | `custom:swissweather-wind-card` | Hourly speed and direction arrows |
| Warnings | `custom:swissweather-warning-card` | Weather warning sensors |
| Pollen | `custom:swissweather-pollen-card` | Pollen sensor summary and details |
| UV Index | `custom:swissweather-uv-index-card` | Current UV index or daily maximum, with an optional second maximum sensor |
| Animated Background | `custom:swissweather-animated-background-card` | Experimental weather scenes |

For example, to add only a wind chart:

```yaml
type: custom:swissweather-wind-card
entity: weather.home
forecast_hours: 12
```

Standalone hourly editors allow **6–48 hours**. The Full Card editor allows **6–18 hours**. The actual number of readings depends on the integration.

## Configuration

### Full Card example

```yaml
type: custom:swissweather-card
entity: weather.home
location: Zurich
show_location: true
show_warnings: true
show_temperature: true
show_precipitation: true
show_sunshine: true
show_wind: true
show_forecast: true
forecast_hours: 12
compact_mode: false
enable_animate_weather_icons: true
sun_entity: sun.sun
chart_order:
  - temperature
  - precipitation
  - sunshine
  - wind
  - forecast
```

### Full Card options

| Option | Default | Description |
| --- | --- | --- |
| `entity` | Required | Weather entity for current conditions and forecasts |
| `location` | Translated location label | Displayed place name |
| `show_location` | `true` | Show the location header |
| `show_warnings` | Enabled in editor presets | Show active warnings when warning sensors are configured |
| `show_temperature` | `true` | Show hourly temperature |
| `show_precipitation` | `true` | Show hourly precipitation |
| `show_sunshine` | `true` | Show hourly sunshine |
| `show_wind` | `true` | Show hourly wind |
| `show_uv` | `false` | Show the UV section below current weather, also in compact mode |
| `uv_entity` | None | Numeric UV index sensor |
| `uv_max_entity` | None | Optional daily maximum UV sensor |
| `uv_reading_type` | `current` | Primary UV sensor represents `current` or `daily_max` |
| `show_forecast` | `true` | Show daily forecasts |
| `forecast_hours` | `6` | Hours requested for the hourly display |
| `compact_mode` | `false` | Compact current metrics and daily diagram instead of daily tiles |
| `enable_animate_weather_icons` | Enabled in editor presets | Use animated rather than static weather icons |
| `chart_order` | UV, temperature, precipitation, sunshine, wind, forecast | Section order; use `uv` to position the UV section; visibility switches still apply |
| `sun_entity` | `sun.sun` | Sun entity for sunrise/sunset markers |
| `wind_entity` | Weather entity value | Optional current wind-speed sensor |
| `wind_direction_entity` | Weather entity value | Optional current wind-bearing sensor |
| `sunshine_entity` | None | Optional current sunshine-duration sensor |
| `warning_entity` | None | Deprecated legacy aggregated weather-warning sensor; still supported |
| `primary_warning_entity` | None | Ranked primary warning sensor |
| `secondary_warning_entity` | None | Ranked secondary warning sensor |
| `tertiary_warning_entity` | None | Ranked tertiary warning sensor |

Use your own sensor IDs. Ranked warning sensors take precedence over the legacy aggregated sensor. Hourly charts use forecast fields from the weather entity, not the optional current-value sensors.

The legacy `warning_entity` option is deprecated, but remains available in both editors and continues to work. For new setups, prefer ranked warning sensors from [MeteoSwiss Forecast & Warnings](https://github.com/mastameista/ha-meteoswiss-forecast-warnings). To migrate, first install and configure that integration, then select its primary warning sensor and optionally its secondary and tertiary sensors. Do not remove your existing warning sensor until the replacements are available; there is no automatic migration.

See [configuration examples](docs/configuration.md) and the [visual editor guide](docs/visual-editor-guide.md) for additional setup information.

### UV Index

The UV card uses the five intensity categories illustrated by [MeteoSwiss](https://www.meteoswiss.admin.ch/weather/weather-and-climate-from-a-to-z/uv-index.html): low (below 3), moderate (3 to below 6), high (6 to below 8), very high (8 to below 11), and extreme (11+). It shows numeric readings, category names, a colour legend, and each sensor's last update. Zero is valid; missing, unavailable, or invalid values are explicitly reported rather than shown as zero.

The [original SwissWeather integration](https://github.com/izacus/hass-swissweather) and [MeteoSwiss Forecast & Warnings](https://github.com/mastameista/ha-meteoswiss-forecast-warnings) currently provide no UV sensor or UV forecast field. Sunshine duration is not a UV index. Choose a numeric UV sensor from another integration, for example [OpenUV](https://www.home-assistant.io/integrations/openuv/); a text-only UV level sensor will not work.

**OpenUV requires an API key and does not automatically refresh its sensors.** Configure an update automation following its integration documentation and API limits. The card only reads HA entities: it makes no external API requests and does not refresh the integration. The displayed sensor timestamp is not a guarantee that its underlying measurement or daily maximum is still current.

Standalone card:

```yaml
type: custom:swissweather-uv-index-card
entity: sensor.current_uv_index
max_entity: sensor.max_uv_index  # Optional, distinct daily maximum
reading_type: current
```

For a maximum-only card, set `entity` to your daily maximum sensor and `reading_type: daily_max`; omit `max_entity`. This is a sensor display, not an hourly or multi-day UV forecast.

Optional Full Card section:

```yaml
type: custom:swissweather-card
entity: weather.home
show_uv: true
uv_entity: sensor.current_uv_index
uv_max_entity: sensor.max_uv_index
uv_reading_type: current
chart_order:
  - temperature
  - precipitation
  - sunshine
  - wind
  - uv
  - forecast
```

Replace the example sensor IDs with your own. Existing dashboards remain unchanged until `show_uv` is enabled.

From 2.1.1, the Full Card's UV section can be moved with the editor's chart-order buttons or by placing `uv` in `chart_order`. The example places UV after wind and before the daily forecast. If `uv` is omitted, enabled UV readings retain their previous position before the charts. `show_uv: false` hides the section regardless of its position.

## Chart interaction

- **Mouse:** hover over or click an interval in the daily diagram or hourly temperature, wind, and precipitation charts to show its exact readings.
- **Touch:** tap an interval to display its tooltip.
- **Keyboard:** Tab to an interval; focus, Enter, or Space opens its tooltip. Escape or moving focus away dismisses it.
- Temperature and wind curves have no visible point markers. Invisible hit areas preserve access to the readings.
- Wind compass arrowheads indicate the supplied wind bearing.
- Card text, editors, and daily diagram precipitation labels follow your Home Assistant language (German, English, French, or Italian), including regional variants such as `fr-CH`. Unsupported languages fall back to English; missing or not-yet-loaded UI translations also use the English text instead of showing translation keys.
- Missing precipitation metrics are omitted from tooltips; an explicit zero remains visible as a measured value.

These controls apply to the daily SVG diagram and the hourly temperature, wind, and precipitation charts, both embedded and standalone.
They share one tooltip controller and display readings in a consistent top-left panel inside the chart. The interval matching the displayed tooltip is highlighted with a borderless translucent band for mouse, touch, and keyboard interaction; keyboard navigation retains a separate focus outline. Hover-only text remains visible while crossing headings or empty areas to reach the panel, which is hoverable without selecting values underneath it. Leaving the chart, clicking its background, or pressing Escape dismisses hover-only text and its highlight; a keyboard-focused reading and highlight are restored on pointer exit unless explicitly dismissed.

## Updating and beta releases

- **Updating to 2.0.0:** existing card type names are unchanged. Development now requires Node.js 22.18.0+, but using the card in Home Assistant does not require Node.js.
- Update through Marketplace (or HACS on older Home Assistant versions), or replace the JavaScript file for a manual installation.
- Reload the dashboard; if an older version remains visible, hard-refresh the browser or clear the frontend cache.
- To test a beta in Marketplace, enable the repository's **Pre-release** entity and turn on its switch under **Settings → Devices & services → Marketplace**. In HACS, enable pre-release versions in the repository's download/version selection. Beta releases may contain regressions.
- Read [CHANGELOG.md](CHANGELOG.md) and the selected [release notes](https://github.com/dmoo500/ha-swissweather-card/releases) before updating, especially when migrating older 1.x configurations.

## Troubleshooting

### Card not found or an old version is displayed

1. Check that the dashboard resource is a JavaScript module and its URL matches your installation method.
2. Ensure the resource is registered only once.
3. Reload the browser with a hard refresh.
4. Check the browser console for JavaScript errors.

### Missing forecasts or loading errors

1. Confirm that the configured weather entity exists.
2. Test **Developer Tools → Actions → `weather.get_forecasts`** with that entity and `type: hourly` or `type: daily`.
3. Check that the response contains the required forecast fields.
4. Use **Retry** on standalone hourly cards after an empty or failed response. Pending requests time out after 20 seconds.

Daily and hourly requests in the Full Card are independent: one failing should not hide usable data from the other.

The animated-background card requests each required forecast type once per selected entity, including after an empty or failed response. Reload the card/dashboard to try again; it does not continuously retry in the background.

Photo and SVG backgrounds share a responsive content layout: current weather, daily min/max and sun times, and forecast tiles occupy separate rows. Narrow cards stack the condition below the temperature and scale large temperature text to their own width. Without explicit `grid_options.rows`, Sections uses automatic content height. An explicit row count fixes the allocated height and scrolls overflowing content inside the card instead of covering neighboring cards.

### Forecast diagnostics

For additional detail, run this in the browser console, then reload the dashboard:

```js
localStorage.setItem('swissweather-debug', 'true');
```

Enable the console's **Debug/Verbose** level to see `[SwissWeather forecast]` messages. They include request start/completion, forecast counts, and card render state without logging the full forecast payload.

To disable:

```js
localStorage.removeItem('swissweather-debug');
```

### Layout and missing optional values

- Long forecast ranges can crowd labels on narrow cards. Reduce `forecast_hours` or increase the available width.
- Missing sunshine, probability, or direction readings usually mean the weather integration does not supply that field.
- When reporting an issue, include the card version, Home Assistant version, browser, card configuration, and relevant console errors. Remove private location/entity details first.

## Roadmap

### Integration-based entity setup in the editors

Planned, with no target release yet:

- Start with the Full Card and warning card, with support for SwissWeather and MeteoSwiss Forecast & Warnings.
- Reuse an integration entry already configured in Home Assistant; no new location setup is required. If multiple entries exist, let the user choose the intended one.
- Identify related weather and sensor entities using Home Assistant registry metadata rather than relying only on entity names.
- Preview the suggested field assignments and apply them only on request. Fill empty fields without overwriting existing selections, and keep manual selection available.
- Ask the user to resolve ambiguous matches and clearly report missing sensors. Do not assign UV fields when the integration provides no UV data.
- Extend the assistant to pollen and other card editors after the initial implementation.

## Development and contributing

Development requires **Node.js 22.18.0 or newer** and **Yarn 4**. This minimum supports both the build tooling and the test runner's native TypeScript stripping. Node.js is not needed to use the built card in Home Assistant.

```bash
git clone https://github.com/dmoo500/ha-swissweather-card.git
cd ha-swissweather-card
corepack enable
yarn install --immutable
yarn validate       # TypeScript, ESLint, formatting, and README badges
yarn validate:badges # Check badge links and the TypeScript major version offline
yarn test           # Regression tests
yarn build          # Build the root JavaScript bundle and source map
yarn validate:hacs  # Validate the HACS distribution
```

`yarn dev` rebuilds on file changes; it is not a live-reload server. `yarn serve` provides a local static server on port 8000.

Pre-commit and CI also check the README badges. Update the static TypeScript badge when upgrading to a new major version.

Visual editors bundle their own native form controls, including domain-filtered entity lists, numeric limits, and checkboxes. UV, wind, sunshine, warning, and pollen fields put likely matching sensors first, using entity IDs and names as hints; all sensors in the allowed domain remain selectable, and nothing is selected automatically. No internal HA forms or switches are needed. Missing configured entities remain selectable; use YAML to enter an entity that has not yet been created. Weather icons still use HA's internal `ha-icon` element, so icon compatibility should be checked with HA updates. The production bundle targets ES2022; this does not promise support for Home Assistant's older legacy-browser build.

Keep shared chart behavior in the chart components/controllers and forecast fetching in the shared utilities. Changes to charts should work in both the Full Card and standalone cards.

Contributions are welcome: fork the repository, create a feature branch, validate your changes, and open a pull request.

## Links and acknowledgements

- [Documentation](docs/)
- [Changelog](CHANGELOG.md) · [Releases](https://github.com/dmoo500/ha-swissweather-card/releases)
- [Bug reports](https://github.com/dmoo500/ha-swissweather-card/issues) · [Discussions](https://github.com/dmoo500/ha-swissweather-card/discussions)
- Animated SVG weather icons: [Meteocons by Bas Milius](https://github.com/basmilius/weather-icons)
- Thanks to MeteoSwiss for the inspiration, and to the Home Assistant community and Lit team.

Distributed under the [MIT License](LICENSE).
