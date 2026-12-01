#!/usr/bin/env python3
"""Build the poster QR code for the download page.

Usage: python3 scripts/make_qr.py https://your-domain.example/

The code is a plain static QR: the address is encoded directly in the
pattern, so it works for as long as that address works. No third-party
redirect service is involved and nothing can expire.
"""
import os
import sys
import segno

if len(sys.argv) < 2:
    sys.exit("usage: make_qr.py https://your-live-address/")
url = sys.argv[1]
os.makedirs("qr", exist_ok=True)
qr = segno.make(url, error="h", micro=False)   # level H: still scans if the print is scuffed
qr.save("qr/pickatstore-qr.svg", scale=20, border=4, dark="#000000", light="#ffffff")
qr.save("qr/pickatstore-qr.png", scale=40, border=4, dark="#000000", light="#ffffff")
print("QR for", url)
