"""Shared local HTTP server and browser launcher for cross-platform Playwright tests."""
import os
import threading
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "dist/site" if (ROOT / "dist/site/index.html").is_file() else ROOT / "web"
SHOTS = ROOT / "dist/screenshots"
SHOTS.mkdir(parents=True, exist_ok=True)

WEBGL_ARGS = [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


@contextmanager
def serve_site(directory=SITE):
    handler = partial(QuietHandler, directory=str(directory))
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    port = server.server_address[1]
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        yield f"http://127.0.0.1:{port}"
    finally:
        server.shutdown()
        server.server_close()


def resolve_chrome(playwright):
    env_path = os.environ.get("CHROME_PATH")
    if env_path:
        return env_path
    bundled = Path(playwright.chromium.executable_path)
    if bundled.is_file():
        return None
    for candidate in (
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    ):
        if Path(candidate).is_file():
            return candidate
    return None


def launch_browser(playwright, *, webgl=False):
    exe = resolve_chrome(playwright)
    args = list(WEBGL_ARGS) if webgl else []
    return playwright.chromium.launch(executable_path=exe, args=args)
