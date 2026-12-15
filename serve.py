#!/usr/bin/env python3
import argparse
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote


class GameHandler(SimpleHTTPRequestHandler):
    game_files = {
        "/index.html", "/style.css", "/language.css", "/game.js",
        "/locale.mjs", "/earth.wasm", "/icon.png", "/art/images.json",
    }
    media_path = re.compile(r"/(?:art/[a-z0-9_-]+\.webp|audio/[0-9]+\.mp3)")
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".mjs": "text/javascript",
        ".wasm": "application/wasm",
        ".mp3": "audio/mpeg",
        ".webp": "image/webp",
    }

    def send_head(self):
        path = unquote(self.path.split("?", 1)[0].split("#", 1)[0])
        if path == "/":
            path = "/index.html"
        if path not in self.game_files and not self.media_path.fullmatch(path):
            self.send_error(404)
            return None
        root = Path(self.directory).resolve()
        asset = root / path[1:]
        try:
            if asset.is_file() and asset.resolve() == asset:
                return super().send_head()
        except (OSError, RuntimeError):
            pass
        self.send_error(404)
        return None


def main():
    parser = argparse.ArgumentParser(description="Serve My Mini Earth locally.")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    handler = partial(GameHandler, directory=Path(__file__).resolve().parent)
    with ThreadingHTTPServer((args.host, args.port), handler) as server:
        print(f"Open http://{args.host}:{server.server_port}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
