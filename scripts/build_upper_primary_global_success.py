"""Build original supplementary lessons for Primary Grades 3-5 (Global Success).

Generates src/content/anh{3,4,5}/: 20 Units x 5 sub-lessons + 4 Reviews per grade.
Data: scripts/global_success_{3,4,5}.py (validate with scripts/check_primary_data.py).
"""
import re
import sys
from html import escape
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from build_primary_global_success import (  # noqa: E402
    CONTENT,
    make_options_with_answer,
    make_vocab_table,
    mcq,
    pick_distractors,
    save_json,
)
import global_success_3 as g3  # noqa: E402
import global_success_4 as g4  # noqa: E402
import global_success_5 as g5  # noqa: E402

META = {
    3: {"subject": "Tiếng Anh 3", "subject_id": 49, "chapter_id": "A3", "units": g3.UNITS},
    4: {"subject": "Tiếng Anh 4", "subject_id": 50, "chapter_id": "A4", "units": g4.UNITS},
    5: {"subject": "Tiếng Anh 5", "subject_id": 51, "chapter_id": "A5", "units": g5.UNITS},
}


def source_section(grade: int, u: dict) -> dict:
    return {
        "heading": "Nguồn và cách sử dụng",
        "content": (
            f"<p>Bài học bổ trợ tự biên soạn bám sát chủ đề của <strong>Global Success {grade}, Unit {u['unit']}</strong> "
            f"({escape(u['title'])}). Hội thoại, bài đọc, bài tập và bài mẫu được biên soạn độc lập, không phải bản chép nguyên văn hay đáp án chính thức của SGK.</p>"
            "<p>Gợi ý: bấm loa 🔊 để nghe và đọc theo, lưu từ khó vào Sổ từ SRS bằng nút ★ rồi ôn lại mỗi ngày.</p>"
            "<p><a href=\"https://gs.hoclieu.vn/\">Học liệu Global Success của nhà xuất bản</a>.</p>"
        ),
    }


def blank(sentence: str, term: str) -> str | None:
    out, n = re.subn(re.escape(term), "______", sentence, count=1, flags=re.I)
    return out if n else None


def pools(units):
    return {
        "meanings": [v[2] for x in units for v in x["vocab"]],
        "terms": [v[0] for x in units for v in x["vocab"]],
        "examples": [p[2] for x in units for p in x["patterns"]],
        "vis": [p[1] for x in units for p in x["patterns"]],
        "dlines": [d[1] for x in units for d in x["dialogue"]],
    }


def vocab_mcq(pid, grade, n, idx, v, units_pool, seed, reverse):
    term, _, meaning, _, _ = v
    if reverse:
        o, c = make_options_with_answer(term, pick_distractors(units_pool["terms"], term, seed), seed + 1)
        return mcq(pid, f"Từ tiếng Anh nào có nghĩa là “{meaning}”?", o, c, f"“{meaning}” là “{term}”.")
    o, c = make_options_with_answer(meaning, pick_distractors(units_pool["meanings"], meaning, seed), seed + 1)
    return mcq(pid, f"Từ “{term}” có nghĩa là gì?", o, c, f"{term}: {meaning}.")


