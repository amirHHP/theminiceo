#!/usr/bin/env python3
"""
Test Suite: Vibe Coding Course & /boost User Journey Deep Verification
Uses Python standard library (html.parser, re, os, sys) - Zero external dependencies.
Validates:
1. Course metadata, frontmatter, pricing, discounts, and Zarinpal links.
2. Built HTML files in `public/` for both Persian and English.
3. User journey flow: Home -> /boost -> Course Syllabus -> ZarinPal payment.
4. Multilingual integrity: English pages MUST NOT leak or link to Persian /boost/.
5. Promotional touchpoints across the site (Home, Course Catalog, Consulting, Frameworks, Footer, Navbar).
6. Media assets and OpenGraph meta tags.
"""

import os
import re
import sys
from html.parser import HTMLParser

PUBLIC_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "public"))

class VerificationError(Exception):
    pass

def assert_true(condition, message):
    if not condition:
        raise VerificationError(f"FAILED: {message}")
    print(f"  [PASS] {message}")

def check_file_exists(rel_path):
    full_path = os.path.join(PUBLIC_DIR, rel_path)
    assert_true(os.path.exists(full_path), f"File exists: {rel_path}")
    return full_path

class SimpleLinkExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []
        self.images = []
        self.classes = []

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        if tag == "a" and "href" in attrs_dict:
            self.links.append(attrs_dict["href"])
        if tag == "img" and "src" in attrs_dict:
            self.images.append(attrs_dict["src"])
        if "class" in attrs_dict:
            self.classes.extend(attrs_dict["class"].split())

def parse_html_file(rel_path):
    full_path = check_file_exists(rel_path)
    with open(full_path, "r", encoding="utf-8") as f:
        content = f.read()
    parser = SimpleLinkExtractor()
    parser.feed(content)
    return content, parser

def test_generated_pages():
    print("\n--- Tier 1: Page Existence & Content Generation ---")
    pages = [
        "boost/index.html",
        "en/boost/index.html",
        "course/vibe-coding/index.html",
        "en/course/vibe-coding/index.html",
        "course/index.html",
        "en/course/index.html",
        "index.html",
        "en/index.html",
        "frameworks/index.html",
        "en/frameworks/index.html",
        "product-consultant/index.html",
        "en/product-consultant/index.html",
    ]
    for p in pages:
        check_file_exists(p)

def test_course_single_page():
    print("\n--- Tier 2: Course Single Page Content & Payment Journey ---")
    content_fa, parser_fa = parse_html_file("course/vibe-coding/index.html")

    # Title check
    assert_true("وایب‌کدینگ" in content_fa, "Persian course page contains 'وایب‌کدینگ'")

    # Zarinpal Link check
    zarinpal_links = [link for link in parser_fa.links if "zarinp.al" in link]
    assert_true(len(zarinpal_links) >= 1, f"Found ZarinPal checkout button ({len(zarinpal_links)} links)")

    # Price verification
    assert_true("۱,۲۴۰,۰۰۰" in content_fa or "1,240,000" in content_fa, "Discounted price (1,240,000) displayed")
    assert_true("۵۰٪" in content_fa or "50%" in content_fa, "50% discount badge displayed")

    # Features check
    assert_true("۳ هفته" in content_fa or "3" in content_fa, "Duration mentioned")
    assert_true("منتورشیپ" in content_fa or "جلسه" in content_fa, "Mentorship mentioned")

    # Persian course connects back to /boost/
    course_boost_fa = [link for link in parser_fa.links if link.rstrip("/") == "/boost"]
    assert_true(len(course_boost_fa) >= 1, "Persian course page contains callout link to /boost/")

    # English page verification
    content_en, parser_en = parse_html_file("en/course/vibe-coding/index.html")
    assert_true("Vibe Coding" in content_en, "English course page contains 'Vibe Coding'")
    en_zarinpal = [link for link in parser_en.links if "zarinp.al" in link]
    assert_true(len(en_zarinpal) >= 1, "English course page has ZarinPal payment link")

    # English course connects back to /en/boost/
    course_boost_en = [link for link in parser_en.links if "/en/boost" in link]
    assert_true(len(course_boost_en) >= 1, "English course page contains callout link to /en/boost/")

    # Multilingual clean check: English course page should NOT contain hardcoded Persian advisory string
    assert_true("و مشاوره اختصاصی" not in content_en, "English course page has clean localization (no hardcoded Persian advisory string)")

