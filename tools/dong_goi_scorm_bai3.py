"""Đóng gói trò chơi Bài 3 "Sóc và Phòng thiết kế ý tưởng AI" thành SCORM 1.2.

Chạy từ thư mục gốc repository:  python tools/dong_goi_scorm_bai3.py
Kết quả: Moodle/Phong_y_tuong_SCORM12.zip (cấu trúc phẳng, imsmanifest.xml ở gốc).

Gói phải tự đủ. Script lấy đúng các tệp liệt kê trong imsmanifest.xml. Liên kết
../../*.html ra ngoài gói được đổi thành địa chỉ GitHub Pages. Script dừng lại
nếu còn đường dẫn ../, thiếu tệp hoặc có tài nguyên tải từ CDN.
"""

import argparse
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from tempfile import NamedTemporaryFile
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "bai-3" / "phong-y-tuong"
OUTPUT = ROOT / "Moodle" / "Phong_y_tuong_SCORM12.zip"
PAGES = "https://tungmai510.github.io/KhoaHocAI_A3.4/"
NS = {"cp": "http://www.imsproject.org/xsd/imscp_rootv1p1p2"}
TEXT_TYPES = {".html", ".js", ".css", ".xml", ".svg"}


def manifest_files():
    tree = ET.parse(SOURCE / "imsmanifest.xml")
    files = [f.get("href") for f in tree.getroot().iterfind(".//cp:resource/cp:file", NS)]
    if "index.html" not in files:
        sys.exit("imsmanifest.xml phải liệt kê index.html")
    return ["imsmanifest.xml", *files]


def prepare(name):
    path = SOURCE / name
    if not path.is_file():
        sys.exit(f"Thiếu tệp trong gói: {name}")
    if path.suffix.lower() not in TEXT_TYPES:
        return path.read_bytes()
    text = path.read_bytes().decode("utf-8")
    # Liên kết ra ngoài gói (mục lục, Bài 4) trỏ về GitHub Pages khi mở gói rời.
    text = re.sub(r'href="\.\./\.\./([^"/#?]+\.html)"', lambda m: f'href="{PAGES}{m[1]}"', text)
    problems = []
    if "../" in text:
        problems.append("còn đường dẫn ../")
    if re.search(r'<(script|link)\b[^>]*\b(src|href)="https?://', text):
        problems.append("có tài nguyên tải từ mạng (CDN)")
    if re.search(r"score\.raw", text) and name.endswith(".js"):
        problems.append("có ghi cmi.core.score.raw")
    if problems:
        sys.exit(f"{name}: " + ", ".join(problems))
    return text.encode("utf-8")


def main():
    # Thông báo tiếng Việt vẫn in được trên console Windows dùng bảng mã cũ.
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace")
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--output", type=Path, default=OUTPUT)
    args = parser.parse_args()
    output = args.output.resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    names = manifest_files()
    with NamedTemporaryFile(dir=output.parent, delete=False, suffix=".zip") as temp:
        temp_path = Path(temp.name)
    try:
        with ZipFile(temp_path, "w", ZIP_DEFLATED) as archive:
            for name in names:
                archive.writestr(name, prepare(name))
        temp_path.replace(output)
    finally:
        temp_path.unlink(missing_ok=True)
    print(output)
    for name in names:
        print("  " + name)


if __name__ == "__main__":
    main()
