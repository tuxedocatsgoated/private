"""Serve the report locally and open its evidence folders in Windows Explorer."""

import os
import re
import subprocess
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

# Explorer may reuse an existing window. Match the full folder path instead of
# focusing whichever Explorer window happens to have been active most recently.
FIND_EXPLORER_WINDOW = r"""
$shell = New-Object -ComObject Shell.Application
for ($attempt = 0; $attempt -lt 15; $attempt++) {
    foreach ($window in $shell.Windows()) {
        try {
            if ([IO.Path]::GetFileName($window.FullName) -ne 'explorer.exe') { continue }
            $location = [uri]$window.LocationURL
            if ($location.IsFile -and [string]::Equals(
                $location.LocalPath.TrimEnd('\'), $env:REPORT_EVIDENCE_FOLDER,
                [StringComparison]::OrdinalIgnoreCase)) {
                [Console]::WriteLine($window.HWND)
                exit
            }
        } catch {
            # A shell window can close while the collection is being enumerated.
        }
    }
    Start-Sleep -Milliseconds 100
}
"""


def find_explorer_window(folder):
    powershell = Path(os.environ.get("SystemRoot", r"C:\Windows")) / (
        "System32/WindowsPowerShell/v1.0/powershell.exe"
    )
    try:
        result = subprocess.run(
            [str(powershell), "-NoProfile", "-NonInteractive", "-Command", FIND_EXPLORER_WINDOW],
            env={**os.environ, "REPORT_EVIDENCE_FOLDER": str(folder)},
            creationflags=subprocess.CREATE_NO_WINDOW,
            capture_output=True,
            text=True,
            timeout=4,
        )
    except (OSError, subprocess.TimeoutExpired):
        return None
    handle = result.stdout.strip()
    return int(handle) if result.returncode == 0 and handle.isdecimal() else None


def bring_window_forward(handle):
    from ctypes import WinDLL, wintypes

    user32 = WinDLL("user32")
    user32.IsIconic.argtypes = (wintypes.HWND,)
    user32.ShowWindowAsync.argtypes = (wintypes.HWND, wintypes.INT)
    user32.SetForegroundWindow.argtypes = (wintypes.HWND,)
    user32.GetWindowLongW.argtypes = (wintypes.HWND, wintypes.INT)
    user32.SetWindowPos.argtypes = (wintypes.HWND, wintypes.HWND, *((wintypes.INT,) * 4), wintypes.UINT)

    if user32.IsIconic(handle):
        user32.ShowWindowAsync(handle, 9)  # SW_RESTORE
    if user32.SetForegroundWindow(handle):
        return

    # Windows can deny keyboard focus. Raise the window without taking focus,
    # then immediately return it to normal stacking order.
    if user32.GetWindowLongW(handle, -20) & 0x0008:  # GWL_EXSTYLE, WS_EX_TOPMOST
        return
    flags = 0x0013  # SWP_NOACTIVATE | SWP_NOMOVE | SWP_NOSIZE
    if user32.SetWindowPos(handle, -1, 0, 0, 0, 0, flags):  # HWND_TOPMOST
        user32.SetWindowPos(handle, -2, 0, 0, 0, 0, flags)  # HWND_NOTOPMOST


def open_folder(folder):
    os.startfile(str(folder), "open")
    handle = find_explorer_window(folder)
    if handle:
        bring_window_forward(handle)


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