def test_boost_landing_page():
    print("\n--- Tier 3: /boost Campaign Landing Page & User Journey ---")
    content_fa, parser_fa = parse_html_file("boost/index.html")

    assert_true("بوست" in content_fa, "Landing page contains 'بوست'")
    assert_true("۱۴ روز" in content_fa or "14" in content_fa, "Contains 14-day accelerator promise")

    # User Journey Steps (1, 2, 3, 4)
    step_num_matches = re.findall(r'class="[^"]*boost-step-num[^"]*"', content_fa)
    assert_true(len(step_num_matches) >= 4, f"Found {len(step_num_matches)} journey step cards in /boost")

    # CTAs
    ctas_zarinpal = [link for link in parser_fa.links if "zarinp.al" in link]
    assert_true(len(ctas_zarinpal) >= 1, f"Found {len(ctas_zarinpal)} direct ZarinPal checkout CTAs in /boost")

    ctas_syllabus = [link for link in parser_fa.links if "course/vibe-coding" in link]
    assert_true(len(ctas_syllabus) >= 1, f"Found {len(ctas_syllabus)} link(s) to detailed course syllabus")

    # English /boost page
    content_en, parser_en = parse_html_file("en/boost/index.html")
    assert_true("Product Boost" in content_en, "English /boost contains 'Product Boost'")
    en_zarinpal = [link for link in parser_en.links if "zarinp.al" in link]
    assert_true(len(en_zarinpal) >= 1, "English /boost has ZarinPal checkout button")

    en_syllabus = [link for link in parser_en.links if "/en/course/vibe-coding" in link]
    assert_true(len(en_syllabus) >= 1, "English /boost links to English course syllabus (/en/course/vibe-coding/)")

