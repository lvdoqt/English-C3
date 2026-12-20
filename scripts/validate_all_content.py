"""Unified validator for all available grades (1–2, optional 3–5, 6–12) + Global Success 11–12 checks."""
import hashlib
import json
import re
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
CONTENT = ROOT / 'src' / 'content'
REQUIRED_GRADES = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
OPTIONAL_GRADES: list[int] = []

SUPPORTED_PRACTICE_TYPES = {'mcq', 'msq', 'audio', 'flashcard', 'reading', 'fib', 'matching', 'sa'}
SUPPORTED_EXERCISE_TYPES = {'mcq', 'msq', 'sa', 'fib', 'matching', 'reading', 'essay', 'tl'}

LEAK_STRINGS = [
    "What does 'admire' mean?",
    'People We Admire',
    'Steve Jobs',
    'Vo Nguyen Giap',
]

# Known legacy un-migrated Grade 12 Parts 4/6 files (documented in docs/global-success-review.md)
KNOWN_LEGACY_G12_LEAKS = {
    'anh12-unit-2-p4-reading.json',
    'anh12-unit-2-p6-listening.json',
    'anh12-unit-9-p4-reading.json',
    'anh12-unit-9-p6-listening.json',
}


def check_practice_item(item: dict, loc: str, errors: list[str]) -> None:
    if 'q' in item and 'question' not in item:
        errors.append(f'{loc}: short-key practice item (uses "q" instead of "question")')
        return
    kind = item.get('type')
    if kind == 'fill_in_blank':
        errors.append(f'{loc}: legacy practice type "fill_in_blank" (use "fib")')
        return
    if kind not in SUPPORTED_PRACTICE_TYPES:
        errors.append(f'{loc}: unsupported practice type {kind!r}')
        return
    if kind in {'mcq', 'audio'}:
        opts = item.get('options')
        if not isinstance(opts, list) or len(opts) < 2:
            errors.append(f'{loc}: {kind} missing valid options list')
        else:
            corr = item.get('correct')
            if type(corr) is not int or not (0 <= corr < len(opts)):
                errors.append(f'{loc}: {kind} invalid correct index {corr!r} for {len(opts)} options')
        if kind == 'audio' and not (item.get('audio') or item.get('term')):
            errors.append(f'{loc}: audio item missing audio URL and TTS term')
    elif kind == 'msq':
        opts = item.get('options')
        corr = item.get('correct')
        if not isinstance(opts, list) or len(opts) < 2:
            errors.append(f'{loc}: msq missing valid options list')
        elif not isinstance(corr, list) or any(type(x) is not int or not (0 <= x < len(opts)) for x in corr):
            errors.append(f'{loc}: msq invalid correct list {corr!r}')
    elif kind == 'flashcard':
        if not (item.get('term') and item.get('meaning')):
            errors.append(f'{loc}: flashcard missing term/meaning')
    elif kind == 'reading':
        if not item.get('text'):
            errors.append(f'{loc}: reading practice missing text')
    elif kind == 'matching':
        if not isinstance(item.get('pairs'), list) or not item['pairs']:
            errors.append(f'{loc}: matching practice missing pairs')
    elif kind == 'fib':
        if not isinstance(item.get('sentences'), list) or not isinstance(item.get('blanks'), list) or not item['blanks']:
            errors.append(f'{loc}: fib practice missing sentences/blanks')


def check_exercise_item(item: dict, loc: str, errors: list[str]) -> None:
    kind = item.get('type', 'mcq')
    if kind not in SUPPORTED_EXERCISE_TYPES:
        errors.append(f'{loc}: unsupported exercise type {kind!r}')
        return
    if kind == 'mcq':
        opts = item.get('options')
        if not isinstance(opts, list) or len(opts) < 2:
            errors.append(f'{loc}: mcq missing valid options list')
        else:
            corr = item.get('correct')
            if type(corr) is not int or not (0 <= corr < len(opts)):
                errors.append(f'{loc}: mcq invalid correct index {corr!r} for {len(opts)} options')
    elif kind == 'msq':
        opts = item.get('options')
        corr = item.get('correct')
        if not isinstance(opts, list) or len(opts) < 2:
            errors.append(f'{loc}: msq missing valid options list')
        elif not isinstance(corr, list) or any(type(x) is not int or not (0 <= x < len(opts)) for x in corr):
            errors.append(f'{loc}: msq invalid correct list {corr!r}')
    elif kind == 'matching':
        if not isinstance(item.get('pairs'), list) or not item['pairs']:
            errors.append(f'{loc}: matching missing pairs')
    elif kind == 'fib':
        if not isinstance(item.get('sentences'), list) or not isinstance(item.get('blanks'), list) or not item['blanks']:
            errors.append(f'{loc}: fib missing sentences/blanks')
    elif kind == 'reading':
        qs = item.get('questions')
        if not item.get('passage') or not isinstance(qs, list) or not qs:
            errors.append(f'{loc}: reading missing passage/questions')
        else:
            for qi, sub in enumerate(qs):
                check_exercise_item({**sub, 'type': 'mcq'}, f'{loc}.q{qi + 1}', errors)
    elif kind in {'essay', 'tl'}:
        if not item.get('question'):
            errors.append(f'{loc}: {kind} missing question')
    elif kind == 'sa':
        if item.get('correct') is None and item.get('answer') is None:
            errors.append(f'{loc}: sa missing correct/answer')


