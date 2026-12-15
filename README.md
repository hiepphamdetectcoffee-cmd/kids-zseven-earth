# My Mini Earth

My Mini Earth (我的迷你地球) is a small gardening game: water seven garden
plots, grow plants, and discover twelve nature cards.

## Play locally

Run `python3 serve.py` and open <http://127.0.0.1:8000/>. Vietnamese is the
default; the **EN / VI** button switches languages without restarting the
game. The language and progress are saved locally in the browser.

There are no dependencies or external requests. The browser fetches each
audio clip in full for Web Audio decoding; the local server also supports
single audio byte ranges. The original voice recordings and artwork files are unchanged.
The game draws a localized title in place of the original home-screen logo.

## Upstream

Source: [the official My Mini Earth page](https://kids.zseven.cn/earth/),
its [offline browser build](https://kids.zseven.cn/earth/offline.html),
and the [original web player](https://oss.zseven.cn/my-mini-earth/index.html).
The game uses the offline JavaScript runtime (no telemetry) and the original
WASM, sprite art, icon, and audio. Localization is applied in the browser;
the WASM and media are unmodified.

No upstream license or permission to redistribute or adapt the game was
found. This checkout is for local evaluation; do not publish it without
permission from the rights holder.

## Rights and downloads

Copyright (c) 2026 Hiep Pham. All rights reserved for Hiep Pham's
contributions. No permission is granted to download, copy, or redistribute
the code or assets; see [LICENSE](LICENSE). The original game and assets
belong to ZSeven and their respective rights holders.

The app and Python server deter casual downloading, but a browser must
receive the assets to play and can retain those bytes. Static hosting may
not enforce the server rules. A public GitHub repository cannot disable
cloning or ZIP downloads; keep the repository private to restrict access
to authorized users.
