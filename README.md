# Bangkok traffic by month and hour

A static website. No build step.

**Before publishing:** a GitHub Pages site is normally public. Anyone who finds it can download `data.csv`.

## Publish on GitHub Pages
1. Create a new repository on github.com.
2. Choose "uploading an existing file" (or Add file > Upload files), drag in all the files from this folder so `index.html` is at the top level, and commit.
3. Open Settings > Pages. Under Source choose "Deploy from a branch", then branch `main` and folder `/ (root)`. Save.
4. After a minute or two the address appears on that page.

## Try it on your computer
Run `python3 -m http.server` in this folder and open http://localhost:8000.

## Update the data
Replace `data.csv` with a file that has the same columns. Before uploading, replace any departure or destination that is not a 4-letter ICAO code with `ZZZZ`, so place names are not published.
A new airport is counted but has no line on the map until `paths.json` is rebuilt.

## Credits
Airway data: FlightGear fgdata (GPL, cycle 2013.10). Airport positions: OurAirports. Map outlines: Natural Earth. Charts: D3 (ISC).
