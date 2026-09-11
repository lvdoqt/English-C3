"""Build original supplementary lessons; sources and scope: docs/global-success-review.md.

Owns grade 11 Parts 1–9 and reviews, grade 12 Parts 7–9 in Units 2–10.
Grade 12 Unit 1 and other existing grade 12 parts are not overwritten.
"""
from copy import deepcopy
from html import escape
import json
from pathlib import Path
from global_success_11 import UNITS as G11
from global_success_12 import UNITS as G12

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'src/content'
PARTS = {1: ('getting-started', 'Getting Started'), 2: ('vocabulary', 'Language - Vocabulary and Pronunciation'),
         3: ('grammar', 'Language - Grammar'), 4: ('reading', 'Reading'), 5: ('speaking', 'Speaking'),
         6: ('listening', 'Listening'), 7: ('writing', 'Writing'),
         8: ('communication-culture-clil', 'Communication and Culture / CLIL'),
         9: ('looking-back-project', 'Looking Back and Project')}
BOOKS = {
    11: 'https://sqhx-hanoi.mediacdn.vn/91579363132710912/2025/11/18/5-tieng-anh-11-global-success-1763452730015508159992.pdf',
    12: 'https://thptdaosontay.hcm.edu.vn/sach-dien-tu/sach-tieng-anh-12-global-success-sach-hoc-sinh/ctmb/91401/524407',
}
RUBRIC = ('Tự đánh giá, mỗi mục 0–2 điểm: hoàn thành đúng nhiệm vụ; ý có ví dụ/bằng chứng; '
          'bố cục và liên kết; dùng từ/ngữ pháp; trình bày rõ ràng (phát âm khi nói, chính tả khi viết). '
          'Tổng 10 điểm. Chấp nhận cách diễn đạt khác đúng nghĩa; phần mềm không tự chấm bài nói/viết.')


