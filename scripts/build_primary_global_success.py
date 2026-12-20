"""Build original supplementary lessons for Primary Grades 1–2 (Global Success).

Generates:
- src/content/anh1/ (16 Units x 4 sub-lessons + 4 Reviews = 84 JSON files)
- src/content/anh2/ (16 Units x 4 sub-lessons + 4 Reviews = 84 JSON files)
Total: 168 JSON files. Does not touch grades 6–12.
"""
from html import escape
import json
from pathlib import Path

from global_success_1 import UNITS as G1
from global_success_2 import UNITS as G2

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / "src" / "content"

GRADE_META = {
    1: {"subject": "Tiếng Anh 1", "subject_id": 47, "chapter_id": "A1", "units": G1},
    2: {"subject": "Tiếng Anh 2", "subject_id": 48, "chapter_id": "A2", "units": G2},
}

SOURCE_NOTE_TMPL = (
    "<p>Bài học bổ trợ tự biên soạn bám sát chủ đề, âm chữ cái (Phonics) và mẫu câu của "
    "<strong>Global Success {grade}, Unit {unit}</strong> ({title}). "
    "Hội thoại, bài vè (Chant), câu ví dụ và bài tập được biên soạn độc lập, không phải bản chép nguyên văn hay đáp án chính thức của SGK.</p>"
    "<p>Gợi ý học cùng phụ huynh: Bấm nút loa 🔊 để bé nghe và nhắc lại chậm rãi theo giọng đọc trình duyệt, "
    "sau đó lưu từ vựng vào Sổ từ SRS bằng nút ★ để ôn tập hằng ngày.</p>"
    "<p><a href=\"https://gs.hoclieu.vn/\">Học liệu Global Success của nhà xuất bản</a>.</p>"
)


def save_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def source_section(grade: int, u: dict) -> dict:
    return {
        "heading": "Nguồn và cách sử dụng",
        "content": SOURCE_NOTE_TMPL.format(
            grade=grade,
            unit=u["unit"],
            title=escape(u["title"]),
        ),
    }


def make_vocab_table(vocab: list[tuple]) -> str:
    rows = []
    for term, ipa, meaning, example, example_vi in vocab:
        rows.append(
            "<tr>"
            f"<td class='border border-gray-300 dark:border-gray-600 px-4 py-2 font-semibold'>{escape(term)}</td>"
            f"<td class='border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm text-gray-600 dark:text-gray-300'>{escape(ipa)}</td>"
            f"<td class='border border-gray-300 dark:border-gray-600 px-4 py-2'>{escape(meaning)}</td>"
            f"<td class='border border-gray-300 dark:border-gray-600 px-4 py-2 text-sm'>{escape(example)}<br/><span class='text-xs text-gray-500 dark:text-gray-400'>{escape(example_vi)}</span></td>"
            "</tr>"
        )
    return (
        "<div class='overflow-x-auto'>"
        "<table class='min-w-full border-collapse border border-gray-300 dark:border-gray-600'>"
        "<thead class='bg-sky-100 dark:bg-sky-900/30'><tr>"
        "<th class='border border-gray-300 dark:border-gray-600 px-4 py-3 text-left font-bold'>Word</th>"
        "<th class='border border-gray-300 dark:border-gray-600 px-4 py-3 text-left font-bold'>IPA</th>"
        "<th class='border border-gray-300 dark:border-gray-600 px-4 py-3 text-left font-bold'>Meaning</th>"
        "<th class='border border-gray-300 dark:border-gray-600 px-4 py-3 text-left font-bold'>Example</th>"
        "</tr></thead>"
        f"<tbody>{''.join(rows)}</tbody>"
        "</table></div>"
    )


def pick_distractors(pool: list[str], correct_val: str, seed: int, count: int = 3) -> list[str]:
    unique = [x for x in dict.fromkeys(pool) if x != correct_val]
    if len(unique) <= count:
        return unique
    start = seed % len(unique)
    rotated = unique[start:] + unique[:start]
    return rotated[:count]


def mcq(item_id: str, question: str, options: list[str], correct: int, explanation: str) -> dict:
    return {
        "id": item_id,
        "type": "mcq",
        "question": question,
        "options": options,
        "correct": correct,
        "explanation": explanation,
    }


def make_options_with_answer(correct_val: str, distractors: list[str], seed: int) -> tuple[list[str], int]:
    opts = list(distractors[:3])
    pos = seed % (len(opts) + 1)
    opts.insert(pos, correct_val)
    return opts, pos


