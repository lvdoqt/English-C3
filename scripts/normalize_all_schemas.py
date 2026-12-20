"""Normalize legacy exercise and practice schemas across grades 6–12.

Does NOT modify Grade 11 managed sub-lessons/reviews or Grade 12 managed Parts 7–9
owned by scripts/build_global_success.py.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'src' / 'content'
GRADES = [6, 7, 8, 9, 10, 11, 12]


def is_managed_by_global_success(grade: int, filename: str) -> bool:
    m = re.fullmatch(rf'anh{grade}-unit-(\d+)-p(\d+)-.+\.json', filename)
    if grade == 11 and (m or re.fullmatch(r'anh11-review-[1-4]\.json', filename)):
        return True
    if grade == 12 and m and int(m[1]) >= 2 and int(m[2]) in (7, 8, 9):
        return True
    return False


def normalize_item(item: dict, is_practice: bool, stats: dict[str, int]) -> tuple[dict, bool]:
    changed = False
    kind = item.get('type')

    if is_practice:
        if kind is None and isinstance(item.get('options'), list) and len(item['options']) >= 2:
            item['type'] = 'mcq'
            stats['practice_none_to_mcq'] += 1
            return item, True
        if kind == 'reading' and not item.get('text') and item.get('passage'):
            item['text'] = item['passage']
            stats['practice_reading_passage_to_text'] += 1
            return item, True
        return item, False

    # Exercise normalizations
    if kind == 'msq':
        corr = item.get('correct')
        if type(corr) is int:
            item['type'] = 'mcq'
            if not item.get('question') and item.get('question_text'):
                item['question'] = item['question_text']
            stats['msq_int_to_mcq'] += 1
            changed = True
        elif isinstance(corr, list) and corr and all(isinstance(x, str) for x in corr):
            opts = item.get('options', [])
            item = {
                **({'id': item['id']} if item.get('id') else {}),
                'type': 'fib',
                'question_text': item.get('question_text') or item.get('question') or 'Điền từ thích hợp:',
                'sentences': [re.sub(r'_{2,}', f'{{{i}}}', str(opt), count=1) for i, opt in enumerate(opts)],
                'blanks': list(corr),
                'explanation': item.get('explanation', ''),
            }
            stats['msq_strlist_to_fib'] += 1
            changed = True
    elif kind == 'short-answer':
        item['type'] = 'sa'
        stats['short_answer_to_sa'] += 1
        changed = True
    elif kind == 'true-false':
        corr_bool = bool(item.get('correct'))
        item = {
            **({'id': item['id']} if item.get('id') else {}),
            'type': 'mcq',
            'question': item.get('question') or item.get('question_text') or '',
            'options': ['True (Đúng)', 'False (Sai)'],
            'correct': 0 if corr_bool else 1,
            'explanation': item.get('explanation', ''),
        }
        stats['true_false_to_mcq'] += 1
        changed = True
    elif kind == 'multiple-select':
        item['type'] = 'msq'
        stats['multiple_select_to_msq'] += 1
        changed = True
    elif kind == 'essay' and not item.get('question') and item.get('question_text'):
        item['question'] = item['question_text']
        if not item.get('answer_guide') and item.get('sample_answer'):
            item['answer_guide'] = item['sample_answer']
        if not item.get('explanation') and item.get('sample_answer'):
            item['explanation'] = item['sample_answer']
        stats['essay_question_text_fix'] += 1
        changed = True
    elif kind == 'sa' and item.get('correct') is None and item.get('answer') is None and item.get('answer_guide'):
        item['type'] = 'essay'
        if not item.get('question') and item.get('question_text'):
            item['question'] = item['question_text']
        stats['sa_open_to_essay'] += 1
        changed = True
    elif kind == 'reading' and (not item.get('questions') or not item.get('passage')) and item.get('answer_guide'):
        item['type'] = 'essay'
        if not item.get('question') and item.get('question_text'):
            item['question'] = item['question_text']
        stats['reading_open_to_essay'] += 1
        changed = True

    return item, changed


def main() -> None:
    stats = {
        'files_updated': 0,
        'practice_none_to_mcq': 0,
        'practice_reading_passage_to_text': 0,
        'msq_int_to_mcq': 0,
        'msq_strlist_to_fib': 0,
        'short_answer_to_sa': 0,
        'true_false_to_mcq': 0,
        'multiple_select_to_msq': 0,
        'essay_question_text_fix': 0,
        'sa_open_to_essay': 0,
        'reading_open_to_essay': 0,
    }

    for grade in GRADES:
        directory = CONTENT / f'anh{grade}'
        for path in sorted(directory.glob('*.json')):
            if is_managed_by_global_success(grade, path.name):
                continue
            doc = json.loads(path.read_text(encoding='utf-8'))
            file_changed = False

            containers = []
            if isinstance(doc.get('lessons'), list):
                for lesson in doc['lessons']:
                    if isinstance(lesson.get('content'), dict):
                        containers.append(lesson['content'])
            elif isinstance(doc.get('content'), dict):
                containers.append(doc['content'])

            for c in containers:
                if isinstance(c.get('practice'), list):
                    new_p = []
                    for item in c['practice']:
                        norm, ch = normalize_item(item, True, stats)
                        file_changed = file_changed or ch
                        new_p.append(norm)
                    c['practice'] = new_p
                if isinstance(c.get('exercises'), list):
                    new_e = []
                    for item in c['exercises']:
                        norm, ch = normalize_item(item, False, stats)
                        file_changed = file_changed or ch
                        new_e.append(norm)
                    c['exercises'] = new_e

            if file_changed:
                path.write_text(json.dumps(doc, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
                stats['files_updated'] += 1

    print('Schema normalization complete:', json.dumps(stats, ensure_ascii=False))


if __name__ == '__main__':
    main()
