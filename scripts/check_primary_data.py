"""Schema check for scripts/global_success_{3,4,5}.py UNITS data.  Usage: python scripts/check_primary_data.py 3"""
import importlib
import re
import sys

SPEC_HINT = "see brief"


def check(grade: int) -> list[str]:
    mod = importlib.import_module(f"global_success_{grade}")
    units = mod.UNITS
    errs: list[str] = []
    if len(units) != 20:
        errs.append(f"expected 20 units, got {len(units)}")
    seen_slugs = set()
    for i, u in enumerate(units, 1):
        p = f"U{u.get('unit')}"
        if u.get("unit") != i:
            errs.append(f"{p}: unit number out of order (expected {i})")
        for k in ("slug", "title", "title_vi", "phonics", "vocab", "patterns", "dialogue", "reading", "writing", "fib_sentences"):
            if k not in u:
                errs.append(f"{p}: missing key {k}")
        if errs and any(e.startswith(p) and "missing key" in e for e in errs):
            continue
        if u["slug"] in seen_slugs or not re.fullmatch(r"[a-z0-9-]+", u["slug"]):
            errs.append(f"{p}: bad/duplicate slug {u['slug']!r}")
        seen_slugs.add(u["slug"])
        ph = u["phonics"]
        if not (ph.get("focus") and ph.get("tip") and len(ph.get("words", [])) >= 3):
            errs.append(f"{p}: phonics needs focus, tip, >=3 words")
        v = u["vocab"]
        if len(v) != 6 or any(len(x) != 5 or not all(isinstance(s, str) and s.strip() for s in x) for x in v):
            errs.append(f"{p}: vocab must be 6 tuples of 5 non-empty strings")
        else:
            terms = [x[0].lower() for x in v]
            if len(set(terms)) != 6:
                errs.append(f"{p}: duplicate vocab terms")
            if len({x[2] for x in v}) != 6:
                errs.append(f"{p}: duplicate vocab meanings")
            for x in v:
                if not x[1].startswith("/") and not x[1].endswith("/"):
                    errs.append(f"{p}: IPA for {x[0]!r} should be wrapped in /.../")
        pt = u["patterns"]
        if len(pt) != 2 or any(len(x) != 3 for x in pt):
            errs.append(f"{p}: patterns must be 2 tuples (pattern, vi, example)")
        d = u["dialogue"]
        if not (6 <= len(d) <= 8) or any(len(x) != 2 for x in d):
            errs.append(f"{p}: dialogue must be 6-8 (speaker, line) tuples")
        r = u["reading"]
        if not (r.get("title") and r.get("text") and len(r["text"].split()) >= 25):
            errs.append(f"{p}: reading needs title and text >= 25 words")
        qs = r.get("questions", [])
        if len(qs) != 3:
            errs.append(f"{p}: reading needs 3 questions")
        for q in qs:
            if len(q) != 4 or len(q[1]) != 4 or not isinstance(q[2], int) or not 0 <= q[2] < 4 or len(set(q[1])) != 4:
                errs.append(f"{p}: bad reading question {q[:1]}")
        w = u["writing"]
        if not (w.get("prompt") and w.get("model") and isinstance(w.get("min"), int) and isinstance(w.get("max"), int) and w["min"] < w["max"]):
            errs.append(f"{p}: writing needs prompt, model, min<max ints")
        else:
            n = len(re.findall(r"[A-Za-z']+", w["model"]))
            if n < w["min"] - 5 or n > w["max"] + 15:
                errs.append(f"{p}: writing model has {n} words, expected about {w['min']}-{w['max']}")
        f = u["fib_sentences"]
        if len(f) != 4 or any(len(x) != 2 or "{0}" not in x[0] for x in f):
            errs.append(f"{p}: fib_sentences must be 4 (sentence containing {{0}}, answer)")
    return errs


if __name__ == "__main__":
    g = int(sys.argv[1])
    e = check(g)
    if e:
        print(f"FAIL grade {g}: {len(e)} issue(s)")
        for x in e[:60]:
            print(" -", x)
        sys.exit(1)
    print(f"OK grade {g}: 20 units pass schema check")
