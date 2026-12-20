"""Build original supplementary lessons for Phase 1 fixes:
- Grade 10 (anh10): Units 1–10 (Parts 1–7) + clean lesson_id ordering with Reviews 1–4
- Grade 7 (anh7): Unit 1 (Hobbies, Parts 1–7)
- Grade 8 (anh8): Units 10–12 (Parts 1–7)

Preserves all existing parent filenames, lesson IDs, and sub-lesson slugs.
"""
from copy import deepcopy
from html import escape
import json
from pathlib import Path

from global_success_10 import UNITS as G10
from global_success_7_8_fixes import FIXES as G78

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'src' / 'content'

PARTS = {
    1: ('getting-started', 'Getting Started'),
    2: ('vocabulary', 'Language - Vocabulary and Pronunciation'),
    3: ('grammar', 'Language - Grammar'),
    4: ('reading', 'Reading'),
    5: ('speaking', 'Speaking'),
    6: ('listening', 'Listening'),
    7: ('writing', 'Writing'),
}

RUBRIC = (
    'Tự đánh giá, mỗi mục 0–2 điểm: hoàn thành đúng nhiệm vụ; ý có ví dụ/bằng chứng; '
    'bố cục và liên kết; dùng từ/ngữ pháp; trình bày rõ ràng (phát âm khi nói, chính tả khi viết). '
    'Tổng 10 điểm. Chấp nhận cách diễn đạt khác đúng nghĩa; phần mềm không tự chấm bài nói/viết.'
)


def save(path: Path, data: dict) -> None:
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def section(heading: str, text: str) -> dict:
    return {
        'heading': heading,
        'content': ''.join(f'<p>{escape(p)}</p>' for p in text.split('\n') if p.strip()),
    }


def mcq(q_tuple: tuple) -> dict:
    question, options, correct, explanation = q_tuple
    return {
        'type': 'mcq',
        'question': question,
        'options': list(options),
        'correct': int(correct),
        'explanation': explanation,
    }


def essay(question: str, guide: str) -> dict:
    return {
        'type': 'essay',
        'question': question,
        'answer_guide': guide,
        'explanation': RUBRIC,
    }


def vocab_questions(u: dict) -> list[dict]:
    result = []
    vocab = u['vocab']
    for i, (term, meaning) in enumerate(vocab):
        options = [m for _, m in vocab if m != meaning][:3]
        correct = i % 4
        options.insert(correct, meaning)
        result.append(
            mcq((
                f'What does “{term}” mean in this unit?',
                options,
                correct,
                f'{term}: {meaning}. Hãy ghi nhớ từ trong ngữ cảnh của bài học.',
            ))
        )
    return result


def comprehension(passage: str, questions: list[tuple]) -> dict:
    return {
        'type': 'reading',
        'question': 'Read the supplementary text and answer the questions.',
        'passage': passage,
        'questions': [
            {
                'question': q[0],
                'options': list(q[1]),
                'correct': int(q[2]),
                'explanation': q[3],
            }
            for q in questions
        ],
    }


def make_content(grade: int, n: int, part: int, title: str, sections: list[dict], practice: list[dict], exercises: list[dict]) -> dict:
    sec_list = deepcopy(sections)
    sec_list.append({
        'heading': 'Nguồn và cách sử dụng',
        'content': (
            f'<p>Bài bổ trợ tự biên soạn bám sát chủ đề và trọng tâm chương trình Global Success {grade}, Unit {n}. '
            'Hội thoại, bài đọc, lời thoại nghe, bài tập và bài mẫu là nội dung học tập độc lập, không phải bản chép nguyên văn hay đáp án chính thức của SGK.</p>'
            '<p><a href="https://gs.hoclieu.vn/">Học liệu Global Success của nhà xuất bản</a>.</p>'
        ),
    })
    prac = deepcopy(practice)
    exs = deepcopy(exercises)
    for label, items in [('practice', prac), ('ex', exs)]:
        for i, item in enumerate(items, 1):
            item['id'] = f'anh{grade}-unit-{n}-p{part}-{label}{i}'
    return {
        'theory': {'title': title, 'sections': sec_list},
        'practice': prac,
        'exercises': exs,
        'practice_heading': 'Luyện tập có hướng dẫn',
        'exercises_heading': 'Tự luyện và vận dụng',
    }


