"""Original supplementary lessons fixing duplicated THCS units:
- Grade 7 Unit 1: Hobbies
- Grade 8 Unit 10: Communication in the Future
- Grade 8 Unit 11: Science and Technology
- Grade 8 Unit 12: Life on Other Planets
"""

FIXES = [
    dict(
        grade=7,
        unit=1,
        title='Hobbies',
        vocab=[
            ('hobby', 'sở thích'),
            ('gardening', 'làm vườn'),
            ('collect', 'sưu tầm'),
            ('model', 'mô hình'),
            ('horse riding', 'cưỡi ngựa'),
            ('patient', 'kiên nhẫn'),
        ],
        pronunciation=(
            'Sounds /ə/ and /ɜː/',
            '/ə/ là nguyên âm ngắn, nhẹ, thường ở âm tiết không nhấn: a-BOUT, COL-lect, PA-per. '
            '/ɜː/ là nguyên âm dài, tròn hơn, ở âm tiết có nhấn: LEARN, BIRD, WORK, GIRL.',
        ),
        grammar='Present simple; Verbs of liking and disliking + V-ing',
        rules=[
            ('Hiện tại đơn (Present simple)', 'Dùng để nói về sở thích, thói quen hằng ngày và lịch trình: I build models on Sundays. My brother collects stamps. Câu hỏi dùng Do/Does + S + V; phủ định dùng don\'t/doesn\'t + V.'),
            ('Động từ chỉ yêu/ghét + V-ing', 'Sau love, like, enjoy, dislike, hate thường dùng danh từ hoặc V-ing: Hoa enjoys gardening. Tom hates waking up early on weekends.'),
            ('Lưu ý thêm -s/-es và -ing', 'Ngôi thứ ba số ít thêm -s/-es (collects, watches, goes). Bỏ -e cuối trước khi thêm -ing (make → making, ride → riding); gấp đôi phụ âm cuối với từ một âm tiết kiểu CVC (jog → jogging).'),
        ],
        grammar_questions=[
            ('My sister ___ coins from different countries in her free time.', ['collect', 'collects', 'collecting', 'is collect'], 1, 'Chủ ngữ số ít my sister ở hiện tại đơn → thêm -s: collects.'),
            ('Nam enjoys ___ cardboard models with his dad every Saturday.', ['build', 'builds', 'building', 'to building'], 2, 'Sau enjoy dùng V-ing → building.'),
            ('___ your parents like doing yoga in the morning?', ['Does', 'Do', 'Are', 'Is'], 1, 'Chủ ngữ số nhiều your parents đi với trợ động từ Do.'),
            ('Which word has the long vowel sound /ɜː/?', ['about', 'collect', 'learn', 'paper'], 2, 'learn /lɜːn/ có âm /ɜː/; các từ còn lại có âm ngắn /ə/.'),
        ],
        dialogue="Trang: Hi Mark, what do you usually do in your free time?\nMark: I enjoy gardening with my grandfather. We grow herbs and small flowers on the balcony.\nTrang: That sounds relaxing! You must be very patient.\nMark: Yes, plants take time to grow. What about you?\nTrang: I love making paper models and reading comic books.",
        reading="Having a hobby is a fun way to relax after school and learn something new. Some students like active hobbies such as cycling, swimming, or playing badminton with friends. Others prefer quiet activities like drawing, gardening, or building dollhouse models at home. Hobbies do not need to be expensive. You can start by keeping a small notebook for sketches, growing one potted plant on a sunny window, or collecting interesting leaves from the park. When you spend even twenty minutes a day on a hobby you enjoy, you feel happier, more patient, and less tired from homework.",
        reading_questions=[
            ('Which activity is mentioned as a quiet hobby?', ['Swimming', 'Cycling', 'Drawing', 'Playing badminton'], 2, 'Đoạn đọc xếp drawing, gardening, building dollhouse models vào nhóm quiet activities.'),
            ('Do hobbies need to be expensive?', ['Yes, always', 'No, they can start simply', 'Only for adults', 'Only on weekends'], 1, 'Bài viết nêu rõ: Hobbies do not need to be expensive.'),
            ('How does spending twenty minutes a day on a hobby help?', ['It makes students feel happier and more patient', 'It stops all homework', 'It costs a lot of money', 'It replaces sleep'], 0, 'Câu cuối nêu: you feel happier, more patient, and less tired.'),
        ],
        speaking=('Talk about your favourite hobby.', 'My favourite hobby is gardening. I started it last year with my mum. We water our plants every morning before school. I enjoy it because watching new leaves grow makes me calm and patient.', 'Nêu tên sở thích → khi nào bắt đầu → làm cùng ai → vì sao thích (dùng like/enjoy + V-ing).'),
        listening="An: Welcome to our class survey about hobbies. Min, what is your hobby? Min: I love taking photos of birds in the park. An: Do you go alone? Min: No, my uncle goes with me every Sunday at six in the morning. He teaches me how to stay quiet so the birds do not fly away.",
        listening_questions=[
            ('What is Min\'s hobby?', ['Cooking soup', 'Taking photos of birds', 'Riding horses', 'Making kites'], 1, 'Min nói: I love taking photos of birds in the park.'),
            ('When does Min go to the park?', ['Every Monday evening', 'Every Friday afternoon', 'Every Sunday morning', 'Every Saturday night'], 2, 'Lời thoại nêu: every Sunday at six in the morning.'),
        ],
        writing=('Write a paragraph (70–90 words) about your hobby.', 'Tên sở thích → khi nào/tần suất làm → làm với ai hoặc cần gì → lợi ích và cảm xúc của em.', 'My favourite hobby is making paper models. I started this hobby two years ago when my cousin showed me a tiny paper house. Every Saturday afternoon, I spend about an hour cutting, folding, and gluing colourful paper at my desk. It is cheap because I often reuse old cartons and magazines. I love this hobby because it helps me become more patient and creative. When I finish a model, I feel very proud and put it on my bookshelf.'),
    ),
    dict(
        grade=8,
        unit=10,
        title='Communication in the Future',
        vocab=[
            ('video conference', 'cuộc họp truyền hình'),
            ('holography', 'kỹ thuật ảnh ba chiều'),
            ('telepathy', 'thần giao cách cảm'),
            ('translation machine', 'máy dịch tự động'),
            ('voice message', 'tin nhắn thoại'),
            ('language barrier', 'rào cản ngôn ngữ'),
        ],
        pronunciation=(
            'Stress in words ending in -ese and -ee',
            'Các từ kết thúc bằng -ese và -ee thường nhấn ngay vào chính hậu tố đó: '
            'Viet-na-MESE, Ja-pa-NESE, em-ploy-EE, trai-NEE, a-gree-MENT (ngoại lệ khi thêm hậu tố sau).',
        ),
        grammar='Prepositions of place and time; Possessive pronouns',
        rules=[
            ('Giới từ chỉ thời gian (at, in, on, for, by)', 'At + giờ/thời điểm cụ thể (at 8 a.m.); on + thứ/ngày (on Monday); in + tháng/năm/buổi (in 2035, in the morning); by + hạn chót (by tomorrow); for + khoảng thời gian (for two hours).'),
            ('Giới từ chỉ nơi chốn (in, on, at, in front of, opposite)', 'At + địa chỉ/vị trí cụ thể (at the station); in + không gian bao quanh (in the meeting room); on + bề mặt (on the screen).'),
            ('Đại từ sở hữu (Possessive pronouns)', 'Mine, yours, his, hers, ours, theirs dùng THAY CHO cả tính từ sở hữu + danh từ để tránh lặp: This tablet is my tablet → This tablet is mine.'),
        ],
        grammar_questions=[
            ('Our online class starts ___ eight o\'clock ___ Monday morning.', ['in / at', 'at / on', 'on / in', 'by / for'], 1, 'At + giờ (eight o\'clock), on + thứ/buổi của ngày cụ thể (on Monday morning).'),
            ('Is this smartphone yours? — No, ___ is on the desk opposite the window.', ['my', 'mine', 'me', 'I'], 1, 'Cần đại từ sở hữu đứng một mình làm chủ ngữ → mine.'),
            ('We will finish the video conference ___ 10 a.m.', ['by', 'on', 'in', 'opposite'], 0, 'By + mốc thời gian diễn tả hoàn thành trước/vào lúc đó.'),
            ('Where is the main stress in "Japanese"?', ['JA-pa-nese', 'ja-PA-nese', 'ja-pa-NESE', 'No stress'], 2, 'Từ tận cùng bằng -ese nhấn ngay vào âm -ESE.'),
        ],
        dialogue="Mai: Do you think we will still write long emails in 2040?\nKhang: Probably not. We might send quick voice messages or meet through holography.\nMai: That would be cool! Translation machines could also break the language barrier when talking to foreign friends.\nKhang: True, though nothing replaces a real smile face to face.",
        reading="Communication tools have changed dramatically over the last twenty years, and new ideas continue to appear. Video conferences let teams in different countries discuss projects live on one screen, saving travel time and money. Smart translation machines help travellers order food, ask directions, and read signs even when they do not share a language. In the future, some researchers imagine holography allowing distant relatives to feel as if they are sitting in the same room. Still, teachers remind students that polite listening and clear wording matter more than any gadget. Technology connects people faster, but respect makes communication meaningful.",
        reading_questions=[
            ('How do video conferences help teams?', ['They remove the need to listen', 'They save travel time and money', 'They print paper letters automatically', 'They make meetings silent'], 1, 'Đoạn đọc nêu: saving travel time and money.'),
            ('What do smart translation machines reduce?', ['Internet speed', 'Language barriers for travellers', 'Battery life', 'Classroom size'], 1, 'Chúng giúp du khách gọi món, hỏi đường dù khác ngôn ngữ.'),
            ('What matters more than any gadget according to teachers?', ['Expensive headsets', 'Polite listening and clear wording', 'Typing without stopping', 'Using holography every hour'], 1, 'Đoạn đọc nhấn mạnh: polite listening and clear wording matter more than any gadget.'),
        ],
        speaking=('Predict how people will communicate in 20 years.', 'In twenty years, I think holography and real-time translation apps will be very common. Students will join virtual study rooms from home, and language barriers will become much smaller. However, meeting friends face to face will still be special.', 'Đưa 2 dự đoán công nghệ + 1 nhận xét về giao tiếp trực tiếp.'),
        listening="Assistant: Reminder! The international student video call takes place on Friday at three in the afternoon. Please test your microphone in front of the laptop ten minutes before joining. Your group link is in the class folder, not in mine. If the connection drops, switch to a short voice message.",
        listening_questions=[
            ('When is the international student video call?', ['Thursday at 2 p.m.', 'Friday at 3 p.m.', 'Saturday at 9 a.m.', 'Monday at 4 p.m.'], 1, 'Lời thoại nêu: on Friday at three in the afternoon.'),
            ('What should students do if the connection drops?', ['Cancel the class permanently', 'Switch to a short voice message', 'Travel by train immediately', 'Turn off the computer forever'], 1, 'Câu cuối: switch to a short voice message.'),
        ],
        writing=('Write a paragraph (80–100 words) describing a way people will communicate in the future.', 'Tên phương thức → cách hoạt động → lợi ích (tiết kiệm thời gian, vượt rào cản ngôn ngữ...) → một lưu ý nhỏ khi sử dụng.', 'In the future, I believe smart translation glasses will become a popular communication tool. When two people speak different languages, the glasses will translate their words instantly on a tiny clear screen and play the audio softly into their ears. This invention will break down language barriers, helping students make international friends and travellers ask for help easily. However, people should still listen carefully and respect cultural differences so that conversations stay warm and polite.'),
    ),
    dict(
        grade=8,
        unit=11,
        title='Science and Technology',
        vocab=[
            ('face recognition', 'nhận diện khuôn mặt'),
            ('robot teacher', 'giáo viên rô-bốt'),
            ('breakout room', 'phòng thảo luận nhóm trực tuyến'),
            ('biometrics', 'sinh trắc học'),
            ('experiment', 'thí nghiệm'),
            ('epidemic', 'dịch bệnh'),
        ],
        pronunciation=(
            'Sentence stress in statements',
            'Nhấn vào các từ mang thông tin chính (danh từ, động từ chính, tính từ, trạng từ, từ phủ định như not/never). '
            'Đọc lướt nhẹ các từ chức năng (a, the, to, of, is). Ví dụ: \'SCIENTISTS \'TESTED a \'NEW \'ROBOT.',
        ),
        grammar='Reported speech (Statements)',
        rules=[
            ('Chuyển câu kể sang tường thuật', 'Dùng said (that) hoặc told + O (that). Lùi thì động từ khi động từ tường thuật ở quá khứ: am/is/are → was/were; V(s/es) → V2/ed; will → would; can → could; must → had to.'),
            ('Đổi đại từ và tính từ sở hữu', 'Đổi I/me/my, we/us/our, you/your sao cho khớp với người nói và người nghe trong câu tường thuật: Lan said, "I love my science app." → Lan said that she loved her science app.'),
            ('Đổi trạng từ thời gian và nơi chốn', 'now → then; today → that day; tomorrow → the next day; next week → the following week; here → there; this → that; these → those.'),
        ],
        grammar_questions=[
            ('Nam said, "We will do a chemistry experiment tomorrow." → Nam said that they ___ a chemistry experiment the next day.', ['will do', 'did', 'would do', 'are doing'], 2, 'Will lùi thành would; tomorrow đổi thành the next day.'),
            ('The teacher ___ us that face recognition was getting more accurate.', ['said', 'told', 'asked', 'spoke'], 1, 'Có tân ngữ us ngay sau động từ tường thuật nên dùng told.'),
            ('Hoa said, "I can join the breakout room now." → Hoa said that she ___ join the breakout room then.', ['can', 'could', 'would', 'might have'], 1, 'Can lùi thành could; now đổi thành then.'),
            ('Which sentence shifts the time expression correctly?', ['He said he was busy today.', 'He said he was busy that day.', 'He told me he is busy tomorrow.', 'He said I am busy then.'], 1, 'Today đổi thành that day khi tường thuật ở quá khứ.'),
        ],
        dialogue="Khoa: Our teacher said that our school was testing a new attendance system using face recognition.\nVy: Really? That sounds convenient, but I wonder how they protect our personal photos.\nKhoa: Good question. She told us that students' data would stay encrypted inside the school server.\nVy: Okay, safety and privacy are just as important as speed.",
        reading="Modern classrooms increasingly rely on science and technology to make lessons interactive. During online classes, breakout rooms let small groups solve problems together while the teacher visits each group to give feedback. In science labs, digital sensors measure temperature and light accurately so students can focus on analysing results rather than guessing numbers. Meanwhile, biometrics such as fingerprint scanners and face recognition help keep school gates secure. However, experts stress that technology should support human judgement: teachers remain essential for encouraging curiosity, understanding feelings, and guiding students to use data responsibly.",
        reading_questions=[
            ('What do breakout rooms let students do?', ['Take naps during class', 'Solve problems in small groups online', 'Skip attendance checks', 'Control school gates'], 1, 'Bài nêu: breakout rooms let small groups solve problems together.'),
            ('Why are digital sensors useful in science labs?', ['They write essays automatically', 'They measure temperature and light accurately', 'They replace teachers completely', 'They play music'], 1, 'Cảm biến số đo nhiệt độ và ánh sáng chính xác để học sinh tập trung phân tích.'),
            ('According to experts, what remains essential?', ['Deleting all computers', 'Human teachers and judgement', 'Bigger plastic notebooks', 'Blocking all internet access'], 1, 'Câu cuối nêu giáo viên vẫn không thể thiếu để khơi gợi tò mò và hướng dẫn cảm xúc.'),
        ],
        speaking=('Give your opinion on robot teachers.', 'I think robot teachers can help students practise pronunciation and check simple exercises patiently. However, they cannot replace human teachers because humans understand emotions and give real encouragement when students struggle.', 'Nêu 1 lợi ích + 1 hạn chế + kết luận cân bằng.'),
        listening="Scientist: In our exhibition room, you can see a small agricultural robot built to check soil moisture. Yesterday, our lead engineer told reporters that the robot could save farmers thirty percent of their irrigation water. It moves quietly between crop rows and sends alerts to a simple phone app whenever a section gets too dry.",
        listening_questions=[
            ('What does the agricultural robot check?', ['Air tickets', 'Soil moisture', 'Classroom homework', 'Music volume'], 1, 'Lời thoại nêu: built to check soil moisture.'),
            ('How much irrigation water can it save?', ['Ten percent', 'Twenty percent', 'Thirty percent', 'Fifty percent'], 2, 'Kỹ sư nói: save farmers thirty percent of their irrigation water.'),
        ],
        writing=('Write a paragraph (80–100 words) stating whether you agree that robots will improve our lives.', 'Câu nêu quan điểm rõ ràng → 2 lý do ủng hộ có ví dụ thực tế → 1 lưu ý/hạn chế nhỏ → câu kết.', 'I agree that robots can improve our daily lives in many useful ways. First, robots can handle dangerous or boring tasks, such as checking unsafe buildings or cleaning large floors, which keeps workers safer. Second, educational and medical robots help doctors perform accurate tasks and give students extra language practice anytime. However, people must use robots carefully and keep human supervision for important decisions. Overall, if we design them responsibly, robots will become helpful assistants rather than replacements for humans.'),
    ),
    dict(
        grade=8,
        unit=12,
        title='Life on Other Planets',
        vocab=[
            ('planet', 'hành tinh'),
            ('alien', 'người ngoài hành tinh'),
            ('crater', 'miệng hố (trên hành tinh/mặt trăng)'),
            ('rocket', 'tên lửa'),
            ('gravity', 'trọng lực'),
            ('habitable', 'có thể sinh sống được'),
        ],
        pronunciation=(
            'Intonation for making lists',
            'Khi liệt kê một chuỗi từ/cụm từ, lên giọng nhẹ ở các mục đứng trước và hạ giọng ở mục cuối cùng để báo hiệu kết thúc danh sách. '
            'Ví dụ: Scientists look for water↗, air↗, and moderate temperatures↘.',
        ),
        grammar='Reported speech (Questions)',
        rules=[
            ('Câu hỏi Wh- tường thuật', 'S + asked (+ O) / wanted to know + từ để hỏi + S + V (đã lùi thì). Không dùng trợ động từ do/does/did. Ví dụ: He asked how long the rocket took to reach Mars.'),
            ('Câu hỏi Yes/No tường thuật', 'S + asked (+ O) / wondered + if/whether + S + V (đã lùi thì). Ví dụ: She asked me if there was liquid water on that planet.'),
            ('Lưu ý đại từ & thời gian', 'Đổi đại từ, tính từ sở hữu và trạng từ thời gian giống câu kể tường thuật (this → that, now → then, tomorrow → the next day).'),
        ],
        grammar_questions=[
            ('Minh asked, "Is Mars habitable?" → Minh asked ___ Mars was habitable.', ['that', 'whether', 'what', 'did'], 1, 'Câu hỏi Yes/No tường thuật dùng if hoặc whether.'),
            ('She asked me, "Where did you buy that telescope?" → She asked me where I ___ that telescope.', ['bought', 'did buy', 'had bought', 'have bought'], 2, 'Quá khứ đơn (did buy) lùi thành quá khứ hoàn thành (had bought) và không đảo ngữ.'),
            ('They wanted to know how much gravity the Moon ___.', ['has', 'had', 'does have', 'did have'], 1, 'Động từ tường thuật quá khứ (wanted) → lùi thì has thành had.'),
            ('When listing "water, oxygen, and sunlight", how does the voice usually move on "sunlight"?', ['Rising', 'Falling', 'Repeating twice', 'No voice'], 1, 'Mục cuối cùng của danh sách thường hạ giọng (falling intonation).'),
        ],
        dialogue="Long: Our class watched a documentary about Mars yesterday. Do you think humans will live there one day?\nHa: Maybe in the far future. My cousin asked an astronomer whether Mars had enough oxygen, and he explained that astronauts would need special domes.\nLong: True, and the gravity is much lower than on Earth.\nHa: Still, studying craters and rocks on other planets helps us understand our own home better.",
        reading="For centuries, people have wondered whether Earth is the only habitable planet in the universe. Using powerful telescopes and robotic rovers, scientists now search distant worlds for key signs of life: liquid water, a protective atmosphere, and moderate temperatures. On Mars, deep dry valleys and ancient craters suggest that water may once have flowed across the surface billions of years ago. Even though no alien life has been confirmed so far, space missions still bring major benefits. Technologies invented for rockets and satellites often improve weather forecasting, maps, and medical tools right here on Earth.",
        reading_questions=[
            ('What three signs do scientists look for on distant worlds?', ['Gold, plastic, and wind', 'Liquid water, protective atmosphere, and moderate temperatures', 'Cities, roads, and rockets', 'Craters, noise, and fire'], 1, 'Đoạn đọc liệt kê: liquid water, a protective atmosphere, and moderate temperatures.'),
            ('What do dry valleys on Mars suggest?', ['Plants grow everywhere now', 'Water may once have flowed there', 'Aliens built airports', 'Rockets cannot land'], 1, 'Bài nêu: water may once have flowed across the surface billions of years ago.'),
            ('How do space missions benefit people on Earth?', ['They reduce gravity on Earth', 'They improve weather forecasts, maps, and medical tools', 'They stop telescopes from working', 'They shorten every day'], 1, 'Câu cuối liệt kê các ứng dụng thực tế trên Trái Đất.'),
        ],
        speaking=('Discuss what an imaginary planet or alien might be like.', 'If I discovered a new planet, I would describe its distance from its star, its gravity, and its atmosphere. I imagine any life there would need water and a clever way to survive strong winds.', 'Mô tả tên hành tinh giả định → khí hậu/trọng lực → sinh vật tưởng tượng thích nghi ra sao.'),
        listening="Host: Welcome to Space Hour. Yesterday a student asked me if rockets could travel to Jupiter in one month. The short answer is no: with current technology, the journey takes years, not weeks. Engineers also have to protect equipment from extreme cold and radiation far from the Sun.",
        listening_questions=[
            ('What did a student ask the host?', ['Whether rockets could reach Jupiter in one month', 'How big the Sun is', 'Where Mars is located', 'Who built the first telescope'], 0, 'Lời thoại nêu rõ câu hỏi của học sinh về thời gian bay đến sao Mộc.'),
            ('What must engineers protect equipment from?', ['Heavy rain and birds', 'Extreme cold and radiation', 'Loud music', 'Green plants'], 1, 'Câu cuối: protect equipment from extreme cold and radiation.'),
        ],
        writing=('Write a paragraph (80–100 words) describing an imaginary planet or saying why Earth is special.', 'Giới thiệu ngắn → 3 đặc điểm nổi bật (nước, không khí, nhiệt độ, trọng lực) → ý nghĩa/bài học bảo vệ Trái Đất.', 'Although scientists keep searching for habitable planets, Earth remains truly special. It sits at just the right distance from the Sun, so water can stay liquid in oceans, rivers, and rain. Earth also has a protective atmosphere filled with oxygen and enough gravity to keep people and plants safely on the ground. Unlike dusty craters on the Moon or freezing deserts on Mars, our planet supports rich forests and animals. Therefore, exploring space reminds us how precious Earth is and why we must protect it.'),
    ),
]
