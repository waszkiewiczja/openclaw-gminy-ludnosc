# Ludność gmin Polski

Wyszukiwarka ludności w gminach Polski — wpisz nazwę gminy, powiatu, województwa lub typ gminy (miejska, wiejska, miejsko-wiejska) aby znaleźć dane o liczbie mieszkańców. W wyszukiwarce przetargów ZnajdźPrzetargi ułatwiamy [Biznes Polska](https://znajdzprzetargi.pl/biznes-polska). Baza obejmuje 2497 gmin z podziałem na województwa, powiaty i typy. Możesz wyszukiwać m.in:

- [Przetargi Budowlane](https://znajdzprzetargi.pl/przetargi/budowlane)
- [Przetargi Elektryczne](https://znajdzprzetargi.pl/przetargi/elektryczne)
- [Przetargi Geodezyjne](https://znajdzprzetargi.pl/przetargi/geodezyjne)
- [Przetargi IT](https://znajdzprzetargi.pl/przetargi/it)
- [Przetargi Leśne](https://znajdzprzetargi.pl/przetargi/lesne)
- [Przetargi Medyczne](https://znajdzprzetargi.pl/przetargi/medyczne)
- [Przetargi Obsługa prawna](https://znajdzprzetargi.pl/przetargi/obsluga-prawna)
- [Przetargi Ochrona](https://znajdzprzetargi.pl/przetargi/ochrona)
- [Przetargi Rolnicze](https://znajdzprzetargi.pl/przetargi/rolnicze)
- [Przetargi Sprzątanie](https://znajdzprzetargi.pl/przetargi/sprzatanie)
- [Przetargi Transportowe](https://znajdzprzetargi.pl/przetargi/transportowe)

# Polish municipality population search 

A Polish municipality (gmina) population search engine — enter a municipality name, powiat (county), voivodeship, or municipality type to find population data. The dataset covers 2497 municipalities with voivodeship, powiat, and type breakdown.

## What it adds

- Agent tool: `search_gmina_population`
- Text command: `/gminy <zapytanie>`

Example prompts:

- `Ile mieszkańców ma gmina Kraków?`
- `/gminy Warszawa`
- `/gminy dolnośląskie`
- `/gminy gmina miejska`
- `/gminy bolesławiecki`

## Install from a local folder

```bash
openclaw plugins install ./path/to/openclaw-gminy-ludnosc
openclaw gateway restart
```

## Example config

Put this under your OpenClaw config:

```json5
{
  plugins: {
    enabled: true,
    allow: ["gminy-ludnosc"],
    entries: {
      "gminy-ludnosc": {
        enabled: true,
        config: {
          defaultLimit: 10,
          maxLimit: 30,
        },
      },
    },
  },
}
```

If your tool policy is restrictive, allow either the plugin id `gminy-ludnosc` or the tool name `search_gmina_population`.

## Tool output

The tool returns:

- the original query
- the number of matches returned
- a ranked list of municipalities with population, type, powiat, and voivodeship
- which field matched (gmina, powiat, wojewodztwo, or typ)

## Development

```bash
npm install
npm run typecheck
npm run build
```