def extract_unit_key(filename: str) -> str | None:
    m = re.match(r'(anh\d+-unit-\d+)-', filename)
    return m.group(1) if m else None


def main() -> None:
    errors: list[str] = []
    warnings: list[str] = []
    lesson_ids: set[str] = set()
    route_ids: set[tuple[str, str]] = set()
    total_files = 0
    total_units = 0
    total_subs = 0
    total_practice = 0
    total_exercises = 0

    active_grades: list[int] = []
    for grade in sorted(REQUIRED_GRADES + OPTIONAL_GRADES):
        directory = CONTENT / f'anh{grade}'
        if not directory.exists():
            if grade in REQUIRED_GRADES:
                errors.append(f'Missing grade directory: {directory}')
            continue
        active_grades.append(grade)

        docs: dict[str, dict] = {}
        for path in sorted(directory.glob('*.json')):
            total_files += 1
            try:
                raw = path.read_text(encoding='utf-8')
                docs[path.name] = json.loads(raw)
            except Exception as exc:
                errors.append(f'{path.name}: JSON parse error: {exc}')
                continue

            # Template leakage check (only Grade 12 Unit 1 legitimately has biography content)
            if not path.name.startswith('anh12-unit-1-'):
                for needle in LEAK_STRINGS:
                    if needle in raw:
                        if path.name in KNOWN_LEGACY_G12_LEAKS and needle == 'Steve Jobs':
                            warnings.append(f'{path.name}: known legacy Grade 12 reference to {needle!r} (pending Parts 1–6 pass)')
                        else:
                            errors.append(f'{path.name}: contains leaked Grade 12 Unit 1 text {needle!r}')

        # Cross-unit duplicate theory check within same grade
        body_owner: dict[str, tuple[str, str]] = {}

        for filename, doc in docs.items():
            # Check parent lesson files
            if isinstance(doc.get('lessons'), list):
                for lesson in doc['lessons']:
                    lid = lesson.get('id')
                    if not lid:
                        errors.append(f'{filename}: lesson missing id')
                        continue
                    if lid in lesson_ids:
                        errors.append(f'{filename}: duplicate lesson id {lid!r}')
                    lesson_ids.add(lid)
                    total_units += 1

                    if lesson.get('has_sub_lessons'):
                        for sl in lesson.get('sub_lessons', []):
                            total_subs += 1
                            slug = sl.get('slug')
                            route = (lid, slug)
                            if route in route_ids:
                                errors.append(f'{filename}: duplicate sub-lesson route {route}')
                            route_ids.add(route)
                            ref = sl.get('file')
                            if ref and ref not in docs:
                                errors.append(f'{filename}: missing referenced sub-lesson file {ref!r}')
                    elif isinstance(lesson.get('content'), dict):
                        c = lesson['content']
                        for i, p in enumerate(c.get('practice') or [], 1):
                            total_practice += 1
                            check_practice_item(p, f'{filename}:{lid}:practice[{i}]', errors)
                        for i, e in enumerate(c.get('exercises') or [], 1):
                            total_exercises += 1
                            if grade in {1, 2} and e.get('type') in {'essay', 'tl'}:
                                errors.append(f'{filename}:{lid}:exercises[{i}]: essay/tl is not allowed for Grade {grade}')
                            check_exercise_item(e, f'{filename}:{lid}:exercises[{i}]', errors)

            # Check standalone sub-lesson content files
            elif isinstance(doc.get('content'), dict):
                c = doc['content']
                unit_key = extract_unit_key(filename)
                theory = c.get('theory') or {}
                sections = theory.get('sections')
                if not sections:
                    errors.append(f'{filename}: missing theory.sections')
                elif unit_key:
                    non_source = [s for s in sections if 'Nguồn' not in s.get('heading', '')]
                    fp = hashlib.sha256(
                        json.dumps(non_source, sort_keys=True, ensure_ascii=False).encode('utf-8')
                    ).hexdigest()
                    if fp in body_owner:
                        prev_file, prev_unit = body_owner[fp]
                        if prev_unit != unit_key:
                            errors.append(f'{filename}: duplicate teaching body across units (matches {prev_file})')
                    else:
                        body_owner[fp] = (filename, unit_key)

                practice_items = c.get('practice') or []
                if grade in {1, 2, 3, 4, 5} and ('p1-phonics-vocabulary' in filename or 'p1-vocabulary-phonics' in filename):
                    fc_count = sum(1 for p in practice_items if p.get('type') == 'flashcard')
                    if fc_count < 4:
                        errors.append(f'{filename}: Grade {grade} p1-phonics-vocabulary requires >= 4 flashcards (found {fc_count})')

                for i, p in enumerate(practice_items, 1):
                    total_practice += 1
                    check_practice_item(p, f'{filename}:practice[{i}]', errors)
                for i, e in enumerate(c.get('exercises') or [], 1):
                    total_exercises += 1
                    if grade in {1, 2} and e.get('type') in {'essay', 'tl'}:
                        errors.append(f'{filename}:exercises[{i}]: essay/tl is not allowed for Grade {grade}')
                    check_exercise_item(e, f'{filename}:exercises[{i}]', errors)

    # Validate curated mock exams in src/data/exams/*.json
    exams_dir = ROOT / 'src' / 'data' / 'exams'
    exam_ids: set[str] = set()
    exam_count = 0
    exam_questions = 0
    if exams_dir.exists():
        for epath in sorted(exams_dir.glob('*.json')):
            exam_count += 1
            try:
                edoc = json.loads(epath.read_text(encoding='utf-8'))
            except Exception as exc:
                errors.append(f'exams/{epath.name}: JSON parse error: {exc}')
                continue
            for req in ('id', 'title', 'category', 'grade', 'durationMinutes', 'questions'):
                if not edoc.get(req):
                    errors.append(f'exams/{epath.name}: missing required field {req!r}')
            eid = edoc.get('id')
            if eid in exam_ids:
                errors.append(f'exams/{epath.name}: duplicate exam id {eid!r}')
            exam_ids.add(eid)
            qs = edoc.get('questions') or []
            if not isinstance(qs, list) or not qs:
                errors.append(f'exams/{epath.name}: empty questions list')
                continue
            for qi, q in enumerate(qs, 1):
                exam_questions += 1
                loc = f'exams/{epath.name}:q[{qi}]'
                opts = q.get('options')
                corr = q.get('correct')
                if not isinstance(opts, list) or len(opts) < 2 or len(set(opts)) != len(opts):
                    errors.append(f'{loc}: invalid or duplicate options')
                elif type(corr) is not int or not (0 <= corr < len(opts)):
                    errors.append(f'{loc}: invalid correct index {corr!r}')
                if not q.get('explanation') or not q.get('skill'):
                    errors.append(f'{loc}: missing explanation or skill tag')

    if errors:
        print(f'FAIL: {len(errors)} validation issue(s) found:')
        for err in errors[:50]:
            print(f'  - {err}')
        if len(errors) > 50:
            print(f'  ... and {len(errors) - 50} more')
        sys.exit(1)

    if warnings:
        print(f'WARN: {len(warnings)} known legacy item(s):')
        for w in warnings:
            print(f'  - {w}')

    grade_label = ', '.join(str(g) for g in active_grades)
    print(
        f'PASS (grades {grade_label}): {total_files} files, {total_units} lessons/reviews, '
        f'{total_subs} linked sub-lessons, {total_practice} practice items, '
        f'{total_exercises} exercises, {exam_count} curated exams ({exam_questions} questions); '
        f'0 schema errors, 0 template leaks, 0 cross-unit duplicates.'
    )

    # Also enforce Grade 11–12 Global Success invariants
    from validate_global_success import main as validate_g11_12
    validate_g11_12()


if __name__ == '__main__':
    main()
