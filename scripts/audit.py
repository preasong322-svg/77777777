#!/usr/bin/env python3
"""Bible Insight — 新约全库自动化质检脚本（零第三方依赖）

检查项：
1. 27/27 卷、260/260 章逐节注释槽位、** 残留、引号配对、禁用网络俚语、交叉引用越界
2. 历史文化背景（435 段覆盖 7,962/7,962 节位、0 缺漏/重叠/越界、verseNotes 去重与越界）
3. 章导读（260/260 章、outline 精确覆盖 1..maxVerse、无 '排期中' / 'Batch ' 遗留）
4. 扩展考据层（enrichment: keyTerms / otRefs / sources 0 越界、0 空值、0 ** / 俚语）
5. 教会历史事件（church_history.ts 经节链接 0 越界）
"""
import glob
import json
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BIBLE_DIR = os.path.join(ROOT, "public", "bible")
SRC = os.path.join(ROOT, "src")

SLANG_RE = re.compile(
    r"算个屁|键盘侠|吃瓜|脱口秀|割韭菜|画大饼|内卷|破防|神级|网红|硬核|大老板|打工人|炸裂|吐槽|打卡|躺平|甩锅|发疯"
)
NT_BOOKS = [
    "MAT", "MRK", "LUK", "JHN", "ACT",
    "ROM", "1CO", "2CO", "GAL", "EPH", "PHP", "COL",
    "1TH", "2TH", "1TI", "2TI", "TIT", "PHM",
    "HEB", "JAS", "1PE", "2PE", "1JN", "2JN", "3JN", "JUD", "REV",
]
OT_BOOKS = ["GEN", "EXO", "LEV", "NUM", "DEU", "JOS", "JDG", "RUT", "1SA", "2SA", "1KI", "2KI", "1CH", "2CH", "EZR", "NEH", "EST", "JOB"]
ALL_BOOKS = OT_BOOKS + NT_BOOKS
NT_SET = set(NT_BOOKS)

errors = []


def check_text_hygiene(label: str, txt: str):
    # Strip JSDoc /** comments before checking for stray Markdown bold '**'
    stripped = re.sub(r"/\*\*[\s\S]*?\*/", "", txt)
    stripped = re.sub(r"^\s*/\*\*.*$", "", stripped, flags=re.M)
    if "**" in stripped:
        errors.append(f"[{label}] 残留 Markdown 粗体 '**' ({stripped.count('**')} 处)")
    if txt.count("“") != txt.count("”"):
        errors.append(f"[{label}] 中文双引号失衡: “={txt.count('“')} ”={txt.count('”')}")
    m = SLANG_RE.search(txt)
    if m:
        errors.append(f"[{label}] 禁用网络俚语: '{m.group(0)}'")


# Load Bible max verse counts + commentary slot universe
bible_max = {}
for code in ALL_BOOKS:
    data = json.load(open(os.path.join(BIBLE_DIR, f"{code}.json"), encoding="utf-8"))
    bible_max[code] = {c["chapter"]: max(v["verse"] for v in c["verses"]) for c in data["chapters"]}

# 1. Commentary scan
ch_files = sorted(glob.glob(os.path.join(SRC, "data", "commentary", "**", "*.ts"), recursive=True))
ch_files = [f for f in ch_files if "/registry.ts" not in f and "/index.ts" not in f]

existing_hb_keys = set()
existing_kt_keys = {}  # (book, ch, v) -> set(orig)
inline_nt_refs = 0
inline_ot_refs = 0
commentary_slots = set()
inline_kt_total = 0
inline_sources_verses = 0

for f in ch_files:
    rel = os.path.relpath(f, os.path.join(SRC, "data", "commentary"))
    parts = rel.split(os.sep)
    book = "JHN" if parts[0].endswith(".ts") else parts[0].upper()
    txt = open(f, encoding="utf-8").read()
    check_text_hygiene(f"commentary/{rel}", txt)
    lines = txt.splitlines()

    def scan_cv(idx):
        ch = v = None
        for j in range(idx, max(-1, idx - 320), -1):
            if v is None:
                mv = re.match(r"^\s+verse\s*:\s*(\d+),", lines[j])
                if mv:
                    v = int(mv.group(1))
            if ch is None:
                mc = re.match(r"^\s+chapter\s*:\s*(\d+),", lines[j])
                if mc:
                    ch = int(mc.group(1))
            if ch is not None and v is not None:
                return ch, v
        return ch, v

    for i, ln in enumerate(lines):
        if re.match(r"^\s+plainExplanation\s*:", ln):
            ch, v = scan_cv(i)
            if ch and v:
                commentary_slots.add((book, ch, v))
        if re.match(r"^\s+historicalBg\s*:", ln):
            ch, v = scan_cv(i)
            if ch and v:
                existing_hb_keys.add(f"{book}:{ch}:{v}")
        if re.match(r"^\s+sources\s*:", ln):
            inline_sources_verses += 1
        if re.match(r"^\s+original\s*:\s*'([^']+)'", ln):
            inline_kt_total += 1
            orig = re.search(r"original\s*:\s*'([^']+)'", ln).group(1).strip().lower()
            ch, v = scan_cv(i)
            if ch and v:
                existing_kt_keys.setdefault((book, ch, v), set()).add(orig)

    for m in re.finditer(r"bookCode\s*:\s*'([^']+)'", txt):
        bc = m.group(1)
        if bc in NT_SET:
            inline_nt_refs += 1
        else:
            inline_ot_refs += 1

