"""Serve the report locally and open its evidence folders in Windows Explorer."""

import os
import re
import sys
import webbrowser
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

REPORT_ROOT = Path(__file__).resolve().parent
EVIDENCE_ROOT = (
    REPORT_ROOT
    / "pdfs"
    / "المعيار الاول ادارة البرامج الاكاديمية قسم الاقتصاد"
    / "أدلة المعيار (1) ادارة البرامج الأكاديمية"
)
ORDINALS = ("الأول", "الثاني", "الثالث", "الرابع")
EVIDENCE_ID = re.compile(r"1\.([1-4])\.[1-9][0-9]?")
SITE_FILES = {"/E3timad.html", "/main.js", "/styles.css", "/logo1.png", "/logo2.png"}


def open_folder(folder):
    os.startfile(str(folder), "open")


class ReportHandler(SimpleHTTPRequestHandler):
    def expected_host(self):
        return f"127.0.0.1:{self.server.server_port}"

    def send_head(self):
        if self.headers.get("Host") != self.expected_host():
            self.send_error(403)
            return None
        if self.path not in SITE_FILES:
            self.send_error(404)
            return None
        return super().send_head()

    def do_POST(self):
        host = self.expected_host()
        if self.headers.get("Host") != host or self.headers.get("Origin") != f"http://{host}":
            self.send_error(403)
            return
        if self.path != "/open-evidence":
            self.send_error(404)
            return

        length = self.headers.get("Content-Length", "")
        if length not in ("5", "6"):
            self.send_error(400)
            return
        reference = self.rfile.read(int(length)).decode("ascii", errors="replace")
        match = EVIDENCE_ID.fullmatch(reference)
        if not match:
            self.send_error(400)
            return

        subcriterion = match[1]
        ordinal = ORDINALS[int(subcriterion) - 1]
        root = EVIDENCE_ROOT.resolve()
        folder = (root / f"أدلة المعيار الفرعي {ordinal}  1.{subcriterion}" / f"[{reference}]").resolve()
        if root not in folder.parents or not folder.is_dir():
            self.send_error(404)
            return

        try:
            open_folder(folder)
        except OSError:
            self.send_error(500)
            return
        self.send_response(204)
        self.end_headers()


def main():
    if sys.platform != "win32":
        raise SystemExit("Open Report.cmd is intended for Windows.")

    handler = partial(ReportHandler, directory=REPORT_ROOT)
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        url = f"http://127.0.0.1:{server.server_port}/E3timad.html"
        print(f"Report: {url}\nKeep this window open while using the report.", flush=True)
        webbrowser.open(url)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
