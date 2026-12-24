# Changelog

2.2.0 is the first version published on GitHub. Earlier versions are listed for reference.

## 2.2.2

- The HUD background now moves at your display's refresh rate instead of being limited to 30 frames a second, and its glows drift smoothly instead of in small steps. This uses more GPU while it's moving.
- The background no longer freezes while you scroll.

## 2.2.1

- The HUD background now keeps moving while Keep is visible but another window is focused. It still stops when you switch tabs or minimize the window, and holds still while you scroll.
- Added **Keep moving when unfocused** to the popup. Turn it off to pause the background whenever Keep isn't focused, as 2.2.0 did.
- With that setting off, the light beams now appear even if Keep loads unfocused, and follow accent changes while paused.

## 2.2.0

- Much less lag with many notes. The theme now examines only the part of the page that changed, instead of rescanning every note each time. On a test page with 200 notes, a small page change went from about 23 ms of work to about 0.1 ms.
- Pages load with about a quarter less work on the same test page.
- The HUD background draws at 30 frames a second, holds still while you scroll, and stops when the window isn't focused.
- Notes blur again instantly when the cursor leaves. Only the reveal fades.

## 2.1.0

- Added **Titles only until hover**: notes are blurred with their title in the middle until you point at them.
- Added the **HUD** style, matching [shadowgrey000.vercel.app](https://shadowgrey000.vercel.app/), with five accents and switches for the moving background and the accent cursor.
- Added settings to the popup, and moved the layout report under **Diagnostics**.

## 2.0.4

- The Classic theme: square dark panels, note colors as subtle tints, and themed opened notes, Archive, and Trash.
