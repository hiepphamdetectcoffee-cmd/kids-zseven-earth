#!/usr/bin/env python3
import argparse
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


class GameHandler(SimpleHTTPRequestHandler):
    game_files = {
        "/index.html", "/style.css", "/language.css", "/game.js",
        "/locale.mjs", "/download-deterrents.mjs", "/earth.wasm", "/icon.png",
        "/art/images.json",
    }
    media_path = re.compile(r"/(?:art/[a-z0-9_-]+\.webp|audio/[0-9]+\.mp3)")
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".mjs": "text/javascript",
        ".wasm": "application/wasm",
        ".mp3": "audio/mpeg",
        ".webp": "image/webp",
    }

    def allows_asset(self):
        if self.headers.get("Sec-Fetch-Dest", "").lower() in {"document", "iframe", "frame"}:
            return False
        hosts = {
            self.headers.get("Host", "").strip().lower(),
            self.headers.get("X-Forwarded-Host", "").split(",", 1)[0].strip().lower(),
        } - {""}
        sources = [value for name in ("Origin", "Referer") for value in self.headers.get_all(name, [])]
        try:
            return bool(hosts and sources) and all(
                source.scheme in {"http", "https"} and source.netloc.lower() in hosts
                for source in map(urlsplit, sources)
            )
        except ValueError:
            return False

    def send_head(self):
        self.asset_response = False
        self.range_remaining = None
        path = unquote(self.path.split("?", 1)[0].split("#", 1)[0])
        if path == "/":
            path = "/index.html"
        if path not in self.game_files and not self.media_path.fullmatch(path):
            self.send_error(404)
            return None
        is_asset = path != "/index.html"
        if is_asset and not self.allows_asset():
            self.send_error(403, "Open the game to use its assets")
            return None
        root = Path(self.directory).resolve()
        asset = root / path[1:]
        try:
            if asset.is_file() and asset.resolve() == asset:
                self.asset_response = is_asset
                if asset.suffix == ".mp3" and self.headers.get("Range"):
                    return self.send_audio_range(asset)
                return super().send_head()
        except (OSError, RuntimeError):
            pass
        self.send_error(404)
        return None

    def end_headers(self):
        if getattr(self, "asset_response", False):
            self.send_header("Content-Disposition", "inline")
            self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def send_audio_range(self, asset):
        size = asset.stat().st_size
        match = re.fullmatch(r"bytes=([0-9]{0,19})-([0-9]{0,19})", self.headers["Range"])
        start, end = None, None
        if match:
            first, last = match.groups()
            if first:
                start = int(first)
                end = min(int(last), size - 1) if last else size - 1
            elif last:
                start, end = max(0, size - int(last)), size - 1
        if start is None or not 0 <= start <= end < size:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.send_header("Content-Length", "0")
            self.end_headers()
            return None
        stream = asset.open("rb")
        stream.seek(start)
        self.range_remaining = end - start + 1
        self.send_response(206)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Type", self.guess_type(str(asset)))
        self.send_header("Content-Length", str(self.range_remaining))
        self.end_headers()
        return stream

    def copyfile(self, source, outputfile):
        if self.range_remaining is None:
            return super().copyfile(source, outputfile)
        remaining = self.range_remaining
        while remaining:
            chunk = source.read(min(remaining, 64 * 1024))
            if not chunk:
                break
            outputfile.write(chunk)
            remaining -= len(chunk)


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
