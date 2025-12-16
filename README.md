# ug-locations-cli

A command-line interface for searching Uganda's administrative locations using the [ug-locations](https://www.npmjs.com/package/ug-locations) library.

## Installation

```bash
npm install -g ug-locations-cli
```

## Usage

### Search for locations
```bash
ug-locations-cli search "kampala"
ug-locations-cli search "hoima" --limit 5
ug-locations-cli search "kaba" --json
```

### List all districts
```bash
ug-locations-cli districts
ug-locations-cli districts --json
```

### List subcounties in a district
```bash
ug-locations-cli subcounties "kampala"
ug-locations-cli subcounties "hoima" --json
```

### Get administrative path for a village
```bash
ug-locations-cli path "KASAMBYA I"
```

### Get help
```bash
ug-locations-cli --help
ug-locations-cli search --help
```

## Examples

### Search for locations containing "kampala"
```bash
$ ug-locations-cli search "kampala" --limit 3
Found 3 location(s) for "kampala":

1. KAMPALA → KAMPALA CENTRAL → KISENYI III → KIGULI
2. KAMPALA → RUBAGA DIVISION → NDEEBA → BETANIA
3. KAMPALA → MAKINDYE DIVISION → MAKINDYE DIVISION → BWIRE
```

### Get JSON output
```bash
$ ug-locations-cli search "kampala" --limit 1 --json
[
  {
    "village": "KIGULI",
    "parish": "KISENYI III",
    "subcounty": "KAMPALA CENTRAL",
    "constituency": "KAMPALA CENTRAL DIVISION",
    "district": "KAMPALA"
  }
]
```

### List districts
```bash
$ ug-locations-cli districts | head -5
All 145 districts in Uganda:

1. ABIM
2. ADJUMANI
3. AGAGO
4. ALEBTONG
5. AMOLATAR
```

### Get village path
```bash
$ ug-locations-cli path "KASAMBYA I"
HOIMA → BUHANIKA → KATEREIGA → KASAMBYA I
```

## License

ISC