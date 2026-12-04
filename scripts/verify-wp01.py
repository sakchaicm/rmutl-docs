"""Verify the exact DOCS-WP01 ZIP and optionally replay its package checks."""
import argparse
import csv
import hashlib
import io
import os
from pathlib import Path, PurePosixPath
import re
import subprocess
import sys
import tempfile
import zipfile


ROOT = Path(__file__).resolve().parents[1]
PREFIX = "DOCS-WP01/"
EXPECTED = "e7ef771ac101587930a097cf5baf752186e53085d2f5e99b966c8171d20d5cb6"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def verify(archive, replay):
    sha = hashlib.sha256(archive.read_bytes()).hexdigest()
    require(sha == EXPECTED, f"Unexpected WP01 archive SHA-256: {sha}")
    print(f"ZIP SHA-256: {sha}", flush=True)
    with zipfile.ZipFile(archive) as zipped:
        require(zipped.testzip() is None, "Invalid ZIP CRC")
        archive_files = [entry.filename for entry in zipped.infolist() if not entry.is_dir()]
        require(len(archive_files) == len(set(archive_files)) == 70, "Unexpected archive member count")
        manifest_path = PREFIX + "SHA256SUMS.txt"
        manifest = zipped.read(manifest_path).decode("utf-8").splitlines()
        expected_files = {manifest_path}
        for line in manifest:
            expected_hash, name = line.split(maxsplit=1)
            normalized = name.removeprefix("./")
            safe = PurePosixPath(normalized)
            require(not safe.is_absolute() and ".." not in safe.parts and "\\" not in normalized, "Unsafe archive path")
            entry = PREFIX + normalized
            require(entry not in expected_files, "Duplicate manifest entry")
            expected_files.add(entry)
            require(hashlib.sha256(zipped.read(entry)).hexdigest() == expected_hash, f"Invalid file digest: {name}")
        require(set(archive_files) == expected_files and len(manifest) == 69, "Manifest does not cover archive")
        print("CRC and digest manifest verified: 70 files, 69 digests.", flush=True)

        expected_rows = {
            "inventory/content-inventory.csv": 74,
            "validation/rtm.csv": 32,
            "validation/acceptance.csv": 32,
            "validation/correction-register.csv": 12,
            "validation/search-cases.csv": 30,
        }
        for name, count in expected_rows.items():
            data = zipped.read(PREFIX + name).decode("utf-8-sig")
            require(len(list(csv.DictReader(io.StringIO(data)))) == count, f"Unexpected row count: {name}")
            print(f"{name}: {count}", flush=True)
        require(sum(entry.startswith(PREFIX + "adr/ADR-") for entry in archive_files) == 8, "Expected 8 ADRs")
        require(sum(entry.startswith(PREFIX + "templates/") and zipped.read(entry).startswith(b"---")
                    for entry in archive_files) == 15, "Expected 15 document templates")
        requirements = zipped.read(PREFIX + "REQUIREMENTS.md").decode("utf-8")
        require(len(re.findall(r"^\| DOCS-R\d{2} \|", requirements, flags=re.M)) == 32, "Expected 32 requirements")
        print("ADRs: 8. Document templates: 15. SRS requirements: 32.", flush=True)
        for name in sorted(archive_files):
            local = ROOT / name.removeprefix(PREFIX)
            if not local.is_file():
                print(f"Workspace baseline file absent: {local.relative_to(ROOT)}", flush=True)
            elif local.read_bytes() != zipped.read(name):
                print(f"Workspace differs from WP01: {local.relative_to(ROOT)}", flush=True)
        if replay:
            with tempfile.TemporaryDirectory(prefix="docs-wp01-") as temporary:
                folder = Path(temporary)
                for name in archive_files:
                    path = folder / name
                    path.parent.mkdir(parents=True, exist_ok=True)
                    path.write_bytes(zipped.read(name))
                env = {**os.environ, "PYTHONUTF8": "1"}
                subprocess.run([sys.executable, str(folder / PREFIX / "scripts/validate.py")], env=env, check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("--replay", action="store_true", help="Run the original extracted validator with installed PyYAML and jsonschema")
    arguments = parser.parse_args()
    verify(arguments.archive, arguments.replay)
