"""Validate lesson wiring and the exercises maintained by build_global_success.py."""
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'src/content'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def check_questions(items, location, practice=False):
    ids = set()
    for q in items:
        identifier = q.get('id')
        require(identifier and identifier not in ids, f'{location}: missing/duplicate exercise id')
        ids.add(identifier)
        kind = q.get('type')
        allowed = ({'mcq', 'audio', 'flashcard', 'reading', 'matching', 'fib', 'sa'}
                   if practice else {'mcq', 'reading', 'essay', 'matching', 'fib', 'sa'})
        require(kind in allowed, f'{location}: unsupported {kind}')
        if kind in {'mcq', 'audio'}:
            require(q.get('question') and q.get('explanation'), f'{location}: missing question/explanation')
            options = q.get('options', [])
            require(len(options) >= 2 and len(set(options)) == len(options), f'{location}: invalid options')
            require(type(q.get('correct')) is int and 0 <= q['correct'] < len(options), f'{location}: invalid answer index')
        if kind == 'audio':
            require(q.get('audio') or q.get('term'), f'{location}: no audio or TTS text')
        elif kind == 'flashcard':
            require(q.get('term') and q.get('meaning'), f'{location}: incomplete flashcard')
        elif kind == 'reading':
            require(q.get('text') if practice else q.get('passage'), f'{location}: missing passage')
            if not practice:
                require(q.get('questions'), f'{location}: missing reading questions')
                check_questions([{**sub, 'type': 'mcq', 'id': str(i)} for i, sub in enumerate(q['questions'])], location)
        elif kind == 'essay':
            require(q.get('question') and q.get('answer_guide') and q.get('explanation'), f'{location}: incomplete open task')
        elif kind == 'matching':
            require(isinstance(q.get('pairs'), list) and len(q['pairs']) > 0, f'{location}: missing pairs')
        elif kind == 'fib':
            require(isinstance(q.get('sentences'), list) and isinstance(q.get('blanks'), list) and len(q['blanks']) > 0,
                    f'{location}: incomplete fib')
        elif kind == 'sa':
            require(q.get('correct') is not None or q.get('answer') is not None, f'{location}: missing sa answer')


def main():
    lesson_ids, route_ids, body_hashes = set(), set(), set()
    units, linked, managed, exercises = 0, 0, 0, 0
    for grade in (11, 12):
        directory = CONTENT / f'anh{grade}'
        files = {p.name: json.loads(p.read_text(encoding='utf-8')) for p in directory.glob('*.json')}
        for filename, doc in files.items():
            for lesson in doc.get('lessons', []):
                require(lesson['id'] not in lesson_ids, f'Duplicate lesson: {lesson["id"]}')
                lesson_ids.add(lesson['id'])
                if not re.fullmatch(rf'anh{grade}-unit-\d+', lesson['id']):
                    continue
                units += 1
                subs = lesson.get('sub_lessons', [])
                require([s['order'] for s in subs] == list(range(1, 10)), f'{filename}: expected 9 ordered parts')
                for sl in subs:
                    linked += 1
                    require(sl['file'] in files, f'{filename}: missing {sl["file"]}')
                    body = files[sl['file']]
                    # Legacy grade 12 bodies omit id; the parent supplies the route identity.
                    require(body.get('id', sl['id']) == sl['id'] and body.get('content', {}).get('theory', {}).get('sections'), f'{filename}: invalid sublesson {sl["id"]}')
                    route = (lesson['id'], sl['slug'])
                    require(route not in route_ids, f'Duplicate route: {route}')
                    route_ids.add(route)
        for filename, doc in files.items():
            match = re.fullmatch(rf'anh{grade}-unit-(\d+)-p(\d+)-.+\.json', filename)
            owned = match and (grade == 11 or int(match[1]) >= 2 and int(match[2]) in (7, 8, 9))
            if not owned and not (grade == 11 and re.fullmatch('anh11-review-[1-4].json', filename)):
                continue
            managed += 1
            if owned:
                require(doc.get('id') == f'anh{grade}-unit-{match[1]}-p{match[2]}', f'{filename}: invalid managed lesson id')
            body = doc['content'] if owned else doc['lessons'][0]['content']
            require(len(body['theory']['sections']) >= 3, f'{filename}: insufficient sections')
            require('Nguồn' in body['theory']['sections'][-1]['heading'], f'{filename}: missing provenance')
            require(body.get('practice') and body.get('exercises'), f'{filename}: empty practice/exercises')
            check_questions(body['practice'], filename, practice=True)
            check_questions(body['exercises'], filename)
            exercises += len(body['exercises'])
            if grade == 11 and match:
                text = json.dumps(body['theory'], ensure_ascii=False)
                require('Life Stories' not in text and 'Marie Curie' not in text and 'Steve Jobs' not in text,
                        f'{filename}: copied biography template')
                # Ignore the title/source: detect identical teaching sections under different unit names.
                fingerprint = hashlib.sha256(json.dumps(body['theory']['sections'][:-1], sort_keys=True).encode()).hexdigest()
                require(fingerprint not in body_hashes, f'{filename}: duplicate teaching body')
                body_hashes.add(fingerprint)
    require(units == 20 and linked == 180, f'Expected 20 units / 180 parts, found {units}/{linked}')
    require(managed == 121, f'Expected 121 maintained lesson/review files, found {managed}')
    for n, (first, last, order) in enumerate([(1, 3, 4), (4, 5, 7), (6, 8, 11), (9, 10, 14)], 1):
        lesson = json.loads((CONTENT / 'anh11' / f'anh11-review-{n}.json').read_text(encoding='utf-8'))['lessons'][0]
        require(f'Units {first}–{last}' in lesson['name'] and lesson['lesson_id'] == order, f'Review {n}: wrong coverage/order')
    from global_success_11 import UNITS as G11
    from global_success_12 import UNITS as G12
    for grade, data in [(11, G11), (12, G12)]:
        for n, u in enumerate(data, 1):
            if 'writing' not in u:
                continue
            bounds = re.search(r'(\d+)–(\d+) words', u['writing'][0])
            if bounds:
                count = len(u['writing'][2].split())
                require(int(bounds[1]) <= count <= int(bounds[2]), f'Grade {grade} Unit {n}: sample has {count} words, expected {bounds[0]}')
    print(f'PASS: {units} units, {linked} linked parts, {managed} maintained files, {exercises} exercise blocks; answer schemas, unique content, review coverage and sample word counts checked.')


if __name__ == '__main__':
    main()
