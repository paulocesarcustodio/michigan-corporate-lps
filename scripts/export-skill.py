"""Package the Michigan Corporate skill and its matching library for Claude."""

import argparse
import json
import tarfile
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo


def export(archive: Path, output: Path) -> None:
    root = Path(__file__).resolve().parents[1]
    name = "michigan-corporate-lps"
    skill = root / "skills" / name
    manifest = json.loads((root / "package.json").read_bytes())
    with tarfile.open(archive, "r:gz") as tar:
        packed = json.load(tar.extractfile("package/package.json"))
        if (packed["name"], packed["version"]) != (manifest["name"], manifest["version"]):
            raise ValueError("O pacote e a skill precisam ser da mesma versão.")
        files = [skill / "SKILL.md", *sorted((skill / "references").glob("*.md")),
                 *sorted((skill / "scripts").glob("*.cjs"))]
        entries = {}
        for source in files:
            path = source.relative_to(skill).as_posix()
            data = source.read_bytes()
            if tar.extractfile(f"package/skills/{name}/{path}").read() != data:
                raise ValueError(f"Gere o pacote novamente para incluir a revisão de {path}.")
            entries[path] = data
    entries[f"assets/{name}-{manifest['version']}.tgz"] = archive.read_bytes()
    output.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(output, "w") as bundle:
        for path, data in entries.items():
            entry = ZipInfo(f"{name}/{path}", date_time=(1980, 1, 1, 0, 0, 0))
            entry.external_attr = 0o100644 << 16
            bundle.writestr(entry, data, compress_type=ZIP_DEFLATED)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("archive", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    export(args.archive, args.output)
