# Azure Maps for the Territories map

The Territories tab draws a street map from map tiles, with pins for jobs, and supports zoom and pan (buttons, drag, arrow keys, + and -, Fit all jobs, double-click to zoom).

- **Without a key** (what is in this repository): OpenStreetMap tiles. Fine for a demo, not for production. The page shows the OpenStreetMap credit.
- **With an Azure Maps key**: Microsoft Azure Maps road tiles. The page shows the Azure Maps credit.

## Turn on Azure Maps

1. In the Azure portal create an **Azure Maps** account (Gen2 pricing tier).
2. Open the account, **Settings > Authentication**, and copy the **Primary Key** (or generate a SAS token with a low rate limit).
3. In the page source change the placeholder `AZURE_MAPS_KEY = '__AZURE_MAPS_KEY__'` to the key **in the deployed copy only**, deploy, then put the placeholder back before committing. A test fails if a key is committed.
4. Rotate the key after the event.

## Key safety

The key is visible to anyone who can open the page, and tile images cannot be restricted to one website (the account CORS allowed-origins setting only covers script requests). Use a dedicated account with a low limit, and never commit the key.

## Not included

No mouse-wheel zoom (it would fight with page scrolling). No routing, clustering or live technician positions.