# Security

Only the latest release is maintained.

## What the extension can do

- **Site:** it runs only on `https://keep.google.com/*`.
- **Permissions:** `storage`, to save your settings on this device, and `activeTab`, so the diagnostics button can reach the Keep tab you have open. It has no background process.
- **Network:** it makes no requests and loads no remote scripts, styles, or fonts.
- **Page access:** it adds styling attributes to Keep's page and, in the HUD style, two decorative layers. It copies each note's title into an attribute on that note for the title-only view. Nothing is saved or sent.
- **Diagnostics:** the layout report is created only when you click the button and leaves out note text, links, IDs, and attachment addresses.
- **Exposed files:** the wallpapers in `hud/` can be loaded by `keep.google.com`, which the HUD background needs. A page there could use them to tell that the extension is installed.

## Reporting a problem

Please don't open a public issue for a security problem. Use **Security → Advisories → Report a vulnerability** on this repository, and include the steps to reproduce it and your browser and extension versions.
