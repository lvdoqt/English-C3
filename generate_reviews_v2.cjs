const fs = require('fs');
const path = require('path');

const outputDir = 'd:/Englishc3/src/content/anh9';

function buildReviewObject(id, name, slug, lessonId, desc, thumbUrl, unitRangeText, theoryHTML, problemTypes, readingPassage, readingQs, mcqs, msqs, matchingPairs, sas) {
  const exercisesArray = [
    {
      id: `${id}-rd`,
      type: "reading",
      passage: readingPassage,
      questions: readingQs
    },
    ...mcqs.map((m, i) => ({ ...m, id: `${id}-mcq-${i + 1}` })),
    ...msqs.map((m, i) => ({ ...m, id: `${id}-msq-${i + 1}` })),
    {
      id: `${id}-match`,
      type: "matching",
      question: "Ghép cụm từ / cấu trúc tiếng Anh (cột A) với nghĩa tiếng Việt tương ứng (cột B):",
      pairs: matchingPairs,
      explanation: "Ghép đúng cặp từ vựng và cấu trúc theo bài đã học."
    },
    ...sas.map((s, i) => ({ ...s, id: `${id}-sa-${i + 1}` }))
  ];

  return {
    subject: "Tiếng Anh 9",
    subject_id: 46,
    lessons: [
      {
        id: id,
        name: name,
        slug: slug,
        chapter: name,
        chapter_id: "A9",
        lesson_id: lessonId,
        description: desc,
        duration_minutes: 90,
        difficulty_level: "medium",
        is_published: true,
        thumbnail_url: thumbUrl,
        question_types: [
          { id: id, name: `${name} Comprehensive`, slug: `${slug}-comprehensive`, difficulty: "medium" }
        ],
        content: {
          practice_heading: `Thực hành bài tập tổng hợp - ${name}`,
          exercises_heading: "Bài tập tự luyện",
          theory: {
            title: `${name}: ${unitRangeText}`,
            sections: [
              {
                heading: "1. Language Focus - Key Grammar & Vocabulary Review",
                content: theoryHTML
              }
            ]
          },
          problemTypes: problemTypes,
          practice: exercisesArray,
          exercises: exercisesArray
        }
      }
    ]
  };
}

// -------------------------------------------------------------
// REVIEW 1 (Units 1, 2, 3)
// -------------------------------------------------------------
const review1HTML = `
  <div class='bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 p-5 rounded-2xl mb-4 text-sm leading-relaxed space-y-3'>
    <p class='font-bold text-blue-800 dark:text-blue-300'>📚 Tóm tắt kiến thức Units 1 - 2 - 3:</p>
    <ul class='list-disc pl-5 space-y-1.5'>
      <li><strong>Unit 1 (Local Community):</strong> Question Words + to-infinitive (what to do, where to go, how to use), Phrasal Verbs (look for, get on with, hand down, set up, find out).</li>
      <li><strong>Unit 2 (City Life):</strong> Double Comparatives (The + comparative, the + comparative), Phrasal Verbs (cut down on, run out of, keep up with, deal with).</li>
      <li><strong>Unit 3 (Healthy Living for Teens):</strong> Modal verbs in Conditional Type 1 (can, should, must, may, might).</li>
    </ul>
  </div>
  <div class='fib-block mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-xl p-5'>
    <p class='font-bold text-blue-800 dark:text-blue-300 mb-3'>📝 Luyện tập trong khung xanh: Điền từ vào chỗ trống</p>
    <div class='space-y-2 text-sm'>
      <p>1. I don't know <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='what to do'> to solve this problem.</p>
      <p>2. The more exercise you do, the <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='healthier'> you will feel.</p>
      <p>3. Teenagers should <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='cut down on'> fast food.</p>
    </div>
    <button class='fib-check mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg shadow transition-all'>Kiểm tra đáp án</button>
    <div class='fib-feedback mt-3'></div>
  </div>
`;

