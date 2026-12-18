#!/usr/bin/env python3
"""
Verify that every active `book-download` shortcode under content/docs/
resolves to a valid entry in workers/paywall/src/manifest.json (NFC/NFD-safe),
and optionally verify that the resolved filename exists in data/r2_uploaded.json.
"""

import argparse
import json
import os
from pathlib import Path
import re
import sys
import unicodedata
import urllib.parse


def build_manifest_lookup(manifest: dict) -> dict:
    lookup = {}
    for key, entry in manifest.items():
        lower = key.strip().lower()
        lookup[lower] = entry
        lookup[unicodedata.normalize("NFC", lower)] = entry
        lookup[unicodedata.normalize("NFD", lower)] = entry
    return lookup


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify book-download shortcodes against paywall manifest and R2 index.")
    parser.add_argument("--require-r2", action="store_true", help="Fail if any manifest filename is missing from data/r2_uploaded.json")
    args = parser.parse_args()

    repo = Path(__file__).resolve().parent.parent
    manifest = json.loads((repo / "workers" / "paywall" / "src" / "manifest.json").read_text(encoding="utf-8"))
    r2_uploaded = set(json.loads((repo / "data" / "r2_uploaded.json").read_text(encoding="utf-8")))
    lookup = build_manifest_lookup(manifest)

    missing_manifest = []
    missing_r2 = []
    checked = 0

    for md_path in sorted((repo / "content" / "docs").rglob("*.md")):
        if md_path.name.startswith("_index"):
            continue
        text = md_path.read_text(encoding="utf-8", errors="ignore")
        match = re.search(r"\{\{<\s*book-download\b([^>]*)>\}\}", text)
        if not match:
            continue

        attrs = match.group(1)
        status_m = re.search(r'\bstatus=["\']([^"\']+)["\']', attrs)
        if status_m and status_m.group(1).strip().lower() == "unavailable":
            continue

        url_m = re.search(r'\burl=["\']([^"\']+)["\']', attrs)
        url = url_m.group(1) if url_m else ""
        if url.startswith("http") and "dl.theminiceo.ir" not in url:
            continue

        checked += 1
        id_m = re.search(r'\bid=["\']([^"\']+)["\']', attrs)
        base = md_path.name[:-6] if md_path.name.endswith(".en.md") else md_path.name[:-3]
        book_id = (id_m.group(1) if id_m else base).strip()
        lower = book_id.lower()
        entry = (
            lookup.get(lower)
            or lookup.get(unicodedata.normalize("NFC", lower))
            or lookup.get(unicodedata.normalize("NFD", lower))
            or manifest.get(book_id)
        )
        if not entry:
            url_fn = urllib.parse.unquote(url.split("/")[-1]) if url else ""
            missing_manifest.append((str(md_path.relative_to(repo)), book_id, url_fn))
            continue

        if entry["filename"] not in r2_uploaded:
            missing_r2.append((str(md_path.relative_to(repo)), book_id, entry["filename"]))

    print(f"Checked {checked} active book-download shortcodes.")
    print(f"Missing manifest entries: {len(missing_manifest)}")
    for item in missing_manifest:
        print(f"  ERROR [missing_manifest]: {item[0]} (bookId={item[1]}, url_fn={item[2]})")

    if missing_r2:
        level = "ERROR" if args.require_r2 else "WARN"
        print(f"Files not yet in data/r2_uploaded.json ({len(missing_r2)}):")
        for item in missing_r2:
            print(f"  {level} [not_in_r2]: {item[0]} -> {item[2]}")

    if missing_manifest or (args.require_r2 and missing_r2):
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
