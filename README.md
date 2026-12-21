# عرض سعر · Quotation (BOQ to quote)

A bill of quantities turned into a priced quotation, for a fit-out contractor in Cairo, Egypt. A demo, not a product you can install.

The idea: a contractor should never hand over a lump sum. Every line in the bill is costed from the material rate and the labour hours it actually takes, and every price in the quote can be walked back to those two numbers.

## What is in it

- **Bill of quantities** — twelve lines across four trades (electrical, plumbing, finishing, HVAC), each with a quantity, a material rate and labour hours per unit, costed line by line. Search, filter by trade, and open any line.
- **Line** — the build-up for one line, step by step: material, waste and breakage, labour, line cost, share of overhead, margin, line price, and the price per unit. The quantity can be changed on the page and everything below it recomputes.
- **Quote** — the same bill grouped by trade with a cost and a price per trade, then the ladder from direct cost through overhead and margin to the total the client signs, with validity and payment terms, and a print stylesheet for PDF.
- **Rates** — the five assumptions behind every number: labour rate, waste, overhead, margin, VAT. Change one and the whole quote moves, with the before and after shown.

## Conventions

- English first; Arabic behind the switch in the header, with the whole layout flipped to RTL. Every visible string lives in `js/i18n.js`, including messages generated at runtime, so a language switch re-renders them rather than stranding English.
- Cairo, Egypt in the header, the footer and this README.
- Demo data only: the project, the client, the rates and the prices are generated.
- No storage, no network calls, no build step. Plain static files with relative paths, so it runs from any host, a subfolder included.