const review1Problems = [
  {
    id: "dang1",
    name: "Dạng 1: Question Words + to-infinitive (Wh-word + to-V)",
    method: "<p><strong>Phương pháp:</strong> Wh-word + to + V (what to do, where to go, how to use...)</p>",
    examples: [
      { question: "I don't know ______ (what / I should do) next.", solution: "I don't know <strong>what to do</strong> next.", explanation: "what + to V ➜ what to do." },
      { question: "She asked me ______ (where / go) for the weekend.", solution: "She asked me <strong>where to go</strong> for the weekend.", explanation: "where + to V ➜ where to go." },
      { question: "Could you tell me ______ (how / use) this machine?", solution: "Could you tell me <strong>how to use</strong> this machine?", explanation: "how + to V ➜ how to use." },
      { question: "They haven't decided ______ (which / buy): the red or blue shirt.", solution: "They haven't decided <strong>which to buy</strong>: the red or blue shirt.", explanation: "which + to V ➜ which to buy." },
      { question: "We need to find out ______ (who / contact) for support.", solution: "We need to find out <strong>who to contact</strong> for support.", explanation: "who + to V ➜ who to contact." }
    ]
  },
  {
    id: "dang2",
    name: "Dạng 2: Double Comparatives (So sánh kép)",
    method: "<p><strong>Phương pháp:</strong> The + comparative + S + V, the + comparative + S + V</p>",
    examples: [
      { question: "The ______ (big) the city is, the ______ (crowded) it becomes.", solution: "The <strong>bigger</strong> the city is, the <strong>more crowded</strong> it becomes.", explanation: "big ➜ bigger; crowded ➜ more crowded." },
      { question: "The ______ (much) you study, the ______ (good) your results will be.", solution: "The <strong>more</strong> you study, the <strong>better</strong> your results will be.", explanation: "much ➜ more; good ➜ better." },
      { question: "The ______ (early) we leave, the ______ (soon) we arrive.", solution: "The <strong>earlier</strong> we leave, the <strong>sooner</strong> we arrive.", explanation: "early ➜ earlier; soon ➜ sooner." },
      { question: "The ______ (expensive) the hotel, the ______ (comfortable) the rooms.", solution: "The <strong>more expensive</strong> the hotel, the <strong>more comfortable</strong> the rooms.", explanation: "more expensive... more comfortable." },
      { question: "The ______ (old) he gets, the ______ (wise) he becomes.", solution: "The <strong>older</strong> he gets, the <strong>wiser</strong> he becomes.", explanation: "old ➜ older; wise ➜ wiser." }
    ]
  },
  {
    id: "dang3",
    name: "Dạng 3: Modal Verbs in Conditional Type 1",
    method: "<p><strong>Phương pháp:</strong> If + S + V(hiện tại), S + can / should / must / may / might + V-inf</p>",
    examples: [
      { question: "If you feel tired, you ______ (should / take) a rest.", solution: "If you feel tired, you <strong>should take</strong> a rest.", explanation: "Lời khuyên ➜ should take." },
      { question: "If you study hard, you ______ (can / pass) the exam.", solution: "If you study hard, you <strong>can pass</strong> the exam.", explanation: "Khả năng ➜ can pass." },
      { question: "If it rains tomorrow, we ______ (might / cancel) the trip.", solution: "If it rains tomorrow, we <strong>might cancel</strong> the trip.", explanation: "Dự đoán ➜ might cancel." },
      { question: "If you want to stay fit, you ______ (must / avoid) junk food.", solution: "If you want to stay fit, you <strong>must avoid</strong> junk food.", explanation: "Bắt buộc ➜ must avoid." },
      { question: "If he finishes early, he ______ (may / join) us.", solution: "If he finishes early, he <strong>may join</strong> us.", explanation: "Có thể ➜ may join." }
    ]
  },
  {
    id: "dang4",
    name: "Dạng 4: Phrasal Verbs (Units 1 - 3)",
    method: "<p><strong>Phương pháp:</strong> Cụm động từ: get on with, look after, cut down on, run out of, find out...</p>",
    examples: [
      { question: "I get on well with my neighbours. (Nghĩa là gì?)", solution: "I have a good relationship with them.", explanation: "get on with = hòa thuận với." },
      { question: "We should ______ (cắt giảm) plastic waste.", solution: "We should <strong>cut down on</strong> plastic waste.", explanation: "cut down on = cắt giảm." },
      { question: "Please ______ (chăm sóc) my cat while I am away.", solution: "Please <strong>look after</strong> my cat while I am away.", explanation: "look after = chăm sóc." },
      { question: "We have ______ (hết) milk; buy some at the shop.", solution: "We have <strong>run out of</strong> milk; buy some at the shop.", explanation: "run out of = hết." },
      { question: "Can you help me ______ (tìm ra) the schedule?", solution: "Can you help me <strong>find out</strong> the schedule?", explanation: "find out = tìm ra." }
    ]
  }
];

const review1ReadingPassage = "Living in a modern city offers many advantages, such as convenient public transport, modern sports facilities, and high-quality education. However, fast-paced city life can also cause high stress levels among teenagers. The more pressure students face from exams, the more exhausted they feel. To maintain a healthy lifestyle, experts recommend that teens should learn how to manage their time and prioritize physical exercise. If teenagers eat a well-balanced diet and get enough sleep, they can improve both their physical and mental health.";

const review1ReadingQs = [
  { question: "What is the main idea of the reading passage?", options: ["Living in a city has advantages and challenges for teens", "How to become a professional athlete", "Building new craft villages in suburbs", "The history of public transportation"], correct: 0, explanation: "Đoạn văn nói về ưu điểm và áp lực của cuộc sống thành thị đối với giới trẻ." },
  { question: "According to the passage, what happens when students face more exam pressure?", options: ["They feel more exhausted", "They sleep better", "They eat more junk food", "They move to the countryside"], correct: 0, explanation: "Đoạn văn ghi: 'The more pressure students face from exams, the more exhausted they feel.'" }
];

const review1MCQs = [
  { question: "She asked me _____ to get to the nearest bus station.", options: ["how", "what", "which", "why"], correct: 0, explanation: "how to get to = cách đi đến đâu." },
  { question: "The busier the streets are, the _____ it takes to travel home.", options: ["longer", "long", "more long", "longest"], correct: 0, explanation: "Double comparative: the longer." },
  { question: "If you feel overwhelmed, you _____ talk to your teacher for guidance.", options: ["should", "would", "did", "were"], correct: 0, explanation: "Lời khuyên ➜ should." },
  { question: "Our family has decided to _____ plastic packaging to protect the environment.", options: ["cut down on", "look for", "run out of", "get on with"], correct: 0, explanation: "cut down on = cắt giảm." },
  { question: "I don't know _____ to choose between the red t-shirt and the blue one.", options: ["which", "who", "where", "why"], correct: 0, explanation: "which to choose = lựa chọn cái nào." },
  { question: "The higher you climb up the mountain, the _____ cold it gets.", options: ["more", "most", "many", "much"], correct: 0, explanation: "the more cold / colder." },
  { question: "If teenagers manage their time effectively, they _____ avoid staying up late.", options: ["can", "would", "did", "were"], correct: 0, explanation: "If 1 + modal verb: can avoid." },
  { question: "She _____ her younger brother when their parents are at work.", options: ["looks after", "cuts down on", "runs out of", "finds out"], correct: 0, explanation: "looks after = chăm sóc." },
  { question: "My mother told me _____ to cook traditional bean soup.", options: ["how", "what", "why", "which"], correct: 0, explanation: "how to cook = cách nấu." },
  { question: "The more balanced your diet is, the _____ energetic you will feel.", options: ["more", "most", "much", "many"], correct: 0, explanation: "the more energetic." }
];

