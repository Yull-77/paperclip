# Screenshot Observation Schema — v0.2.0

This schema describes only metadata supplied by the device image picker. It is not a chart-recognition result.

## Source metadata

- `type`: always `device_image_library` for this intake path.
- `fileName`, `mimeType`, `width`, `height`, `fileSizeBytes`: copied only when supplied by the platform; otherwise null.

## Preliminary dimension check

The short side is compared with 480 pixels. A smaller value creates a manual-review warning only. The threshold is a conservative intake heuristic, not a guarantee that a larger screenshot is readable or that a smaller one is unusable.

## Recognition state

The fields `recognition.status`, `candles`, `priceLevels`, and `indicatorValues` remain explicitly unimplemented/null in v0.2.0.

## Known unavailable data

A screenshot's file metadata alone does not contain exact OHLC history, tick history, or hidden indicator values. The app must not infer these values or generate a trade direction from this metadata.

## Example

```json
{
  "schemaVersion": "0.2.0",
  "source": {
    "type": "device_image_library",
    "fileName": "chart.png",
    "mimeType": "image/png",
    "width": 1170,
    "height": 2532,
    "fileSizeBytes": 1048576
  },
  "checks": {
    "dimensionsAvailable": true,
    "shortSidePx": 1170,
    "minimumRecommendedShortSidePx": 480,
    "resolutionStatus": "dimensions_recorded"
  },
  "recognition": {
    "status": "not_implemented",
    "candles": null,
    "priceLevels": null,
    "indicatorValues": null
  },
  "unavailableFromImageMetadataAlone": [
    "exact_ohlc",
    "tick_history",
    "hidden_indicator_values"
  ]
}
```
