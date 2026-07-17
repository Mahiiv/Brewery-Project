# The Varanasi Taproom - Taplist Manager

A simple web page that shows what beers are currently on tap at The Varanasi Taproom. You can search the list, add new beers, and remove them, all without refreshing the page. Works on both desktop and mobile screens.

## Live URL
https://brewery-project-theta.vercel.app/


## Files

- `index.html` - the page structure (header, search bar, add-beer form, the table itself)
- `style.css` - all the styling (colors, layout, table look, monochrome black/white/gray theme, mobile responsiveness)
- `script.js` - the logic (search, add beer, delete beer)

## Features

- **Live search** - type in the search box and the table filters as you type, matching either the beer name or the style (e.g. typing "ipa" shows every IPA).
- **Add a beer** - click "+ Add Beer" to open a small form. Fill in tap number, beer name, style, ABV, price, and status, then hit Save. The new beer is added straight to the bottom of the table.
- **Delete a beer** - every row has an "x" button that removes just that row.
- **No results message** - if a search doesn't match anything, a "No beer found" message shows up instead of an empty table.
- **Mobile responsive** - on smaller screens the search box and Add Beer button stack instead of squeezing side by side, table text shrinks a bit, and the table scrolls sideways on its own if it's still too wide instead of breaking the page.

## How it works (short version)

- `table.getElementsByTagName("tr")` grabs every row so `searchBeer()` can loop over them and hide/show rows based on whether the typed text is found inside the beer name or style.
- `addBeer()` reads the 6 input values from the form, checks none of them are empty, then uses `insertRow()` / `insertCell()` to build a brand new row and stick it into the table.
- `deleteRow()` just removes whichever row the clicked "x" button lives inside of.
- The status column (`Full` / `Half` / `Low` / `Empty`) gets a CSS class of the same name (lowercased) so `style.css` can color it - right now it's grayscale shades since the theme is monochrome, darkest for Full and lightest for Empty.
- The table is wrapped in `<div id="tableWrap">` with `overflow-x: auto` in the CSS, so on a small phone screen it can scroll sideways instead of squashing every column unreadably thin.
- A `@media (max-width: 600px)` block in `style.css` handles all the small-screen adjustments (stacked toolbar, smaller heading, tighter table padding).

## Possible next steps

- Save the beer list so it's still there after refreshing the page (currently everything resets if you reload)
- Add a way to edit an existing beer instead of only add/delete
- Add a dropdown to filter by style (IPA, Stout, etc.) alongside the search box
