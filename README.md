# Marine Species & Coral Reference Dataset (MIT)

Open, machine-readable marine aquarium reference dataset maintained by [ChillReef](https://chillreef.com/).

- **Schema version**: `6.2.0`
- **Last updated**: `2026-11-28`
- **Coverage**: **180 entries** (`120` marine fish & invertebrates + `60` corals, including `110` real reef species, `10` ocean wonders, `54` living corals, and `6` wonder corals)
- **License**: MIT (free for personal, educational, research, and commercial use with attribution)
- **Live encyclopedia**: [https://chillreef.com/encyclopedia/](https://chillreef.com/encyclopedia/)
- **Methodology & saltwater formulas (UNESCO EOS-80)**: [https://chillreef.com/methodology/](https://chillreef.com/methodology/)
- **Interactive reef calculators**: [https://chillreef.com/tools/](https://chillreef.com/tools/)
- **Canonical live JSON endpoint**: [https://chillreef.com/data/marine-species-reference.json](https://chillreef.com/data/marine-species-reference.json)

## Files

| File | Format | Rows | Contents |
|---|---|---:|---|
| `marine-species-reference.json` | JSON | 180 | Full nested dataset (`species[]` + `corals[]` + metadata) |
| `marine-species.csv` | CSV | 120 | Flattened marine fish & invertebrate care parameters |
| `marine-corals.csv` | CSV | 60 | Flattened coral lighting (PAR), category & symbiosis parameters |
| `validate.mjs` | ESM JS | — | Zero-dependency integrity test (`node validate.mjs`) |

## Schema

### `species[]` (120 rows)

| Field | Type | Description |
|---|---|---|
| `id` | string | Stable species identifier (e.g. `ocl_classic`) |
| `prefix` | string | 3-letter catalog code |
| `name` | string | Common English name |
| `scientificName` | string | Binomial scientific name |
| `ecoZone` | string | `real_reef` or `ocean_wonder` |
| `rarity` | string | Catalog tier (`common`, `uncommon`, `rare`, `epic`, `legendary`) |
| `minTankGallonsUS` / `minTankLiters` | number | Recommended minimum aquarium volume (US gal / L) |
| `reefSafe` | string | Reef compatibility (`yes`, `with_caution`, `no`) |
| `temperament` | string | Behavioral profile (`peaceful`, `semi_aggressive`, `aggressive`) |
| `salinitySG` | `[min, max]` | Target specific gravity range at 25 °C (e.g. `[1.023, 1.026]`) |
| `tempRangeC` | `[min, max]` | Target temperature range in °C (e.g. `[24, 26]`) |
| `conservationNote` | string | Aquaculture / captive-bred & husbandry note |

### `corals[]` (60 rows)

| Field | Type | Description |
|---|---|---|
| `id` | string | Stable coral identifier (e.g. `coral_rbta`) |
| `name` | string | Common English name |
| `scientificName` | string | Scientific genus/species |
| `category` | string | Coral group (`soft`, `lps`, `sps`, etc.) |
| `rarity` | string | Catalog tier |
| `parZone` | string | Placement light zone (`low`, `medium`, `high`) |
| `parRange` | `[min, max]` | Target PAR range (`µmol·m⁻²·s⁻¹`) |
| `floorFriendly` | boolean | Suitable for sandbed / bottom placement |
| `synergyTag` | string | Ecological symbiosis / hosting tag (when applicable) |

## Quick Usage

```python
import json

with open("marine-species-reference.json", encoding="utf-8") as f:
    dataset = json.load(f)

reef_safe_nano = [
    s["name"]
    for s in dataset["species"]
    if s["ecoZone"] == "real_reef" and s["reefSafe"] == "yes" and s["minTankGallonsUS"] <= 20
]
print(f"Nano reef-safe species: {len(reef_safe_nano)}")
```

## Validation

```bash
node validate.mjs
```

## Disclaimer & License

Parameters are educational husbandry references compiled from aquaculture literature and hobbyist consensus; always verify individual livestock health and local water chemistry before stocking a live aquarium. See [ChillReef Methodology](https://chillreef.com/methodology/) for calculation assumptions. Released under the [MIT License](LICENSE).