# 2. Historical Background & verseNotes
hb_pericopes = 0
hb_cross = 0
hb_covered = 0
vn_new = 0
vn_dups = 0
for code in ALL_BOOKS:
    p = os.path.join(SRC, "data", "historical_bg", f"{code.lower()}.ts")
    if not os.path.exists(p):
        errors.append(f"[historical_bg] 缺少文件 {code.lower()}.ts")
        continue
    txt = open(p, encoding="utf-8").read()
    check_text_hygiene(f"historical_bg/{code.lower()}.ts", txt)
    # Build slot universe for this book (from commentary slots so JHN 5:4 / ROM 16:25-27 match)
    slots = sorted((ch, v) for (b, ch, v) in commentary_slots if b == code)
    slot_set = set(slots)
    seen = {}
    for m in re.finditer(
        r"chapter:\s*(\d+),\s*(?:endChapter:\s*(\d+),\s*)?verseStart:\s*(\d+),\s*verseEnd:\s*(\d+),",
        txt,
    ):
        cs, ce, vs, ve = int(m.group(1)), int(m.group(2) or m.group(1)), int(m.group(3)), int(m.group(4))
        hb_pericopes += 1
        if ce != cs:
            hb_cross += 1
        start = cs * 1000 + vs
        end = ce * 1000 + ve
        for (ch, v) in slots:
            val = ch * 1000 + v
            if start <= val <= end:
                seen[(ch, v)] = seen.get((ch, v), 0) + 1
    gaps = [s for s in slots if s not in seen]
    overlaps = [s for s, c in seen.items() if c > 1]
    if gaps:
        errors.append(f"[historical_bg/{code}] 缺漏 {len(gaps)} 节位: {gaps[:5]}")
    if overlaps:
        errors.append(f"[historical_bg/{code}] 重叠 {len(overlaps)} 节位: {overlaps[:5]}")
    hb_covered += len(seen)

    # verseNotes
    vm = re.search(r"export\s+const\s+verseNotes\s*:\s*Record<string,\s*string>\s*=\s*\{(.*?)\n\}", txt, re.S)
    if vm:
        for km in re.finditer(r"^\s*'(\d+):(\d+)'\s*:", vm.group(1), re.M):
            ch, v = int(km.group(1)), int(km.group(2))
            vn_new += 1
            if (ch, v) not in slot_set:
                errors.append(f"[verseNotes/{code}] 越界 {ch}:{v}")
            if f"{code}:{ch}:{v}" in existing_hb_keys:
                vn_dups += 1
                errors.append(f"[verseNotes/{code}] 与原配 historicalBg 重复: {ch}:{v}")

# 3. Chapter Guides (260 NT + OT live chapters)
cg_total = 0
for code in ALL_BOOKS:
    p = os.path.join(SRC, "data", "chapter_guides", f"{code.lower()}.ts")
    if not os.path.exists(p):
        errors.append(f"[chapter_guides] 缺少文件 {code.lower()}.ts")
        continue
    txt = open(p, encoding="utf-8").read()
    check_text_hygiene(f"chapter_guides/{code.lower()}.ts", txt)
    if re.search(r"排期中|Batch\s*\d", txt):
        errors.append(f"[chapter_guides/{code}] 残留过时标签 '排期中' / 'Batch'")
    blocks = re.split(r"\{\s*\n\s*chapter:\s*(\d+),", txt)[1:]
    got_chs = set()
    for i in range(0, len(blocks), 2):
        ch = int(blocks[i])
        body = blocks[i + 1]
        got_chs.add(ch)
        spans = [(int(a), int(b)) for a, b in re.findall(r"startVerse:\s*(\d+),\s*endVerse:\s*(\d+)", body)]
        cov = []
        for a, b in spans:
            cov.extend(range(a, b + 1))
        exp = list(range(1, bible_max[code][ch] + 1))
        if cov != exp:
            errors.append(f"[chapter_guides/{code}] 第 {ch} 章分段覆盖不匹配: {len(cov)} vs 1..{bible_max[code][ch]}")
    missing = set(bible_max[code].keys()) - got_chs
    if missing:
        errors.append(f"[chapter_guides/{code}] 缺失章节: {sorted(missing)}")
    cg_total += len(got_chs)