const review1MSQs = [
  { type: "msq", question: "Which of the following are phrasal verbs learned in Units 1-3?", options: ["get on with", "thatched house", "cut down on", "suburb"], correct: [0, 2], explanation: "get on with và cut down on là phrasal verbs." },
  { type: "msq", question: "Which modal verbs can be used in Conditional Type 1 result clauses?", options: ["should", "could have", "can", "would have"], correct: [0, 2], explanation: "Should và Can dùng trong câu điều kiện loại 1." }
];

const review1Matching = [
  { left: "look after", right: "chăm sóc" },
  { left: "cut down on", right: "cắt giảm" },
  { left: "run out of", right: "hết, cạn kiệt" },
  { left: "get on with", right: "hòa thuận với" },
  { left: "find out", right: "tìm ra, phát hiện" }
];

const review1SAs = [
  { type: "sa", question: "I don't know _____ to buy for my mother's birthday. (what/why)", correct: "what", explanation: "what to buy = mua cái gì." },
  { type: "sa", question: "The more you practice, the more _____ you become. (fluent/fluently)", correct: "fluent", explanation: "Sau become dùng tính từ fluent." }
];

const review1Obj = buildReviewObject(
  "anh9-review-1", "Review 1 (Units 1 - 2 - 3)", "review-1-units-1-2-3", 4,
  "Review of Units 1, 2, and 3 covering local community, city life, and healthy living.",
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2670&auto=format&fit=crop",
  "Local Community, City Life, Healthy Living",
  review1HTML, review1Problems,
  review1ReadingPassage, review1ReadingQs, review1MCQs, review1MSQs, review1Matching, review1SAs
);

// -------------------------------------------------------------
// REVIEW 2 (Units 4, 5, 6)
// -------------------------------------------------------------
const review2HTML = `
  <div class='bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 p-5 rounded-2xl mb-4 text-sm leading-relaxed space-y-3'>
    <p class='font-bold text-amber-800 dark:text-amber-300'>📚 Tóm tắt kiến thức Units 4 - 5 - 6:</p>
    <ul class='list-disc pl-5 space-y-1.5'>
      <li><strong>Unit 4 (Remembering the Past):</strong> Past Continuous (was/were + V-ing) & Wish + Past Simple (wish + S + V2/were).</li>
      <li><strong>Unit 5 (Our Experiences):</strong> Present Perfect vs Past Simple (ever, never, just, already, yet, for, since).</li>
      <li><strong>Unit 6 (Vietnamese Lifestyles Then and Now):</strong> Verb + to-infinitive (decide, plan) vs Verb + V-ing (enjoy, avoid).</li>
    </ul>
  </div>
  <div class='fib-block mt-6 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-700 rounded-xl p-5'>
    <p class='font-bold text-amber-800 dark:text-amber-300 mb-3'>📝 Luyện tập trong khung xanh: Điền từ vào chỗ trống</p>
    <div class='space-y-2 text-sm'>
      <p>1. While we <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='were walking'> home, it started to rain.</p>
      <p>2. I wish I <input class='fib-input w-24 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='lived'> in an ancient craft village.</p>
      <p>3. They decided <input class='fib-input w-24 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='to visit'> Ha Long Bay.</p>
    </div>
    <button class='fib-check mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg shadow transition-all'>Kiểm tra đáp án</button>
    <div class='fib-feedback mt-3'></div>
  </div>
`;

const review2Problems = [
  {
    id: "dang1",
    name: "Dạng 1: Past Continuous with When / While",
    method: "<p><strong>Phương pháp:</strong> While + S + was/were + V-ing, S + V2/ed; S + was/were + V-ing + when + S + V2/ed.</p>",
    examples: [
      { question: "While we ______ (walk) in the park, we saw an old traditional house.", solution: "While we <strong>were walking</strong> in the park, we saw an old traditional house.", explanation: "While + were walking." },
      { question: "When the teacher entered, the students ______ (discuss) past lifestyles.", solution: "When the teacher entered, the students <strong>were discussing</strong> past lifestyles.", explanation: "were discussing." },
      { question: "My grandfather ______ (listen) to the radio when I arrived.", solution: "My grandfather <strong>was listening</strong> to the radio when I arrived.", explanation: "was listening." },
      { question: "They ______ (play) folk games while their parents were working.", solution: "They <strong>were playing</strong> folk games while their parents were working.", explanation: "were playing." },
      { question: "While she ______ (cook) dinner, the power went out.", solution: "While she <strong>was cooking</strong> dinner, the power went out.", explanation: "was cooking." }
    ]
  },
  {
    id: "dang2",
    name: "Dạng 2: Wish + Past Simple (Câu ước hiện tại)",
    method: "<p><strong>Phương pháp:</strong> S + wish + S + V2/ed (To be dùng <em>were</em> cho mọi chủ ngữ).</p>",
    examples: [
      { question: "I don't have a bicycle. ➜ I wish I ______ (have) a bicycle.", solution: "I wish I <strong>had</strong> a bicycle.", explanation: "Lùi 'don't have' ➜ 'had'." },
      { question: "He is not tall enough. ➜ He wishes he ______ (be) taller.", solution: "He wishes he <strong>were</strong> taller.", explanation: "To be trong câu ước dùng 'were'." },
      { question: "They cannot speak English. ➜ They wish they ______ (can) speak English.", solution: "They wish they <strong>could</strong> speak English.", explanation: "Lùi 'cannot' ➜ 'could'." },
      { question: "My village doesn't have a library. ➜ We wish our village ______ (have) a library.", solution: "We wish our village <strong>had</strong> a library.", explanation: "Lùi 'doesn't have' ➜ 'had'." },
      { question: "She has to stay up late. ➜ She wishes she ______ (not have to) stay up late.", solution: "She wishes she <strong>didn't have to</strong> stay up late.", explanation: "didn't have to." }
    ]
  },
  {
    id: "dang3",
    name: "Dạng 3: Present Perfect vs Past Simple",
    method: "<p><strong>Phương pháp:</strong> Mốc thời gian quá khứ cụ thể ➜ Past Simple; Có ever/never/just/already/yet/for/since ➜ Present Perfect.</p>",
    examples: [
      { question: "I ______ (visit) Ha Long Bay twice so far.", solution: "I <strong>have visited</strong> Ha Long Bay twice so far.", explanation: "so far ➜ have visited." },
      { question: "My family ______ (go) on an eco-tour last summer.", solution: "My family <strong>went</strong> on an eco-tour last summer.", explanation: "last summer ➜ went." },
      { question: "______ you ever ______ (try) skydiving?", solution: "<strong>Have</strong> you ever <strong>tried</strong> skydiving?", explanation: "Have you ever tried." },
      { question: "She ______ (not finish) her project yet.", solution: "She <strong>hasn't finished</strong> her project yet.", explanation: "yet ➜ hasn't finished." },
      { question: "They ______ (move) to Hanoi in 2018.", solution: "They <strong>moved</strong> to Hanoi in 2018.", explanation: "in 2018 ➜ moved." }
    ]
  },
  {
    id: "dang4",
    name: "Dạng 4: Verb + to-infinitive vs Verb + V-ing",
    method: "<p><strong>Phương pháp:</strong> Verb + to-V (decide, plan, promise); Verb + V-ing (enjoy, fancy, avoid, consider).</p>",
    examples: [
      { question: "We decided ______ (buy) a new house.", solution: "We decided <strong>to buy</strong> a new house.", explanation: "decide + to-V ➜ to buy." },
      { question: "Many teenagers enjoy ______ (watch) videos online.", solution: "Many teenagers enjoy <strong>watching</strong> videos online.", explanation: "enjoy + V-ing ➜ watching." },
      { question: "You should avoid ______ (stay up) late.", solution: "You should avoid <strong>staying up</strong> late.", explanation: "avoid + V-ing ➜ staying up." },
      { question: "He promised ______ (help) me.", solution: "He promised <strong>to help</strong> me.", explanation: "promise + to-V ➜ to help." },
      { question: "They plan ______ (organize) an exhibition.", solution: "They plan <strong>to organize</strong> an exhibition.", explanation: "plan + to-V ➜ to organize." }
    ]
  }
];

