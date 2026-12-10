# Calee recipe catalogue

`catalogue.json.gz` contains the English catalogue under CC BY-SA 4.0. Calee keeps the original Open Recipe Corpus IDs and credits on each record. UniTools records use the `unitools:` prefix and credit UniTools. The snapshot adapts categories and measurement labels for Calee. UniTools supplies difficulty and estimated per-serving protein. Calee shows UniTools mains with at least 25 g of estimated protein per serving under High protein.

Photos are served from the credited source and carry their own licences. The catalogue includes UniTools photos with recognised licence metadata and photographer credit. Original file pages are attached where checked. The bundled Open Recipe Corpus records omit the generated illustrations. Existing saved recipes retain their media and source credits.

The snapshot is reproducible with `scripts/build_recipe_catalog.py`. Pass these pinned inputs in order, then the output path.

1. [Open Recipe Corpus records](https://github.com/Rippy1911/open-recipe-corpus/blob/86102603bac07d79b94bc35cba5b50346798cc09/data/recipes.jsonl)
2. [Open Recipe Corpus English text](https://github.com/Rippy1911/open-recipe-corpus/blob/86102603bac07d79b94bc35cba5b50346798cc09/data/text/en.jsonl)
3. [UniTools World Recipes v2.0.0](https://github.com/farcrak/unitools-recipes/blob/2f554073f7e730b18d707fe1164d18308f6ec16c/unitools-recipes-v1.json)

[Open Recipe Corpus attribution](https://github.com/Rippy1911/open-recipe-corpus/blob/86102603bac07d79b94bc35cba5b50346798cc09/ATTRIBUTION.md) · [UniTools dataset and attribution](https://theunitools.com/en/data) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)

## Japanese listings

`japanese-recipes.json` contains local recipe adaptations with their own source credits and licences. The tonkatsu photograph is from Wikimedia Commons and retains its individual CC0 credit. Cooking temperatures follow the [Australian food safety guide](https://www.healthdirect.gov.au/healthy-living/food-and-nutrition/food-safety-infographic).

`japanese-references.json` contains dish names, prefectures where documented and links. Most link to Japan's Ministry of Agriculture, Forestry and Fisheries [regional catalogue](https://www.maff.go.jp/e/policies/market/k_ryouri/). Other publisher links carry their own credits. Calee stores the listing metadata. The original websites serve the linked methods and photos. Links are available for search and favourites, and only complete in-app recipes can be included in an automatic meal plan.

`japanese-weeknight.json` contains Calee's own weeknight recipes under CC BY 4.0. When a recipe takes the place of a linked listing, it reuses that ID and links to the publisher's separate version. Photos each show the named dish and carry their own attribution and reuse terms. Recipe timings are estimates.
