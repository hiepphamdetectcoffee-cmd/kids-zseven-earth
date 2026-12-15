from functools import partial
from http.client import HTTPConnection
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import unittest

from serve import GameHandler


class QuietGameHandler(GameHandler):
    def log_message(self, format, *args):
        pass


class GameServerTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        handler = partial(QuietGameHandler, directory=Path(__file__).resolve().parent)
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
        cls.thread = Thread(target=cls.server.serve_forever)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.thread.join()
        cls.server.server_close()

    @property
    def origin(self):
        host, port = self.server.server_address
        return f"http://{host}:{port}"

    def request(self, method, path, headers=None):
        status, response_headers, _ = self.response(method, path, headers)
        return status, response_headers.get("Content-Type")

    def response(self, method, path, headers=None):
        conn = HTTPConnection(*self.server.server_address, timeout=5)
        try:
            conn.request(method, path, headers={} if headers is None else headers)
            response = conn.getresponse()
            return response.status, response.headers, response.read()
        finally:
            conn.close()

    def test_serves_only_expected_game_routes(self):
        for path, mime in (
            ("/", "text/html"), ("/index.html", "text/html"),
            ("/earth.wasm", "application/wasm"), ("/locale.mjs?v=1", "text/javascript"),
            ("/art/images.json", "application/json"), ("/art/sky.webp", "image/webp"),
            ("/download-deterrents.mjs", "text/javascript"), ("/game.js", "text/javascript"),
            ("/audio/1.mp3", "audio/mpeg"),
        ):
            with self.subTest(path=path):
                self.assertEqual(self.request("HEAD", path, {"Referer": self.origin + "/"}), (200, mime))

    def test_rejects_direct_and_cross_host_asset_requests(self):
        for headers in (
            {},
            {"Sec-Fetch-Dest": "document", "Referer": self.origin + "/"},
            {"Sec-Fetch-Dest": "iframe", "Referer": self.origin + "/"},
            {"Origin": "https://other.example"},
            {"Referer": "https://other.example/home"},
            {"Origin": "https://other.example", "Referer": self.origin + "/"},
            {"Origin": "null"},
        ):
            for path in ("/art/logo.webp", "/audio/1.mp3", "/earth.wasm", "/game.js", "/art/images.json"):
                with self.subTest(headers=headers, path=path):
                    self.assertEqual(self.request("GET", path, headers)[0], 403)

    def test_origin_only_request_returns_inline_uncached_asset(self):
        status, headers, body = self.response("GET", "/art/images.json", {"Origin": self.origin})
        self.assertEqual(status, 200)
        self.assertTrue(body)
        self.assertEqual(headers["Content-Disposition"], "inline")
        self.assertEqual(headers["Cache-Control"], "no-store")

    def test_accepts_only_the_first_forwarded_host_for_asset_subresources(self):
        headers = {"X-Forwarded-Host": "Preview.example, later.example"}
        for extra, status in (
            ({"Origin": "https://preview.example", "Referer": "https://preview.example/"}, 200),
            ({"Referer": "https://later.example/"}, 403),
            ({"Referer": "https://preview.example/", "Sec-Fetch-Dest": "document"}, 403),
            ({}, 403),
        ):
            with self.subTest(extra=extra):
                self.assertEqual(self.request("GET", "/art/images.json", {**headers, **extra})[0], status)

    def test_audio_byte_ranges(self):
        original = Path(__file__).with_name("audio").joinpath("1.mp3").read_bytes()
        for value, start, end in (
            ("bytes=10-19", 10, 19), ("bytes=10-", 10, len(original) - 1),
            ("bytes=-10", len(original) - 10, len(original) - 1),
        ):
            with self.subTest(value=value):
                status, headers, body = self.response(
                    "GET", "/audio/1.mp3", {"Referer": self.origin + "/", "Range": value},
                )
                self.assertEqual(status, 206)
                self.assertEqual(headers["Content-Range"], f"bytes {start}-{end}/{len(original)}")
                self.assertEqual(headers["Content-Disposition"], "inline")
                self.assertEqual(headers["Cache-Control"], "no-store")
                self.assertEqual(body, original[start:end + 1])
        status, headers, body = self.response(
            "GET", "/audio/1.mp3", {"Referer": self.origin + "/", "Range": f"bytes={len(original)}-"},
        )
        self.assertEqual((status, body), (416, b""))
        self.assertEqual(headers["Content-Range"], f"bytes */{len(original)}")

    def test_denies_metadata_and_directory_listings(self):
        for path in (
            "/.git/HEAD", "/%2egit/HEAD", "/README.md", "/serve.py", "/test_serve.py",
            "/LICENSE", "/locale.test.mjs", "/art/", "/audio/", "/art/.hidden.webp",
        ):
            for method in ("GET", "HEAD"):
                with self.subTest(path=path, method=method):
                    self.assertEqual(self.request(method, path)[0], 404)


if __name__ == "__main__":
    unittest.main()