const review2ReadingPassage = "Vietnam has experienced remarkable transformations in lifestyle over the past few decades. In the 1980s, most families lived in extended households where three generations shared a single thatched roof house. Daily life involved hard physical work, and people walked or rode bicycles everywhere. Today, urbanization has led to the popularity of nuclear families living in high-rise apartments. While modern electronic devices make daily tasks more convenient, many people still cherish old traditions and wish they could preserve Vietnamese cultural heritage for future generations.";

const review2ReadingQs = [
  { question: "How did most Vietnamese families live in the 1980s according to the passage?", options: ["In extended households under a thatched roof house", "In nuclear families in high-rise apartments", "In modern luxury villas", "In mobile homes"], correct: 0, explanation: "Đoạn văn nêu: 'most families lived in extended households where three generations shared a single thatched roof house.'" },
  { question: "What family structure is popular in Viet Nam today due to urbanization?", options: ["Nuclear families", "Extended families", "Single households", "Communal tribes"], correct: 0, explanation: "Đoạn văn nêu: 'urbanization has led to the popularity of nuclear families living in high-rise apartments.'" }
];

const review2MCQs = [
  { question: "While my mother was cooking, I _____ my homework.", options: ["was doing", "did", "am doing", "do"], correct: 0, explanation: "Past continuous: was doing." },
  { question: "I wish I _____ more free time to travel around Viet Nam.", options: ["had", "have", "will have", "have had"], correct: 0, explanation: "Wish + past simple: had." },
  { question: "Have you ever _____ an eco-tour in Cuc Phuong National Park?", options: ["been on", "went on", "go on", "going on"], correct: 0, explanation: "Present perfect V3: been on." },
  { question: "We decided _____ a Memory Book for our history project.", options: ["to make", "making", "make", "made"], correct: 0, explanation: "decide + to-V: to make." },
  { question: "When the phone rang, Nam _____ an article about ancient traditions.", options: ["was reading", "read", "is reading", "reads"], correct: 0, explanation: "was reading." },
  { question: "Phong wishes he _____ near his grandparents' village.", options: ["lived", "lives", "will live", "is living"], correct: 0, explanation: "Wish + past simple: lived." },
  { question: "She _____ to Son Doong Cave last summer with her club.", options: ["went", "has gone", "goes", "was going"], correct: 0, explanation: "last summer ➜ went." },
  { question: "Teenagers should avoid _____ too much time playing online games.", options: ["spending", "to spend", "spend", "spent"], correct: 0, explanation: "avoid + V-ing: spending." },
  { question: "My sister has lived in Hanoi _____ three years.", options: ["for", "since", "ago", "in"], correct: 0, explanation: "for + khoảng thời gian." },
  { question: "They promised _____ traditional cultural values for young generations.", options: ["to preserve", "preserving", "preserve", "preserved"], correct: 0, explanation: "promise + to-V: to preserve." }
];

const review2MSQs = [
  { type: "msq", question: "Which of the following verbs are followed by V-ing?", options: ["enjoy", "decide", "avoid", "plan"], correct: [0, 2], explanation: "Enjoy và Avoid đi kèm V-ing." },
  { type: "msq", question: "Which signal words are used with the Present Perfect tense?", options: ["ever", "yesterday", "yet", "in 1999"], correct: [0, 2], explanation: "Ever và Yet dùng với thì Hiện tại hoàn thành." }
];

const review2Matching = [
  { left: "Past Continuous", right: "While I was reading, he came." },
  { left: "Wish + Past Simple", right: "I wish I were taller." },
  { left: "Present Perfect", right: "I have visited Paris twice." },
  { left: "Verb + to-V", right: "We decided to go home." },
  { left: "Verb + V-ing", right: "She enjoys cooking meals." }
];