def build_unit_parts(grade: int, n: int, u: dict) -> dict[int, dict]:
    vocab_qs = vocab_questions(u)
    grammar_qs = [mcq(q) for q in u['grammar_questions']]
    pron_title, pron_note = u['pronunciation']
    speak_task, speak_model, speak_method = u['speaking']
    write_task, write_method, write_model = u['writing']

    parts: dict[int, dict] = {}

    parts[1] = make_content(
        grade, n, 1, f'Getting Started: {u["title"]}',
        [
            section('1. Khởi động', f'Chủ đề: {u["title"]}. Ghi nhanh ba từ vựng hoặc ý tưởng em đã biết liên quan đến chủ đề này.'),
            section('2. Hội thoại tự biên soạn', u['dialogue']),
            section('3. Khai thác hội thoại', 'Xác định nhân vật, chủ đề chính và các cụm từ nổi bật. Tập đọc lại theo cặp rồi thay đổi 1–2 chi tiết để tự tạo hội thoại mới.'),
            section('4. Ngôn ngữ trọng tâm trong Unit', u['grammar'] + '\n' + '; '.join(f'{w}: {m}' for w, m in u['vocab'])),
        ],
        vocab_qs[:3],
        vocab_qs[3:] + [
            essay(
                'Summarise the dialogue in 2–3 sentences: who is speaking and what are they discussing?',
                'Tóm tắt ngắn gọn người nói, chủ đề chính và một chi tiết cụ thể từ hội thoại.',
            ),
            essay(
                f'Write a short 4-turn dialogue about {u["title"]} using at least two unit expressions.',
                'Dùng tối thiểu hai từ/cụm từ mới trong danh sách từ vựng của Unit.',
            ),
        ],
    )

    parts[2] = make_content(
        grade, n, 2, f'Vocabulary and Pronunciation: {u["title"]}',
        [
            section('1. Từ vựng cốt lõi', '\n'.join(f'{w} — {m}' for w, m in u['vocab'])),
            section('2. Học từ trong ngữ cảnh', u['dialogue'] + '\nChọn ba từ mới và tự đặt ba câu có ngữ cảnh rõ ràng.'),
            section('3. Pronunciation: ' + pron_title, pron_note),
            section('4. Cách tự luyện phát âm', 'Dùng thẻ Flashcard bên dưới để nghe mẫu, đánh dấu trọng âm/âm khó và đọc lặp lại nhiều lần.'),
        ],
        [{'type': 'flashcard', 'term': w, 'meaning': m} for w, m in u['vocab']] + vocab_qs,
        vocab_qs + [
            essay(
                'Write three original sentences using three different words or phrases from the vocabulary list.',
                'Chú ý chia thì đúng, đúng từ loại và nghĩa tự nhiên.',
            ),
        ],
    )

    parts[3] = make_content(
        grade, n, 3, f'Grammar: {u["grammar"]}',
        [section(f'{i}. {h}', t) for i, (h, t) in enumerate(u['rules'], 1)] + [
            section('Chiến lược làm bài', 'Đọc hết câu để xác định ngữ cảnh/thời gian/từ loại → chọn cấu trúc phù hợp → kiểm tra lại chủ ngữ số ít/số nhiều và dạng động từ.'),
        ],
        grammar_qs,
        grammar_qs + [
            essay(
                f'Write two sentences about {u["title"]} using {u["grammar"]}. Explain your grammar choices in Vietnamese.',
                '\n'.join(t for _, t in u['rules']),
            ),
        ],
    )

    parts[4] = make_content(
        grade, n, 4, f'Reading: {u["title"]}',
        [
            section('1. Trước khi đọc', 'Đọc lướt để nắm ý chính (skimming), sau đó đọc kỹ tìm từ khóa và bằng chứng cho từng câu hỏi (scanning).'),
            section('2. Bài đọc bổ trợ', u['reading']),
            section('3. Sau khi đọc', 'Tóm tắt đoạn văn bằng 1–2 câu của riêng em và ghi lại hai cụm từ hữu ích.'),
        ],
        [{'type': 'reading', 'title': u['title'], 'text': u['reading']}] + [mcq(q) for q in u['reading_questions']],
        [
            comprehension(u['reading'], u['reading_questions']),
            essay(
                'Summarise the main idea of the passage in two sentences and mention one supporting detail.',
                'Một câu ý chính, một câu chi tiết dẫn chứng; không tự thêm thông tin ngoài bài đọc.',
            ),
        ],
    )

    parts[5] = make_content(
        grade, n, 5, f'Speaking: {u["title"]}',
        [
            section('1. Nhiệm vụ nói', speak_task),
            section('2. Gợi ý triển khai', speak_method),
            section('3. Bài mẫu tham khảo', speak_model),
            section('4. Luyện tập & tự đánh giá', 'Chuẩn bị ý chính trong 1 phút, tập nói 1–2 phút, ghi âm lại nếu có thể để kiểm tra tốc độ và phát âm.\n' + RUBRIC),
        ],
        [
            mcq((
                'Which strategy makes a speaking answer clearer and more convincing?',
                [
                    'Giving reasons and a concrete example',
                    'Repeating one sentence several times',
                    'Talking about an unrelated topic',
                    'Stopping without explaining your idea',
                ],
                0,
                'Đưa lý do rõ ràng kèm ví dụ cụ thể giúp câu trả lời mạch lạc và thuyết phục.',
            ))
        ] + vocab_qs[:2],
        [
            essay(speak_task, speak_model + '\nPhát triển ý riêng từ cấu trúc mẫu.'),
            essay('Write one follow-up question you could ask a partner after their talk.', 'Câu hỏi nên mở (What/Why/How) và liên quan trực tiếp đến chủ đề.'),
        ],
    )

    parts[6] = make_content(
        grade, n, 6, f'Listening: {u["title"]}',
        [
            section('1. Trước khi nghe', 'Đọc trước câu hỏi để dự đoán thông tin cần tìm (thời gian, con số, hành động, ý kiến).'),
            section('2. Nghe hai lượt', 'Nhấn nút loa ở phần luyện tập bên dưới để nghe giọng đọc tổng hợp trình duyệt (lời thoại tự biên soạn, không phải audio SGK). Lượt 1 nghe ý chính, lượt 2 bắt chi tiết.'),
            {
                'heading': '3. Đối chiếu bản chép lời sau khi nghe',
                'content': f'<details><summary>Mở bản chép lời</summary><p>{escape(u["listening"])}</p></details>',
            },
            section('4. Sau khi nghe', 'Đối chiếu đáp án với bằng chứng trong bản chép lời và đọc nhại theo 2 câu quan trọng.'),
        ],
        [{**mcq(q), 'type': 'audio', 'term': u['listening']} for q in u['listening_questions']],
        [
            comprehension(u['listening'], u['listening_questions']),
            essay(
                'Retell the main message and two specific details from the listening transcript.',
                'Giữ đúng thông tin trong lời thoại, không thêm con số hay sự kiện không được nhắc đến.',
            ),
        ],
    )

    parts[7] = make_content(
        grade, n, 7, f'Writing: {u["title"]}',
        [
            section('1. Mục tiêu và đề bài', write_task),
            section('2. Lập dàn ý', write_method),
            section('3. Bài mẫu tự biên soạn', write_model),
            section('4. Tự kiểm tra và sửa bài', RUBRIC),
        ],
        vocab_qs[:2] + grammar_qs[:2],
        grammar_qs[:2] + [
            essay(write_task, write_method),
            essay(
                'Review your draft and note two improvements you made to grammar, vocabulary, or linking.',
                'Ghi rõ câu trước khi sửa, câu sau khi sửa và lý do chỉnh sửa.',
            ),
        ],
    )

    return parts


