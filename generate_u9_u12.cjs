const fs = require('fs');
const path = require('path');

const outputDir = 'd:/Englishc3/src/content/anh9';

// Syllabus Data for Units 9, 10, 11, 12
const unitsData = {
  "unit-9": {
    unitId: "anh9-unit-9-world-englishes",
    title: "Unit 9: World Englishes",
    theme: "World Englishes",
    color: "emerald",
    vocabList: [
      { word: "official language", ipa: "/əˈfɪʃl ˈlæŋɡwɪdʒ/", pos: "np", meaning: "ngôn ngữ chính thức", ex: "English is an official language in Singapore." },
      { word: "mother tongue", ipa: "/ˈmʌðə tʌŋ/", pos: "np", meaning: "tiếng mẹ đẻ", ex: "Vietnamese is my mother tongue." },
      { word: "bilingual", ipa: "/ˌbaɪˈlɪŋɡwəl/", pos: "adj", meaning: "song ngữ", ex: "She grew up bilingual in English and French." },
      { word: "accent", ipa: "/ˈæksent/", pos: "n", meaning: "giọng điệu", ex: "He speaks English with an Australian accent." },
      { word: "fluent", ipa: "/ˈfluːənt/", pos: "adj", meaning: "trôi chảy", ex: "He is fluent in spoken English." },
      { word: "pick up", ipa: "/pɪk ʌp/", pos: "phr.v", meaning: "học lỏm, học tự nhiên", ex: "Children pick up languages easily." }
    ],
    readingTitle: "English as a Global Language",
    readingText: "English has become the most widely spoken language in the world. Today, more than 1.5 billion people speak English either as a first, second, or official language. In countries like Singapore, India, and Nigeria, English serves as a bridge for business and education. Different varieties of English have developed over time, including American English, British English, Australian English, and Singlish. Learning World Englishes helps students appreciate cultural diversity and communicate effectively across international borders.",
    fibItems: [
      "1. English is spoken as an <input class='fib-input w-36 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='official language'> in many international countries.",
      "2. People who can speak two languages fluently are <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='bilingual'>."
    ],
    mcqs: [
      { q: "What is a language spoken as a native language by a person called?", opts: ["second language", "mother tongue", "foreign language", "accent"], c: 1, exp: "mother tongue = tiếng mẹ đẻ." },
      { q: "A person who can speak two languages fluently is _____.", opts: ["monolingual", "bilingual", "trilingual", "accented"], c: 1, exp: "bilingual = song ngữ." },
      { q: "The accent _____ he speaks with sounds like Australian English.", opts: ["which", "who", "whom", "whose"], c: 0, exp: "Mệnh đề quan hệ chỉ vật (accent) ➜ dùng 'which'." },
      { q: "Children often _____ new words naturally while playing with foreign friends.", opts: ["pick up", "look for", "stay up", "break down"], c: 0, exp: "pick up = học lỏm, tiếp thu tự nhiên." },
      { q: "English is an _____ language in India and Singapore.", opts: ["official", "informal", "unofficial", "ancient"], c: 0, exp: "official language = ngôn ngữ chính thức." },
      { q: "She has a very clear American _____.", opts: ["accent", "canyon", "thatched", "counsellor"], c: 0, exp: "accent = giọng điệu." },
      { q: "The country _____ English is spoken as a first language includes the UK.", opts: ["where", "who", "which", "whose"], c: 0, exp: "Trạng từ quan hệ chỉ nơi chốn (The country) ➜ dùng 'where'." },
      { q: "He speaks English so _____ that everyone thinks he is a native speaker.", opts: ["fluently", "badly", "slowly", "hardly"], c: 0, exp: "fluently = trôi chảy." },
      { q: "There are many different _____ of English around the world.", opts: ["varieties", "obstacles", "priorities", "trams"], c: 0, exp: "varieties = các biến thể." },
      { q: "The teacher _____ teaches us English is from Canada.", opts: ["who", "which", "where", "whose"], c: 0, exp: "who thay cho người làm chủ ngữ (The teacher)." }
    ],
    msqs: [
      { q: "Which of the following are varieties of English? (Select 2 correct answers)", opts: ["British English", "Spanish", "American English", "Japanese"], c: [0, 2], exp: "British English và American English là 2 biến thể tiếng Anh." },
      { q: "Which relative pronouns can be used for people? (Select 2 correct answers)", opts: ["who", "which", "that", "where"], c: [0, 2], exp: "Who và That có thể dùng thay thế cho người." }
    ],
    matchingPairs: [
      { left: "mother tongue", right: "tiếng mẹ đẻ" },
      { left: "official language", right: "ngôn ngữ chính thức" },
      { left: "bilingual", right: "song ngữ" },
      { left: "accent", right: "giọng điệu" },
      { left: "pick up", right: "học lỏm tự nhiên" }
    ],
    fibPractice: [
      { q: "She speaks English with an Australian _____. (accent/mother)", a: "accent", exp: "Australian accent = giọng Anh-Úc." },
      { q: "Vietnamese is my _____ tongue. (mother/official)", a: "mother", exp: "mother tongue = tiếng mẹ đẻ." }
    ]
  },

  "unit-10": {
    unitId: "anh9-unit-10-planet-earth",
    title: "Unit 10: Planet Earth",
    theme: "Planet Earth",
    color: "blue",
    vocabList: [
      { word: "biodiversity", ipa: "/ˌbaɪəʊdaɪˈvɜːsəti/", pos: "n", meaning: "đa dạng sinh học", ex: "The rainforest has rich biodiversity." },
      { word: "ecosystem", ipa: "/ˈiːkəʊsɪstəm/", pos: "n", meaning: "hệ sinh thái", ex: "Pollution threatens the marine ecosystem." },
      { word: "habitat", ipa: "/ˈhæbɪtæt/", pos: "n", meaning: "môi trường sống", ex: "Deforestation destroys animal habitats." },
      { word: "endangered species", ipa: "/ɪnˈdeɪndʒəd ˈspiːʃiːz/", pos: "np", meaning: "loài có nguy cơ tuyệt chủng", ex: "Tigers are endangered species." },
      { word: "global warming", ipa: "/ˈɡləʊbl ˈwɔːmɪŋ/", pos: "np", meaning: "sự nóng lên toàn cầu", ex: "Global warming causes glaciers to melt." },
      { word: "conservation", ipa: "/ˌkɒnsəˈveɪʃn/", pos: "n", meaning: "sự bảo tồn", ex: "Forest conservation is crucial." }
    ],
    readingTitle: "Protecting Planet Earth's Ecosystems",
    readingText: "Planet Earth is home to millions of plant and animal species living in balanced ecosystems. Forests, oceans, and wetlands provide essential clean air, fresh water, and natural resources. However, human activities such as deforestation, industrial pollution, and over-hunting threaten global biodiversity. Severe consequences like climate change and extreme weather events are becoming more frequent. Protecting endangered species and establishing national conservation parks are vital steps to safeguard our planet for future generations.",
    fibItems: [
      "1. The destruction of forests leads to severe loss of <input class='fib-input w-36 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='biodiversity'>.",
      "2. Tigers and pandas are protected because they are <input class='fib-input w-44 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='endangered species'>."
    ],
    mcqs: [
      { q: "What is the natural environment in which an animal lives called?", opts: ["habitat", "accent", "itinerary", "counsellor"], c: 0, exp: "habitat = môi trường sống tự nhiên." },
      { q: "Species that are at risk of disappearing forever are _____ species.", opts: ["endangered", "official", "bilingual", "bare"], c: 0, exp: "endangered species = loài có nguy cơ tuyệt chủng." },
      { q: "The Earth is the planet on _____ we live.", opts: ["which", "where", "whom", "whose"], c: 0, exp: "Giới từ + which: 'on which we live'." },
      { q: "Reforestation helps stop _____ and soil erosion.", opts: ["deforestation", "bilingualism", "accent", "itinerary"], c: 0, exp: "deforestation = nạn phá rừng." },
      { q: "The scientist for _____ I worked is an environmental expert.", opts: ["whom", "which", "where", "whose"], c: 0, exp: "Giới từ 'for' + whom (chỉ người)." },
      { q: "Rationing water and electricity helps reduce our carbon _____.", opts: ["footprint", "habitat", "priority", "eco-tour"], c: 0, exp: "carbon footprint = dấu chân cacbon." },
      { q: "Marine _____ are severely polluted by plastic waste.", opts: ["ecosystems", "thatched houses", "trams", "suburbs"], c: 0, exp: "ecosystems = các hệ sinh thái." },
      { q: "We must increase efforts for wildlife _____.", opts: ["conservation", "anxiety", "delay", "gap"], c: 0, exp: "conservation = sự bảo tồn." },
      { q: "Global _____ is causing sea levels to rise.", opts: ["warming", "feet", "tongue", "canyon"], c: 0, exp: "Global warming = sự nóng lên toàn cầu." },
      { q: "The national park in _____ rare birds live is strictly protected.", opts: ["which", "where", "who", "whose"], c: 0, exp: "in which = nơi mà." }
    ],
    msqs: [
      { q: "Which of the following cause environmental pollution? (Select 2 correct answers)", opts: ["Industrial emissions", "Reforestation", "Plastic waste", "Using solar energy"], c: [0, 2], exp: "Khí thải công nghiệp và rác thải nhựa gây ô nhiễm môi trường." },
      { q: "Which prepositions can go directly before 'which' in relative clauses? (Select 2 correct answers)", opts: ["in", "that", "on", "who"], c: [0, 2], exp: "in which, on which là dạng giới từ + đại từ quan hệ hợp lệ." }
    ],
    matchingPairs: [
      { left: "biodiversity", right: "đa dạng sinh học" },
      { left: "ecosystem", right: "hệ sinh thái" },
      { left: "habitat", right: "môi trường sống" },
      { left: "endangered species", right: "loài bị đe dọa tuyệt chủng" },
      { left: "global warming", right: "sự nóng lên toàn cầu" }
    ],
    fibPractice: [
      { q: "Cutting down trees destroys natural _____. (habitats/accents)", a: "habitats", exp: "habitats = môi trường sống." },
      { q: "We need forest _____ to save wild animals. (conservation/priority)", a: "conservation", exp: "conservation = bảo tồn." }
    ]
  },

  "unit-11": {
    unitId: "anh9-unit-11-electronic-devices",
    title: "Unit 11: Electronic Devices",
    theme: "Electronic Devices",
    color: "purple",
    vocabList: [
      { word: "smart device", ipa: "/smɑːt dɪˈvaɪs/", pos: "np", meaning: "thiết bị thông minh", ex: "Smartphones are essential smart devices." },
      { word: "artificial intelligence", ipa: "/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/", pos: "np", meaning: "trí tuệ nhân tạo (AI)", ex: "AI powers modern voice recognition." },
      { word: "application (app)", ipa: "/ˌæplɪˈkeɪʃn/", pos: "n", meaning: "ứng dụng phần mềm", ex: "I downloaded an educational app." },
      { word: "feature", ipa: "/ˈfiːtʃə(r)/", pos: "n", meaning: "tính năng", ex: "Face unlock is a useful safety feature." },
      { word: "operate", ipa: "/ˈɒpəreɪt/", pos: "v", meaning: "vận hành, hoạt động", ex: "This tablet is easy to operate." },
      { word: "recharge", ipa: "/ˌriːˈtʃɑːdʒ/", pos: "v", meaning: "sạc lại (pin)", ex: "I need to recharge my phone battery." }
    ],
    readingTitle: "How Electronic Devices Change Modern Learning",
    readingText: "Electronic devices such as laptops, tablets, and smartphones have transformed education. Today, lessons are interactive and personalized learning applications powered by Artificial Intelligence (AI) are used worldwide. Students can access online libraries, submit assignments digitally, and attend virtual classrooms from anywhere. However, experts remind students that screen time should be managed properly to prevent eye strain and maintain physical health.",
    fibItems: [
      "1. Smartphones and laptops are popular <input class='fib-input w-36 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='smart devices'> used by students.",
      "2. Voice assistants use <input class='fib-input w-44 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='artificial intelligence'> to answer questions."
    ],
    mcqs: [
      { q: "A software program designed for mobile phones is an _____.", opts: ["application", "accent", "itinerary", "habitat"], c: 0, exp: "application (app) = ứng dụng." },
      { q: "Smartphones _____ by millions of people every day.", opts: ["are used", "use", "were using", "used"], c: 0, exp: "Thì Hiện tại đơn bị động: 'are used'." },
      { q: "Artificial _____ (AI) helps robots perform complex tasks.", opts: ["Intelligence", "Accent", "Glacier", "Priority"], c: 0, exp: "Artificial Intelligence = trí tuệ nhân tạo." },
      { q: "The new laptop model _____ last month in Hanoi.", opts: ["was launched", "launched", "is launching", "was launching"], c: 0, exp: "Thì Quá khứ đơn bị động: 'was launched'." },
      { q: "You should _____ the battery before going on a long journey.", opts: ["recharge", "destroy", "skip", "delay"], c: 0, exp: "recharge = sạc lại pin." },
      { q: "This smart watch can _____ your heart rate during workouts.", opts: ["monitor", "delay", "skip", "bare"], c: 0, exp: "monitor = theo dõi." },
      { q: "Many new technological devices _____ next year.", opts: ["will be invented", "invent", "invented", "are inventing"], c: 0, exp: "Tương lai đơn bị động: 'will be invented'." },
      { q: "Which feature allows you to unlock your phone using your face?", opts: ["face recognition", "bare feet", "thatched house", "counsellor"], c: 0, exp: "face recognition = nhận diện khuôn mặt." },
      { q: "These exercises _____ by all students before 5 p.m.", opts: ["must be completed", "must complete", "completed", "complete"], c: 0, exp: "Động từ khuyết thiếu bị động: 'must be completed'." },
      { q: "The touch screen is very responsive and easy to _____.", opts: ["operate", "delay", "skip", "anxious"], c: 0, exp: "operate = thao tác, vận hành." }
    ],
    msqs: [
      { q: "Which of the following are electronic devices? (Select 2 correct answers)", opts: ["Laptop", "Thatched roof", "Tablet", "Bare feet"], c: [0, 2], exp: "Laptop và Tablet là các thiết bị điện tử." },
      { q: "Which verb forms are used in Passive Voice? (Select 2 correct answers)", opts: ["be + V3/ed", "V-ing alone", "modal + be + V3/ed", "do + V-inf"], c: [0, 2], exp: "Câu bị động có dạng be + V3/ed hoặc modal + be + V3/ed." }
    ],
    matchingPairs: [
      { left: "smart device", right: "thiết bị thông minh" },
      { left: "artificial intelligence", right: "trí tuệ nhân tạo (AI)" },
      { left: "application", right: "ứng dụng phần mềm" },
      { left: "recharge", right: "sạc lại pin" },
      { left: "feature", right: "tính năng" }
    ],
    fibPractice: [
      { q: "Don't forget to _____ your phone battery. (recharge/skip)", a: "recharge", exp: "recharge = sạc pin." },
      { q: "This educational _____ helps me learn vocabulary. (app/accent)", a: "app", exp: "app = ứng dụng." }
    ]
  },

  "unit-12": {
    unitId: "anh9-unit-12-career-choices",
    title: "Unit 12: Career Choices",
    theme: "Career Choices",
    color: "amber",
    vocabList: [
      { word: "occupation", ipa: "/ˌɒkjuˈpeɪʃn/", pos: "n", meaning: "nghề nghiệp", ex: "Teaching is a noble occupation." },
      { word: "career guidance", ipa: "/kəˈrɪə ˈɡaɪdns/", pos: "np", meaning: "tư vấn hướng nghiệp", ex: "Schools provide career guidance for 9th graders." },
      { word: "qualification", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", pos: "n", meaning: "bằng cấp, trình độ", ex: "She has high academic qualifications." },
      { word: "interviewee", ipa: "/ˌɪntəvjuːˈiː/", pos: "n", meaning: "người được phỏng vấn", ex: "The interviewee answered all questions confidently." },
      { word: "passion", ipa: "/ˈpæʃn/", pos: "n", meaning: "đam mê", ex: "Follow your passion to achieve career success." },
      { word: "resume (CV)", ipa: "/ˈrezjuːmeɪ/", pos: "n", meaning: "sơ yếu lý lịch", ex: "Submit your resume to the hiring manager." }
    ],
    readingTitle: "Choosing the Right Career Path",
    readingText: "Choosing a future career is one of the most important decisions for high school students. Career advisors suggest that students should analyze their personal interests, strengths, and passions before choosing a university or vocational training program. In the modern job market, technical qualifications alone are not enough; soft skills like teamwork, problem-solving, and adaptability are highly valued by employers.",
    fibItems: [
      "1. Students should seek professional <input class='fib-input w-36 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='career guidance'> before applying to universities.",
      "2. Following your personal <input class='fib-input w-28 px-2 py-1 border-2 border-gray-300 dark:border-gray-600 rounded text-center mx-1 font-medium' data-ans='passion'> makes work enjoyable."
    ],
    mcqs: [
      { q: "What is another word for job or profession?", opts: ["occupation", "accent", "itinerary", "habitat"], c: 0, exp: "occupation = nghề nghiệp." },
      { q: "My father told me _____ hard to achieve my career goals.", opts: ["to work", "working", "work", "worked"], c: 0, exp: "Reported command: 'told me to work'." },
      { q: "The teacher asked us _____ our homework on time.", opts: ["to submit", "submitting", "submit", "submitted"], c: 0, exp: "Reported request: 'asked us to submit'." },
      { q: "A document detailing a job applicant's work history is a _____.", opts: ["resume", "canyon", "thatched house", "glacier"], c: 0, exp: "resume / CV = sơ yếu lý lịch." },
      { q: "She said that she _____ to become a computer programmer.", opts: ["wanted", "wants", "wanting", "will want"], c: 0, exp: "Reported statement: lùi 'wants' thành 'wanted'." },
      { q: "High academic _____ help you apply for competitive jobs.", opts: ["qualifications", "delays", "obstacles", "anxieties"], c: 0, exp: "qualifications = bằng cấp, trình độ." },
      { q: "The hiring manager asked the _____ about his work experience.", opts: ["interviewee", "counsellor", "artisan", "collector"], c: 0, exp: "interviewee = người dự phỏng vấn xin việc." },
      { q: "He said, 'I am preparing my resume.' ➜ He said that he _____ his resume.", opts: ["was preparing", "is preparing", "prepares", "has prepared"], c: 0, exp: "Lùi 'am preparing' ➜ 'was preparing'." },
      { q: "Working with enthusiasm comes from having a strong _____ for your job.", opts: ["passion", "delay", "bare feet", "accent"], c: 0, exp: "passion = niềm đam mê." },
      { q: "The advisor told the students _____ their time effectively.", opts: ["to manage", "managing", "manage", "managed"], c: 0, exp: "told someone to V." }
    ],
    msqs: [
      { q: "Which of the following are job-related terms? (Select 2 correct answers)", opts: ["Resume", "Glacier", "Qualification", "Thatched roof"], c: [0, 2], exp: "Resume (CV) và Qualification (trình độ) là các từ liên quan đến nghề nghiệp." },
      { q: "Which reporting verbs are commonly used for reported commands? (Select 2 correct answers)", opts: ["tell / told", "ask / asked", "sing / sang", "cook / cooked"], c: [0, 1], exp: "Tường thuật câu mệnh lệnh dùng 'told someone to V' hoặc 'asked someone to V'." }
    ],
    matchingPairs: [
      { left: "occupation", right: "nghề nghiệp" },
      { left: "career guidance", right: "tư vấn hướng nghiệp" },
      { left: "qualification", right: "bằng cấp, trình độ" },
      { left: "interviewee", right: "người được phỏng vấn" },
      { left: "resume", right: "sơ yếu lý lịch (CV)" }
    ],
    fibPractice: [
      { q: "Submit your _____ to the HR department. (resume/accent)", a: "resume", exp: "resume = hồ sơ xin việc." },
      { q: "Choose an _____ that matches your interest. (occupation/canyon)", a: "occupation", exp: "occupation = nghề nghiệp." }
    ]
  }
};

const partsDef = [
  { id: "p1-vocabulary", name: "Từ vựng", slug: "p1-vocabulary", desc: "Danh sách từ vựng", order: 1 },
  { id: "p2-vocab-practice", name: "Luyện tập từ vựng", slug: "p2-vocab-practice", desc: "Bài tập luyện từ vựng", order: 2 },
  { id: "p3-grammar", name: "Ngữ pháp", slug: "p3-grammar", desc: "Tổng hợp ngữ pháp", order: 3 },
  { id: "p4-getting-started", name: "Getting Started", slug: "p4-getting-started", desc: "Khởi động - Hội thoại & Từ vựng", order: 4 },
  { id: "p5-closer-look-1", name: "A Closer Look 1", slug: "p5-closer-look-1", desc: "Nhìn sâu 1 - Từ vựng & Phát âm", order: 5 },
  { id: "p6-closer-look-2", name: "A Closer Look 2", slug: "p6-closer-look-2", desc: "Nhìn sâu 2 - Ngữ pháp chuyên sâu", order: 6 },
  { id: "p7-communication", name: "Communication", slug: "p7-communication", desc: "Giao tiếp hàng ngày", order: 7 },
  { id: "p8-skills-1", name: "Skills 1", slug: "p8-skills-1", desc: "Kỹ năng 1 - Đọc & Nói", order: 8 },
  { id: "p9-skills-2", name: "Skills 2", slug: "p9-skills-2", desc: "Kỹ năng 2 - Nghe & Viết", order: 9 },
  { id: "p10-looking-back", name: "Looking Back", slug: "p10-looking-back", desc: "Ôn tập tổng hợp", order: 10 },
  { id: "p11-project", name: "Project", slug: "p11-project", desc: "Dự án học tập", order: 11 }
];

// Helper to build a complete sub-lesson content with theory & all 5 practice quiz types
function buildSubLessonContent(uKey, part) {
  const u = unitsData[uKey];
  const color = u.color;

  let theoryHTML = "";
  if (part.id === "p1-vocabulary") {
    let rows = u.vocabList.map(v => 
      `<tr><td class='border border-gray-300 dark:border-gray-600 px-3 py-2 font-semibold text-${color}-700 dark:text-${color}-300'>${v.word}</td><td class='border border-gray-300 dark:border-gray-600 px-2 py-2 text-center text-xs text-gray-500'>${v.pos}</td><td class='border border-gray-300 dark:border-gray-600 px-2 py-2 font-mono text-xs'>${v.ipa}</td><td class='border border-gray-300 dark:border-gray-600 px-3 py-2'>${v.meaning}</td><td class='border border-gray-300 dark:border-gray-600 px-3 py-2'>${v.ex}</td></tr>`
    ).join("");

    theoryHTML = `
      <div class='bg-gradient-to-br from-${color}-50 to-indigo-50 dark:from-${color}-900/20 dark:to-indigo-900/20 border border-${color}-200 dark:border-${color}-700 rounded-2xl p-5 mb-4'>
        <p class='text-gray-700 dark:text-gray-300 leading-relaxed'>Danh sách từ vựng trọn bộ <strong class='text-${color}-700 dark:text-${color}-300'>${u.title}</strong> (Tiếng Anh 9 – Global Success), đầy đủ phiên âm, loại từ, nghĩa và ví dụ minh họa.</p>
      </div>
      <div class='overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700'>
        <table class='w-full border-collapse text-sm'>
          <thead class='bg-${color}-100 dark:bg-${color}-900/40'>
            <tr><th class='border border-gray-300 dark:border-gray-600 px-3 py-2 text-left'>Từ vựng</th><th class='border border-gray-300 dark:border-gray-600 px-2 py-2 text-center'>Loại</th><th class='border border-gray-300 dark:border-gray-600 px-2 py-2 text-left'>Phiên âm</th><th class='border border-gray-300 dark:border-gray-600 px-3 py-2 text-left'>Nghĩa</th><th class='border border-gray-300 dark:border-gray-600 px-3 py-2 text-left'>Ví dụ</th></tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  } else {
    theoryHTML = `
      <div class='bg-${color}-50 dark:bg-${color}-900/20 border border-${color}-200 dark:border-${color}-700 p-4 rounded-xl mb-4 text-sm leading-relaxed'>
        <p class='font-bold text-${color}-800 dark:text-${color}-300 mb-1'>📌 Tổng quan bài học ${part.name} - ${u.title}</p>
        <p>Học sinh ôn luyện kiến thức trọng tâm về từ vựng, ngữ pháp và kỹ năng bám sát Sách giáo khoa Tiếng Anh 9 Global Success.</p>
      </div>
    `;
  }

  // Add the Green Block (.fib-block) for interactive fill-in
  theoryHTML += `
    <div class='fib-block mt-6 bg-${color}-50 dark:bg-${color}-900/20 border border-${color}-200 dark:border-${color}-700 rounded-xl p-5'>
      <p class='font-bold text-${color}-800 dark:text-${color}-300 mb-3'>📝 Luyện tập trong khung xanh: Điền từ vào chỗ trống</p>
      <div class='space-y-2 text-sm'>
        ${u.fibItems.map(item => `<p>${item}</p>`).join("")}
      </div>
      <button class='fib-check mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-5 rounded-lg shadow transition-all'>Kiểm tra đáp án</button>
      <div class='fib-feedback mt-3'></div>
    </div>
  `;

  // Full Practice Array containing ALL quiz types requested:
  // 1 reading, 10 mcq, 2 msq, 1 matching, 2 fill_in_blank
  const practiceArray = [
    {
      type: "reading",
      title: "Reading Comprehension Task",
      text: u.readingText
    },
    ...u.mcqs,
    ...u.msqs,
    {
      type: "matching",
      question: "Ghép từ vựng tiếng Anh (bên trái) với nghĩa tiếng Việt tương ứng (bên phải):",
      pairs: u.matchingPairs,
      explanation: "Ghép đúng cặp từ vựng theo chủ đề bài học."
    },
    {
      type: "fill_in_blank",
      question: u.fibPractice[0].q,
      answer: u.fibPractice[0].a,
      explanation: u.fibPractice[0].exp
    },
    {
      type: "fill_in_blank",
      question: u.fibPractice[1].q,
      answer: u.fibPractice[1].a,
      explanation: u.fibPractice[1].exp
    }
  ];

  return {
    content: {
      practice_heading: "Thực hành bài tập tổng hợp",
      "exercises_heading": "Tự luyện",
      theory: {
        title: `${part.name} - ${u.title}`,
        sections: [
          {
            heading: `Tóm tắt bài học ${part.name}`,
            content: theoryHTML
          }
        ]
      },
      practice: practiceArray
    }
  };
}

// Generate all files for units 9, 10, 11, 12
["unit-9", "unit-10", "unit-11", "unit-12"].forEach(uKey => {
  const u = unitsData[uKey];
  partsDef.forEach(p => {
    const fileName = `${u.unitId}-${p.id}.json`;
    const filePath = path.join(outputDir, fileName);
    const fileData = buildSubLessonContent(uKey, p);
    fs.writeFileSync(filePath, JSON.stringify(fileData, null, 2), 'utf8');
  });
});

console.log('Successfully generated all sub-lessons for Units 9, 10, 11, and 12!');