const review2SAs = [
  { type: "sa", question: "I wish I _____ (were/was) living near the sea right now.", correct: "were", explanation: "To be trong câu ước hiện tại dùng 'were'." },
  { type: "sa", question: "They have lived in this city _____ 2020. (since/for)", correct: "since", explanation: "Mốc thời gian 2020 dùng 'since'." }
];

const review2Obj = buildReviewObject(
  "anh9-review-2", "Review 2 (Units 4 - 5 - 6)", "review-2-units-4-5-6", 8,
  "Review of Units 4, 5, and 6 covering past memories, personal experiences, and Vietnamese lifestyles then and now.",
  "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2670&auto=format&fit=crop",
  "Past Memories, Experiences, Lifestyles",
  review2HTML, review2Problems,
  review2ReadingPassage, review2ReadingQs, review2MCQs, review2MSQs, review2Matching, review2SAs
);

// -------------------------------------------------------------
// REVIEW 3 (Units 7, 8, 9)
// -------------------------------------------------------------
const review3HTML = `
  <div class='bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-700 p-5 rounded-2xl mb-4 text-sm leading-relaxed space-y-3'>
    <p class='font-bold text-cyan-800 dark:text-cyan-300'>📚 Tóm tắt kiến thức Units 7 - 8 - 9:</p>
    <ul class='list-disc pl-5 space-y-1.5'>
      <li><strong>Unit 7 (Natural Wonders of the World):</strong> Reported Yes/No Questions (S + asked + if/whether + S + V_past...).</li>
      <li><strong>Unit 8 (Tourism):</strong> Relative Pronouns (who, whom, which, that, whose, where, when) & Compound Nouns.</li>
      <li><strong>Unit 9 (World Englishes):</strong> Defining Relative Clauses & Vocabulary on accents, official languages.</li>
    </ul>
  </div>
  <div class='fib-block mt-6 bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200 dark:border-cyan-700 rounded-xl p-5'>
    <p class='font-bold text-cyan-800 dark:text-cyan-300 mb-3'>📝 Luyện tập trong khung xanh: Điền từ vào chỗ trống</p>
    <div class='space-y-2 text-sm'>
      <p>1. She asked me <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='if I had visited'> Ha Long Bay before.</p>
      <p>2. The tour guide <input class='fib-input w-24 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='who'> led us was very knowledgeable.</p>
      <p>3. We booked a 3-day <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='package tour'> to Da Lat.</p>
    </div>
    <button class='fib-check mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg shadow transition-all'>Kiểm tra đáp án</button>
    <div class='fib-feedback mt-3'></div>
  </div>
`;

const review3Problems = [
  {
    id: "dang1",
    name: "Dạng 1: Reported Yes/No Questions (Tường thuật câu hỏi Yes/No)",
    method: "<p><strong>Phương pháp:</strong> S + asked (+ O) + IF / WHETHER + S + V(lùi thì)</p>",
    examples: [
      { question: "\"Do you know the Grand Canyon?\" ➜ She asked me ______.", solution: "She asked me <strong>if/whether I knew</strong> the Grand Canyon.", explanation: "if + I knew." },
      { question: "\"Did you visit the reef last year?\" ➜ He asked her ______.", solution: "He asked her <strong>if/whether she had visited</strong> the reef the year before.", explanation: "if + she had visited." },
      { question: "\"Can we swim in this bay?\" ➜ They asked the guide ______.", solution: "They asked the guide <strong>if/whether they could swim</strong> in that bay.", explanation: "if + they could swim." },
      { question: "\"Will you join our eco-tour?\" ➜ Ann asked Mi ______.", solution: "Ann asked Mi <strong>if/whether she would join</strong> their eco-tour.", explanation: "if + she would join." },
      { question: "\"Is English your official language?\" ➜ He asked ______.", solution: "He asked <strong>if/whether English was</strong> their official language.", explanation: "if + English was." }
    ]
  },
  {
    id: "dang2",
    name: "Dạng 2: Relative Pronouns (who, which, whose, where, when)",
    method: "<p><strong>Phương pháp:</strong> who (người), which (vật), whose (sở hữu), where (nơi chốn), when (thời gian).</p>",
    examples: [
      { question: "The tour guide ______ led our group was friendly.", solution: "The tour guide <strong>who</strong> led our group was friendly.", explanation: "who thay cho người." },
      { question: "The resort ______ we stayed had solar energy.", solution: "The resort <strong>where</strong> we stayed had solar energy.", explanation: "where thay cho nơi chốn." },
      { question: "This is the brochure ______ describes the eco-tour.", solution: "This is the brochure <strong>which / that</strong> describes the eco-tour.", explanation: "which/that thay cho vật." },
      { question: "The tourist ______ passport was lost called the police.", solution: "The tourist <strong>whose</strong> passport was lost called the police.", explanation: "whose chỉ sở hữu." },
      { question: "Summer is the season ______ most people travel.", solution: "Summer is the season <strong>when</strong> most people travel.", explanation: "when chỉ thời gian." }
    ]
  },
  {
    id: "dang3",
    name: "Dạng 3: Compound Nouns (Danh từ ghép du lịch)",
    method: "<p><strong>Phương pháp:</strong> Danh từ ghép: package tour, travel agent, souvenir shop, ticket office, tour guide...</p>",
    examples: [
      { question: "We bought a 3-day ______ (package / tour).", solution: "We bought a 3-day <strong>package tour</strong>.", explanation: "package tour = tour trọn gói." },
      { question: "Buy souvenirs at the ______ (souvenir / shop).", solution: "Buy souvenirs at the <strong>souvenir shop</strong>.", explanation: "souvenir shop = cửa hàng lưu niệm." },
      { question: "The ______ (travel / agent) recommended a resort.", solution: "The <strong>travel agent</strong> recommended a resort.", explanation: "travel agent = đại lý du lịch." },
      { question: "We met our ______ (tour / guide) at the airport.", solution: "We met our <strong>tour guide</strong> at the airport.", explanation: "tour guide = hướng dẫn viên." },
      { question: "Wait in line at the ______ (ticket / office).", solution: "Wait in line at the <strong>ticket office</strong>.", explanation: "ticket office = phòng vé." }
    ]
  },
  {
    id: "dang4",
    name: "Dạng 4: World Englishes Vocabulary",
    method: "<p><strong>Phương pháp:</strong> Từ vựng: official language, mother tongue, bilingual, accent, dialect...</p>",
    examples: [
      { question: "Singapore has four ______ languages.", solution: "Singapore has four <strong>official</strong> languages.", explanation: "official languages." },
      { question: "Vietnamese is my ______ tongue.", solution: "Vietnamese is my <strong>mother</strong> tongue.", explanation: "mother tongue." },
      { question: "He speaks with a Scottish ______.", solution: "He speaks with a Scottish <strong>accent</strong>.", explanation: "accent = giọng điệu." },
      { question: "She grew up ______ in English and French.", solution: "She grew up <strong>bilingual</strong> in English and French.", explanation: "bilingual = song ngữ." },
      { question: "Children naturally ______ new words while living abroad.", solution: "Children naturally <strong>pick up</strong> new words while living abroad.", explanation: "pick up = tiếp thu tự nhiên." }
    ]
  }
];

