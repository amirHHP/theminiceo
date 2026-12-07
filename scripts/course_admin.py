#!/usr/bin/env python3
"""
TheMiniCEO Course Admin & ArvanCloud S3 Private Uploader CLI.

Reads Arvan credentials from scripts/.env (matching upload_to_arvan.py) and
manages private course uploads, student enrollments, and lesson text/storage updates.
"""

import argparse
import json
import mimetypes
import os
import re
import sys
import urllib.error
import urllib.request


DEFAULT_API_URL = "https://theminiceo.ir"
DEFAULT_ARVAN_ENDPOINT = "https://s3.ir-thr-at1.arvanstorage.ir"


def load_env(env_path="scripts/.env"):
    config = {}
    if os.path.exists(env_path):
        with open(env_path, "r", encoding="utf-8") as f:
            for line in f:
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    k, v = line.split("=", 1)
                    config[k.strip()] = v.strip().strip('"').strip("'")
    return config


def get_arvan_client(env):
    try:
        import boto3
        from botocore.client import Config
    except ImportError:
        print("Error: boto3 is required for Arvan S3 commands (use scripts/.venv/bin/python).", file=sys.stderr)
        sys.exit(1)

    access_key = env.get("ARVAN_ACCESS_KEY") or os.environ.get("ARVAN_ACCESS_KEY")
    secret_key = env.get("ARVAN_SECRET_KEY") or os.environ.get("ARVAN_SECRET_KEY")
    endpoint = env.get("ARVAN_ENDPOINT") or os.environ.get("ARVAN_ENDPOINT") or DEFAULT_ARVAN_ENDPOINT
    bucket = (
        env.get("ARVAN_COURSES_BUCKET")
        or os.environ.get("ARVAN_COURSES_BUCKET")
        or env.get("ARVAN_BUCKET")
        or os.environ.get("ARVAN_BUCKET")
        or "tmc-pdfs"
    )
    if not access_key or not secret_key:
        print("Error: Missing ARVAN_ACCESS_KEY or ARVAN_SECRET_KEY in scripts/.env.", file=sys.stderr)
        sys.exit(1)

    client = boto3.client(
        "s3",
        endpoint_url=endpoint,
        aws_access_key_id=access_key,
        aws_secret_access_key=secret_key,
        config=Config(signature_version="s3v4", s3={"addressing_style": "path"}),
    )
    return client, bucket


