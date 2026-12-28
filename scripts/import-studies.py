"""Import only the four allowlisted manuscripts. Run with Python 3.12 and pypdf."""
from __future__ import annotations

import hashlib
import io
import json
from pathlib import Path
import re
import struct
import sys
import unicodedata
from xml.etree import ElementTree as ET
from zipfile import ZipFile

from pypdf import PdfReader

STUDIES = {
    "01_Productivity_Learning_Paradox": "productivity-learning",
    "02_Humanoid_Perception": "humanoid-perception",
    "03_Quick_Commerce_and_Neighbourhood_Retail": "quick-commerce",
    "04_FruitLocal_Project": "fruitlocal",
}
ROOT = Path(__file__).resolve().parent.parent
WEB = ROOT / "public" / "studies"
FIGURES = WEB / "figures"
CONTENT = ROOT / "data" / "readers"


def value(element, name="val"):
    if element is not None:
        return next((v for k, v in element.attrib.items() if k.endswith("}" + name)), "" )
    return ""


def tag(element):
    return element.tag.split("}")[-1]


def plain(node):
    return "".join(n.text or "" for n in node.findall(".//{*}t"))


def normalized(text):
    text = unicodedata.normalize("NFKC", text)
    return re.sub(r"[\s\u00ad\uf0b7]+", "", text)


def import_manuscript(bundle, stem, slug, digests):
    def checked(name):
        data = bundle.read(name)
        if hashlib.sha256(data).hexdigest() != digests[name]:
            raise ValueError(f"Checksum mismatch for {name}")
        return data

    source = ZipFile(io.BytesIO(checked("Editable/" + stem + ".docx")))
    folder = "Portfolio/" if slug == "fruitlocal" else "Studies/"
    pdf = checked(folder + stem + ".pdf")
    if pdf != (WEB / (stem + ".pdf")).read_bytes():
        raise ValueError("Public PDF differs from original")
    body = ET.fromstring(source.read("word/document.xml")).find("{*}body")
    rels = {r.get("Id"): r.get("Target") for r in
            ET.fromstring(source.read("word/_rels/document.xml.rels"))}
    pages = [[]]
    images = {}
    links = []
    for element in body:
        if tag(element) == "sectPr":
            continue
        if tag(element) == "tbl":
            rows = [[plain(cell) for cell in row.findall("{*}tc")]
                    for row in element.findall("{*}tr")]
            pages[-1].append({"kind":"table", "rows":rows})
            continue
        if tag(element) != "p":
            raise ValueError(tag(element))
        if any(value(br, "type") == "page" for br in element.findall(".//{*}br")):
            if plain(element):
                raise ValueError("Unexpected text on page break")
            pages.append([])
            continue
        for pic in element.findall(".//{*}blip"):
            target = rels[value(pic, "embed")]
            if not re.fullmatch(r"media/image\d+\.png", target):
                raise ValueError(target)
            raw = source.read("word/" + target)
            width, height = struct.unpack(">II", raw[16:24])
            filename = f"{slug}-{len(images)+1}.png"
            images[filename] = raw
            pages[-1].append({"kind":"figure", "file":filename, "width":width, "height":height})
        text = plain(element)
        if not text.strip():
            continue
        runs = []
        for r in element:
            part = plain(r)
            if not part:
                continue
            if tag(r) == "hyperlink":
                url = rels[value(r,"id")]
                if not url.startswith("https://"):
                    raise ValueError(url)
                links.append(url)
                runs.append({"text":part,"href":url})
            elif runs and "href" not in runs[-1]:
                runs[-1]["text"] += part
            else:
                runs.append({"text":part})
        assert "".join(r["text"] for r in runs) == text
        style = value(element.find("{*}pPr/{*}pStyle"))
        kind = {"Heading1":"heading","Heading2":"sub","ListBullet":"bullet","Title":"title"}.get(style,"p")
        if slug == "humanoid-perception":
            kind = {"64":"title","44":"heading","23":"sub","17":"label"}.get(value(element.find(".//{*}sz")), "p")
            if kind == "sub" and value(element.find(".//{*}color")) != "147A79":
                kind = "p"
        if slug == "fruitlocal" and not pages[-1]:
            kind = "title"
        if text.startswith(("MRITYUNJAY SAHOO","Mrityunjay Sahoo  |")):
            kind = "label"
        if pages[-1] and pages[-1][-1]["kind"] == "figure" and "caption" not in pages[-1][-1]:
            pages[-1][-1]["caption"] = runs
        else:
            pages[-1].append({"kind":kind,"runs":runs})
    frozen = PdfReader(io.BytesIO(pdf))
    if len(frozen.pages) != len(pages):
        raise ValueError(f"Page counts: {len(frozen.pages)} vs {len(pages)}")
    discrepancies = 0
    for number, (page, blocks) in enumerate(zip(frozen.pages,pages),1):
        expected = normalized("".join(page.extract_text().splitlines()[2:]))
        parts = []
        for block in blocks:
            if block["kind"] == "table":
                parts.extend(cell for row in block["rows"] for cell in row)
            else:
                parts.extend(run["text"] for run in block.get("caption",block.get("runs",[])))
        actual = normalized("".join(parts))
        if actual != expected:
            import difflib
            diffs = [(expected[a:b][:42], actual[c:d][:42]) for op,a,b,c,d in
                     difflib.SequenceMatcher(None,expected,actual,autojunk=False).get_opcodes() if op!="equal"]
            print(number,diffs[:6])
            discrepancies += 1
    print(slug,len(pages),"pages",len(images),"figures",len(links),"links",discrepancies,"pages to review")
    if discrepancies:
        return False
    for filename,data in images.items():
        (FIGURES / filename).write_bytes(data)
    (CONTENT / (slug + ".json")).write_text(json.dumps(pages,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
    return True


if __name__ == "__main__":
    FIGURES.mkdir(exist_ok=True)
    CONTENT.mkdir(exist_ok=True)
    with ZipFile(sys.argv[1]) as archive:
        hashes = {line[66:]:line[:64] for line in archive.read("SHA256SUMS.txt").decode().splitlines() if line}
        if not all([import_manuscript(archive,stem,slug,hashes) for stem,slug in STUDIES.items()]):
            sys.exit("Resolve PDF differences before export.")
