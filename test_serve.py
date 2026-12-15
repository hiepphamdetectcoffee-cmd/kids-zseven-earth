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

    def request(self, method, path):
        conn = HTTPConnection(*self.server.server_address, timeout=5)
        try:
            conn.request(method, path)
            response = conn.getresponse()
            response.read()
            return response.status, response.getheader("Content-Type")
        finally:
            conn.close()

    def test_serves_only_expected_game_routes(self):
        for path, mime in (
            ("/", "text/html"), ("/index.html", "text/html"),
            ("/earth.wasm", "application/wasm"), ("/locale.mjs?v=1", "text/javascript"),
            ("/art/images.json", "application/json"), ("/art/sky.webp", "image/webp"),
            ("/audio/1.mp3", "audio/mpeg"),
        ):
            with self.subTest(path=path):
                self.assertEqual(self.request("HEAD", path), (200, mime))

    def test_denies_metadata_and_directory_listings(self):
        for path in (
            "/.git/HEAD", "/%2egit/HEAD", "/README.md", "/serve.py", "/test_serve.py",
            "/locale.test.mjs", "/art/", "/audio/", "/art/.hidden.webp",
        ):
            for method in ("GET", "HEAD"):
                with self.subTest(path=path, method=method):
                    self.assertEqual(self.request(method, path)[0], 404)


if __name__ == "__main__":
    unittest.main()