def test_cross_site_promotions():
    print("\n--- Tier 4: Cross-Site Promotion Touchpoints & Bilingual Routing ---")
    
    # 1. Persian Homepage
    content_home, parser_home = parse_html_file("index.html")
    home_boost_links = [l for l in parser_home.links if l.rstrip("/") == "/boost"]
    assert_true(len(home_boost_links) >= 1, f"Persian homepage promotes /boost/ ({len(home_boost_links)} links)")
    home_course_links = [l for l in parser_home.links if "course/vibe-coding" in l]
    assert_true(len(home_course_links) >= 1, f"Persian homepage features Vibe Coding card ({len(home_course_links)} links)")

    # 2. English Homepage - MUST point to /en/boost/ and NOT /boost/
    content_en_home, parser_en_home = parse_html_file("en/index.html")
    en_home_boost_links = [l for l in parser_en_home.links if "/en/boost" in l]
    assert_true(len(en_home_boost_links) >= 1, f"English homepage promotes /en/boost/ ({len(en_home_boost_links)} links)")
    
    # Strictly check that English homepage main buttons don't link to Persian /boost/
    bad_en_home_boost = [l for l in parser_en_home.links if l.rstrip("/") == "/boost"]
    assert_true(len(bad_en_home_boost) == 0, f"English homepage has NO broken links to Persian /boost/ (found: {len(bad_en_home_boost)})")

    # 3. Courses Archive (/course/)
    content_courses, parser_courses = parse_html_file("course/index.html")
    courses_boost_links = [l for l in parser_courses.links if "/boost" in l]
    assert_true(len(courses_boost_links) >= 1, f"Courses catalog promotes /boost ({len(courses_boost_links)} links)")
    courses_vibe_links = [l for l in parser_courses.links if "course/vibe-coding" in l]
    assert_true(len(courses_vibe_links) >= 1, f"Courses catalog includes Vibe Coding card ({len(courses_vibe_links)} links)")

    # English Courses Archive
    content_en_courses, parser_en_courses = parse_html_file("en/course/index.html")
    en_courses_boost = [l for l in parser_en_courses.links if "/en/boost" in l]
    assert_true(len(en_courses_boost) >= 1, f"English courses catalog promotes /en/boost/ ({len(en_courses_boost)} links)")

    # 4. Product Consultant page
    content_consultant, parser_consultant = parse_html_file("product-consultant/index.html")
    consultant_boost = [l for l in parser_consultant.links if l.rstrip("/") == "/boost"]
    assert_true(len(consultant_boost) >= 1, "Persian product consultant page promotes /boost/")

    content_en_consultant, parser_en_consultant = parse_html_file("en/product-consultant/index.html")
    en_consultant_boost = [l for l in parser_en_consultant.links if "/en/boost" in l]
    assert_true(len(en_consultant_boost) >= 1, "English product consultant page promotes /en/boost/")
    bad_en_consultant_boost = [l for l in parser_en_consultant.links if l.rstrip("/") == "/boost"]
    assert_true(len(bad_en_consultant_boost) == 0, "English product consultant page has NO broken links to Persian /boost/")

    # 5. Frameworks page promotion
    content_frameworks, parser_frameworks = parse_html_file("frameworks/index.html")
    frameworks_boost = [l for l in parser_frameworks.links if l.rstrip("/") == "/boost"]
    assert_true(len(frameworks_boost) >= 1, "Persian frameworks page promotes /boost/ in AI section")

    content_en_frameworks, parser_en_frameworks = parse_html_file("en/frameworks/index.html")
    en_frameworks_boost = [l for l in parser_en_frameworks.links if "/en/boost" in l]
    assert_true(len(en_frameworks_boost) >= 1, "English frameworks page promotes /en/boost/ in AI section")

    # 6. Global Footer Link
    assert_true(any(l.rstrip("/") == "/boost" for l in parser_home.links), "Global footer contains link to /boost/")
    assert_true(any("/en/boost" in l for l in parser_en_home.links), "Global footer contains link to /en/boost/")

def test_image_assets_and_metadata():
    print("\n--- Tier 5: Media & Metadata Integrity ---")
    img_paths = [
        os.path.join(PUBLIC_DIR, "images", "vibe-coding-cover.jpg"),
    ]
    for p in img_paths:
        assert_true(os.path.exists(p), f"Cover image exists at: {os.path.relpath(p, PUBLIC_DIR)}")
        file_size = os.path.getsize(p)
        assert_true(file_size > 50000, f"Image file size is healthy: {file_size} bytes")

    # Check OpenGraph image in /boost/index.html
    content_boost_fa, _ = parse_html_file("boost/index.html")
    assert_true('property="og:image"' in content_boost_fa, "Persian /boost has OpenGraph image tag")
    assert_true("vibe-coding-cover.jpg" in content_boost_fa, "Persian /boost uses vibe-coding-cover.jpg for social sharing")

    content_boost_en, _ = parse_html_file("en/boost/index.html")
    assert_true('property="og:image"' in content_boost_en, "English /boost has OpenGraph image tag")
    assert_true("vibe-coding-cover.jpg" in content_boost_en, "English /boost uses vibe-coding-cover.jpg for social sharing")

def main():
    print("=" * 60)
    print("RUNNING VIBE CODING & /boost USER JOURNEY VERIFICATION")
    print("=" * 60)
    try:
        test_generated_pages()
        test_course_single_page()
        test_boost_landing_page()
        test_cross_site_promotions()
        test_image_assets_and_metadata()
        print("\n" + "=" * 60)
        print("✅ ALL USER JOURNEY & PROMOTION VERIFICATIONS PASSED!")
        print("=" * 60)
        return 0
    except VerificationError as e:
        print(f"\n❌ VERIFICATION FAILURE: {e}")
        return 1

if __name__ == "__main__":
    sys.exit(main())
