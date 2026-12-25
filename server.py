"""Serve the archive files on loopback only."""
from argparse import ArgumentParser
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
FILES = {"/", "/index.html", "/style.css", "/app.js", "/land.js", "/people.js",
         "/history.js", "/records.js", "/places-work.js", "/verification.js", "/hindi.js", "/narration.js",
         "/assets/chapoli-illustration.webp", "/assets/partition-plots.csv", "/assets/jhu1951-46.jpg",
         "/assets/jhu1951-47.jpg", "/assets/portraits/shruti-xiss.png"}
CHAPTERS = ("overview", "family-tree", "evidence", "land", "timeline", "chapoli",
            "businesses", "work", "places", "open-questions", "sources")
FILES.update(f"/assets/audio/{chapter}-{language}.mp3"
             for chapter in CHAPTERS for language in ("en", "hi"))

FILES.update('/assets/survey/' + image.name for image in (ROOT / 'assets/survey').glob('*.png')
             if image.stem.isdecimal() and not image.is_symlink())

FILES.update({"/papers.js", "/archives.js"})
for folder, suffix in (("papers", ".html"), ("archives", ".pdf")):
    directory = ROOT / "assets" / folder
    if not directory.is_symlink():
        FILES.update(f"/assets/{folder}/{file.name}" for file in directory.glob("*" + suffix)
                     if file.is_file() and not file.is_symlink())

class ArchiveHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def send_head(self):
        if urlsplit(self.path).path not in FILES:
            self.send_error(404)
            return None
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "private, max-age=86400" if self.path.startswith(("/assets/papers/", "/assets/archives/")) else "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        super().end_headers()

parser = ArgumentParser()
parser.add_argument("--port", type=int, default=4002, choices=[4002, 5002, 6002])
args = parser.parse_args()
with ThreadingHTTPServer(("127.0.0.1", args.port), ArchiveHandler) as server:
    print(f"Family Archive → http://127.0.0.1:{args.port}", flush=True)
    server.serve_forever()
