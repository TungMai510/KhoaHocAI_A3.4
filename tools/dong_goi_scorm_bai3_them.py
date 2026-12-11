"""Đóng gói 3 hoạt động thêm của Bài 3 thành SCORM 1.2 (mỗi hoạt động một gói).

Chạy từ thư mục gốc repository:  python tools/dong_goi_scorm_bai3_them.py
Kết quả trong Moodle/:
  Bai3_01_Video_mo_dau_SCORM12.zip   (video tương tác, không gửi điểm)
  Bai3_04_Tu_luyen_SCORM12.zip       (tự luyện, gửi điểm luyện tập)
  Bai3_06_Kiem_tra_SCORM12.zip       (kiểm tra cuối bài, gửi điểm và điểm từng YCCĐ)

Mỗi gói tự đủ, cấu trúc phẳng: bộ khung chung (bai-3/chung/), hình Sóc và font
Nunito (bai-3/phong-y-tuong/) được chép vào gói, đường dẫn ../ được viết lại.
Script dừng lại nếu còn đường dẫn ../, thiếu tệp hoặc có tài nguyên tải từ mạng.
"""

import argparse
import re
import sys
from pathlib import Path
from tempfile import NamedTemporaryFile
from xml.sax.saxutils import escape
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
B3 = ROOT / "bai-3"
TEXT_TYPES = {".html", ".js", ".css", ".xml", ".svg"}
SHARED = {
    "tn.js": B3 / "chung" / "tn.js",
    "tn.css": B3 / "chung" / "tn.css",
    "squirrel.svg": B3 / "phong-y-tuong" / "squirrel.svg",
    "fonts/nunito-regular.ttf": B3 / "phong-y-tuong" / "fonts" / "nunito-regular.ttf",
    "fonts/nunito-extra-bold.ttf": B3 / "phong-y-tuong" / "fonts" / "nunito-extra-bold.ttf",
    "fonts/OFL.txt": B3 / "phong-y-tuong" / "fonts" / "OFL.txt",
}
PACKAGES = [
    ("Bai3_01_Video_mo_dau_SCORM12.zip", "video-mo-dau", "Nhom7Bai3VideoMoDau",
     "Bài 3 · Video tương tác: Sóc tìm việc cho máy",
     ["index.html", "video.js", "poster.jpg", "soc-tim-viec-cho-may.mp4", "soc-tim-viec-cho-may.webm"]),
    ("Bai3_04_Tu_luyen_SCORM12.zip", "tu-luyen", "Nhom7Bai3TuLuyen",
     "Bài 3 · Tự luyện: Đủ 3 miếng chưa?", ["index.html", "cau-hoi.js"]),
    ("Bai3_06_Kiem_tra_SCORM12.zip", "kiem-tra", "Nhom7Bai3KiemTra",
     "Bài 3 · Kiểm tra cuối bài", ["index.html", "cau-hoi.js"]),
]


def prepare(name, path):
    if not path.is_file():
        sys.exit(f"Thiếu tệp: {path.relative_to(ROOT)}")
    if path.suffix.lower() not in TEXT_TYPES:
        return path.read_bytes()
    text = path.read_bytes().decode("utf-8")
    text = text.replace("../phong-y-tuong/fonts/", "fonts/").replace("../phong-y-tuong/", "").replace("../chung/", "")
    problems = []
    if "../" in text:
        problems.append("còn đường dẫn ../")
    if re.search(r'<(script|link|source|img)\b[^>]*\b(src|href)="https?://', text):
        problems.append("có tài nguyên tải từ mạng")
    if problems:
        sys.exit(f"{name}: " + ", ".join(problems))
    return text.encode("utf-8")


def manifest(ident, title, files):
    items = "".join(f'<file href="{escape(f)}"/>' for f in files)
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<manifest identifier="{ident}" version="1.0" xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2" '
        'xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"><metadata><schema>ADL SCORM</schema>'
        '<schemaversion>1.2</schemaversion></metadata><organizations default="course">'
        f'<organization identifier="course"><title>{escape(title)}</title>'
        f'<item identifier="sco" identifierref="res"><title>{escape(title)}</title></item></organization>'
        '</organizations><resources><resource identifier="res" type="webcontent" adlcp:scormtype="sco" href="index.html">'
        f'{items}</resource></resources></manifest>\n'
    ).encode("utf-8")


def build(out_dir, zip_name, folder, ident, title, own):
    files = {f: B3 / folder / f for f in own}
    files.update(SHARED)
    out = out_dir / zip_name
    with NamedTemporaryFile(dir=out_dir, delete=False, suffix=".zip") as temp:
        temp_path = Path(temp.name)
    try:
        with ZipFile(temp_path, "w", ZIP_DEFLATED) as archive:
            archive.writestr("imsmanifest.xml", manifest(ident, title, list(files)))
            for name, path in files.items():
                archive.writestr(name, prepare(name, path))
        temp_path.replace(out)
    finally:
        temp_path.unlink(missing_ok=True)
    return out


def main():
    for stream in (sys.stdout, sys.stderr):
        if hasattr(stream, "reconfigure"):
            stream.reconfigure(encoding="utf-8", errors="replace")
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--output", type=Path, default=ROOT / "Moodle")
    args = parser.parse_args()
    out_dir = args.output.resolve()
    out_dir.mkdir(parents=True, exist_ok=True)
    for pkg in PACKAGES:
        out = build(out_dir, *pkg)
        print(f"{out}  ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