def save(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def section(heading, text):
    return dict(heading=heading, content=''.join(f'<p>{escape(p)}</p>' for p in text.split('\n')))


def mcq(q):
    question, options, correct, explanation = q
    return dict(type='mcq', question=question, options=options, correct=correct, explanation=explanation)


def essay(question, guide):
    return dict(type='essay', question=question, answer_guide=guide, explanation=RUBRIC)


def vocab_questions(u):
    result = []
    for i, (term, meaning) in enumerate(u.get('vocab', [])):
        options = [m for _, m in u['vocab'] if m != meaning][:3]
        correct = i % 4
        options.insert(correct, meaning)
        result.append(mcq((f'What does “{term}” mean in this unit?', options, correct, f'{term}: {meaning}. Học theo cả cụm trong ngữ cảnh.')))
    return result


def content(grade, n, part, title, sections, practice, exercises):
    sections = deepcopy(sections)
    sections.append(dict(heading='Nguồn và cách sử dụng', content=(
        f'<p>Bài bổ trợ tự biên soạn theo chủ đề và mục tiêu Global Success {grade}, Unit {n}. '
        'Hội thoại, bài đọc, bài tập và bài mẫu không phải bản chép hay đáp án chính thức của SGK. '
        'Thời lượng là gợi ý tự học.</p>'
        f'<p><a href="{BOOKS[grade]}">SGK tham chiếu — Book Map, trang 4–7</a>; '
        '<a href="https://gs.hoclieu.vn/">học liệu Global Success của nhà xuất bản</a>.</p>')))
    practice, exercises = deepcopy(practice), deepcopy(exercises)
    for label, items in [('practice', practice), ('ex', exercises)]:
        for i, item in enumerate(items, 1):
            item['id'] = f'anh{grade}-unit-{n}-p{part}-{label}{i}'
    return dict(theory=dict(title=title, sections=sections), practice=practice, exercises=exercises,
                practice_heading='Luyện tập có hướng dẫn', exercises_heading='Tự luyện và vận dụng')


def writing(grade, n, u):
    task, method, model = u['writing']
    sections = [section('1. Mục tiêu và đề bài', task), section('2. Lập dàn ý', method)]
    if 'data_table' in u:
        chart = ''
        if grade == 12 and n == 4:
            chart = ('<svg viewBox="0 0 600 300" role="img" aria-label="Biểu đồ đường giả định: 2000: 30%, 2010: 40%, 2020: 55%, 2025: 60%" style="max-width:100%;height:auto;background:white;color:#172554">'
                     '<path d="M60 30V240H550" fill="none" stroke="#475569"/>'
                     '<g font-size="14" fill="currentColor"><text x="12" y="244">0%</text><text x="8" y="154">30%</text><text x="8" y="64">60%</text>'
                     '<text x="42" y="270">2000</text><text x="234" y="270">2010</text><text x="426" y="270">2020</text><text x="522" y="270">2025</text></g>'
                     '<polyline points="60,150 252,120 444,75 540,60" fill="none" stroke="#2563eb" stroke-width="3"/>'
                     '<g fill="#2563eb"><circle cx="60" cy="150" r="5"/><circle cx="252" cy="120" r="5"/><circle cx="444" cy="75" r="5"/><circle cx="540" cy="60" r="5"/></g></svg>')
        elif grade == 12 and n == 7:
            chart = ('<svg viewBox="0 0 560 270" role="img" aria-label="Biểu đồ tròn giả định: báo trực tuyến 40%, mạng xã hội 30%, truyền hình 20%, báo in 10%" style="max-width:100%;height:auto;background:white">'
                     '<path d="M130 135L130 35A100 100 0 0 1 188.78 215.90Z" fill="#2563eb"/>'
                     '<path d="M130 135L188.78 215.90A100 100 0 0 1 34.89 165.90Z" fill="#0d9488"/>'
                     '<path d="M130 135L34.89 165.90A100 100 0 0 1 71.22 54.10Z" fill="#d97706"/>'
                     '<path d="M130 135L71.22 54.10A100 100 0 0 1 130 35Z" fill="#9333ea"/>'
                     '<g font-size="15" fill="#172554"><text x="270" y="80">Online news sites: 40%</text><text x="270" y="120">Social media: 30%</text>'
                     '<text x="270" y="160">Television: 20%</text><text x="270" y="200">Printed newspapers: 10%</text></g>'
                     '<path d="M250 68v16" stroke="#2563eb" stroke-width="12"/><path d="M250 108v16" stroke="#0d9488" stroke-width="12"/>'
                     '<path d="M250 148v16" stroke="#d97706" stroke-width="12"/><path d="M250 188v16" stroke="#9333ea" stroke-width="12"/></svg>')
        table = u['data_table'].replace('<table>', '<table class="w-full text-sm border-collapse">')
        table = table.replace('<th>', '<th class="border px-3 py-2 text-left">')
        table = table.replace('<td>', '<td class="border px-3 py-2 text-left">')
        sections.append(dict(heading='Biểu đồ và số liệu giả định', content=chart + table))
    sections += [section('Bài mẫu tự biên soạn', model), section('Tự kiểm tra và sửa bài', RUBRIC)]
    questions = [mcq(q) for q in u.get('writing_questions', [])] or [mcq((
        'Which approach best fulfils this writing task?',
        ['Use the requested format and support relevant ideas with details.', 'Copy unrelated sentences to reach the word limit.',
         'Invent statistics without labelling them.', 'Ignore the reader and purpose.'], 0,
        'Cần đúng dạng bài, đúng mục đích và có chi tiết liên quan; không bịa dữ liệu.'))]
    return content(grade, n, 7, f'Writing: {u["title"]}', sections, questions,
                   questions + [essay(task, method), essay('Revise your draft. Explain two changes that improve clarity or accuracy.',
                     'Nêu câu trước/sau khi sửa và lý do. Có thể sửa mạo từ, liên kết, thì, lựa chọn từ hoặc số liệu.')])


def extensions(grade, n, u):
    function, model, task = u['communication']
    culture_title, passage, note = u['culture']
    alternatives = list(dict.fromkeys(x['communication'][0] for x in G11 + G12 if 'communication' in x and x['communication'][0] != function))
    options = alternatives[(n - 1) % (len(alternatives) - 2):][:3]
    answer = n % 4
    options.insert(answer, function)
    questions = [mcq((f'What is the main function of this exchange? “{model}”',
        options, answer,
        f'Mẫu hội thoại thực hiện chức năng: {function}.')),
        mcq(('Which approach is appropriate for the culture task?',
             ['Assume every person in a country behaves identically.', 'Use context and check evidence before generalising.',
              'Invent a percentage if a source is missing.', 'Treat one story as proof about everyone.'], 1,
             'Cần xét bối cảnh và bằng chứng; một ví dụ không đại diện cho tất cả.'))]
    p8 = content(grade, n, 8, f'Communication and Culture / CLIL: {u["title"]}',
        [section('1. Everyday English: ' + function, model),
         section('2. Luyện hội thoại theo cặp', task + '\nĐổi vai, thay ít nhất hai chi tiết; hỏi theo sau để duy trì hội thoại.'),
         section('3. Culture / CLIL: ' + culture_title, passage),
         section('4. Đọc hiểu và liên hệ', note + '\nNêu ý chính, giải thích một chi tiết và đặt một câu hỏi cần tìm thêm nguồn.')],
        questions, questions + [essay(task, 'Viết hội thoại 4–6 lượt; dùng mẫu câu đúng chức năng và phản hồi phù hợp.'),
        essay(f'Summarise “{culture_title}” and connect it to one local or personal example.', note)])
    grammar = [mcq(q) for q in u['grammar_questions']]
    vocabulary = vocab_questions(u)
    rules = '\n'.join(f'{h}: {t}' for h, t in u.get('rules', []))
    p9 = content(grade, n, 9, f'Looking Back and Project: {u["title"]}',
        [section('1. Nhớ lại kiến thức', f'Ngữ pháp trọng tâm: {u["grammar"]}.\n{rules}\nKhông nhìn tài liệu, ghi năm từ/cụm từ của Unit và đặt hai câu.'),
         section('2. Dự án', u['project']),
         section('3. Quy trình', 'Chọn phạm vi → chia vai → kiểm tra thông tin → làm bản nháp → nhận phản hồi → trình bày 2–3 phút. Ghi rõ dữ liệu giả định nếu không khảo sát thật.'),
         section('4. Sản phẩm và đánh giá', 'Nộp poster/slide/leaflet theo đề, danh sách nguồn và đóng góp của từng thành viên.\n' + RUBRIC)],
        grammar + vocabulary[:2], grammar + vocabulary[2:] + [essay(u['project'], 'Nêu mục tiêu, ba bước, phân công, nguồn và cách kiểm tra kết quả.'),
        essay('What did you learn, and what would you improve?', 'Nêu một điều học được, một hạn chế và một thay đổi khả thi.')])
    return {8: p8, 9: p9}


def comprehension(passage, questions):
    return dict(type='reading', question='Read the supplementary text and answer the questions.', passage=passage,
                questions=[dict(question=q[0], options=q[1], correct=q[2], explanation=q[3]) for q in questions])


def grade11_parts(n, u):
    vocabulary, grammar = vocab_questions(u), [mcq(q) for q in u['grammar_questions']]
    parts = {}
    def make(part, title, sections, practice, exercises):
        parts[part] = content(11, n, part, title, sections, practice, exercises)
    make(1, f'Getting Started: {u["title"]}',
        [section('1. Khởi động', f'Chủ đề: {u["title"]}. Ghi ba điều đã biết và một câu hỏi muốn tìm hiểu.'),
         section('2. Hội thoại tự biên soạn', u['dialogue']),
         section('3. Khai thác hội thoại', 'Xác định người nói, vấn đề và hành động tiếp theo. Đọc lại, đánh dấu từ khóa rồi đóng vai và thay một chi tiết.'),
         section('4. Ngôn ngữ trong Unit', u['grammar'] + '\n' + '; '.join(f'{w}: {m}' for w, m in u['vocab']))],
        vocabulary[:3], vocabulary[3:] + [essay('Summarise the conversation: who is speaking, what is the issue, and what happens next?',
        'Tóm tắt bằng 3–4 câu, không thêm chi tiết không có trong hội thoại.'), essay('Write a new four-turn conversation about the same topic.', 'Dùng ít nhất hai cụm từ của Unit.')])
    pron_title, pron_note = u['pronunciation']
    make(2, f'Vocabulary and Pronunciation: {u["title"]}',
        [section('1. Từ vựng cốt lõi', '\n'.join(f'{w} — {m}' for w, m in u['vocab'])),
         section('2. Ngữ cảnh', u['dialogue'] + '\nChọn hai cụm từ và viết câu mới có bối cảnh rõ.'),
         section('3. Pronunciation: ' + pron_title, pron_note),
         section('4. Cách luyện', 'Nghe audio SGK, đánh dấu trọng âm/ngữ điệu, đọc theo rồi thu âm để đối chiếu. Giọng tổng hợp chỉ hỗ trợ luyện tập, không thay audio chính thức.')],
        [dict(type='flashcard', term=w, meaning=m) for w, m in u['vocab']] + vocabulary,
        vocabulary + [essay('Write three sentences with three different expressions from the vocabulary list.', 'Kiểm tra nghĩa, từ loại và ngữ cảnh.')])
    make(3, f'Grammar: {u["grammar"]}', [section(f'{i}. {h}', t) for i, (h, t) in enumerate(u['rules'], 1)] +
        [section('Cách làm bài', 'Đọc nghĩa cả câu → xác định chủ thể/thời gian/vai trò ngữ pháp → chọn cấu trúc → đọc lại. Giải thích đáp án và một phương án sai.')],
        grammar, grammar + [essay(f'Write two sentences about {u["title"]} using {u["grammar"]}. Explain your choices in Vietnamese.',
                                 '\n'.join(t for _, t in u['rules'])), essay('Create one incorrect example and correct it. Explain the error.', 'Chỉ rõ phần sửa và lý do.')])
    make(4, f'Reading: {u["title"]}',
        [section('1. Trước khi đọc', 'Dự đoán từ chủ đề. Lượt một tìm ý chính; lượt hai tìm bằng chứng. Không chọn chỉ vì lặp một từ.'),
         section('2. Bài đọc bổ trợ', u['reading']), section('3. Sau khi đọc', 'Tóm tắt trong hai câu. Phân biệt điều tác giả nói rõ với suy luận của bạn.')],
        [dict(type='reading', title=u['title'], text=u['reading'])] + [mcq(q) for q in u['reading_questions']],
        [comprehension(u['reading'], u['reading_questions']), essay('Summarise the text in two sentences and give one short detail as evidence.', 'Một câu ý chính, một câu giải thích; không thêm thông tin trái bài.')])
    task, model, method = u['speaking']
    make(5, f'Speaking: {u["title"]}',
        [section('1. Nhiệm vụ', task), section('2. Cách triển khai', method), section('3. Mẫu tham khảo', model),
         section('4. Luyện tập và đánh giá', 'Chuẩn bị từ khóa trong một phút; nói 1–2 phút; bạn nghe đặt câu hỏi. Đổi vai, thử lại sau phản hồi.\n' + RUBRIC)],
        [mcq(('Which strategy keeps a discussion going?', ['Read an unrelated biography.', 'Ask a relevant follow-up question.', 'Ignore your partner.', 'Repeat without listening.'], 1, 'Câu hỏi liên quan giúp duy trì trao đổi.'))],
        [essay(task, model + '\nPhát triển mẫu ngắn này bằng ý riêng.'), essay('Write a follow-up question and a suitable answer.', 'Liên hệ trực tiếp đến ý vừa nghe.')])
    make(6, f'Listening: {u["title"]}',
        [section('1. Trước khi nghe', 'Đọc câu hỏi, dự đoán thông tin. Nhấn loa trong phần luyện tập để nghe giọng tổng hợp của trình duyệt.'),
         section('2. Nghe hai lượt', 'Lượt một xác định chủ đề; lượt hai ghi chi tiết. Chưa mở bản chép trước khi trả lời. Lời thoại tự biên soạn, không phải audio SGK.'),
         dict(heading='3. Đối chiếu sau khi nghe', content=f'<details><summary>Mở bản chép lời</summary><p>{escape(u["listening"])}</p></details>'),
         section('4. Sau khi nghe', 'Đối chiếu bằng chứng, nghe và đọc nhại hai câu. Nếu thiết bị không có giọng tiếng Anh, nhờ bạn/giáo viên đọc lời thoại.')],
        [{**mcq(q), 'type': 'audio', 'term': u['listening']} for q in u['listening_questions']],
        [comprehension(u['listening'], u['listening_questions']), essay('Retell the main message and two details.', 'Nêu đúng lời thoại; không thêm tên, thời gian hoặc con số không được nhắc đến.')])
    parts[7] = writing(11, n, u)
    parts.update(extensions(11, n, u))
    return parts


def write_unit(grade, n, u, parts):
    directory = CONTENT / f'anh{grade}'
    parents = [p for p in directory.glob(f'anh{grade}-unit-{n}-*.json') if 'lessons' in json.loads(p.read_text(encoding='utf-8'))]
    assert len(parents) == 1, (grade, n, parents)
    parent = parents[0]
    doc = json.loads(parent.read_text(encoding='utf-8'))
    lesson = doc['lessons'][0]
    lesson['name'] = lesson['chapter'] = f'Unit {n}: {u["title"]}'
    lesson['description'] = f'{u["title"]}: {u["grammar"]}; luyện kỹ năng và vận dụng qua dự án.'
    if grade == 11:
        lesson['lesson_id'] = [1, 2, 3, 5, 6, 8, 9, 10, 12, 13][n - 1]
    for part, body in parts.items():
        suffix, name = PARTS[part]
        identifier = f'anh{grade}-unit-{n}-p{part}'
        filename = f'{identifier}-{suffix}.json'
        save(directory / filename, dict(id=identifier, name=f'Part {part}: {name}', content=body))
        entry = next((s for s in lesson['sub_lessons'] if s['id'] == identifier), None)
        if entry is None:
            entry = dict(id=identifier)
            lesson['sub_lessons'].append(entry)
        entry.update(name=f'Part {part}: {name}', slug=f'p{part}-{suffix}', file=filename, order=part,
                     duration_minutes=60 if part == 7 else 45, difficulty_level='hard' if part == 7 else 'medium',
                     description=u['grammar'] if part == 3 else u['writing'][0] if part == 7 else f'{name}: {u["title"]}')
        entry.pop('content', None)
    lesson['sub_lessons'].sort(key=lambda s: s['order'])
    lesson['duration_minutes'] = sum(s['duration_minutes'] for s in lesson['sub_lessons'])
    save(parent, doc)


def write_grade11_reviews():
    for number, (start, end, order) in enumerate([(1, 3, 4), (4, 5, 7), (6, 8, 11), (9, 10, 14)], 1):
        path = CONTENT / 'anh11' / f'anh11-review-{number}.json'
        doc = json.loads(path.read_text(encoding='utf-8'))
        units = G11[start - 1:end]
        label = f'Review {number} (Units {start}–{end})'
        sections = [section(u['title'], u['grammar'] + '\n' + '\n'.join(t for _, t in u['rules'])) for u in units]
        sections.append(section('Ôn kỹ năng', 'Đọc/nghe lại các bài trong phạm vi ôn tập, tìm ý chính và bằng chứng. Làm lại một nhiệm vụ nói/viết, dùng rubric và so sánh với lần trước.'))
        questions = [mcq(q) for u in units for q in u['grammar_questions']] + [q for u in units for q in vocab_questions(u)[:2]]
        body = content(11, start, 0, label, sections, questions, questions + [essay(
            f'Compare two topics from Units {start}–{end} in a short paragraph.', 'Nêu liên hệ cụ thể, dùng hai cấu trúc vừa ôn và ví dụ.')])
        for key in ['practice', 'exercises']:
            for i, question in enumerate(body[key], 1):
                question['id'] = f'anh11-review-{number}-{key}-{i}'
        body['theory']['sections'][-1]['content'] = f'<p>Bài ôn bổ trợ tự biên soạn, phạm vi Units {start}–{end} theo <a href="{BOOKS[11]}">Book Map Global Success 11, trang 4–7</a>.</p>'
        doc['lessons'][0].update(name=label, chapter=label, lesson_id=order, description=f'Ôn kiến thức và kỹ năng Units {start}–{end}.', content=body, duration_minutes=135)
        save(path, doc)


def main():
    for n, u in enumerate(G11, 1):
        write_unit(11, n, u, grade11_parts(n, u))
    for n, u in enumerate(G12[1:], 2):
        write_unit(12, n, u, {7: writing(12, n, u), **extensions(12, n, u)})
    write_grade11_reviews()
    print('Built 90 grade 11 parts, 27 grade 12 parts, 4 grade 11 reviews. Grade 12 Unit 1 untouched.')


if __name__ == '__main__':
    main()