def write_unit(grade: int, n: int, u: dict, lesson_id_override: int | None = None) -> None:
    directory = CONTENT / f'anh{grade}'
    parents = []
    for p in sorted(directory.glob(f'anh{grade}-unit-{n}-*.json')):
        data = json.loads(p.read_text(encoding='utf-8'))
        if 'lessons' in data:
            parents.append((p, data))
    if len(parents) != 1:
        raise RuntimeError(f'Expected 1 parent unit file for grade {grade} unit {n}, found {len(parents)}')

    parent_path, doc = parents[0]
    lesson = doc['lessons'][0]
    lesson['name'] = lesson['chapter'] = f'Unit {n}: {u["title"]}'
    lesson['description'] = f'{u["title"]}: {u["grammar"]}; luyện từ vựng, phát âm và 4 kỹ năng.'
    if lesson_id_override is not None:
        lesson['lesson_id'] = lesson_id_override

    parts = build_unit_parts(grade, n, u)
    existing_subs = {s['order']: s for s in lesson.get('sub_lessons', [])}
    new_subs = []
    for order in range(1, 8):
        suffix, part_name = PARTS[order]
        existing = existing_subs.get(order, {})
        sub_id = existing.get('id', f'anh{grade}-unit-{n}-p{order}')
        sub_slug = existing.get('slug', f'p{order}-{suffix}')
        filename = existing.get('file', f'anh{grade}-unit-{n}-p{order}-{suffix}.json')
        save(
            directory / filename,
            {
                'id': sub_id,
                'name': f'Part {order}: {part_name}',
                'content': parts[order],
            },
        )
        new_subs.append({
            'id': sub_id,
            'name': f'Part {order}: {part_name}',
            'slug': sub_slug,
            'file': filename,
            'order': order,
            'duration_minutes': 60 if order == 7 else 45,
            'difficulty_level': 'hard' if order == 7 else 'medium',
            'description': (
                u['grammar'] if order == 3
                else u['writing'][0] if order == 7
                else f'{part_name}: {u["title"]}'
            ),
        })

    lesson['sub_lessons'] = new_subs
    lesson['duration_minutes'] = sum(s['duration_minutes'] for s in new_subs)
    save(parent_path, doc)


def update_anh10_review_order() -> None:
    review_orders = {1: 4, 2: 7, 3: 11, 4: 14}
    for num, order in review_orders.items():
        path = CONTENT / 'anh10' / f'anh10-review-{num}.json'
        doc = json.loads(path.read_text(encoding='utf-8'))
        doc['lessons'][0]['lesson_id'] = order
        save(path, doc)


def main() -> None:
    unit_orders_10 = [1, 2, 3, 5, 6, 8, 9, 10, 12, 13]
    for n, u in enumerate(G10, 1):
        write_unit(10, n, u, lesson_id_override=unit_orders_10[n - 1])
    update_anh10_review_order()

    for fix in G78:
        write_unit(fix['grade'], fix['unit'], fix)

    print('Built 70 Grade 10 parts (Units 1–10 + ordered reviews), 7 Grade 7 Unit 1 parts, and 21 Grade 8 parts (Units 10–12).')


if __name__ == '__main__':
    main()