const review3ReadingPassage = "Tourism and global communication have transformed how people explore natural wonders and learn languages. Ha Long Bay, which was recognized by UNESCO in 1994, attracts millions of international tourists every year. Tourists who visit the bay often take package tours managed by local travel agents. Because English is spoken as a global language by over 1.5 billion people, tour guides who are fluent in English can easily communicate with visitors from different countries, promoting both sustainable tourism and cultural understanding.";

const review3ReadingQs = [
  { question: "When was Ha Long Bay recognized by UNESCO as a World Heritage Site?", options: ["In 1994", "In 2005", "In 1980", "In 2020"], correct: 0, explanation: "Đoạn văn nêu: 'Ha Long Bay, which was recognized by UNESCO in 1994...'" },
  { question: "Why are English-fluent tour guides essential in international tourism?", options: ["Because they can easily communicate with visitors from different countries", "Because they design solar panels", "Because they drive buses", "Because they print tickets"], correct: 0, explanation: "Đoạn văn nêu: 'tour guides who are fluent in English can easily communicate with visitors from different countries.'" }
];

const review3MCQs = [
  { question: "\"Do you want to see the waterfall?\" ➜ The guide asked us _____.", options: ["if we wanted to see the waterfall", "did we want to see the waterfall", "whether do we want to see", "if we want to see"], correct: 0, explanation: "Reported Yes/No: if we wanted." },
  { question: "The resort _____ we spent our vacation had a breathtaking sea view.", options: ["where", "who", "which", "whose"], correct: 0, explanation: "Chỉ nơi chốn: where." },
  { question: "We booked a 5-day _____ tour to explore Phong Nha Cave.", options: ["package", "bare", "thatched", "extended"], correct: 0, explanation: "package tour = tour trọn gói." },
  { question: "English is an _____ language in Singapore and India.", options: ["official", "unofficial", "ancient", "informal"], correct: 0, explanation: "official language = ngôn ngữ chính thức." },
  { question: "The tourist _____ luggage was lost called the hotel receptionist.", options: ["whose", "who", "which", "where"], correct: 0, explanation: "Chỉ sở hữu: whose." },
  { question: "Nam asked me if I _____ visited Mount Everest before.", options: ["had", "have", "will have", "would"], correct: 0, explanation: "Past Perfect: had visited." },
  { question: "The woman _____ recommended this eco-tour is a travel blogger.", options: ["who", "which", "where", "whose"], correct: 0, explanation: "who thay cho người." },
  { question: "He speaks English with an Australian _____.", options: ["accent", "canyon", "habitat", "barrier"], correct: 0, explanation: "accent = giọng điệu." },
  { question: "We bought souvenirs at the local _____ shop near the harbour.", options: ["souvenir", "counsellor", "nuclear", "extended"], correct: 0, explanation: "souvenir shop." },
  { question: "She is _____ in both Vietnamese and English.", options: ["bilingual", "monolingual", "bare", "stressed"], correct: 0, explanation: "bilingual = song ngữ." }
];

const review3MSQs = [
  { type: "msq", question: "Which of the following are relative pronouns?", options: ["who", "because", "which", "although"], correct: [0, 2], explanation: "Who và Which là đại từ quan hệ." },
  { type: "msq", question: "Which compound nouns are related to tourism?", options: ["tour guide", "thatched house", "package tour", "generation gap"], correct: [0, 2], explanation: "Tour guide và Package tour liên quan đến du lịch." }
];

const review3Matching = [
  { left: "who", right: "thay thế cho người (chủ ngữ)" },
  { left: "which", right: "thay thế cho vật/sự việc" },
  { left: "where", right: "thay thế cho nơi chốn" },
  { left: "when", right: "thay thế cho thời gian" },
  { left: "whose", right: "chỉ mối quan hệ sở hữu" }
];

const review3SAs = [
  { type: "sa", question: "She asked me _____ I knew the answer. (if/what)", correct: "if", explanation: "Reported Yes/No question dùng 'if'." },
  { type: "sa", question: "Vietnamese is my _____ tongue. (mother/official)", correct: "mother", explanation: "mother tongue = tiếng mẹ đẻ." }
];

const review3Obj = buildReviewObject(
  "anh9-review-3", "Review 3 (Units 7 - 8 - 9)", "review-3-units-7-8-9", 12,
  "Review of Units 7, 8, and 9 covering natural wonders, tourism, and World Englishes.",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2670&auto=format&fit=crop",
  "Natural Wonders, Tourism, World Englishes",
  review3HTML, review3Problems,
  review3ReadingPassage, review3ReadingQs, review3MCQs, review3MSQs, review3Matching, review3SAs
);