def api_request(api_url, admin_secret, method, path, payload=None):
    if not admin_secret:
        print("Error: Missing COURSE_ADMIN_SECRET (pass --admin-secret or set in scripts/.env / env).", file=sys.stderr)
        sys.exit(1)

    url = api_url.rstrip("/") + path
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(
        url,
        data=data,
        method=method,
        headers={
            "Authorization": f"Bearer {admin_secret}",
            "Content-Type": "application/json",
            "Accept": "application/json",
            "User-Agent": "TheMiniCEO-Admin-CLI/1.0",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=30) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")
        print(f"HTTP {e.code} error from {path}: {body}", file=sys.stderr)
        sys.exit(1)


def cmd_upload_video(args, env):
    if not os.path.isfile(args.file):
        print(f"Error: File not found: {args.file}", file=sys.stderr)
        sys.exit(1)
    s3, bucket = get_arvan_client(env)
    ext = os.path.splitext(args.file)[1].lower() or ".mp4"
    key = f"courses/{args.course}/{args.lesson}{ext}"
    ctype, _ = mimetypes.guess_type(args.file)
    ctype = ctype or "video/mp4"
    size_mb = os.path.getsize(args.file) / (1024 * 1024)
    print(f"Uploading {args.file} ({size_mb:.1f} MB) -> s3://{bucket}/{key} [ACL=private]...")
    s3.upload_file(
        args.file,
        bucket,
        key,
        ExtraArgs={"ACL": "private", "ContentType": ctype},
    )
    print(f"Uploaded private object: {key}")


def cmd_sync_videos(args, env):
    if not os.path.isdir(args.dir):
        print(f"Error: Directory not found: {args.dir}", file=sys.stderr)
        sys.exit(1)
    s3, bucket = get_arvan_client(env)

    existing = {}
    prefix = f"courses/{args.course}/"
    paginator = s3.get_paginator("list_objects_v2")
    for page in paginator.paginate(Bucket=bucket, Prefix=prefix):
        for obj in page.get("Contents", []):
            existing[obj["Key"]] = obj["Size"]

    matched = []
    for name in sorted(os.listdir(args.dir)):
        if name.startswith("."):
            continue
        ext = os.path.splitext(name)[1].lower()
        if ext not in (".mp4", ".mov", ".webm", ".mkv"):
            continue
        m = re.match(r"^(?:lesson[-_]?)?0?(\d{1,2})\b", name, re.IGNORECASE)
        if not m:
            print(f"Skipping unmatched filename (expected 01..16 prefix): {name}")
            continue
        num = int(m.group(1))
        if not 1 <= num <= 99:
            continue
        lesson_id = f"lesson-{num:02d}"
        matched.append((lesson_id, os.path.join(args.dir, name), ext))

    if not matched:
        print("No matching video files found (name files like 01-intro.mp4 .. 16-final.mp4).")
        return

    for lesson_id, filepath, ext in matched:
        key = f"courses/{args.course}/{lesson_id}{ext}"
        local_size = os.path.getsize(filepath)
        if not args.force and existing.get(key) == local_size:
            print(f"[SKIP] {key} already exists with matching size ({local_size} bytes)")
            continue
        ctype, _ = mimetypes.guess_type(filepath)
        ctype = ctype or "video/mp4"
        print(f"[UPLOAD] {filepath} ({local_size / (1024 * 1024):.1f} MB) -> {key} [private]")
        s3.upload_file(filepath, bucket, key, ExtraArgs={"ACL": "private", "ContentType": ctype})
        print(f"[OK] {key}")


def cmd_upload_attachment(args, env):
    if not os.path.isfile(args.file):
        print(f"Error: File not found: {args.file}", file=sys.stderr)
        sys.exit(1)
    s3, bucket = get_arvan_client(env)
    fname = os.path.basename(args.file)
    key = f"courses/{args.course}/attachments/{args.lesson}/{fname}"
    ctype, _ = mimetypes.guess_type(args.file)
    ctype = ctype or "application/octet-stream"
    print(f"Uploading attachment {args.file} -> s3://{bucket}/{key} [private]...")
    s3.upload_file(args.file, bucket, key, ExtraArgs={"ACL": "private", "ContentType": ctype})
    print(f"Uploaded private attachment key: {key}")


def cmd_list_arvan(args, env):
    s3, bucket = get_arvan_client(env)
    prefix = f"courses/{args.course}/"
    paginator = s3.get_paginator("list_objects_v2")
    count = 0
    for page in paginator.paginate(Bucket=bucket, Prefix=prefix):
        for obj in page.get("Contents", []):
            count += 1
            mb = obj["Size"] / (1024 * 1024)
            print(f" - {obj['Key']} ({mb:.2f} MB)")
    print(f"Total objects under {prefix}: {count}")


def cmd_enroll(args, env):
    api_url = args.api_url or env.get("COURSE_API_URL") or DEFAULT_API_URL
    secret = args.admin_secret or env.get("COURSE_ADMIN_SECRET") or os.environ.get("COURSE_ADMIN_SECRET")
    res = api_request(
        api_url,
        secret,
        "POST",
        "/api/courses/admin/enroll",
        {
            "email": args.email,
            "courseId": args.course,
            "studentName": args.name or "",
            "paymentRef": args.ref or "",
            "source": args.source or "zarinpal_link",
            "sendWelcomeEmail": not args.no_email,
            "lang": args.lang,
        },
    )
    print(json.dumps(res, ensure_ascii=False, indent=2))


def cmd_enrollments(args, env):
    api_url = args.api_url or env.get("COURSE_API_URL") or DEFAULT_API_URL
    secret = args.admin_secret or env.get("COURSE_ADMIN_SECRET") or os.environ.get("COURSE_ADMIN_SECRET")
    q = f"?courseId={args.course}" if args.course else ""
    res = api_request(api_url, secret, "GET", f"/api/courses/admin/enrollments{q}")
    print(json.dumps(res, ensure_ascii=False, indent=2))


def cmd_update_lesson(args, env):
    api_url = args.api_url or env.get("COURSE_API_URL") or DEFAULT_API_URL
    secret = args.admin_secret or env.get("COURSE_ADMIN_SECRET") or os.environ.get("COURSE_ADMIN_SECRET")
    payload = {"courseId": args.course, "lessonId": args.lesson}
    if args.storage:
        payload["storage"] = args.storage
    if args.video_key is not None:
        payload["videoKey"] = args.video_key
    if args.text_file:
        with open(args.text_file, "r", encoding="utf-8") as f:
            payload["textFa"] = f.read()
    if args.text_en_file:
        with open(args.text_en_file, "r", encoding="utf-8") as f:
            payload["textEn"] = f.read()
    res = api_request(api_url, secret, "POST", "/api/courses/admin/lesson", payload)
    print(json.dumps(res, ensure_ascii=False, indent=2))


def build_parser():
    p = argparse.ArgumentParser(description="TheMiniCEO Course Admin & Arvan Uploader CLI")
    p.add_argument("--api-url", help="Course API base URL (default: worker URL)")
    p.add_argument("--admin-secret", help="COURSE_ADMIN_SECRET bearer token")

    sub = p.add_subparsers(dest="command", required=True)

    uv = sub.add_parser("upload-video", help="Upload a single lesson video as private object to Arvan S3")
    uv.add_argument("--course", default="ai-for-pms")
    uv.add_argument("--lesson", required=True, help="e.g. lesson-01")
    uv.add_argument("--file", required=True)

    sv = sub.add_parser("sync-videos", help="Batch-upload numbered videos (01..16) privately to Arvan S3")
    sv.add_argument("--course", default="ai-for-pms")
    sv.add_argument("--dir", required=True)
    sv.add_argument("--force", action="store_true")

    ua = sub.add_parser("upload-attachment", help="Upload a private attachment file to Arvan S3")
    ua.add_argument("--course", default="ai-for-pms")
    ua.add_argument("--lesson", required=True)
    ua.add_argument("--file", required=True)

    la = sub.add_parser("list-arvan", help="List uploaded course objects on Arvan S3")
    la.add_argument("--course", default="ai-for-pms")

    en = sub.add_parser("enroll", help="Enroll a student and send their Magic Link welcome email")
    en.add_argument("--email", required=True)
    en.add_argument("--course", default="ai-for-pms")
    en.add_argument("--name", default="")
    en.add_argument("--ref", default="", help="ZarinPal RefID / receipt code")
    en.add_argument("--source", default="zarinpal_link")
    en.add_argument("--lang", default="fa", choices=["fa", "en"])
    en.add_argument("--no-email", action="store_true")

    ls = sub.add_parser("enrollments", help="List student enrollments and progress")
    ls.add_argument("--course", default="")

    ul = sub.add_parser("update-lesson", help="Update lesson text notes, video key, or storage backend (arvan/r2)")
    ul.add_argument("--course", default="ai-for-pms")
    ul.add_argument("--lesson", required=True)
    ul.add_argument("--storage", choices=["arvan", "r2"])
    ul.add_argument("--video-key")
    ul.add_argument("--text-file")
    ul.add_argument("--text-en-file")

    return p


def main():
    parser = build_parser()
    args = parser.parse_args()
    env = load_env()

    dispatch = {
        "upload-video": cmd_upload_video,
        "sync-videos": cmd_sync_videos,
        "upload-attachment": cmd_upload_attachment,
        "list-arvan": cmd_list_arvan,
        "enroll": cmd_enroll,
        "enrollments": cmd_enrollments,
        "update-lesson": cmd_update_lesson,
    }
    dispatch[args.command](args, env)


if __name__ == "__main__":
    main()
