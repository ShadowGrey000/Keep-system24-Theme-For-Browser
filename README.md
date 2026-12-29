# Keep // system24

A terminal-style theme for Google Keep: dark square panels, monospace text, and an optional view that blurs every note down to its title until you hover it. It's a browser extension for Chrome, Edge, Brave, and other Chromium browsers.

![Blurred notes showing only their titles, each one clearing as the cursor moves over it](docs/preview/hover.webp)

## Preview

| HUD style | Classic style |
| :---: | :---: |
| ![HUD style: title-only notes with corner brackets over a lit grid](docs/preview/hud-titles.webp) | ![Classic style: title-only notes on flat dark panels](docs/preview/classic-titles.webp) |
| ![HUD style: an opened note](docs/preview/hud-open.webp) | ![Classic style with the title-only view turned off](docs/preview/classic.webp) |

| Five HUD accents | Extension popup |
| :---: | :---: |
| ![HUD style cycling through cyan, red, green, purple, and amber](docs/preview/accents.webp) | <img src="docs/preview/popup.webp" alt="Extension popup with the title-only, theme, accent, background, and cursor settings" width="260"> |

The previews show the real extension on a demo page with sample notes, not a live Keep account.

## Install

### One command

Windows, in PowerShell:

```powershell
irm https://raw.githubusercontent.com/ShadowGrey000/Keep-system24-Theme-For-Browser/main/install.ps1 | iex
```

macOS and Linux, in a terminal:

```sh
curl -fsSL https://raw.githubusercontent.com/ShadowGrey000/Keep-system24-Theme-For-Browser/main/install.sh | sh
```

It downloads the latest release into a `Keep-system24` folder in your home folder and checks that the file is intact. Then it shows the steps your browser needs you to do by hand, which are steps 2 to 4 below. Run it again to update. Your settings are kept.

### Manual download and browser setup

1. Download `Keep-system24-2.2.2.zip` from the [latest release](https://github.com/ShadowGrey000/Keep-system24-Theme-For-Browser/releases/latest) and extract it.
2. Open `chrome://extensions` (or `edge://extensions`).
3. Turn on **Developer mode**, click **Load unpacked**, and select the extracted `Keep-system24` folder.
4. Refresh your Google Keep tab.

**To update:** replace the files in that folder with the new ones, click the reload icon on the extension's card, and refresh Keep. Your settings are kept.

**Uninstall** on Windows:

```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/ShadowGrey000/Keep-system24-Theme-For-Browser/main/install.ps1))) -Uninstall
```

On macOS and Linux:

```sh
curl -fsSL https://raw.githubusercontent.com/ShadowGrey000/Keep-system24-Theme-For-Browser/main/install.sh | sh -s -- --uninstall
```

Then click **Remove** on its card in `chrome://extensions`.

## Settings

Click the extension icon. Changes apply to open Keep tabs right away.

- **Titles only until hover** (on by default): every note is blurred with just its title in the middle, and goes back to normal under the cursor. Notes without a title show `[ untitled ]`. A note also clears when you reach it with the keyboard or while its menu is open. Notes you open are never blurred.
- **Theme:** *Classic* is the flat, neutral system24 look. *HUD* matches [shadowgrey000.vercel.app](https://shadowgrey000.vercel.app/), with see-through cards over a grid, moving light beams, corner brackets, and an accent cursor with a trail.
- **Accent** (HUD): cyan, red, green, purple, or amber.
- **HUD effects:** turn the moving background or the accent cursor off separately. **Keep moving when unfocused** (on by default) keeps the background going while you work in another window; turn it off to save power.

The colors you give notes stay visible as subtle tints, and Keep still decides where every note goes.

## If something looks wrong

- **Keep looks unstyled or broken after an update.** Google changes Keep's page now and then. Check for a newer version here, then [open an issue](https://github.com/ShadowGrey000/Keep-system24-Theme-For-Browser/issues). **Diagnostics** in the popup creates a layout report you can paste there. It leaves out note text, links, IDs, and attachment addresses.
- **A note with a title shows `[ untitled ]`.** That's a bug: please report it the same way.
- **It feels slow.** Turn off **Keep moving when unfocused** if it slows down other apps. Otherwise turn off **Moving background** first, then **Accent cursor and trail**.
- **The font is different.** The theme uses fonts installed on your computer: Cascadia Mono, DM Mono, Consolas, or another monospace font. Cascadia Mono comes with Windows 11.
- **The background doesn't move.** It pauses while Keep is out of sight. It also pauses when another window is focused if **Keep moving when unfocused** is off, and stays off if your system is set to reduce motion.

The title-only view keeps notes from being read over your shoulder. It isn't a lock: the text is still on the page, and anyone at your computer can hover a note.

## Privacy

The extension runs only on `https://keep.google.com/*`. It asks for `storage`, for your settings, and `activeTab`, for the diagnostics button. It has no background process and makes no network requests. The only note text it uses is each title, which stays on the page and is never saved. See [SECURITY.md](SECURITY.md).

## What has been tested

Version 2.2.1 was checked in Chrome on demo pages built with Keep's page structure: both styles, every accent, every setting, and adding, recoloring, opening, editing, and closing notes. Version 2.2.2 changes only how the HUD background moves, which was checked in Chrome on a demo page, idle and while scrolling. Neither has been checked in a signed-in Keep account.

Run the repository checks with `node verify.mjs`.

## Repository layout

The repository root is the extension itself, so you can also clone it and load the folder directly.

- `manifest.json`, `popup.*`, `settings.js`, `prefs.js`: extension setup and settings
- `theme.css`, `theme.js`, `titlebar.js`: finding notes and the shared Classic look
- `titles.css`: the title-only view
- `hud.css`, `hud.js`, [`hud/`](hud/): the HUD style and its wallpapers
- [`docs/preview/`](docs/preview/): preview images
- [`CHANGELOG.md`](CHANGELOG.md): version history

To change colors, edit the `--k24-*` values at the top of `theme.css` or `hud.css`, then reload the extension.

## Related themes

- [Spotify // system24](https://github.com/ShadowGrey000/Spotify-system24-Theme-For-Browser)
- [YouTube Music // system24](https://github.com/ShadowGrey000/YTMusic-system24-Theme-For-Browser)
- [Discord system24 + Top Server Bar](https://github.com/ShadowGrey000/Discord-system24-And-Vertical-Servers-Theme-For-Browser)

## License

Copyright © 2026 ShadowGrey000. All Rights Reserved. Free for personal, non-commercial use. See [LICENSE](LICENSE) for details.

The look is inspired by refact0r's [system24](https://github.com/refact0r/system24); none of its code is included. Not affiliated with Google or the original system24 author.