def build_p1(grade, u, units, P):
    n = u["unit"]
    vocab = u["vocab"]
    ph = u["phonics"]
    badges = " ".join(
        f"<span class='inline-block px-3 py-1 rounded-full bg-white dark:bg-gray-800 border border-sky-200 dark:border-sky-700 font-bold text-sky-700 dark:text-sky-300 text-sm'>{escape(w)}</span>"
        for w in ph["words"]
    )
    sections = [
        {
            "heading": f"1. Phonics / Ngữ âm: {ph['focus']}",
            "content": (
                "<div class='bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-5 rounded-xl space-y-3'>"
                f"<p class='text-sm text-gray-700 dark:text-gray-300'>{escape(ph['tip'])}</p>"
                f"<div class='flex flex-wrap gap-2'>{badges}</div></div>"
            ),
        },
        {"heading": f"2. Từ vựng: {u['title']} ({u['title_vi']})", "content": make_vocab_table(vocab)},
        source_section(grade, u),
    ]
    practice = [
        {
            "id": f"anh{grade}-u{n}-p1-fc{i}",
            "type": "flashcard",
            "term": t, "ipa": ipa, "meaning": m, "example": ex, "example_vi": vi,
        }
        for i, (t, ipa, m, ex, vi) in enumerate(vocab, 1)
    ]
    for i in range(3):
        t, _, m, _, _ = vocab[i]
        o, c = make_options_with_answer(m, pick_distractors(P["meanings"], m, n * 3 + i), n + i)
        practice.append({
            "id": f"anh{grade}-u{n}-p1-au{i + 1}", "type": "audio",
            "question": "Nghe từ tiếng Anh và chọn nghĩa đúng:", "term": t,
            "options": o, "correct": c, "explanation": f"“{t}” nghĩa là {m}.",
        })
    exercises = [
        vocab_mcq(f"anh{grade}-u{n}-p1-ex{i}", grade, n, i, v, P, n * 5 + i, i % 2 == 0)
        for i, v in enumerate(vocab, 1)
    ]
    exercises.append({
        "id": f"anh{grade}-u{n}-p1-ex7", "type": "matching",
        "question": "Nối từ tiếng Anh với nghĩa tiếng Việt:",
        "pairs": [{"left": v[0], "right": v[2]} for v in vocab[:5]],
        "explanation": "Đọc to từng từ sau khi ghép xong để nhớ lâu hơn.",
    })
    ph_words = ph["words"]
    po, pc = make_options_with_answer(
        ph_words[0], pick_distractors([t for t in P["terms"] if t not in ph_words], ph_words[0], n * 7), n)
    exercises.append(mcq(
        f"anh{grade}-u{n}-p1-ex8",
        f"Từ nào luyện cùng âm/trọng tâm “{ph['focus']}” của Unit {n}?",
        po, pc, f"“{ph_words[0]}” thuộc nhóm luyện âm {ph['focus']}."))
    return {
        "id": f"anh{grade}-unit-{n}-p1",
        "name": f"Part 1: Vocabulary & Phonics — {u['title']}",
        "content": {
            "theory": {"title": f"Từ vựng & Ngữ âm — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Flashcard & Nghe chọn nghĩa",
            "exercises_heading": "Bài tập Từ vựng & Ngữ âm",
            "practice": practice, "exercises": exercises,
        },
    }


def build_p2(grade, u, units, P):
    n = u["unit"]
    vocab = u["vocab"]
    pats = u["patterns"]
    cards = "".join(
        "<div class='p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700'>"
        f"<p class='font-bold text-emerald-900 dark:text-emerald-200'>Lesson {i}: {escape(p)}</p>"
        f"<p class='text-xs text-gray-600 dark:text-gray-400 mt-1'>{escape(vi)}</p>"
        f"<p class='text-sm font-medium text-gray-800 dark:text-gray-200 mt-2'>Ví dụ: <em>{escape(ex)}</em></p></div>"
        for i, (p, vi, ex) in enumerate(pats, 1)
    )
    examples = "".join(f"<li>{escape(v[3])} <span class='text-xs text-gray-500'>({escape(v[4])})</span></li>" for v in vocab)
    sections = [
        {"heading": f"1. Mẫu câu & Ngữ pháp trọng tâm — Unit {n}", "content": f"<div class='grid grid-cols-1 md:grid-cols-2 gap-4'>{cards}</div>"},
        {"heading": "2. Câu ví dụ theo từ vựng", "content": f"<ul class='list-disc pl-6 space-y-2'>{examples}</ul>"},
        source_section(grade, u),
    ]
    practice = [
        {
            "id": f"anh{grade}-u{n}-p2-m1", "type": "matching",
            "question": "Ghép câu tiếng Anh với tình huống sử dụng:",
            "pairs": [{"left": p[2], "right": p[1]} for p in pats],
            "explanation": "Mỗi mẫu câu dùng trong một tình huống giao tiếp riêng.",
        },
        {
            "id": f"anh{grade}-u{n}-p2-fib1", "type": "fib", "mode": "easy",
            "question_text": "Chọn từ điền vào chỗ trống:",
            "sentences": [s for s, _ in u["fib_sentences"]],
            "blanks": [a for _, a in u["fib_sentences"]],
            "explanation": "Đáp án: " + ", ".join(a for _, a in u["fib_sentences"]) + ".",
        },
    ]
    exercises = []
    for i, v in enumerate(vocab, 1):
        b = blank(v[3], v[0])
        if b is None:
            exercises.append(vocab_mcq(f"anh{grade}-u{n}-p2-ex{i}", grade, n, i, v, P, n * 9 + i, False))
            continue
        o, c = make_options_with_answer(v[0], pick_distractors(P["terms"], v[0], n * 11 + i), n + i)
        exercises.append(mcq(
            f"anh{grade}-u{n}-p2-ex{i}", f"Chọn từ đúng điền vào chỗ trống: “{b}” ({v[4]})",
            o, c, f"Câu hoàn chỉnh: {v[3]}"))
    for j, (p, vi, ex) in enumerate(pats, 1):
        o, c = make_options_with_answer(vi, pick_distractors(P["vis"], vi, n * 13 + j), n + j)
        exercises.append(mcq(f"anh{grade}-u{n}-p2-ex{6 + j}", f"Câu “{ex}” dùng khi nào?", o, c, f"“{p}”: {vi}"))
    s, a = u["fib_sentences"][0]
    exercises.append({
        "id": f"anh{grade}-u{n}-p2-ex9", "type": "sa",
        "question_text": f"Điền một từ còn thiếu: “{s.replace('{0}', '______')}”",
        "correct": a, "explanation": f"Đáp án đúng là “{a}”.",
    })
    return {
        "id": f"anh{grade}-unit-{n}-p2",
        "name": f"Part 2: Grammar & Sentence Patterns — {u['title']}",
        "content": {
            "theory": {"title": f"Mẫu câu & Ngữ pháp — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Ghép câu & Điền từ",
            "exercises_heading": "Bài tập Mẫu câu & Ngữ pháp",
            "practice": practice, "exercises": exercises,
        },
    }


def build_p3(grade, u, units, P):
    n = u["unit"]
    dlg = u["dialogue"]
    dlg_html = "".join(
        f"<p><strong class='text-sky-700 dark:text-sky-300'>{escape(s)}:</strong> {escape(l)}</p>" for s, l in dlg)
    model = [p[2] for p in u["patterns"]] + [v[3] for v in u["vocab"][:3]]
    sections = [
        {"heading": f"1. Dialogue — Hội thoại Unit {n}", "content": f"<div class='bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 space-y-2'>{dlg_html}</div>"},
        {"heading": "2. Model Sentences — Câu mẫu luyện nói", "content": "<ul class='list-disc pl-6 space-y-2 font-medium'>" + "".join(f"<li>{escape(m)}</li>" for m in model) + "</ul>"},
        source_section(grade, u),
    ]
    text = "\n".join(f"{s}: {l}" for s, l in dlg)
    practice = [{"id": f"anh{grade}-u{n}-p3-read1", "type": "reading", "title": f"Dialogue — {u['title']}", "text": text}]
    own = [l for _, l in dlg]
    for i in (1, 3, 5):
        line = own[i % len(own)]
        o, c = make_options_with_answer(line, pick_distractors(P["dlines"], line, n * 17 + i), n + i)
        practice.append({
            "id": f"anh{grade}-u{n}-p3-au{i}", "type": "audio",
            "question": "Nghe và chọn câu em nghe được:", "term": line,
            "options": o, "correct": c, "explanation": f"Câu vừa nghe: “{line}”.",
        })
    exercises = []
    for i in range(3):
        line = own[(i * 2 + 1) % len(own)]
        o, c = make_options_with_answer(line, pick_distractors(P["dlines"], line, n * 19 + i), n + i + 1)
        exercises.append(mcq(
            f"anh{grade}-u{n}-p3-ex{i + 1}", "Câu nào có trong hội thoại của Unit này?", o, c,
            f"Câu “{line}” xuất hiện trong hội thoại."))
    others = pick_distractors(P["dlines"], own[0], n * 23, 3)
    exercises.append({
        "id": f"anh{grade}-u{n}-p3-ex4", "type": "msq",
        "question_text": "Chọn Đúng/Sai: câu nào có trong hội thoại của Unit này?",
        "options": [own[0], others[0], own[2], others[1]], "correct": [0, 2],
        "explanation": f"Đúng: “{own[0]}”, “{own[2]}”. Hai câu còn lại thuộc Unit khác.",
    })
    t, _, m, _, _ = u["vocab"][0]
    exercises.append({
        "id": f"anh{grade}-u{n}-p3-ex5", "type": "sa",
        "question_text": f"Viết từ tiếng Anh có nghĩa là “{m}” (chữ cái đầu: {t[0]}...):",
        "correct": t, "explanation": f"Đáp án: “{t}”.",
    })
    return {
        "id": f"anh{grade}-unit-{n}-p3",
        "name": f"Part 3: Listening & Speaking — {u['title']}",
        "content": {
            "theory": {"title": f"Nghe & Nói — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Nghe hội thoại & Chọn câu",
            "exercises_heading": "Bài tập Nghe & Nói",
            "practice": practice, "exercises": exercises,
        },
    }


def build_p4(grade, u, units, P):
    n = u["unit"]
    r, w = u["reading"], u["writing"]
    sections = [
        {"heading": f"1. Reading — {r['title']}", "content": f"<div class='bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-5 rounded-xl whitespace-pre-line leading-relaxed'>{escape(r['text'])}</div>"},
        {"heading": "2. Đề bài (Task) — Luyện viết", "content": f"<p>{escape(w['prompt'])}</p><p class='mt-2 font-semibold'>Độ dài gợi ý: {w['min']}–{w['max']} words.</p>"},
        {"heading": "3. Bài mẫu tham khảo (Model answer)", "content": f"<p class='italic'>{escape(w['model'])}</p>"},
        source_section(grade, u),
    ]
    subq = [
        {"question": q[0], "options": q[1], "correct": q[2], "explanation": q[3]} for q in r["questions"]
    ]
    exercises = [
        {
            "id": f"anh{grade}-u{n}-p4-ex1", "type": "reading",
            "question": "Read the text and answer the questions.",
            "passage": r["text"], "questions": subq,
        },
        {
            "id": f"anh{grade}-u{n}-p4-ex2", "type": "essay",
            "question": f"{w['prompt']} ({w['min']}–{w['max']} words)",
            "answer_guide": f"Bài mẫu: {w['model']}",
            "explanation": "Tự đánh giá: đúng chủ đề, câu đủ chủ ngữ – động từ, dùng từ vựng của Unit, viết hoa đầu câu và có dấu chấm.",
        },
    ]
    return {
        "id": f"anh{grade}-unit-{n}-p4",
        "name": f"Part 4: Reading & Writing — {u['title']}",
        "content": {
            "theory": {"title": f"Đọc & Viết — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Đọc bài và nghe đọc mẫu",
            "exercises_heading": "Bài tập Đọc hiểu & Viết",
            "practice": [{"id": f"anh{grade}-u{n}-p4-read1", "type": "reading", "title": r["title"], "text": r["text"]}],
            "exercises": exercises,
        },
    }


def build_p5(grade, u, units, P):
    n = u["unit"]
    vocab = u["vocab"]
    summary = "".join(f"<li><strong>{escape(v[0])}</strong> {escape(v[1])} — {escape(v[2])}</li>" for v in vocab)
    pats = "".join(f"<li><strong>{escape(p[0])}</strong> → <em>{escape(p[2])}</em> ({escape(p[1])})</li>" for p in u["patterns"])
    sections = [
        {"heading": f"1. Tóm tắt Unit {n}: {u['title']}", "content": f"<p class='font-bold'>Từ vựng:</p><ul class='list-disc pl-6 space-y-1'>{summary}</ul><p class='font-bold mt-3'>Mẫu câu:</p><ul class='list-disc pl-6 space-y-1'>{pats}</ul>"},
        {"heading": "2. Cách tự ôn tập hiệu quả", "content": "<ol class='list-decimal pl-6 space-y-2'><li>Đọc to từ vựng và mẫu câu 2 lần, che nghĩa tiếng Việt để tự kiểm tra.</li><li>Lưu 3 từ khó vào Sổ từ SRS bằng nút ★ và ôn lại ngày hôm sau.</li><li>Nói 2–3 câu về chủ đề Unit với người thân.</li></ol>"},
        source_section(grade, u),
    ]
    fs = [s for s, _ in u["fib_sentences"]]
    fb = [a for _, a in u["fib_sentences"]]
    practice = [
        {"id": f"anh{grade}-u{n}-p5-m1", "type": "matching", "question": "Ghép nhanh từ với nghĩa:", "pairs": [{"left": v[0], "right": v[2]} for v in vocab], "explanation": "Ôn lại các cặp ghép sai ở Part 1."},
        {"id": f"anh{grade}-u{n}-p5-fib1", "type": "fib", "mode": "easy", "question_text": "Điền từ thích hợp:", "sentences": fs, "blanks": fb, "explanation": "Đáp án: " + ", ".join(fb) + "."},
    ]
    exercises = [vocab_mcq(f"anh{grade}-u{n}-p5-ex{i}", grade, n, i, vocab[i - 1], P, n * 29 + i, i % 2 == 1) for i in range(1, 5)]
    b = blank(vocab[4][3], vocab[4][0])
    if b:
        o, c = make_options_with_answer(vocab[4][0], pick_distractors(P["terms"], vocab[4][0], n * 31), n)
        exercises.append(mcq(f"anh{grade}-u{n}-p5-ex5", f"Điền từ đúng: “{b}”", o, c, f"Câu đầy đủ: {vocab[4][3]}"))
    exercises += [
        {"id": f"anh{grade}-u{n}-p5-ex6", "type": "matching", "question": "Nối từ với nghĩa đúng:", "pairs": [{"left": v[0], "right": v[2]} for v in vocab[:5]], "explanation": "Ôn lại bảng từ vựng ở Part 1."},
        {"id": f"anh{grade}-u{n}-p5-ex7", "type": "fib", "mode": "easy", "question_text": "Điền từ vào câu:", "sentences": fs, "blanks": fb, "explanation": "Đáp án: " + ", ".join(fb) + "."},
        {"id": f"anh{grade}-u{n}-p5-ex8", "type": "sa", "question_text": f"Viết từ tiếng Anh có nghĩa là “{vocab[5][2]}” (chữ cái đầu: {vocab[5][0][0]}...):", "correct": vocab[5][0], "explanation": f"Đáp án: “{vocab[5][0]}”."},
    ]
    return {
        "id": f"anh{grade}-unit-{n}-p5",
        "name": f"Part 5: Practice & Review — {u['title']}",
        "content": {
            "theory": {"title": f"Ôn tập & Tự kiểm tra — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Ghép từ & Điền từ",
            "exercises_heading": "Kiểm tra cuối Unit",
            "practice": practice, "exercises": exercises,
        },
    }


def build_review(grade, rnum, group, units, P, lesson_id):
    s_u, e_u = group[0]["unit"], group[-1]["unit"]
    meta = META[grade]
    vocab_blocks = "".join(
        f"<p class='font-bold mt-3'>Unit {u['unit']}: {escape(u['title'])} ({escape(u['title_vi'])})</p><ul class='list-disc pl-6 space-y-1'>"
        + "".join(f"<li><strong>{escape(v[0])}</strong> {escape(v[1])} — {escape(v[2])}</li>" for v in u["vocab"]) + "</ul>"
        for u in group)
    pat_blocks = "".join(f"<li><strong>Unit {u['unit']}:</strong> {escape(u['patterns'][0][2])} — {escape(u['patterns'][0][1])}</li>"
                         f"<li><strong>Unit {u['unit']}:</strong> {escape(u['patterns'][1][2])} — {escape(u['patterns'][1][1])}</li>" for u in group)
    exercises = []
    k = 0
    for ui, u in enumerate(group):
        k += 1
        exercises.append(vocab_mcq(f"anh{grade}-r{rnum}-ex{k}", grade, u["unit"], 0, u["vocab"][ui % 6], P, rnum * 41 + ui, ui % 2 == 0))
        v = u["vocab"][(ui + 2) % 6]
        b = blank(v[3], v[0])
        k += 1
        if b:
            o, c = make_options_with_answer(v[0], pick_distractors(P["terms"], v[0], rnum * 43 + ui), rnum + ui)
            exercises.append(mcq(f"anh{grade}-r{rnum}-ex{k}", f"[Unit {u['unit']}] Điền từ đúng: “{b}” ({v[4]})", o, c, f"Câu đầy đủ: {v[3]}"))
        else:
            exercises.append(vocab_mcq(f"anh{grade}-r{rnum}-ex{k}", grade, u["unit"], 0, v, P, rnum * 47 + ui, True))
        k += 1
        pat = u["patterns"][ui % 2]
        o, c = make_options_with_answer(pat[1], pick_distractors(P["vis"], pat[1], rnum * 53 + ui), rnum + ui + 1)
        exercises.append(mcq(f"anh{grade}-r{rnum}-ex{k}", f"[Unit {u['unit']}] Câu “{pat[2]}” dùng khi nào?", o, c, f"“{pat[0]}”: {pat[1]}"))
    rd = group[0]["reading"]
    exercises.append({
        "id": f"anh{grade}-r{rnum}-reading1", "type": "reading", "question": "Read and answer.",
        "passage": rd["text"],
        "questions": [{"question": q[0], "options": q[1], "correct": q[2], "explanation": q[3]} for q in rd["questions"]],
    })
    exercises.append({
        "id": f"anh{grade}-r{rnum}-m1", "type": "matching",
        "question": f"Ghép từ tiêu biểu của Units {s_u}–{e_u} với nghĩa tiếng Việt:",
        "pairs": [{"left": u["vocab"][0][0], "right": u["vocab"][0][2]} for u in group],
        "explanation": "Mỗi từ đại diện cho một Unit.",
    })
    exercises.append({
        "id": f"anh{grade}-r{rnum}-fib1", "type": "fib", "mode": "easy",
        "question_text": "Điền từ còn thiếu:",
        "sentences": [u["fib_sentences"][0][0] for u in group],
        "blanks": [u["fib_sentences"][0][1] for u in group],
        "explanation": "Đáp án: " + ", ".join(u["fib_sentences"][0][1] for u in group) + ".",
    })
    return {
        "subject": meta["subject"], "subject_id": meta["subject_id"],
        "lessons": [{
            "id": f"anh{grade}-review-{rnum}",
            "name": f"Review {rnum} (Units {s_u} - {e_u})",
            "slug": f"review-{rnum}-units-{s_u}-{e_u}",
            "chapter": f"Review {rnum}", "chapter_id": meta["chapter_id"], "lesson_id": lesson_id,
            "description": f"Ôn tập từ vựng, mẫu câu và đọc hiểu từ Unit {s_u} đến Unit {e_u} — Tiếng Anh {grade} Global Success.",
            "duration_minutes": 35, "difficulty_level": "easy", "is_published": True,
            "content": {
                "theory": {"title": f"Review {rnum}: Units {s_u}–{e_u} (Tiếng Anh {grade})", "sections": [
                    {"heading": "1. Tổng hợp Từ vựng", "content": vocab_blocks},
                    {"heading": "2. Tổng hợp Mẫu câu", "content": f"<ul class='list-disc pl-6 space-y-2'>{pat_blocks}</ul>"},
                    {"heading": "Nguồn và cách sử dụng", "content": f"<p>Đề ôn bổ trợ tự biên soạn cho <strong>Global Success {grade}, Units {s_u}–{e_u}</strong>. Có thể làm trực tiếp hoặc vào Phòng Luyện Thi (35 phút bấm giờ).</p>"},
                ]},
                "exercises": exercises,
            },
        }],
    }


PARTS = [
    ("p1-vocabulary-phonics", "Part 1: Vocabulary & Phonics", "Từ vựng chủ đề kèm Flashcard có đọc mẫu và luyện ngữ âm.", build_p1, 20),
    ("p2-grammar-patterns", "Part 2: Grammar & Sentence Patterns", "Hai mẫu câu trọng tâm và luyện tập ngữ pháp cơ bản.", build_p2, 20),
    ("p3-listening-speaking", "Part 3: Listening & Speaking", "Nghe hội thoại ngắn và luyện nói theo câu mẫu.", build_p3, 20),
    ("p4-reading-writing", "Part 4: Reading & Writing", "Đọc đoạn ngắn, trả lời câu hỏi và viết đoạn văn ngắn.", build_p4, 25),
    ("p5-practice-review", "Part 5: Practice & Review", "Tổng ôn Unit và kiểm tra nhanh.", build_p5, 15),
]


def build_grade(grade):
    meta = META[grade]
    units = meta["units"]
    P = pools(units)
    out = CONTENT / f"anh{grade}"
    out.mkdir(parents=True, exist_ok=True)
    files = 0
    for u in units:
        n = u["unit"]
        lesson_id = n + (n - 1) // 5
        subs = []
        for order, (slug, name, desc, fn, dur) in enumerate(PARTS, 1):
            doc = fn(grade, u, units, P)
            fname = f"anh{grade}-unit-{n}-{slug}.json"
            save_json(out / fname, doc)
            files += 1
            subs.append({
                "id": doc["id"], "name": name, "slug": slug, "description": desc,
                "duration_minutes": dur, "difficulty_level": "easy" if order <= 2 else "medium",
                "order": order, "file": fname,
            })
        parent = {
            "subject": meta["subject"], "subject_id": meta["subject_id"],
            "lessons": [{
                "id": f"anh{grade}-unit-{n}-{u['slug']}",
                "name": f"Unit {n}: {u['title']}", "slug": f"unit-{n}-{u['slug']}",
                "chapter": f"Unit {n}: {u['title']}", "chapter_id": meta["chapter_id"], "lesson_id": lesson_id,
                "description": f"{u['title_vi']} — từ vựng, mẫu câu, nghe nói, đọc viết Tiếng Anh {grade}.",
                "duration_minutes": 95, "difficulty_level": "easy", "is_published": True, "has_sub_lessons": True,
                "learning_objectives": [
                    f"Ghi nhớ {len(u['vocab'])} từ vựng chủ đề {u['title_vi']}.",
                    f"Dùng được mẫu câu: “{u['patterns'][0][2]}”",
                    "Nghe hiểu và nói theo hội thoại ngắn.",
                    "Đọc đoạn văn ngắn và viết vài câu về chủ đề của Unit.",
                ],
                "sub_lessons": subs,
            }],
        }
        save_json(out / f"anh{grade}-unit-{n}-{u['slug']}.json", parent)
        files += 1
    for r in range(1, 5):
        group = units[(r - 1) * 5: r * 5]
        save_json(out / f"anh{grade}-review-{r}.json", build_review(grade, r, group, units, P, r * 6))
        files += 1
    return files


def main():
    total = 0
    for g in (3, 4, 5):
        f = build_grade(g)
        total += f
        print(f"Generated Grade {g}: 24 units/reviews, {f} JSON files.")
    print(f"DONE: {total} JSON files for Grades 3-5.")


if __name__ == "__main__":
    main()
