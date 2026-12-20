"""Normalize Grade 9 (anh9) practice and exercise JSON schemas to canonical format."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ANH9_DIR = ROOT / 'src' / 'content' / 'anh9'


def ensure_unique_id(item: dict, prefix: str, index: int, seen: set[str]) -> str:
    existing = item.get('id')
    if isinstance(existing, str) and existing.strip() and existing not in seen:
        seen.add(existing)
        return existing
    candidate = f'{prefix}-{index}'
    counter = 1
    while candidate in seen:
        candidate = f'{prefix}-{index}-{counter}'
        counter += 1
    seen.add(candidate)
    return candidate


def normalize_practice_item(item: dict) -> dict:
    # Short-key MCQ / MSQ format: {q, opts, c, exp}
    if 'q' in item and 'question' not in item:
        raw_c = item['c']
        if isinstance(raw_c, list):
            return {
                **({'id': item['id']} if item.get('id') else {}),
                'type': 'msq',
                'question': item['q'],
                'options': list(item['opts']),
                'correct': [int(x) for x in raw_c],
                'explanation': item.get('exp', ''),
            }
        return {
            **({'id': item['id']} if item.get('id') else {}),
            'type': 'mcq',
            'question': item['q'],
            'options': list(item['opts']),
            'correct': int(raw_c),
            'explanation': item.get('exp', ''),
        }

    # Legacy fill_in_blank format: {type: 'fill_in_blank', question, answer, explanation}
    if item.get('type') == 'fill_in_blank':
        q_text = str(item.get('question', '')).strip()
        if re.search(r'_{2,}', q_text):
            sentence = re.sub(r'_{2,}', '{0}', q_text, count=1)
        else:
            sentence = f'{q_text} {{0}}'
        ans = str(item.get('answer', '')).strip()
        return {
            **({'id': item['id']} if item.get('id') else {}),
            'type': 'fib',
            'question_text': 'Điền từ thích hợp vào chỗ trống:',
            'sentences': [sentence],
            'blanks': [ans],
            'explanation': item.get('explanation', ''),
        }

    return item


def convert_closer_look_1_exercises(exercises: list[dict]) -> list[dict]:
    """Convert the 4 legacy custom exercise types in anh9-unit-1-p5-closer-look-1.json."""
    out: list[dict] = []
    for ex in exercises:
        t = ex.get('type')
        if t == 'matching' and not ex.get('question') and ex.get('heading'):
            out.append({
                'id': ex['id'],
                'type': 'matching',
                'question': ex['heading'],
                'pairs': ex['pairs'],
                'explanation': ex.get('explanation', 'Ghép đúng mỗi người phục vụ cộng đồng với trách nhiệm tương ứng.'),
            })
        elif t == 'vocabulary-pictures':
            out.append({
                'id': ex['id'],
                'type': 'matching',
                'question': 'Nối các từ vựng về làng nghề và cộng đồng (cột A) với nghĩa tiếng Việt tương ứng (cột B):',
                'pairs': [
                    {'left': 'artisan', 'right': 'nghệ nhân, thợ thủ công'},
                    {'left': 'handicraft', 'right': 'đồ thủ công mỹ nghệ'},
                    {'left': 'speciality food', 'right': 'đặc sản ẩm thực'},
                    {'left': 'pottery', 'right': 'đồ gốm'},
                    {'left': 'weaving', 'right': 'dệt vải'},
                    {'left': 'embroidery', 'right': 'thêu'},
                    {'left': 'wood carving', 'right': 'chạm khắc gỗ'},
                    {'left': 'silk-making', 'right': 'làm lụa'},
                    {'left': 'conical hat making', 'right': 'làm nón lá'},
                ],
                'explanation': 'Ôn lại nhóm từ vựng truyền thống và đồ thủ công mỹ nghệ trong Unit 1: Local Community.',
            })
        elif t == 'fill-in-blanks':
            qs = ex.get('questions', [])
            sentences = []
            blanks = []
            for idx, q in enumerate(qs):
                s = re.sub(r'_{2,}', f'{{{idx}}}', q['sentence'], count=1)
                sentences.append(s)
                blanks.append(q['answer'])
            out.append({
                'id': ex['id'],
                'type': 'fib',
                'mode': 'easy',
                'question_text': 'Điền từ hoặc cụm từ thích hợp từ ngân hàng từ vào mỗi chỗ trống:',
                'sentences': sentences,
                'blanks': blanks,
                'explanation': ' '.join(q.get('explanation', '') for q in qs).strip(),
            })
        elif t == 'listening-number':
            out.extend([
                {
                    'id': f'{ex["id"]}-q1',
                    'type': 'mcq',
                    'question': 'Which word has the vowel sound /ɑː/ as in "park"?',
                    'options': ['pack /pæk/', 'chart /tʃɑːt/', 'chat /tʃæt/', 'kettle /ˈket.əl/'],
                    'correct': 1,
                    'explanation': '"chart" /tʃɑːt/ và "park" /pɑːk/ đều có nguyên âm dài /ɑː/. "pack" và "chat" có âm /æ/; "kettle" có âm /e/.',
                },
                {
                    'id': f'{ex["id"]}-q2',
                    'type': 'mcq',
                    'question': 'Choose the minimal pair where the first word has /æ/ and the second word has /e/.',
                    'options': ['pack – park', 'chart – chat', 'marry – merry', 'park – chart'],
                    'correct': 2,
                    'explanation': '"marry" /ˈmær.i/ có âm /æ/, còn "merry" /ˈmer.i/ có âm /e/.',
                },
                {
                    'id': f'{ex["id"]}-q3',
                    'type': 'mcq',
                    'question': 'Which word corresponds to the transcription /ˈkæt.əl/?',
                    'options': ['kettle', 'cattle', 'chart', 'pack'],
                    'correct': 1,
                    'explanation': '/ˈkæt.əl/ là phiên âm của "cattle" (gia súc). "kettle" (ấm nước) có phiên âm /ˈket.əl/.',
                },
            ])
        elif t == 'listening-pronunciation':
            out.extend([
                {
                    'id': f'{ex["id"]}-q1',
                    'type': 'mcq',
                    'question': 'In "Thanks to garbage collectors, our streets are clean", which word has the /æ/ sound?',
                    'options': ['Thanks', 'garbage', 'streets', 'clean'],
                    'correct': 0,
                    'explanation': '"Thanks" /θæŋks/ có âm /æ/. "garbage" /ˈɡɑː.bɪdʒ/ có âm /ɑː/; "streets" và "clean" có âm /iː/.',
                },
                {
                    'id': f'{ex["id"]}-q2',
                    'type': 'mcq',
                    'question': 'In "My grandmother is a well-known artist", which vowel sound is in "artist"?',
                    'options': ['/æ/', '/ɑː/', '/e/', '/iː/'],
                    'correct': 1,
                    'explanation': '"artist" /ˈɑː.tɪst/ có âm /ɑː/, còn "grandmother" /ˈɡræn.mʌð.ər/ có âm /æ/.',
                },
                {
                    'id': f'{ex["id"]}-q3',
                    'type': 'mcq',
                    'question': 'In "That bakery makes the best bread in our neighbourhood", which two words both contain /e/?',
                    'options': ['That, makes', 'best, bread', 'bakery, best', 'makes, bread'],
                    'correct': 1,
                    'explanation': '"best" /best/ và "bread" /bred/ đều có nguyên âm /e/.',
                },
                {
                    'id': f'{ex["id"]}-q4',
                    'type': 'mcq',
                    'question': 'In "We sometimes go to the park to relax", the words "park" and "relax" have the sounds:',
                    'options': ['/ɑː/ and /æ/', '/æ/ and /e/', '/e/ and /ɑː/', '/ɑː/ and /e/'],
                    'correct': 0,
                    'explanation': '"park" /pɑːk/ có âm /ɑː/ và "relax" /rɪˈlæks/ có âm /æ/.',
                },
            ])
        else:
            out.append(ex)
    return out


def main() -> None:
    short_key_converted = 0
    fib_converted = 0
    files_updated = 0
    closer_look_converted = False

    for path in sorted(ANH9_DIR.glob('*.json')):
        data = json.loads(path.read_text(encoding='utf-8'))
        content = data.get('content')
        if not isinstance(content, dict):
            continue

        changed = False
        stem = path.stem

        if isinstance(content.get('practice'), list):
            new_practice = []
            seen_ids: set[str] = set()
            for idx, item in enumerate(content['practice'], 1):
                if 'q' in item and 'question' not in item:
                    short_key_converted += 1
                    changed = True
                elif item.get('type') == 'fill_in_blank':
                    fib_converted += 1
                    changed = True
                norm = normalize_practice_item(item)
                new_id = ensure_unique_id(norm, f'{stem}-p', idx, seen_ids)
                if norm.get('id') != new_id:
                    norm['id'] = new_id
                    changed = True
                new_practice.append(norm)
            content['practice'] = new_practice

        if isinstance(content.get('exercises'), list):
            exs = content['exercises']
            if path.name == 'anh9-unit-1-p5-closer-look-1.json':
                new_exs = convert_closer_look_1_exercises(exs)
                if new_exs != exs:
                    exs = new_exs
                    closer_look_converted = True
                    changed = True
            seen_ex_ids: set[str] = set()
            for idx, item in enumerate(exs, 1):
                new_id = ensure_unique_id(item, f'{stem}-ex', idx, seen_ex_ids)
                if item.get('id') != new_id:
                    item['id'] = new_id
                    changed = True
            content['exercises'] = exs

        if changed:
            path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
            files_updated += 1

    print(
        f'Normalized anh9: files_updated={files_updated}, '
        f'short_key_mcq_converted={short_key_converted}, '
        f'fill_in_blank_converted={fib_converted}, '
        f'closer_look_1_converted={closer_look_converted}'
    )


if __name__ == '__main__':
    main()