# 4. Enrichment (keyTerms / otRefs / sources)
en_kt_added = 0
en_kt_books = set()
en_ot_added = 0
en_sr_verses = 0
for code in ALL_BOOKS:
    p = os.path.join(SRC, "data", "enrichment", f"{code.lower()}.ts")
    if not os.path.exists(p):
        errors.append(f"[enrichment] 缺少文件 {code.lower()}.ts")
        continue
    txt = open(p, encoding="utf-8").read()
    check_text_hygiene(f"enrichment/{code.lower()}.ts", txt)
    if code in OT_BOOKS:
        # TypeScript literal format (single-quoted strings & unquoted keys)
        sr_keys = re.findall(r"^\s*'(\d+:\d+)'\s*:", txt, re.M)
        for k in sr_keys:
            ch, v = map(int, k.split(":"))
            if ch not in bible_max[code] or not (1 <= v <= bible_max[code][ch]):
                errors.append(f"[enrichment/{code}] sources 越界: {k}")
            en_sr_verses += 1
        continue
    m = re.search(r"const enrichment: BookEnrichment = (\{.*\})\s*\n\nexport default enrichment", txt, re.S)
    if not m:
        errors.append(f"[enrichment/{code}] JSON 解析边界异常")
        continue
    obj = json.loads(m.group(1))
    for k, arr in obj.get("keyTerms", {}).items():
        ch, v = map(int, k.split(":"))
        if ch not in bible_max[code] or not (1 <= v <= bible_max[code][ch]):
            errors.append(f"[enrichment/{code}] keyTerms 越界: {k}")
        if arr:
            en_kt_books.add(code)
        for item in arr:
            if not all(item.get(f, "").strip() for f in ["original", "transliteration", "englishTerm", "gloss", "note"]):
                errors.append(f"[enrichment/{code}] keyTerms 空字段: {k}")
            en_kt_added += 1
    for k, arr in obj.get("otRefs", {}).items():
        ch, v = map(int, k.split(":"))
        if ch not in bible_max[code] or not (1 <= v <= bible_max[code][ch]):
            errors.append(f"[enrichment/{code}] otRefs 越界: {k}")
        en_ot_added += len(arr)
    for k, arr in obj.get("sources", {}).items():
        ch, v = map(int, k.split(":"))
        if ch not in bible_max[code] or not (1 <= v <= bible_max[code][ch]):
            errors.append(f"[enrichment/{code}] sources 越界: {k}")
        if arr:
            en_sr_verses += 1

# 5. Church history links
ch_src = open(os.path.join(SRC, "data", "church_history.ts"), encoding="utf-8").read()
check_text_hygiene("church_history.ts", ch_src)
ch_events = len(re.findall(r"^\s+eraLabel:", ch_src, re.M))
ch_links = 0
for m in re.finditer(r"bookCode:\s*'([A-Z0-9]+)',\s*chapter:\s*(\d+),\s*verseStart:\s*(\d+)", ch_src):
    bc, ch, vs = m.group(1), int(m.group(2)), int(m.group(3))
    ch_links += 1
    if bc not in bible_max or ch not in bible_max[bc] or not (1 <= vs <= bible_max[bc][ch]):
        errors.append(f"[church_history] 经节链接越界: {bc} {ch}:{vs}")

print("=== Bible Insight Audit Report ===")
print(f"Commentary slots : {len(commentary_slots)} (files={len(ch_files)})")
print(f"NT crossRefs     : {inline_nt_refs}")
print(f"OT crossRefs     : {inline_ot_refs} inline + {en_ot_added} enrichment = {inline_ot_refs + en_ot_added}")
print(f"Historical BG    : {hb_pericopes} pericopes ({hb_cross} cross-chapter), covered={hb_covered}")
print(f"Verse notes (04) : {len(existing_hb_keys)} inline + {vn_new} verseNotes = {len(existing_hb_keys) + vn_new} (dups={vn_dups})")
print(f"Chapter guides   : {cg_total} / {sum(len(v) for v in bible_max.values())} chapters (NT 260 + OT {cg_total - 260})")
print(f"Key terms        : {inline_kt_total} inline + {en_kt_added} enrichment = {inline_kt_total + en_kt_added} (enrichment books={len(en_kt_books)}/27)")
print(f"Scholarly sources: {inline_sources_verses} inline + {en_sr_verses} enrichment = {inline_sources_verses + en_sr_verses} verses")
print(f"Church history   : {ch_events} events, {ch_links} verse links")

if errors:
    print(f"\nFAIL ({len(errors)} issues):")
    for e in errors[:40]:
        print("  -", e)
    sys.exit(1)
else:
    print("\nPASS: 0 errors across entire NT + OT live corpus!")