def build_p1(grade: int, u: dict, all_units: list[dict]) -> dict:
    n = u["unit"]
    vocab = u["vocab"]
    letter = u["letter"]
    sound = u["sound"]
    sound_tip = u["sound_tip"]

    all_meanings = [v[2] for x in all_units for v in x["vocab"]]
    all_terms = [v[0] for x in all_units for v in x["vocab"]]
    unit_terms = {v[0] for v in vocab}
    other_terms = [t for t in all_terms if t not in unit_terms]

    word_badges = " ".join(
        f"<span class='inline-block px-3 py-1 rounded-full bg-white dark:bg-gray-800 border border-sky-200 dark:border-sky-700 font-bold text-sky-700 dark:text-sky-300 text-sm'>{escape(v[0])}</span>"
        for v in vocab
    )

    sections = [
        {
            "heading": f"1. Phonics: Chữ cái {letter} — Âm {sound}",
            "content": (
                f"<div class='bg-sky-50 dark:bg-sky-900/20 border-l-4 border-sky-500 p-5 rounded-xl space-y-3'>"
                f"<div class='flex flex-wrap items-center gap-4'>"
                f"<div class='w-16 h-16 rounded-2xl bg-sky-500 text-white flex items-center justify-center text-3xl font-black shadow'>{escape(letter)}</div>"
                f"<div><p class='text-lg font-bold text-sky-900 dark:text-sky-200'>Âm trọng tâm: {escape(sound)}</p>"
                f"<p class='text-sm text-gray-700 dark:text-gray-300'>{escape(sound_tip)}</p></div></div>"
                f"<div class='flex flex-wrap gap-2 pt-2'>{word_badges}</div></div>"
            ),
        },
        {
            "heading": f"2. Từ vựng chủ đề: {u['title']} ({u['title_vi']})",
            "content": make_vocab_table(vocab),
        },
        source_section(grade, u),
    ]

    practice = []
    for idx, (term, ipa, meaning, example, example_vi) in enumerate(vocab, 1):
        practice.append({
            "id": f"anh{grade}-u{n}-p1-fc{idx}",
            "type": "flashcard",
            "term": term,
            "ipa": ipa,
            "meaning": meaning,
            "example": example,
            "example_vi": example_vi,
        })

    for idx in range(min(3, len(vocab))):
        term, _, meaning, _, _ = vocab[idx]
        distractors = pick_distractors(all_meanings, meaning, n * 3 + idx)
        opts, corr = make_options_with_answer(meaning, distractors, n + idx)
        practice.append({
            "id": f"anh{grade}-u{n}-p1-au{idx + 1}",
            "type": "audio",
            "question": f"Nghe từ tiếng Anh và chọn nghĩa đúng (Bài {n}):",
            "term": term,
            "options": opts,
            "correct": corr,
            "explanation": f"Từ vừa nghe là “{term}” — nghĩa là: {meaning}.",
        })

    exercises = []
    for idx, (term, _, meaning, _, _) in enumerate(vocab, 1):
        distractors = pick_distractors(all_meanings, meaning, n * 5 + idx)
        opts, corr = make_options_with_answer(meaning, distractors, idx + n)
        exercises.append(
            mcq(
                f"anh{grade}-u{n}-p1-ex{idx}",
                f"Từ “{term}” trong Unit {n} có nghĩa là gì?",
                opts,
                corr,
                f"{term}: {meaning}.",
            )
        )

    # Extra English-meaning to word MCQ + phonics identification MCQ
    target_term, _, target_meaning, _, _ = vocab[0]
    d_terms = pick_distractors(all_terms, target_term, n * 7)
    t_opts, t_corr = make_options_with_answer(target_term, d_terms, n + 2)
    exercises.append(
        mcq(
            f"anh{grade}-u{n}-p1-ex{len(exercises) + 1}",
            f"Từ tiếng Anh nào có nghĩa là “{target_meaning}”?",
            t_opts,
            t_corr,
            f"“{target_meaning}” trong tiếng Anh là “{target_term}”.",
        )
    )

    if other_terms:
        p_term = vocab[min(1, len(vocab) - 1)][0]
        p_distractors = pick_distractors(
            [t for t in other_terms if t[0].lower() != p_term[0].lower()],
            p_term,
            n * 11,
        )
        if len(p_distractors) >= 3:
            p_opts, p_corr = make_options_with_answer(p_term, p_distractors, n)
            exercises.append(
                mcq(
                    f"anh{grade}-u{n}-p1-ex{len(exercises) + 1}",
                    f"Từ nào thuộc bài học Unit {n} ({u['title']}) và gắn với âm {sound}?",
                    p_opts,
                    p_corr,
                    f"Trong Unit {n} ({u['title']}), từ “{p_term}” gắn với âm {sound} (chữ {letter}).",
                )
            )

    return {
        "id": f"anh{grade}-unit-{n}-p1",
        "name": f"Part 1: Phonics & Vocabulary — {u['title']}",
        "content": {
            "theory": {"title": f"Phonics ({letter} {sound}) & Từ vựng — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Flashcard & Nghe chọn nghĩa",
            "exercises_heading": "Bài tập Từ vựng & Ngữ âm",
            "practice": practice,
            "exercises": exercises,
        },
    }


def build_p2(grade: int, u: dict, all_units: list[dict]) -> dict:
    n = u["unit"]
    vocab = u["vocab"]
    patterns = u["patterns"]
    dialogue = u["dialogue"]

    pattern_cards = "".join(
        "<div class='p-4 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-700'>"
        f"<p class='font-bold text-emerald-900 dark:text-emerald-200 text-base'>{escape(pat)}</p>"
        f"<p class='text-xs text-gray-600 dark:text-gray-400 mt-1'>{escape(vi)}</p>"
        f"<p class='text-sm font-medium text-gray-800 dark:text-gray-200 mt-2'>Ví dụ: <em>{escape(ex)}</em></p>"
        "</div>"
        for pat, vi, ex in patterns
    )

    model_sentences = "".join(
        f"<li>{escape(ex)}</li>" for _, _, ex in patterns
    ) + f"<li>{escape(vocab[0][3])}</li>"

    dialogue_html = "".join(
        f"<p><strong class='text-sky-700 dark:text-sky-300'>{escape(speaker)}:</strong> {escape(line)}</p>"
        for speaker, line in dialogue
    )

    sections = [
        {
            "heading": f"1. Mẫu câu trọng tâm (Sentence Patterns) — Unit {n}",
            "content": f"<div class='grid grid-cols-1 md:grid-cols-3 gap-4'>{pattern_cards}</div>",
        },
        {
            "heading": "2. Model Sentences — Câu mẫu luyện nói",
            "content": f"<ul class='list-disc pl-6 space-y-2 text-base font-medium'>{model_sentences}</ul>",
        },
        {
            "heading": "3. Dialogue — Hội thoại ngắn",
            "content": f"<div class='bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 space-y-2'>{dialogue_html}</div>",
        },
        source_section(grade, u),
    ]

    all_examples_en = [p[2] for x in all_units for p in x["patterns"]]
    all_terms = [v[0] for x in all_units for v in x["vocab"]]

    practice = []
    # Audio MCQ with pattern example
    ex0 = patterns[0][2]
    d_ex = pick_distractors(all_examples_en, ex0, n * 4)
    opts, corr = make_options_with_answer(ex0, d_ex, n)
    practice.append({
        "id": f"anh{grade}-u{n}-p2-au1",
        "type": "audio",
        "question": "Nghe câu mẫu và chọn câu đúng nhất:",
        "term": ex0,
        "options": opts,
        "correct": corr,
        "explanation": f"Câu vừa nghe là: “{ex0}”.",
    })

    # Matching patterns to Vietnamese explanation
    pairs = [{"left": p[2], "right": p[1]} for p in patterns]
    pairs.append({"left": vocab[0][3], "right": vocab[0][4]})
    practice.append({
        "id": f"anh{grade}-u{n}-p2-m1",
        "type": "matching",
        "question": f"Ghép câu tiếng Anh ở Unit {n} với nghĩa/tình huống phù hợp:",
        "pairs": pairs,
        "explanation": "Luyện đọc to từng câu tiếng Anh sau khi ghép xong để nhớ mẫu câu tự nhiên.",
    })

    exercises = []
    # Sentence completion MCQ from vocab examples
    for idx in range(min(4, len(vocab))):
        term, _, meaning, ex_en, ex_vi = vocab[idx]
        blanked = ex_en.replace(term, "______", 1)
        if blanked == ex_en:
            blanked = f"Choose the word for “{meaning}”: {ex_en}"
        distractors = pick_distractors(all_terms, term, n * 6 + idx)
        w_opts, w_corr = make_options_with_answer(term, distractors, n + idx)
        exercises.append(
            mcq(
                f"anh{grade}-u{n}-p2-ex{idx + 1}",
                f"Chọn từ đúng để hoàn thành câu: “{blanked}” ({ex_vi})",
                w_opts,
                w_corr,
                f"Từ đúng là “{term}” ({meaning}). Câu hoàn chỉnh: {ex_en}",
            )
        )

    # Pattern identification MCQs
    for idx in range(min(2, len(patterns))):
        pat, vi, ex = patterns[idx]
        other_vis = [p[1] for x in all_units for p in x["patterns"] if p[1] != vi]
        d_vis = pick_distractors(other_vis, vi, n * 9 + idx)
        v_opts, v_corr = make_options_with_answer(vi, d_vis, n + idx + 1)
        exercises.append(
            mcq(
                f"anh{grade}-u{n}-p2-ex{len(exercises) + 1}",
                f"Mẫu câu “{ex}” dùng khi nào?",
                v_opts,
                v_corr,
                f"“{pat}” ({vi}). Ví dụ: {ex}",
            )
        )

    # Short answer (1 simple word)
    fib_sent, fib_ans = u["fib_sentences"][0]
    exercises.append({
        "id": f"anh{grade}-u{n}-p2-ex{len(exercises) + 1}",
        "type": "sa",
        "question_text": f"Điền 1 từ còn thiếu (gợi ý: {u['vocab'][0][2]}): “{fib_sent.replace('{0}', '______')}”",
        "correct": fib_ans,
        "explanation": f"Đáp án đúng là “{fib_ans}”.",
    })

    return {
        "id": f"anh{grade}-unit-{n}-p2",
        "name": f"Part 2: Sentence Patterns & Speaking — {u['title']}",
        "content": {
            "theory": {"title": f"Mẫu câu & Luyện nói — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Nghe mẫu câu & Ghép nghĩa",
            "exercises_heading": "Bài tập Mẫu câu",
            "practice": practice,
            "exercises": exercises,
        },
    }


def build_p3(grade: int, u: dict, all_units: list[dict]) -> dict:
    n = u["unit"]
    vocab = u["vocab"]
    chant_text = "\n".join(u["chant"])
    script_html = "".join(f"<li>{escape(line)}</li>" for line in u["listening_script"])

    sections = [
        {
            "heading": f"1. Chant — Bài vè nhịp điệu Unit {n}",
            "content": (
                "<div class='bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-500 p-5 rounded-xl'>"
                f"<div class='whitespace-pre-line text-base font-medium leading-relaxed text-amber-950 dark:text-amber-100'>{escape(chant_text)}</div>"
                "</div>"
            ),
        },
        {
            "heading": "2. Listening Script — Câu luyện nghe ngắn",
            "content": f"<ol class='list-decimal pl-6 space-y-2'>{script_html}</ol>",
        },
        source_section(grade, u),
    ]

    all_terms = [v[0] for x in all_units for v in x["vocab"]]
    unit_terms = [v[0] for v in vocab]
    other_terms = [t for t in all_terms if t not in set(unit_terms)]

    practice = [
        {
            "id": f"anh{grade}-u{n}-p3-read1",
            "type": "reading",
            "title": f"Chant Unit {n}: {u['title']}",
            "text": chant_text,
        }
    ]

    # 3 audio MCQ listening items
    for idx in range(min(3, len(vocab))):
        term, _, meaning, _, _ = vocab[idx]
        d_terms = pick_distractors(all_terms, term, n * 8 + idx)
        t_opts, t_corr = make_options_with_answer(term, d_terms, n + idx)
        practice.append({
            "id": f"anh{grade}-u{n}-p3-au{idx + 1}",
            "type": "audio",
            "question": f"Bấm loa nghe kỹ và chọn đúng từ bạn nghe được (câu {idx + 1}):",
            "term": term,
            "options": t_opts,
            "correct": t_corr,
            "explanation": f"Từ đúng là “{term}” ({meaning}).",
        })

    # Matching 4 core words
    practice.append({
        "id": f"anh{grade}-u{n}-p3-m1",
        "type": "matching",
        "question": "Ghép từ trong bài Chant với nghĩa tiếng Việt:",
        "pairs": [{"left": v[0], "right": v[2]} for v in vocab[:4]],
        "explanation": "Ôn lại từ vựng ngay sau khi nghe Chant sẽ giúp bé nhớ lâu hơn.",
    })

    exercises = []
    # Listening comprehension MCQs from listening_script / chant
    for idx, line in enumerate(u["listening_script"][:3], 1):
        found = next((v for v in vocab if v[0].lower() in line.lower()), vocab[idx % len(vocab)])
        d_terms = pick_distractors(all_terms, found[0], n * 13 + idx)
        opts, corr = make_options_with_answer(found[0], d_terms, idx + n)
        exercises.append(
            mcq(
                f"anh{grade}-u{n}-p3-ex{idx}",
                f"Trong câu nghe số {idx} (“{line.replace(found[0], '______', 1)}”), từ nào phù hợp nhất?",
                opts,
                corr,
                f"Câu đầy đủ trong bài nghe là: “{line}”.",
            )
        )

    # Chant title / topic check
    other_titles = [x["title"] for x in all_units if x["unit"] != n]
    ti_opts, ti_corr = make_options_with_answer(u["title"], pick_distractors(other_titles, u["title"], n), n)
    exercises.append(
        mcq(
            f"anh{grade}-u{n}-p3-ex{len(exercises) + 1}",
            f"Chủ đề của bài Chant ở Unit {n} là gì?",
            ti_opts,
            ti_corr,
            f"Unit {n} có chủ đề: {u['title']} ({u['title_vi']}).",
        )
    )

    # Sound check
    sound_pool = list(dict.fromkeys(x["sound"] for x in all_units if x["sound"] != u["sound"]))
    s_opts, s_corr = make_options_with_answer(u["sound"], pick_distractors(sound_pool, u["sound"], n), n + 1)
    exercises.append(
        mcq(
            f"anh{grade}-u{n}-p3-ex{len(exercises) + 1}",
            f"Âm Phonics trọng tâm trong bài Chant của Unit {n} (chữ {u['letter']}) là âm nào?",
            s_opts,
            s_corr,
            f"Chữ {u['letter']} trong Unit {n} luyện âm {u['sound']}.",
        )
    )

    # MSQ: which words appear in this unit's chant/vocab
    msq_opts = [vocab[0][0], other_terms[n % len(other_terms)], vocab[1][0], other_terms[(n + 3) % len(other_terms)]]
    exercises.append({
        "id": f"anh{grade}-u{n}-p3-ex{len(exercises) + 1}",
        "type": "msq",
        "question_text": f"Chọn Đúng hoặc Sai: Những từ sau có thuộc bài học Unit {n} ({u['title']}) không?",
        "options": msq_opts,
        "correct": [0, 2],
        "explanation": f"Đúng: {vocab[0][0]}, {vocab[1][0]}. Sai: {msq_opts[1]}, {msq_opts[3]}.",
    })

    return {
        "id": f"anh{grade}-unit-{n}-p3",
        "name": f"Part 3: Listening & Chant — {u['title']}",
        "content": {
            "theory": {"title": f"Nghe hiểu & Bài vè (Chant) — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Đọc Chant & Nghe chọn từ",
            "exercises_heading": "Bài tập Nghe & Nhịp điệu",
            "practice": practice,
            "exercises": exercises,
        },
    }


def build_p4(grade: int, u: dict, all_units: list[dict]) -> dict:
    n = u["unit"]
    vocab = u["vocab"]

    summary_words = "".join(
        f"<li><strong>{escape(v[0])}</strong> {escape(v[1])} — {escape(v[2])}</li>"
        for v in vocab
    )
    summary_patterns = "".join(
        f"<li><strong>{escape(p[0])}</strong> → <em>{escape(p[2])}</em> ({escape(p[1])})</li>"
        for p in u["patterns"]
    )

    sections = [
        {
            "heading": f"1. Tóm tắt nhanh Unit {n}: {u['title']}",
            "content": (
                f"<p><strong>Chữ cái &amp; Âm Phonics:</strong> {escape(u['letter'])} — {escape(u['sound'])}</p>"
                f"<p class='font-bold mt-3'>Từ vựng cần nhớ:</p><ul class='list-disc pl-6 space-y-1'>{summary_words}</ul>"
                f"<p class='font-bold mt-3'>Mẫu câu cần nhớ:</p><ul class='list-disc pl-6 space-y-1'>{summary_patterns}</ul>"
            ),
        },
        {
            "heading": "2. Trò chơi tự luyện cùng phụ huynh",
            "content": (
                "<div class='bg-emerald-50 dark:bg-emerald-900/20 border-l-4 border-emerald-500 p-5 rounded-xl'>"
                f"<p class='text-gray-800 dark:text-gray-200'>{escape(u['game_tip'])}</p>"
                "</div>"
            ),
        },
        source_section(grade, u),
    ]

    fib_sents = [s for s, _ in u["fib_sentences"]]
    fib_blanks = [a for _, a in u["fib_sentences"]]

    practice = [
        {
            "id": f"anh{grade}-u{n}-p4-m1",
            "type": "matching",
            "question": f"Ghép nhanh từ vựng Unit {n} với nghĩa tiếng Việt:",
            "pairs": [{"left": v[0], "right": v[2]} for v in vocab],
            "explanation": "Tuyệt vời! Bé đã nhớ đủ từ vựng của cả bài học.",
        },
        {
            "id": f"anh{grade}-u{n}-p4-fib1",
            "type": "fib",
            "mode": "easy",
            "question_text": "Chọn từ thích hợp điền vào chỗ trống:",
            "sentences": fib_sents,
            "blanks": fib_blanks,
            "explanation": f"Đáp án: {', '.join(fib_blanks)}.",
        },
    ]

    all_meanings = [v[2] for x in all_units for v in x["vocab"]]
    all_terms = [v[0] for x in all_units for v in x["vocab"]]

    exercises = []
    # 4 varied MCQs
    for idx in range(min(4, len(vocab))):
        term, _, meaning, _, _ = vocab[idx]
        if idx % 2 == 0:
            opts, corr = make_options_with_answer(meaning, pick_distractors(all_meanings, meaning, n * 17 + idx), n + idx)
            exercises.append(
                mcq(
                    f"anh{grade}-u{n}-p4-ex{idx + 1}",
                    f"Chọn nghĩa đúng của từ “{term}”:",
                    opts,
                    corr,
                    f"{term}: {meaning}.",
                )
            )
        else:
            opts, corr = make_options_with_answer(term, pick_distractors(all_terms, term, n * 19 + idx), n + idx)
            exercises.append(
                mcq(
                    f"anh{grade}-u{n}-p4-ex{idx + 1}",
                    f"Từ tiếng Anh nào có nghĩa là “{meaning}”?",
                    opts,
                    corr,
                    f"“{meaning}” là “{term}”.",
                )
            )

    # Matching
    exercises.append({
        "id": f"anh{grade}-u{n}-p4-ex5",
        "type": "matching",
        "question": "Nối từ tiếng Anh với nghĩa tiếng Việt đúng:",
        "pairs": [{"left": v[0], "right": v[2]} for v in vocab[:4]],
        "explanation": "Ôn tập lại cặp từ sai (nếu có) ở Part 1.",
    })

    # Easy FIB with word bank
    exercises.append({
        "id": f"anh{grade}-u{n}-p4-ex6",
        "type": "fib",
        "mode": "easy",
        "question_text": "Chọn/kéo từ đúng vào từng câu ngắn:",
        "sentences": fib_sents,
        "blanks": fib_blanks,
        "explanation": f"Từ điền lần lượt là: {', '.join(fib_blanks)}.",
    })

    # 2 short answers (NO essays for Grades 1-2!)
    for s_idx in range(2):
        term, _, meaning, _, _ = vocab[s_idx]
        exercises.append({
            "id": f"anh{grade}-u{n}-p4-ex{7 + s_idx}",
            "type": "sa",
            "question_text": f"Viết lại từ tiếng Anh có nghĩa là “{meaning}” (gợi ý chữ cái đầu: {term[0]}...):",
            "correct": term,
            "explanation": f"Đáp án đúng là “{term}” ({meaning}).",
        })

    return {
        "id": f"anh{grade}-unit-{n}-p4",
        "name": f"Part 4: Fun Practice & Mini-Check — {u['title']}",
        "content": {
            "theory": {"title": f"Ôn tập nhanh & Trò chơi — Unit {n}: {u['title']}", "sections": sections},
            "practice_heading": "Ghép từ & Điền từ vui",
            "exercises_heading": "Kiểm tra nhanh cuối Unit",
            "practice": practice,
            "exercises": exercises,
        },
    }


def build_review(grade: int, review_num: int, group_units: list[dict], all_units: list[dict], lesson_id: int) -> dict:
    start_u = group_units[0]["unit"]
    end_u = group_units[-1]["unit"]
    chapter_id = GRADE_META[grade]["chapter_id"]

    phonics_items = "".join(
        f"<li><strong>Unit {u['unit']} ({escape(u['title'])}):</strong> Chữ {escape(u['letter'])} — âm {escape(u['sound'])} "
        f"({', '.join(escape(v[0]) for v in u['vocab'][:4])})</li>"
        for u in group_units
    )
    vocab_blocks = "".join(
        f"<p class='font-bold mt-3'>Unit {u['unit']}: {escape(u['title'])} ({escape(u['title_vi'])})</p>"
        f"<ul class='list-disc pl-6 space-y-1'>"
        + "".join(f"<li><strong>{escape(v[0])}</strong> {escape(v[1])} — {escape(v[2])}</li>" for v in u["vocab"])
        + "</ul>"
        for u in group_units
    )
    pattern_blocks = "".join(
        f"<li><strong>Unit {u['unit']}:</strong> {escape(u['patterns'][0][2])} — {escape(u['patterns'][0][1])}</li>"
        for u in group_units
    )

    all_meanings = [v[2] for x in all_units for v in x["vocab"]]
    all_terms = [v[0] for x in all_units for v in x["vocab"]]
    sound_pool = list(dict.fromkeys(x["sound"] for x in all_units))

    exercises = []
    # 8 vocab MCQs (2 per unit)
    for ui, u in enumerate(group_units):
        for vi in range(2):
            term, _, meaning, _, _ = u["vocab"][vi]
            if (ui + vi) % 2 == 0:
                opts, corr = make_options_with_answer(
                    meaning,
                    pick_distractors(all_meanings, meaning, review_num * 10 + ui * 3 + vi),
                    review_num + ui + vi,
                )
                exercises.append(
                    mcq(
                        f"anh{grade}-r{review_num}-ex{len(exercises) + 1}",
                        f"[Unit {u['unit']}] Từ “{term}” có nghĩa là gì?",
                        opts,
                        corr,
                        f"{term}: {meaning}.",
                    )
                )
            else:
                opts, corr = make_options_with_answer(
                    term,
                    pick_distractors(all_terms, term, review_num * 12 + ui * 4 + vi),
                    review_num + ui + vi + 1,
                )
                exercises.append(
                    mcq(
                        f"anh{grade}-r{review_num}-ex{len(exercises) + 1}",
                        f"[Unit {u['unit']}] Từ tiếng Anh nào có nghĩa là “{meaning}”?",
                        opts,
                        corr,
                        f"“{meaning}” là “{term}”.",
                    )
                )

    # 4 phonics/pattern MCQs (1 per unit)
    for ui, u in enumerate(group_units):
        if ui % 2 == 0:
            opts, corr = make_options_with_answer(
                u["sound"],
                pick_distractors(sound_pool, u["sound"], review_num * 7 + ui),
                review_num + ui,
            )
            exercises.append(
                mcq(
                    f"anh{grade}-r{review_num}-ex{len(exercises) + 1}",
                    f"[Unit {u['unit']}] Trong bài “{u['title']}”, chữ {u['letter']} luyện âm nào?",
                    opts,
                    corr,
                    f"Unit {u['unit']} luyện chữ {u['letter']} với âm {u['sound']}.",
                )
            )
        else:
            term, _, meaning, ex_en, ex_vi = u["vocab"][2]
            blanked = ex_en.replace(term, "______", 1)
            if blanked == ex_en:
                blanked = u["fib_sentences"][0][0].replace("{0}", "______")
                term = u["fib_sentences"][0][1]
            opts, corr = make_options_with_answer(
                term,
                pick_distractors(all_terms, term, review_num * 11 + ui),
                review_num + ui + 2,
            )
            exercises.append(
                mcq(
                    f"anh{grade}-r{review_num}-ex{len(exercises) + 1}",
                    f"[Unit {u['unit']}] Chọn từ đúng điền vào câu: “{blanked}” ({ex_vi})",
                    opts,
                    corr,
                    f"Đáp án đúng là “{term}”.",
                )
            )

    # 1 MSQ
    exercises.append({
        "id": f"anh{grade}-r{review_num}-ex{len(exercises) + 1}",
        "type": "msq",
        "question_text": f"Chọn Đúng hoặc Sai: Những từ dưới đây xuất hiện trong Review {review_num} (Units {start_u}–{end_u}):",
        "options": [
            group_units[0]["vocab"][0][0],
            group_units[1]["vocab"][0][0],
            group_units[2]["vocab"][0][0],
            group_units[3]["vocab"][0][0],
        ],
        "correct": [0, 1, 2, 3],
        "explanation": "Cả 4 từ đều thuộc nhóm bài ôn tập Units " + f"{start_u}–{end_u}.",
    })

    # 1 Matching
    exercises.append({
        "id": f"anh{grade}-r{review_num}-ex{len(exercises) + 1}",
        "type": "matching",
        "question": f"Ghép mỗi từ tiêu biểu của Units {start_u}–{end_u} với nghĩa tiếng Việt:",
        "pairs": [{"left": u["vocab"][0][0], "right": u["vocab"][0][2]} for u in group_units],
        "explanation": "Bốn từ đại diện cho 4 Unit trong bài ôn tập này.",
    })

    # 1 Easy FIB
    exercises.append({
        "id": f"anh{grade}-r{review_num}-ex{len(exercises) + 1}",
        "type": "fib",
        "mode": "easy",
        "question_text": "Điền từ còn thiếu cho từng câu ôn tập:",
        "sentences": [u["fib_sentences"][0][0] for u in group_units],
        "blanks": [u["fib_sentences"][0][1] for u in group_units],
        "explanation": "Đáp án: " + ", ".join(u["fib_sentences"][0][1] for u in group_units) + ".",
    })

    return {
        "subject": GRADE_META[grade]["subject"],
        "subject_id": GRADE_META[grade]["subject_id"],
        "lessons": [
            {
                "id": f"anh{grade}-review-{review_num}",
                "name": f"Review {review_num} (Units {start_u} - {end_u})",
                "slug": f"review-{review_num}-units-{start_u}-{end_u}",
                "chapter": f"Review {review_num}",
                "chapter_id": chapter_id,
                "lesson_id": lesson_id,
                "description": f"Ôn tập chữ cái Phonics, từ vựng và mẫu câu từ Unit {start_u} đến Unit {end_u} — Tiếng Anh {grade} Global Success.",
                "duration_minutes": 25,
                "difficulty_level": "easy",
                "is_published": True,
                "content": {
                    "theory": {
                        "title": f"Review {review_num}: Units {start_u}–{end_u} (Tiếng Anh {grade})",
                        "sections": [
                            {"heading": "1. Tổng hợp Phonics", "content": f"<ul class='list-disc pl-6 space-y-2'>{phonics_items}</ul>"},
                            {"heading": "2. Tổng hợp Từ vựng", "content": vocab_blocks},
                            {"heading": "3. Tổng hợp Mẫu câu giao tiếp", "content": f"<ul class='list-disc pl-6 space-y-2'>{pattern_blocks}</ul>"},
                            {
                                "heading": "Nguồn và cách sử dụng",
                                "content": (
                                    f"<p>Đề ôn tập bổ trợ tự biên soạn cho <strong>Global Success {grade}, Units {start_u}–{end_u}</strong>. "
                                    "Có thể làm trực tiếp dạng bài tập hoặc vào mục Phòng Luyện Thi (25 phút bấm giờ).</p>"
                                ),
                            },
                        ],
                    },
                    "exercises": exercises,
                },
            }
        ],
    }


def build_grade(grade: int) -> tuple[int, int]:
    meta = GRADE_META[grade]
    units = meta["units"]
    out_dir = CONTENT / f"anh{grade}"
    out_dir.mkdir(parents=True, exist_ok=True)

    # Map unit numbers to interleaved lesson_id (U1-4:1-4, R1:5, U5-8:6-9, R2:10, U9-12:11-14, R3:15, U13-16:16-19, R4:20)
    file_count = 0
    for u in units:
        n = u["unit"]
        block = (n - 1) // 4
        lesson_id = n + block

        p1 = build_p1(grade, u, units)
        p2 = build_p2(grade, u, units)
        p3 = build_p3(grade, u, units)
        p4 = build_p4(grade, u, units)

        p1_file = f"anh{grade}-unit-{n}-p1-phonics-vocabulary.json"
        p2_file = f"anh{grade}-unit-{n}-p2-sentence-patterns.json"
        p3_file = f"anh{grade}-unit-{n}-p3-listening-chant.json"
        p4_file = f"anh{grade}-unit-{n}-p4-fun-practice.json"

        save_json(out_dir / p1_file, p1)
        save_json(out_dir / p2_file, p2)
        save_json(out_dir / p3_file, p3)
        save_json(out_dir / p4_file, p4)
        file_count += 4

        parent = {
            "subject": meta["subject"],
            "subject_id": meta["subject_id"],
            "lessons": [
                {
                    "id": f"anh{grade}-unit-{n}-{u['slug']}",
                    "name": f"Unit {n}: {u['title']}",
                    "slug": f"unit-{n}-{u['slug']}",
                    "chapter": f"Unit {n}: {u['title']}",
                    "chapter_id": meta["chapter_id"],
                    "lesson_id": lesson_id,
                    "description": f"{u['title_vi']} — Chữ cái {u['letter']} ({u['sound']}), từ vựng cơ bản và mẫu câu ngắn Tiếng Anh {grade}.",
                    "duration_minutes": 60,
                    "difficulty_level": "easy",
                    "is_published": True,
                    "has_sub_lessons": True,
                    "learning_objectives": [
                        f"Nhận diện và đọc đúng chữ cái {u['letter']} — âm {u['sound']}.",
                        f"Ghi nhớ {len(u['vocab'])} từ vựng chủ đề {u['title_vi']}.",
                        f"Nói được mẫu câu: “{u['patterns'][0][2]}”",
                        "Nghe hiểu bài vè (Chant) ngắn và tự luyện trò chơi vui cùng phụ huynh.",
                    ],
                    "sub_lessons": [
                        {
                            "id": p1["id"],
                            "name": "Part 1: Phonics & Vocabulary",
                            "slug": "p1-phonics-vocabulary",
                            "description": f"Làm quen chữ {u['letter']} ({u['sound']}) và {len(u['vocab'])} từ vựng kèm Flashcard có đọc mẫu.",
                            "duration_minutes": 15,
                            "difficulty_level": "easy",
                            "order": 1,
                            "file": p1_file,
                        },
                        {
                            "id": p2["id"],
                            "name": "Part 2: Sentence Patterns & Speaking",
                            "slug": "p2-sentence-patterns",
                            "description": f"Mẫu câu ngắn giao tiếp và hội thoại chủ đề {u['title_vi']}.",
                            "duration_minutes": 15,
                            "difficulty_level": "easy",
                            "order": 2,
                            "file": p2_file,
                        },
                        {
                            "id": p3["id"],
                            "name": "Part 3: Listening & Chant",
                            "slug": "p3-listening-chant",
                            "description": f"Bài vè nhịp điệu (Chant) và luyện nghe chọn từ của Unit {n}.",
                            "duration_minutes": 15,
                            "difficulty_level": "easy",
                            "order": 3,
                            "file": p3_file,
                        },
                        {
                            "id": p4["id"],
                            "name": "Part 4: Fun Practice & Mini-Check",
                            "slug": "p4-fun-practice",
                            "description": "Ghép từ, điền từ có gợi ý và kiểm tra nhanh cuối bài học.",
                            "duration_minutes": 15,
                            "difficulty_level": "easy",
                            "order": 4,
                            "file": p4_file,
                        },
                    ],
                }
            ],
        }
        save_json(out_dir / f"anh{grade}-unit-{n}-{u['slug']}.json", parent)
        file_count += 1

    # Build 4 reviews
    review_count = 0
    for r_idx in range(4):
        review_num = r_idx + 1
        group = units[r_idx * 4 : (r_idx + 1) * 4]
        review_lesson_id = review_num * 5
        rev_doc = build_review(grade, review_num, group, units, review_lesson_id)
        save_json(out_dir / f"anh{grade}-review-{review_num}.json", rev_doc)
        file_count += 1
        review_count += 1

    return file_count, len(units) + review_count


def main() -> None:
    total_files = 0
    total_lessons = 0
    for grade in (1, 2):
        f_count, l_count = build_grade(grade)
        total_files += f_count
        total_lessons += l_count
        print(f"Generated Grade {grade} (anh{grade}): {l_count} units/reviews, {f_count} JSON files.")
    print(f"DONE: {total_lessons} units/reviews, {total_files} JSON files generated for Grades 1–2.")


if __name__ == "__main__":
    main()
