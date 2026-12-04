"""Package the WP02 private source kit, verify members, and write a ZIP digest."""
import hashlib
from pathlib import Path
import re
import zipfile


ROOT = Path(__file__).resolve().parents[1]
DESTINATION = ROOT / "deliverables"
ARCHIVE_NAME = "DOCS-WP02-VitePress-Foundation-v1.0.zip"
ROOT_FILES = """
.gitattributes .gitignore .markdownlint-cli2.jsonc .node-version AGENTS.md ARCHITECTURE.md
CHANGELOG.md CONTEXT.md CONTRIBUTING.md PROJECT-STATUS.md README.md REQUIREMENTS.md SECURITY.md
SHA256SUMS.txt notion-handoff.md package.json playwright.config.ts pnpm-lock.yaml pnpm-workspace.yaml
tsconfig.json vercel.json
""".split()
GLOBS = [
    ".github/workflows/*.yml", "adr/*.md", "design/*", "diagrams/*", "evidence/*", "inventory/*.csv",
    "schema/*.yaml", "scripts/*.py", "scripts/*.ts", "standards/*.md", "templates/*.md",
    "validation/*", "docs/.vitepress/config.ts", "docs/.vitepress/theme/*",
    "content/README.md", "content/manifests/*.json", "guides/*.md",
    "governance/wp02/*.md", "governance/wp02/evidence/*.log", "tests/*/*.ts", "tests/*.ts",
]
SECRET = re.compile(rb"-----BEGIN (?:[A-Z]+ )*PRIVATE KEY-----|\b(?:gh[pousr]_[A-Za-z0-9_]{30,}|github_pat_[A-Za-z0-9_]{30,}|AKIA[0-9A-Z]{16})\b")


def payload():
    paths = {ROOT / name for name in ROOT_FILES}
    for pattern in GLOBS:
        paths.update(path for path in ROOT.glob(pattern) if path.is_file())
    result = {}
    for path in sorted(paths):
        relative = path.relative_to(ROOT).as_posix()
        if path.is_symlink() or any(parent.is_symlink() for parent in path.parents):
            raise ValueError(f"Symlinks are excluded from source delivery: {relative}")
        content = path.read_bytes()
        if SECRET.search(content):
            raise ValueError(f"Possible credential in source delivery: {relative}")
        result[relative] = content
    return result


def main():
    data = payload()
    manifest = "".join(f"{hashlib.sha256(content).hexdigest()}  {name}\n" for name, content in data.items())
    data["WP02-SHA256SUMS.txt"] = manifest.encode("utf-8")
    DESTINATION.mkdir(exist_ok=True)
    archive = DESTINATION / ARCHIVE_NAME
    with zipfile.ZipFile(archive, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=9) as zipped:
        for name, content in data.items():
            entry = zipfile.ZipInfo(name, date_time=(2026, 12, 4, 0, 0, 0))
            zipped.writestr(entry, content, compress_type=zipfile.ZIP_DEFLATED)
    with zipfile.ZipFile(archive) as zipped:
        if zipped.testzip() is not None or set(zipped.namelist()) != data.keys():
            raise ValueError("Source ZIP member or CRC verification failed")
        for name, content in data.items():
            if hashlib.sha256(zipped.read(name)).digest() != hashlib.sha256(content).digest():
                raise ValueError(f"Source ZIP digest verification failed: {name}")
    checksum = hashlib.sha256(archive.read_bytes()).hexdigest()
    (DESTINATION / (ARCHIVE_NAME + ".sha256")).write_text(f"{checksum}  {ARCHIVE_NAME}\n", encoding="ascii")
    (DESTINATION / "WP02-SHA256SUMS.txt").write_bytes(data["WP02-SHA256SUMS.txt"])
    print(f"Verified ZIP CRC and SHA-256 for {len(data)} source files")
    print(f"{checksum}  {archive}")


if __name__ == "__main__":
    main()