// -------------------------------------------------------------
// REVIEW 4 (Units 10, 11, 12)
// -------------------------------------------------------------
const review4HTML = `
  <div class='bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 p-5 rounded-2xl mb-4 text-sm leading-relaxed space-y-3'>
    <p class='font-bold text-purple-800 dark:text-purple-300'>📚 Tóm tắt kiến thức Units 10 - 11 - 12:</p>
    <ul class='list-disc pl-5 space-y-1.5'>
      <li><strong>Unit 10 (Planet Earth):</strong> Relative clauses with prepositions (in which, on which, for whom...).</li>
      <li><strong>Unit 11 (Electronic Devices):</strong> Passive Voice (am/is/are + V3, was/were + V3, have been + V3, modal + be + V3).</li>
      <li><strong>Unit 12 (Career Choices):</strong> Reported Speech (Statements & Commands / Requests: told/asked someone to V).</li>
    </ul>
  </div>
  <div class='fib-block mt-6 bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-700 rounded-xl p-5'>
    <p class='font-bold text-purple-800 dark:text-purple-300 mb-3'>📝 Luyện tập trong khung xanh: Điền từ vào chỗ trống</p>
    <div class='space-y-2 text-sm'>
      <p>1. The planet on <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='which'> we live is called Earth.</p>
      <p>2. The new laptop <input class='fib-input w-36 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='was launched'> last month.</p>
      <p>3. The manager told us <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='to submit'> our resumes online.</p>
    </div>
    <button class='fib-check mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg shadow transition-all'>Kiểm tra đáp án</button>
    <div class='fib-feedback mt-3'></div>
  </div>
`;

const review4Problems = [
  {
    id: "dang1",
    name: "Dạng 1: Prepositions in Relative Clauses (Giới từ trong mệnh đề quan hệ)",
    method: "<p><strong>Phương pháp:</strong> Giới từ + WHICH (cho vật) / WHOM (cho người).</p>",
    examples: [
      { question: "The Earth is the planet on ______ we live.", solution: "The Earth is the planet on <strong>which</strong> we live.", explanation: "on + which." },
      { question: "The scientist for ______ I worked is an expert.", solution: "The scientist for <strong>whom</strong> I worked is an expert.", explanation: "for + whom." },
      { question: "The national park in ______ rare birds live is protected.", solution: "The national park in <strong>which</strong> rare birds live is protected.", explanation: "in + which." },
      { question: "The manager to ______ she submitted her resume was impressed.", solution: "The manager to <strong>whom</strong> she submitted her resume was impressed.", explanation: "to + whom." },
      { question: "This is the app with ______ students learn AI.", solution: "This is the app with <strong>which</strong> students learn AI.", explanation: "with + which." }
    ]
  },
  {
    id: "dang2",
    name: "Dạng 2: Passive Voice (Thể bị động ở các thì & Modals)",
    method: "<p><strong>Phương pháp:</strong> S + be + V3/ed (Present: am/is/are; Past: was/were; Present perfect: have/has been; Modals: modal + be + V3).</p>",
    examples: [
      { question: "Smartphones ______ (use) by millions every day.", solution: "Smartphones <strong>are used</strong> by millions every day.", explanation: "are used." },
      { question: "The new tablet ______ (launch) last week.", solution: "The new tablet <strong>was launched</strong> last week.", explanation: "was launched." },
      { question: "AI ______ (develop) rapidly in recent years.", solution: "AI <strong>has been developed</strong> rapidly in recent years.", explanation: "has been developed." },
      { question: "Trash must ______ (collect) daily.", solution: "Trash must <strong>be collected</strong> daily.", explanation: "must be collected." },
      { question: "Assignments will ______ (evaluate) tomorrow.", solution: "Assignments will <strong>be evaluated</strong> tomorrow.", explanation: "will be evaluated." }
    ]
  },
  {
    id: "dang3",
    name: "Dạng 3: Reported Speech - Statements & Commands",
    method: "<p><strong>Phương pháp:</strong> Câu trần thuật (lùi thì); Câu mệnh lệnh (S + told/asked + O + to-V / not to-V).</p>",
    examples: [
      { question: "\"I am preparing my resume,\" Nam said. ➜ Nam said that he ______ his resume.", solution: "Nam said that he <strong>was preparing</strong> his resume.", explanation: "was preparing." },
      { question: "\"Turn off electronic devices,\" my mother told me. ➜ My mother told me ______ electronic devices.", solution: "My mother told me <strong>to turn off</strong> electronic devices.", explanation: "told me to turn off." },
      { question: "\"Do not waste electricity!\" the teacher told us. ➜ The teacher told us ______ electricity.", solution: "The teacher told us <strong>not to waste</strong> electricity.", explanation: "told us not to waste." },
      { question: "\"We have protected this ecosystem,\" ranger said. ➜ Ranger said they ______ that ecosystem.", solution: "Ranger said they <strong>had protected</strong> that ecosystem.", explanation: "had protected." },
      { question: "\"Submit applications online,\" manager asked. ➜ Manager asked candidates ______ applications online.", solution: "Manager asked candidates <strong>to submit</strong> applications online.", explanation: "asked to submit." }
    ]
  },
  {
    id: "dang4",
    name: "Dạng 4: Career & Environment Vocabulary",
    method: "<p><strong>Phương pháp:</strong> Từ vựng nghề nghiệp (occupation, resume, qualification) và môi trường (biodiversity, ecosystem, endangered species).</p>",
    examples: [
      { question: "Teaching is a rewarding ______ (nghề nghiệp).", solution: "Teaching is a rewarding <strong>occupation</strong>.", explanation: "occupation = nghề nghiệp." },
      { question: "Submit your ______ (sơ yếu lý lịch) to HR.", solution: "Submit your <strong>resume / CV</strong> to HR.", explanation: "resume = sơ yếu lý lịch." },
      { question: "Pandas are classified as an ______ (loài nguy cấp).", solution: "Pandas are classified as an <strong>endangered species</strong>.", explanation: "endangered species." },
      { question: "High academic ______ help candidates get jobs.", solution: "High academic <strong>qualifications</strong> help candidates get jobs.", explanation: "qualifications." },
      { question: "AI stands for Artificial ______.", solution: "AI stands for Artificial <strong>Intelligence</strong>.", explanation: "Artificial Intelligence." }
    ]
  }
];

const review4ReadingPassage = "Technology and career opportunities in the 21st century are closely linked to environmental sustainability. Electronic devices powered by Artificial Intelligence (AI) are now used by scientists to monitor endangered species and protect forest ecosystems. As a result, new occupations such as environmental data analyst and green technology engineer are being created. Career advisors tell high school students to develop soft skills and technical qualifications so that they can adapt to future job markets.";

const review4ReadingQs = [
  { question: "How are electronic devices powered by AI used by scientists?", options: ["To monitor endangered species and protect forest ecosystems", "To cook food in restaurants", "To manufacture cars", "To play video games"], correct: 0, explanation: "Đoạn văn ghi: 'used by scientists to monitor endangered species and protect forest ecosystems.'" },
  { question: "What do career advisors encourage high school students to develop?", options: ["Soft skills and technical qualifications", "Unhealthy sleeping habits", "Gaming skills", "Ancient crafts"], correct: 0, explanation: "Đoạn văn ghi: 'tell high school students to develop soft skills and technical qualifications.'" }
];

const review4MCQs = [
  { question: "The Earth is the planet on _____ we live.", options: ["which", "whom", "where", "whose"], correct: 0, explanation: "on + which." },
  { question: "Smartphones _____ by millions of teenagers every day.", options: ["are used", "use", "were using", "used"], correct: 0, explanation: "Passive voice: are used." },
  { question: "My mother told me _____ my phone battery before going out.", options: ["to recharge", "recharging", "recharge", "recharged"], correct: 0, explanation: "told me + to V: to recharge." },
  { question: "Teaching is a noble _____ that requires patience.", options: ["occupation", "accent", "itinerary", "canyon"], correct: 0, explanation: "occupation = nghề nghiệp." },
  { question: "The scientist for _____ she works is an expert in AI.", options: ["whom", "which", "where", "whose"], correct: 0, explanation: "for + whom." },
  { question: "The new smart tablet _____ last month in Hanoi.", options: ["was launched", "launched", "is launching", "was launching"], correct: 0, explanation: "Past passive: was launched." },
  { question: "He said that he _____ preparing his resume for the interview.", options: ["was", "is", "were", "be"], correct: 0, explanation: "Lùi 'is' ➜ 'was'." },
  { question: "Tigers and pandas are classified as _____ species.", options: ["endangered", "official", "bilingual", "bare"], correct: 0, explanation: "endangered species = loài nguy cấp." },
  { question: "All assignments must _____ online before midnight.", options: ["be submitted", "submit", "submitting", "submitted"], correct: 0, explanation: "Modal passive: must be submitted." },
  { question: "The advisor asked the student _____ their personal passion.", options: ["to follow", "following", "follow", "followed"], correct: 0, explanation: "asked someone + to V: to follow." }
];

const review4MSQs = [
  { type: "msq", question: "Which of the following are passive voice structures?", options: ["is + V3/ed", "must + V-inf", "was + V3/ed", "have + V-inf"], correct: [0, 2], explanation: "is + V3/ed và was + V3/ed là dạng bị động." },
  { type: "msq", question: "Which prepositions can be placed before 'whom'?", options: ["for", "that", "to", "who"], correct: [0, 2], explanation: "for whom, to whom là dạng giới từ + whom hợp lệ." }
];

const review4Matching = [
  { left: "occupation", right: "nghề nghiệp" },
  { left: "resume", right: "sơ yếu lý lịch (CV)" },
  { left: "qualification", right: "trình độ, bằng cấp" },
  { left: "endangered species", right: "loài có nguy cơ tuyệt chủng" },
  { left: "artificial intelligence", right: "trí tuệ nhân tạo (AI)" }
];

const review4SAs = [
  { type: "sa", question: "The forest in _____ rare animals live is strictly protected. (which/whom)", correct: "which", explanation: "in which (chỉ nơi chốn/vật)." },
  { type: "sa", question: "The teacher told the students _____ to waste electricity. (not/don't)", correct: "not", explanation: "told someone not to V." }
];

const review4Obj = buildReviewObject(
  "anh9-review-4", "Review 4 (Units 10 - 11 - 12)", "review-4-units-10-11-12", 16,
  "Review of Units 10, 11, and 12 covering planet Earth, electronic devices, and career choices.",
  "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?q=80&w=2670&auto=format&fit=crop",
  "Planet Earth, Devices, Career Choices",
  review4HTML, review4Problems,
  review4ReadingPassage, review4ReadingQs, review4MCQs, review4MSQs, review4Matching, review4SAs
);

// Save files
fs.writeFileSync(path.join(outputDir, 'anh9-review-1.json'), JSON.stringify(review1Obj, null, 2), 'utf8');
fs.writeFileSync(path.join(outputDir, 'anh9-review-2.json'), JSON.stringify(review2Obj, null, 2), 'utf8');
fs.writeFileSync(path.join(outputDir, 'anh9-review-3.json'), JSON.stringify(review3Obj, null, 2), 'utf8');
fs.writeFileSync(path.join(outputDir, 'anh9-review-4.json'), JSON.stringify(review4Obj, null, 2), 'utf8');

console.log('Successfully updated all 4 Review files with structured reading, matching, and sa questions!');
