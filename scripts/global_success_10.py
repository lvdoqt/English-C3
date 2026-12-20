"""Original supplementary lessons aligned to Global Success 10 Book Map.

Editorial source data, not copied textbook passages.
Each unit supplies its own vocabulary, pronunciation, grammar rules, dialogue,
reading passage, listening transcript, speaking and writing tasks.
"""

UNITS = [
    dict(
        title='Family Life',
        vocab=[
            ('breadwinner', 'người trụ cột gia đình'),
            ('housework', 'việc nhà'),
            ('grocery', 'đồ tạp hóa, thực phẩm'),
            ('heavy lifting', 'khuân vác đồ nặng'),
            ('responsibility', 'trách nhiệm'),
            ('family bond', 'sự gắn kết gia đình'),
        ],
        pronunciation=(
            'Consonant blends /br/, /kr/, and /tr/',
            'Đọc liền hai phụ âm đầu, không chèn nguyên âm ở giữa: '
            '/br/ (breadwinner, breakfast, bring), /kr/ (create, crash, crane), '
            '/tr/ (trash, try, track). Tập đọc chậm rồi tăng dần tốc độ.',
        ),
        grammar='Present simple vs. present continuous',
        rules=[
            ('Hiện tại đơn (Present simple)', 'Dùng cho thói quen, lịch trình và sự thật hiển nhiên: My father usually does the heavy lifting. She splits the chores every weekend.'),
            ('Hiện tại tiếp diễn (Present continuous)', 'Dùng cho hành động đang diễn ra ngay lúc nói hoặc mang tính tạm thời: Look! Nam is taking out the rubbish right now. This week my mum is working late.'),
            ('Động từ trạng thái (Stative verbs)', 'Không chia tiếp diễn với các động từ chỉ cảm xúc, nhận thức, sở hữu như love, know, believe, own, belong. Ví dụ: I know this chore chart (không viết I am knowing).'),
        ],
        grammar_questions=[
            ('My mother usually ___ dinner, but today my father is cooking.', ['cooks', 'is cooking', 'cooked', 'has cooked'], 0, 'Usually chỉ thói quen hằng ngày nên dùng hiện tại đơn (cooks).'),
            ('Listen! The children ___ their room upstairs right now.', ['clean', 'cleans', 'are cleaning', 'cleaned'], 2, 'Listen! và right now báo hiệu hành động đang diễn ra (are cleaning).'),
            ('I ___ that sharing housework strengthens family bonds.', ['am believing', 'believe', 'believes', 'am believe'], 1, 'Believe là động từ trạng thái, không dùng thì hiện tại tiếp diễn.'),
            ('Which sentence is correct?', ['She is hating doing the laundry.', 'He takes out the rubbish every evening.', 'They are play chess now.', 'My brother do the washing-up daily.'], 1, 'Every evening dùng hiện tại đơn với chủ ngữ số ít he → takes.'),
        ],
        dialogue="Lan: Hi Minh, are you free this afternoon?\nMinh: Not really. I am helping my parents clean the kitchen and do the laundry today.\nLan: Do you usually share housework in your family?\nMinh: Yes. My dad cooks dinner, my mum shops for groceries, and my sister and I wash the dishes.\nLan: That sounds very fair. It must save everyone a lot of time.\nMinh: It does, and we actually enjoy spending time together while working.",
        reading="In many Vietnamese homes today, both parents go out to work and share the role of breadwinner. As a result, dividing housework fairly has become more important than ever. When teenagers take responsibility for small tasks such as laying the table, feeding pets, or putting away groceries, they do more than keep the house tidy. They learn practical life skills like planning time and respecting other people's effort. A simple weekly chore chart helps every member see what needs to be done and avoids arguments about whose turn it is. Families who work together on daily routines often report stronger family bonds because everyone feels supported.",
        reading_questions=[
            ('Why is dividing housework more important today?', ['Teenagers refuse to study', 'Both parents often work outside the home', 'Houses are smaller than before', 'Parents never cook dinner'], 1, 'Câu đầu cho biết cả bố và mẹ đều đi làm nên cần chia sẻ việc nhà.'),
            ('What benefit do teenagers gain from doing chores?', ['Higher pocket money automatically', 'Less homework at school', 'Practical life skills and respect for effort', 'More time playing games alone'], 2, 'Đoạn đọc nêu: learn practical life skills like planning time and respecting other people\'s effort.'),
            ('How can a weekly chore chart help a family?', ['It replaces family dinners', 'It avoids arguments about turns', 'It stops parents from working', 'It buys groceries automatically'], 1, 'Biểu đồ việc nhà giúp mọi người biết rõ việc và tránh tranh cãi đến lượt ai.'),
        ],
        speaking=('Discuss whether children should do housework.', 'I strongly believe children should do simple chores every day. First, it teaches them responsibility and independence. In addition, it reduces stress for working parents. For example, I take out the rubbish and tidy my desk after school.', 'Nêu quan điểm → đưa 2 lý do → nêu ví dụ bản thân → hỏi ngược lại bạn.'),
        listening="Host: Welcome back to Family Talk. Today we ask Khoa about chores at home. Khoa: In my family, we have a rule called 'fifteen minutes together'. Every evening after dinner, everyone spends fifteen minutes tidying up. My dad sweeps the floor, my mum wipes the table, and I wash the dishes. Host: Do you ever complain? Khoa: Sometimes when I have a lot of homework! Then my sister swaps chores with me. Host: That sounds flexible and fair.",
        listening_questions=[
            ('How long is the family\'s evening tidy-up rule?', ['Ten minutes', 'Fifteen minutes', 'Thirty minutes', 'One hour'], 1, 'Khoa gọi quy tắc đó là fifteen minutes together.'),
            ('What happens when Khoa has a lot of homework?', ['He stops doing chores forever', 'His parents punish him', 'His sister swaps chores with him', 'They hire a cleaner'], 2, 'Khoa nói: my sister swaps chores with me.'),
        ],
        writing=('Write a paragraph (120–150 words) about your family routines.', 'Câu chủ đề giới thiệu nếp sinh hoạt gia đình → mô tả 2–3 hoạt động chính (dùng trạng từ tần suất) → giải thích lợi ích đối với sự gắn kết gia đình → câu kết.', 'In my family, we follow a few simple routines that keep us close even during busy weeks. First, we always have dinner together at seven in the evening and put our phones aside so we can talk about school and work. Second, everyone shares housework according to a weekly plan. My parents take turns cooking and shopping for groceries, while my brother and I tidy our rooms, lay the table, and take out the rubbish. On Sunday mornings, we usually clean the living room together and then drink tea or visit our grandparents. Although these habits take time and effort, they teach us responsibility and mutual respect. Most importantly, they strengthen our family bond and make our home feel warm and supportive.'),
    ),
    dict(
        title='Humans and the Environment',
        vocab=[
            ('carbon footprint', 'dấu chân carbon'),
            ('eco-friendly', 'thân thiện với môi trường'),
            ('household appliance', 'thiết bị gia dụng'),
            ('sustainable', 'bền vững'),
            ('organic', 'hữu cơ'),
            ('litter', 'rác thải vứt bừa bãi'),
        ],
        pronunciation=(
            'Consonant blends /kl/, /pl/, /gr/, and /pr/',
            'Luyện phát âm rõ hai phụ âm đầu mà không tách âm: '
            '/kl/ (clean, club, climate), /pl/ (plastic, plant, play), '
            '/gr/ (green, grow, ground), /pr/ (protect, provide, product).',
        ),
        grammar='Future with will and be going to; Passive voice',
        rules=[
            ('Will vs. be going to', 'Dùng will cho quyết định tức thời hoặc dự đoán không có bằng chứng rõ: Wait, I will turn off that light. Dùng be going to cho dự định đã lên kế hoạch hoặc dự đoán có dấu hiệu: Look at those dark clouds — it is going to rain.'),
            ('Câu bị động (Passive voice)', 'Cấu trúc: S + be (chia theo thì) + V3/ed (+ by O). Dùng khi hành động hoặc đối tượng chịu tác động quan trọng hơn người thực hiện: Plastic bottles are recycled at the centre. A new tree will be planted tomorrow.'),
            ('Lưu ý chủ ngữ – tân ngữ', 'Chỉ động từ ngoại động (có tân ngữ) mới chuyển sang bị động. Giữ nguyên trạng từ chỉ nơi chốn trước by + O và trạng từ chỉ thời gian sau by + O.'),
        ],
        grammar_questions=[
            ('Our school ___ a tree-planting day next Saturday; the tickets are ready.', ['will hold', 'is going to hold', 'holds', 'held'], 1, 'Kế hoạch đã chuẩn bị sẵn dùng be going to.'),
            ('Oh, the tap is dripping! I ___ it off right now.', ['am going to turn', 'will turn', 'turn', 'turned'], 1, 'Quyết định ngay lúc nói dùng will.'),
            ('Many plastic bags ___ into the river every year if we do not stop using them.', ['are thrown', 'throw', 'were throwing', 'will throwing'], 0, 'Chủ ngữ plastic bags chịu tác động → câu bị động hiện tại đơn: are thrown.'),
            ('Choose the correct passive form of "Students will clean the playground tomorrow."', ['The playground will cleaned by students tomorrow.', 'The playground is cleaned by students tomorrow.', 'The playground will be cleaned by students tomorrow.', 'The playground will be cleaning tomorrow.'], 2, 'Bị động tương lai đơn: will + be + V3/ed.'),
        ],
        dialogue="An: Are you joining the Go Green Club this weekend?\nBinh: Yes! We are going to pick up litter along the riverbank and sort recyclable waste.\nAn: Great idea. Do you think many students will come?\nBinh: Probably about forty. Oh, I forgot to bring extra gloves.\nAn: Don't worry, I will bring a spare box from home.\nBinh: Thanks! Small habits really help lower our carbon footprint.",
        reading="Everyday choices at home add up to a measurable carbon footprint. Leaving household appliances on standby, using single-use plastic bags, and wasting food all increase energy demand and rubbish. Fortunately, making a home more eco-friendly does not require expensive equipment. Families can switch to reusable cloth bags, turn off lights when leaving a room, and sort glass, paper, and metal so they can be recycled properly. Choosing local seasonal produce also cuts down the fuel needed to transport food long distances. When several sustainable habits are practised consistently by a whole neighbourhood, total waste decreases significantly and streets stay cleaner.",
        reading_questions=[
            ('Which habit increases energy demand according to the passage?', ['Using cloth bags', 'Leaving appliances on standby', 'Sorting glass and paper', 'Buying local food'], 1, 'Bài nêu: Leaving household appliances on standby ... increase energy demand.'),
            ('Why does buying local seasonal produce help?', ['It tastes sweeter always', 'It removes all packaging', 'It reduces transport fuel', 'It needs no water to grow'], 2, 'Nông sản địa phương giảm nhiên liệu vận chuyển đường dài.'),
            ('What is the main message of the passage?', ['Green living requires expensive tools', 'Only governments can reduce waste', 'Simple daily habits can lower waste and energy use', 'Recycling never works in neighbourhoods'], 2, 'Thông điệp chính là thói quen nhỏ hằng ngày giúp sống xanh bền vững.'),
        ],
        speaking=('Talk about ways to live a greener life.', 'To reduce my carbon footprint, I am going to bring a reusable bottle to school every day. I also try to unplug chargers when they are not in use. These steps are cheap and easy for students to maintain.', 'Nêu mục tiêu → 2–3 hành động cụ thể → dùng will/be going to đúng nghĩa.'),
        listening="Teacher: Before our clean-up campaign starts, please remember three safety rules. First, gloves must be worn before touching any litter. Second, glass bottles should be placed in the blue bin, while paper goes into the green bin. Third, please stay in groups of four near the park entrance. The collected bags will be picked up by the local waste service at eleven o'clock.",
        listening_questions=[
            ('Which bin is used for glass bottles?', ['The red bin', 'The blue bin', 'The green bin', 'The yellow bin'], 1, 'Lời thoại nêu: glass bottles should be placed in the blue bin.'),
            ('When will the waste service pick up the bags?', ['At nine o\'clock', 'At ten o\'clock', 'At eleven o\'clock', 'At noon'], 2, 'Câu cuối: picked up by the local waste service at eleven o\'clock.'),
        ],
        writing=('Write a paragraph (120–150 words) about ways to improve the environment at your school.', 'Giới thiệu vấn đề môi trường ở trường → 3 giải pháp cụ thể (First, Second, Finally) kèm ví dụ → lời kêu gọi hành động ở câu kết.', 'There are several practical ways we can make our school environment cleaner and greener. First, students should reduce single-use plastic by bringing reusable water bottles and lunch boxes instead of buying disposable cups every day. Second, clearly labelled recycling bins should be placed in every hallway so that paper, plastic bottles, and organic waste are sorted properly. Third, each class can turn off fans, lights, and projectors during break times to save electricity and lower our carbon footprint. Finally, our school club can organise a monthly clean-up afternoon and invite students to plant small trees around the yard. If every student follows these simple sustainable habits, our school will become a healthier and more eco-friendly place to learn.'),
    ),
    dict(
        title='Music',
        vocab=[
            ('melody', 'giai điệu'),
            ('perform', 'biểu diễn'),
            ('audience', 'khán giả'),
            ('talented', 'có tài năng'),
            ('judge', 'giám khảo'),
            ('instrument', 'nhạc cụ'),
        ],
        pronunciation=(
            'Stress in two-syllable words',
            'Đa số danh từ và tính từ hai âm tiết nhấn âm tiết thứ nhất (MU-sic, SIN-ger, TA-lent); '
            'đa số động từ hai âm tiết nhấn âm tiết thứ hai (per-FORM, de-CIDE, en-JOY). '
            'Chú ý một số ngoại lệ thường gặp như re-LAX, gui-TAR.',
        ),
        grammar='Compound sentences; To-infinitives and bare infinitives',
        rules=[
            ('Câu ghép (Compound sentences)', 'Nối hai mệnh đề độc lập bằng liên từ kết hợp FANBOYS (for, and, nor, but, or, yet, so), thường có dấu phẩy trước liên từ: She loves classical music, but her brother prefers rock.'),
            ('To-infinitive (to + V)', 'Dùng sau các động từ như decide, want, hope, agree, promise, refuse, plan: They decided to perform a folk song at the festival.'),
            ('Bare infinitive (V nguyên mẫu không to)', 'Dùng sau động từ khuyết thiếu (can, should, must), và sau make, let, help (tùy ngữ cảnh), feel/hear/watch/see + O + V (chỉ toàn bộ hành động): The judge let him sing a second verse. The melody made everyone smile.'),
        ],
        grammar_questions=[
            ('He practised the guitar for months, ___ he won first prize in the school contest.', ['but', 'so', 'or', 'yet'], 1, 'So diễn tả quan hệ kết quả giữa hai mệnh đề độc lập.'),
            ('The band agreed ___ two extra songs for the enthusiastic audience.', ['play', 'playing', 'to play', 'played'], 2, 'Agree + to-infinitive → agreed to play.'),
            ('That cheerful melody always makes me ___ happier after a long day.', ['feel', 'to feel', 'feeling', 'felt'], 0, 'Make + object + bare infinitive → makes me feel.'),
            ('Choose the correct word stress pattern for the verb "perform".', ['PER-form', 'per-FORM', 'Both syllables equal', 'No stressed syllable'], 1, 'Động từ hai âm tiết perform nhấn vào âm tiết thứ hai: /pəˈfɔːm/.'),
        ],
        dialogue="Mai: Did you watch the school talent show last night?\nTuan: Yes! The acoustic group was really talented. Their melody was unforgettable.\nMai: I liked the violin solo, so I voted for it in the audience poll.\nTuan: Me too. At first the violinist looked nervous, but the judges encouraged her to keep going.\nMai: Music really helps bring students together.",
        reading="Music festivals have become a popular way for young people to explore both modern and traditional culture. At a typical festival, audiences may listen to pop bands, electronic music, and folk instruments on different stages during the same afternoon. Traditional performances often include storytelling about local history, helping teenagers connect with melodies from previous generations. Organising a festival also teaches students valuable teamwork skills: sound checks must happen on time, volunteers guide visitors, and performers learn to respond calmly when technical problems occur. Whether someone plays an instrument or simply listens in the crowd, live music creates shared memories that last well beyond the final song.",
        reading_questions=[
            ('What do traditional performances often include?', ['Ticket discounts', 'Storytelling about local history', 'Computer programming', 'Sports competitions'], 1, 'Bài viết nêu: include storytelling about local history.'),
            ('What skill does organising a festival develop?', ['Driving', 'Teamwork and calm problem-solving', 'Cooking foreign meals', 'Sewing costumes only'], 1, 'Đoạn đọc nhắc đến teamwork skills và xử lý sự cố kỹ thuật bình tĩnh.'),
            ('How does the author view live music?', ['It is only for professional judges', 'It is noisy and unnecessary', 'It creates lasting shared memories', 'It replaces school lessons'], 2, 'Câu cuối: live music creates shared memories that last well beyond the final song.'),
        ],
        speaking=('Talk about a music event you attended or watched.', 'Last semester I attended our school charity concert. It took place in the main hall, and about three hundred students came. My favourite moment was a guitar duet because the melody was gentle and the audience sang along.', 'Gồm: tên sự kiện, thời gian/địa điểm, ai tham gia, tiết mục ấn tượng nhất và cảm nhận.'),
        listening="MC: Thank you for joining the Youth Music Night. Our next performer is Linh, a tenth-grade student who started playing the bamboo flute three years ago. She chose a folk tune from her hometown, but she arranged a modern ending with her school band. Please remember not to use flash photography while the artists perform so everyone can enjoy the music comfortably.",
        listening_questions=[
            ('Which instrument does Linh play?', ['The piano', 'The drums', 'The bamboo flute', 'The trumpet'], 2, 'Lời thoại nêu Linh chơi the bamboo flute.'),
            ('What are audience members asked not to do?', ['Clap between songs', 'Use flash photography', 'Sing quietly', 'Sit in the front row'], 1, 'MC yêu cầu: not to use flash photography while the artists perform.'),
        ],
        writing=('Write a blog post (120–150 words) sharing your experience at a music event.', 'Tiêu đề ngắn → bối cảnh (khi nào, ở đâu) → các hoạt động nổi bật → điều thích nhất và bài học/cảm xúc → câu kết mời bạn bè chia sẻ.', 'Last Friday evening, I went to my school\'s annual music night, and it was one of the best events of the year. The stage was decorated with warm lights, so the hall looked lively as soon as we arrived. Several student bands performed pop, rock, and acoustic songs, but my favourite act was a traditional bamboo flute performance mixed with modern guitar. The performers were confident, and the audience clapped and sang along happily. Although a microphone stopped working for a moment, the band laughed and kept playing, which made everyone cheer louder. I felt proud of how talented my classmates were, and I decided to practise my keyboard more seriously. Have you been to a great music event recently?'),
    ),
    dict(
        title='For a Better Community',
        vocab=[
            ('volunteer', 'tình nguyện viên / làm tình nguyện'),
            ('charity', 'tổ chức từ thiện'),
            ('donate', 'quyên góp'),
            ('community service', 'hoạt động vì cộng đồng'),
            ('orphanage', 'trại trẻ mồ côi'),
            ('remote', 'xa xôi, hẻo lánh'),
        ],
        pronunciation=(
            'Stress in two-syllable words with the same spelling',
            'Nhiều từ hai âm tiết vừa là danh từ vừa là động từ: danh từ nhấn âm 1, động từ nhấn âm 2. '
            'Ví dụ: RE-cord (n) / re-CORD (v), PRE-sent (n) / pre-SENT (v), IN-crease (n) / in-CREASE (v).',
        ),
        grammar='Past simple vs. past continuous with when and while',
        rules=[
            ('Hành động đang diễn ra bị xen vào', 'Dùng quá khứ tiếp diễn (was/were + V-ing) cho hành động nền đang diễn ra, và quá khứ đơn (V2/ed) cho hành động ngắn xen vào: While we were sorting donated books, the truck arrived.'),
            ('Hai hành động song song trong quá khứ', 'Dùng quá khứ tiếp diễn cho cả hai mệnh đề nối với while: Nam was painting the wall while Lan was watering the plants.'),
            ('Dùng when và while', 'While thường đi với mệnh đề quá khứ tiếp diễn (kéo dài); when có thể đi với quá khứ đơn (hành động ngắn) hoặc quá khứ tiếp diễn.'),
        ],
        grammar_questions=[
            ('While the volunteers ___ clothes, a local shop donated twenty new boxes.', ['packed', 'were packing', 'pack', 'are packing'], 1, 'While + hành động nền đang diễn ra dùng quá khứ tiếp diễn (were packing).'),
            ('I was walking to the community centre when I ___ an old friend.', ['met', 'was meeting', 'meet', 'have met'], 0, 'Hành động ngắn xen vào sau when dùng quá khứ đơn (met).'),
            ('While Minh was carrying water, Hoa ___ the donated books on the shelves.', ['arranges', 'was arranging', 'arranged always', 'has arranged'], 1, 'Hai hành động diễn ra song song trong quá khứ đều dùng quá khứ tiếp diễn.'),
            ('In "We need to increase donations", how is "increase" stressed?', ['IN-crease', 'in-CREASE', 'No stress', 'Both equal'], 1, 'Increase ở đây là động từ nên nhấn âm tiết thứ hai: /ɪnˈkriːs/.'),
        ],
        dialogue="Hoa: What did you do last summer, Huy?\nHuy: I worked as a volunteer at a local charity that collects textbooks for students in remote areas.\nHoa: That sounds meaningful. What were your main tasks?\nHuy: I sorted books by grade and wrapped parcels. One day while we were loading the boxes, a sudden rainstorm started, so we quickly moved everything inside.\nHoa: I would love to apply for next summer too.",
        reading="Community service offers benefits to both the people who receive support and the students who volunteer. When teenagers help at a local library, read to elderly residents, or pack food parcels for families in need, they see real problems outside the classroom. Instead of only reading about teamwork in a textbook, volunteers learn to listen carefully, communicate with different age groups, and keep promises. Organisations also remind volunteers that good intentions are not enough: projects work best when organisers ask communities what they actually need before donating items. Responsible volunteering respects people's dignity and builds lasting trust.",
        reading_questions=[
            ('What do volunteers learn outside the classroom?', ['Only how to pass exams', 'Listening, communication, and reliability', 'How to avoid teamwork', 'How to earn high salaries immediately'], 1, 'Đoạn đọc nêu: listen carefully, communicate with different age groups, and keep promises.'),
            ('Why should organisers ask communities what they need first?', ['To avoid donating unhelpful items', 'To delay projects', 'To reduce the number of volunteers', 'To cancel charity events'], 0, 'Để đóng góp thực sự hữu ích và tôn trọng người nhận.'),
            ('What builds lasting trust in volunteering?', ['Ignoring community feedback', 'Responsible volunteering that respects dignity', 'Donating once without planning', 'Working completely alone'], 1, 'Câu cuối khẳng định responsible volunteering respects people\'s dignity and builds lasting trust.'),
        ],
        speaking=('Discuss why teenagers should volunteer.', 'Volunteering gives teenagers real-life experience and confidence. For example, helping at a book drive teaches us how to organise tasks and talk politely to strangers. It also helps us appreciate what we have.', 'Nêu 2 lợi ích + 1 ví dụ hoạt động cụ thể (quyên góp sách, dạy kèm, dọn rác...).'),
        listening="Coordinator: Thank you all for applying to our weekend tutoring project. Each volunteer will spend two hours every Saturday morning helping primary students with English reading and basic maths. Please arrive fifteen minutes early to prepare materials. While you are tutoring, remember to praise effort, not just correct answers. Our first training session will take place next Wednesday in Room 204.",
        listening_questions=[
            ('How long do volunteers tutor each Saturday morning?', ['One hour', 'Two hours', 'Three hours', 'Four hours'], 1, 'Lời thoại nêu: spend two hours every Saturday morning.'),
            ('Where will the first training session take place?', ['Room 104', 'Room 204', 'The school library', 'The main hall'], 1, 'Câu cuối: next Wednesday in Room 204.'),
        ],
        writing=('Write an application letter (120–150 words) for a volunteer position.', 'Lời chào trang trọng (Dear Sir or Madam,) → vị trí ứng tuyển và nơi biết tin → lý do và kinh nghiệm/kỹ năng phù hợp → thời gian rảnh → lời kết lịch sự (Yours faithfully,).', 'Dear Sir or Madam,\nI am writing to apply for the position of volunteer tutor at the Bright Future Community Centre, which I saw advertised on our school noticeboard. I am a tenth-grade student with a strong interest in English and community service.\nLast year, I helped organise a charity book drive at my school, where I sorted textbooks and welcomed visitors. While I was working with younger students during our summer club, I learned to be patient, explain ideas clearly, and work well in a team. I am friendly, reliable, and free every Saturday morning from eight to eleven.\nI would be grateful for the opportunity to contribute to your centre. Thank you for considering my application.\nYours faithfully,\nNguyen Minh Anh'),
    ),
    dict(
        title='Inventions',
        vocab=[
            ('invention', 'phát minh'),
            ('artificial intelligence', 'trí tuệ nhân tạo'),
            ('smartphone', 'điện thoại thông minh'),
            ('device', 'thiết bị'),
            ('storage space', 'dung lượng lưu trữ'),
            ('useful', 'hữu ích'),
        ],
        pronunciation=(
            'Stress in three-syllable nouns',
            'Nhiều danh từ ba âm tiết nhấn vào âm tiết thứ nhất: IN-ter-net, IN-stru-ment, COM-pu-ter là ngoại lệ (nhấn âm 2). '
            'Các danh từ kết thúc bằng -tion, -sion thường nhấn ngay trước hậu tố: in-VEN-tion, col-LEC-tion.',
        ),
        grammar='Present perfect; Gerunds and to-infinitives',
        rules=[
            ('Hiện tại hoàn thành (Present perfect)', 'S + have/has + V3/ed. Dùng cho phát minh/thay đổi kéo dài đến hiện tại hoặc trải nghiệm không rõ thời điểm: Smartphones have changed the way people study. I have used this app since 2024.'),
            ('Danh động từ (Gerund: V-ing)', 'Dùng làm chủ ngữ hoặc sau một số động từ/giới từ: Designing an app requires patience. This tool is great for practising pronunciation.'),
            ('To-infinitive (to + V)', 'Dùng để chỉ mục đích hoặc sau các tính từ/động từ nhất định: People use 3D printers to make useful models. Remember to back up your files!'),
        ],
        grammar_questions=[
            ('E-readers ___ it much easier to carry hundreds of books in one bag.', ['have made', 'has made', 'making', 'made yesterday'], 0, 'Tác động kéo dài đến hiện tại, chủ ngữ số nhiều → have made.'),
            ('This smartwatch is very useful for ___ your daily steps.', ['track', 'to track', 'tracking', 'tracked'], 2, 'Sau giới từ for dùng V-ing (tracking).'),
            ('Engineers invented solar panels ___ clean electricity from sunlight.', ['produce', 'to produce', 'producing', 'produced'], 1, 'Chỉ mục đích dùng to-infinitive (to produce).'),
            ('Choose the correct stress for "invention".', ['IN-ven-tion', 'in-VEN-tion', 'in-ven-TION', 'No stress'], 1, 'Danh từ kết thúc bằng -tion nhấn âm ngay trước hậu tố: in-VEN-tion.'),
        ],
        dialogue="Minh: Have you tried the new dictionary app on your tablet?\nLan: Yes! I have used it for two weeks, and it is great for checking pronunciation.\nMinh: Does it need a lot of storage space?\nLan: Not really. It also works offline, so I can use it to review vocabulary on the bus.\nMinh: That's such a practical invention for students.",
        reading="Over the past few decades, digital inventions have reshaped everyday education. Laptops, educational apps, and cloud storage have allowed students to read articles, submit homework, and collaborate on group presentations from different places. Artificial intelligence tools can also explain unfamiliar grammar rules or generate extra practice questions instantly. However, teachers point out that technology works best when learners stay active. Copying an automated answer without thinking does not build memory or problem-solving ability. Used thoughtfully, a smart device is like a reliable assistant: it saves time on searching so students can spend more effort understanding ideas and creating their own work.",
        reading_questions=[
            ('What have cloud storage and apps allowed students to do?', ['Stop going to school completely', 'Collaborate and submit homework from different places', 'Avoid thinking during lessons', 'Replace all teachers'], 1, 'Bài nêu rõ học sinh có thể đọc, nộp bài và cộng tác từ nhiều nơi.'),
            ('What warning do teachers give about automated tools?', ['They are too slow to open', 'Copying answers without thinking hurts learning', 'They cannot check grammar', 'They only work on printed paper'], 1, 'Đoạn đọc cảnh báo chép đáp án tự động không giúp xây dựng trí nhớ và tư duy.'),
            ('How should a smart device be viewed?', ['As a helpful assistant', 'As a replacement for memory', 'As a toy only', 'As a danger to all schools'], 0, 'Câu cuối ví thiết bị thông minh như a reliable assistant.'),
        ],
        speaking=('Describe a useful invention in your daily life.', 'One invention I cannot imagine studying without is my laptop. I use it for researching information, writing essays, and joining online study groups. It has saved me a lot of time and made learning more organised.', 'Nêu tên phát minh → 2–3 công dụng (dùng for + V-ing / to + V) → tác động tích cực.'),
        listening="Guide: Welcome to the Young Inventors Exhibition. In this corner, you can see a solar-powered water filter built by three students from Da Nang. It requires no electricity and uses sand, gravel, and charcoal to make dirty water clearer. Next to it is a smart desk lamp that reminds users to take a short eye break every thirty minutes. Feel free to ask the teams how they tested their prototypes.",
        listening_questions=[
            ('What powers the water filter built by students from Da Nang?', ['Batteries', 'Solar energy', 'Wind turbines', 'Wall electricity'], 1, 'Lời thoại gọi đó là a solar-powered water filter.'),
            ('How often does the smart lamp remind users to rest their eyes?', ['Every fifteen minutes', 'Every twenty minutes', 'Every thirty minutes', 'Every hour'], 2, 'Lời thoại nêu: every thirty minutes.'),
        ],
        writing=('Write a paragraph (120–150 words) about the benefits of a useful invention.', 'Giới thiệu phát minh → 3 lợi ích rõ ràng kèm ví dụ (dùng hiện tại hoàn thành, V-ing, to-V) → một lưu ý sử dụng hợp lý ở câu kết.', 'The smartphone has become one of the most useful inventions for modern students. First, it helps us access knowledge quickly. With a reliable connection, students can use dictionary apps to check pronunciation, read news in English, and watch short lessons whenever they are free. Second, smartphones make communication and teamwork faster. Group members can share notes, check schedules, and remind one another about deadlines in seconds. Third, many apps have large storage space for saving photos of board notes and flashcards for daily revision. However, a smartphone is only helpful when we control our screen time and avoid distractions while studying. Used wisely, it is a powerful tool that supports independent learning.'),
    ),
    dict(
        title='Gender Equality',
        vocab=[
            ('gender equality', 'bình đẳng giới'),
            ('equal opportunity', 'cơ hội bình đẳng'),
            ('surgeon', 'bác sĩ phẫu thuật'),
            ('pilot', 'phi công'),
            ('kindergarten', 'trường mầm non'),
            ('stereotype', 'khuôn mẫu, định kiến'),
        ],
        pronunciation=(
            'Stress in three-syllable adjectives and verbs',
            'Nhiều tính từ ba âm tiết nhấn âm 1 (GEN-er-ous, POS-i-tive, CON-fi-dent) hoặc âm 2 khi có tiền tố/hậu tố đặc biệt (im-POR-tant, ex-PEN-sive). '
            'Động từ ba âm tiết kết thúc bằng -ise/-ize/-ate thường nhấn âm 1 hoặc cách 2 âm cuối (OR-ga-nise, ED-u-cate, CEL-e-brate).',
        ),
        grammar='Passive voice with modals',
        rules=[
            ('Cấu trúc bị động với động từ khuyết thiếu', 'S + modal verb (can, should, must, may, might, will) + be + V3/ed (+ by O). Ví dụ: Both boys and girls must be given equal access to education.'),
            ('Thể phủ định và nghi vấn', 'Phủ định: modal + not + be + V3/ed (Women should not be paid less for the same job). Nghi vấn: Modal + S + be + V3/ed? (Can this stereotype be changed?).'),
            ('Khi nào dùng bị động', 'Dùng bị động khi muốn nhấn mạnh quyền lợi, quy định hoặc hành động cần thực hiện cho mọi người hơn là nêu một cá nhân cụ thể.'),
        ],
        grammar_questions=[
            ('Equal opportunities must ___ to both men and women in every workplace.', ['give', 'be given', 'given', 'be giving'], 1, 'Cấu trúc bị động với modal verb: must + be + V3/ed.'),
            ('Gender stereotypes should ___ from children\'s storybooks and careers advice.', ['be removed', 'remove', 'removed', 'be removing'], 0, 'Stereotypes là đối tượng chịu tác động → should be removed.'),
            ('Can girls ___ to become pilots and engineers just like boys?', ['encourage', 'be encouraged', 'encouraging', 'encouraged'], 1, 'Câu hỏi bị động với can: Can + S + be + V3/ed?'),
            ('Choose the correct stress for the verb "educate".', ['ED-u-cate', 'e-DU-cate', 'e-du-CATE', 'No stress'], 0, 'Động từ educate /ˈedʒ.u.keɪt/ nhấn vào âm tiết thứ nhất.'),
        ],
        dialogue="Lan: Have you read about the woman who became a leading surgeon at our city hospital?\nKhoa: Yes! Her story proves that talent matters far more than gender.\nLan: I agree. Yet some people still think men cannot be kindergarten teachers.\nKhoa: That stereotype should be challenged. Every child deserves caring and skilled teachers, whether male or female.\nLan: Exactly. Equal opportunities must be protected in every career.",
        reading="In modern societies, more women are choosing careers as pilots, engineers, and surgeons, while more men are entering fields such as nursing and early childhood education. Despite this progress, old stereotypes sometimes discourage young people from following their real strengths. A girl who loves robotics may hesitate to join a coding club if everyone assumes technology is mainly for boys, just as a boy who enjoys childcare may feel judged for choosing a kindergarten job. Schools play an important role in changing these attitudes. Career talks should feature diverse role models, and students should be encouraged to evaluate jobs by skills, interest, and responsibility rather than outdated labels.",
        reading_questions=[
            ('What change is described in the first sentence?', ['Fewer people go to university', 'Both men and women enter a wider variety of careers', 'All hospitals stopped hiring surgeons', 'Nursing became illegal for men'], 1, 'Câu đầu nêu cả nam và nữ đều tham gia đa dạng nghề nghiệp hơn.'),
            ('Why might a girl hesitate to join a coding club?', ['Because coding has no future', 'Because of outdated assumptions about gender', 'Because clubs are closed to students', 'Because robots are too small'], 1, 'Định kiến khiến học sinh e ngại theo đuổi thế mạnh thật của mình.'),
            ('What should schools do during career talks?', ['Invite only one type of speaker', 'Feature diverse role models', 'Separate boys and girls permanently', 'Ban technology clubs'], 1, 'Đoạn đọc khuyên: Career talks should feature diverse role models.'),
        ],
        speaking=('Express opinions about gender equality in jobs.', 'In my view, men and women should be judged only by their ability and hard work. Anyone with the right training can become a great pilot or a wonderful kindergarten teacher. Removing stereotypes benefits the whole society.', 'Nêu quan điểm → phản bác định kiến bằng ví dụ nghề nghiệp → kết luận lợi ích chung.'),
        listening="Speaker: During Career Day, we interviewed two graduates from our school. Ms Vy is an aircraft engineer who leads a maintenance team, and Mr Duc teaches music and storytelling at a kindergarten. Both said the biggest challenge was not the job itself, but convincing relatives that they had made the right choice. Their advice to students is simple: learn the skills you need and ignore unfair labels.",
        listening_questions=[
            ('What is Mr Duc\'s job?', ['Aircraft engineer', 'Surgeon', 'Kindergarten teacher', 'Pilot'], 2, 'Mr Duc teaches music and storytelling at a kindergarten.'),
            ('What was the biggest challenge both graduates faced?', ['Low exam scores', 'Convincing relatives about their career choice', 'Moving to another country', 'Finding a uniform'], 1, 'Lời thoại nêu khó khăn lớn nhất là thuyết phục người thân.'),
        ],
        writing=('Write a paragraph (120–150 words) about the surgeon\'s or pilot\'s job and why both genders can do it.', 'Giới thiệu nghề nghiệp và vai trò → các kỹ năng/phẩm chất cần thiết → khẳng định kỹ năng không phụ thuộc giới tính (dùng bị động với modal) → câu kết.', 'Becoming a pilot is an exciting and responsible career that can be performed equally well by both men and women. Pilots must fly aircraft safely, check weather data carefully, and communicate clearly with air traffic control. To succeed, they need strong concentration, calm decision-making, and thorough technical training. None of these qualities belongs only to one gender. In fact, airlines around the world recognise that more female pilots bring valuable talent to the profession. Young people who dream of flying should be given equal opportunities to train and should never be discouraged by outdated stereotypes. In conclusion, a career in aviation must be judged by skill, knowledge, and dedication.'),
    ),
    dict(
        title='Viet Nam and International Organisations',
        vocab=[
            ('organisation', 'tổ chức'),
            ('international', 'quốc tế'),
            ('peacekeeping', 'gìn giữ hòa bình'),
            ('poverty', 'sự nghèo đói'),
            ('investment', 'đầu tư'),
            ('cooperation', 'sự hợp tác'),
        ],
        pronunciation=(
            'Stress in words with more than three syllables',
            'Từ dài thường nhấn gần hậu tố: -tion/-sion (or-ga-ni-ZA-tion), -al (in-ter-NA-tion-al), '
            '-ity (e-QUAL-i-ty, op-por-TU-ni-ty). Tập gõ nhịp khi đọc từng âm tiết.',
        ),
        grammar='Comparative and superlative adjectives',
        rules=[
            ('So sánh hơn (Comparative)', 'Tính từ ngắn: adj-er + than (bigger, faster). Tính từ dài: more + adj + than (more competitive, more active). Bất quy tắc: good → better, bad → worse, far → farther/further.'),
            ('So sánh nhất (Superlative)', 'Tính từ ngắn: the + adj-est (the largest, the busiest). Tính từ dài: the most + adj (the most important). Thường đi với in + nơi chốn/nhóm hoặc of + tập hợp.'),
            ('Lưu ý tránh lỗi', 'Không dùng đồng thời more + adj-er (sai: more taller) hoặc the most + adj-est. Nhớ thêm the trước so sánh nhất.'),
        ],
        grammar_questions=[
            ('Viet Nam has become ___ in international cooperation than it was thirty years ago.', ['more active', 'most active', 'activelier', 'the active'], 0, 'Có than và active là tính từ dài → more active.'),
            ('This is one of ___ educational programmes supported by international partners.', ['the useful', 'more useful', 'the most useful', 'most useful than'], 2, 'One of + the + so sánh nhất (the most useful).'),
            ('Clean water is ___ for health in rural communities than expensive gadgets.', ['important', 'more important', 'the most important', 'importanter'], 1, 'Cấu trúc so sánh hơn với than → more important.'),
            ('Choose the correct stressed syllable in "opportunity".', ['OP-por-tu-ni-ty', 'op-POR-tu-ni-ty', 'op-por-TU-ni-ty', 'op-por-tu-NI-ty'], 2, 'Từ có đuôi -ity nhấn âm ngay trước nó: op-por-TU-ni-ty.'),
        ],
        dialogue="Nam: Our teacher asked us to research an international organisation Viet Nam has joined.\nMai: I chose UNICEF because it focuses on children's education and health.\nNam: Good choice. I am looking at how international cooperation helps create better job opportunities and lower poverty.\nMai: Yes, working with global partners also brings new training and technology to local schools and hospitals.",
        reading="Participating in international organisations helps countries address challenges that no single nation can solve alone. Through partnerships focused on health, education, and environmental protection, countries share research, funding, and practical experience. For Viet Nam, cooperation has opened access to global markets, created more training opportunities for young workers, and strengthened cultural exchange. At the same time, Vietnamese doctors, engineers, and peacekeeping officers contribute their own skills abroad. International relations work best as a two-way street: nations both receive support when needed and take active responsibility for building a safer, fairer world.",
        reading_questions=[
            ('Why do countries join international organisations?', ['To avoid all cultural exchange', 'To solve shared challenges together', 'To close local schools', 'To stop trading'], 1, 'Câu đầu nêu các vấn đề mà một quốc gia đơn lẻ không thể tự giải quyết.'),
            ('How does the passage describe Viet Nam\'s role?', ['Only receiving aid silently', 'Refusing to send experts abroad', 'Both benefiting and contributing skills abroad', 'Leaving global markets'], 2, 'Đoạn đọc gọi hợp tác quốc tế là a two-way street.'),
            ('Which group is mentioned as contributing skills abroad?', ['Shop owners', 'Doctors, engineers, and peacekeeping officers', 'Movie stars', 'Bus drivers'], 1, 'Bài nêu rõ: Vietnamese doctors, engineers, and peacekeeping officers.'),
        ],
        speaking=('Talk about the benefits of international cooperation.', 'International cooperation brings many benefits to Viet Nam. First, it creates better opportunities for students to learn languages and join exchange programmes. Second, it supports local businesses and improves public health projects.', 'Nêu tên 1 tổ chức (vd: UNICEF, UN) → 2–3 lợi ích thực tế → kết luận.'),
        listening="Presenter: Today's short briefing focuses on why countries collaborate on clean-energy research. Sharing scientific data is faster and cheaper than repeating the same experiments separately. Smaller countries can also gain access to the most advanced equipment through joint laboratories. In return, local engineers contribute ideas suited to their own climate and communities.",
        listening_questions=[
            ('What is the topic of the briefing?', ['Tourism tickets', 'Clean-energy research collaboration', 'School uniforms', 'Film awards'], 1, 'Câu đầu: collaborate on clean-energy research.'),
            ('How can smaller countries access advanced equipment?', ['Through joint laboratories', 'By closing universities', 'By buying fewer books', 'Through radio contests'], 0, 'Lời thoại nêu: through joint laboratories.'),
        ],
        writing=('Write a paragraph (120–150 words) about the benefits for Viet Nam as a member of international organisations.', 'Câu chủ đề khẳng định lợi ích chung → 3 ý triển khai (học tập/văn hóa, kinh tế/cơ hội việc làm, hình ảnh quốc tế) → câu kết ngắn gọn.', 'Being an active member of international organisations brings many important benefits to Viet Nam. First, it promotes our culture and makes our country more attractive to international visitors and investors. Second, international cooperation creates better educational opportunities, allowing students and teachers to join exchange programmes and access more modern learning materials. Third, partnerships in trade, science, and healthcare help improve living standards and reduce poverty more effectively than working alone. In addition, Viet Nam can contribute its own experience through peacekeeping missions and regional dialogues. Overall, participating in global organisations builds stronger friendships between nations and supports sustainable development for the future.'),
    ),
    dict(
        title='New Ways to Learn',
        vocab=[
            ('blended learning', 'học tập kết hợp'),
            ('face-to-face', 'trực tiếp mặt đối mặt'),
            ('strategy', 'chiến lược'),
            ('distraction', 'sự xao nhãng'),
            ('online course', 'khóa học trực tuyến'),
            ('take notes', 'ghi chép'),
        ],
        pronunciation=(
            'Sentence stress',
            'Trong câu tiếng Anh, trọng âm rơi vào từ mang nội dung chính (danh từ, động từ chính, tính từ, trạng từ), '
            'còn từ chức năng (mạo từ, giới từ, trợ động từ) thường đọc nhẹ hơn: '
            'We \'STUDY \'ONLINE and \'DISCUSS in \'CLASS.',
        ),
        grammar='Relative clauses (Defining and non-defining)',
        rules=[
            ('Đại từ quan hệ cơ bản', 'Who (người), which (vật/sự việc), that (người/vật trong mệnh đề xác định), whose (sở hữu), where (nơi chốn). Ví dụ: The app that I use helps me review vocabulary.'),
            ('Mệnh đề quan hệ xác định (Defining)', 'Cần thiết để xác định rõ danh từ đứng trước, KHÔNG có dấu phẩy, có thể dùng that: Students who take clear notes remember more.'),
            ('Mệnh đề quan hệ không xác định (Non-defining)', 'Chỉ thêm thông tin phụ cho danh từ đã xác định rõ (tên riêng, my laptop...), CÓ dấu phẩy, KHÔNG dùng that: Blended learning, which combines online and classroom study, is becoming popular.'),
        ],
        grammar_questions=[
            ('The student ___ notes were shared in class got the highest score.', ['who', 'which', 'whose', 'where'], 2, 'Cần đại từ chỉ sở hữu trước danh từ notes → whose.'),
            ('Blended learning, ___ combines online tools with classroom discussion, works well for many teens.', ['that', 'which', 'who', 'where'], 1, 'Mệnh đề không xác định (có dấu phẩy) không dùng that → which.'),
            ('I prefer teachers ___ explain difficult ideas with real-life examples.', ['which', 'who', 'whose', 'when'], 1, 'Thay thế cho teachers (chỉ người) → who.'),
            ('Which words usually receive sentence stress in "She takes notes on her tablet"?', ['on, her', 'She, on', 'takes, notes, tablet', 'She, her'], 2, 'Động từ chính và danh từ mang nội dung chính được nhấn mạnh.'),
        ],
        dialogue="An: How do you find blended learning this term?\nLan: I like it because I can watch grammar videos at my own pace before class.\nAn: Do you ever get distracted when studying on your laptop?\nLan: Sometimes! So I close social media tabs and put my phone in another room.\nAn: That's a smart strategy. Face-to-face lessons feel much more productive when everyone comes prepared.",
        reading="Blended learning combines classroom discussions with digital activities done outside school. Before a lesson, students may read a short article or listen to a recorded explanation online, pausing or replaying difficult parts as many times as they need. When they arrive in class, less time is spent copying notes from the board, so teachers can focus on speaking practice, group projects, and answering questions. However, online freedom also requires self-discipline. Without a clear schedule, distractions such as notifications and videos can easily waste an hour. Students who set specific goals, turn off alerts, and take handwritten notes usually gain the greatest benefit from modern ways of learning.",
        reading_questions=[
            ('What is the main advantage of studying online before class?', ['Students never need a teacher', 'Students can pause and replay difficult parts', 'Homework disappears completely', 'Exams become shorter'], 1, 'Học sinh có thể tạm dừng và xem lại phần khó theo tốc độ riêng.'),
            ('What challenge comes with online freedom?', ['Too few websites exist', 'Distractions like notifications waste time', 'Classrooms have no desks', 'Books cannot be opened'], 1, 'Bài nêu rõ distractions such as notifications and videos.'),
            ('Which strategy helps students benefit most?', ['Keeping social media open', 'Setting goals and turning off alerts', 'Never taking notes', 'Ignoring classroom discussion'], 1, 'Câu cuối khuyên đặt mục tiêu rõ, tắt thông báo và ghi chép.'),
        ],
        speaking=('Compare online and face-to-face learning.', 'Online learning gives us flexibility because we can replay videos anytime. On the other hand, face-to-face learning makes it easier to communicate directly with teachers and classmates. For me, blended learning offers the best of both worlds.', 'Nêu 1 điểm mạnh của học online + 1 điểm mạnh của học trực tiếp → kết luận cách kết hợp hiệu quả.'),
        listening="Tutor: Here are three tips to stay focused during an online course. First, study at a desk rather than on your bed. Second, use a timer: work for twenty-five minutes without checking messages, then take a five-minute break. Third, write three key points in a notebook after each video. That simple summary shows whether you truly understood the lesson.",
        listening_questions=[
            ('How long should each focused study block last?', ['Fifteen minutes', 'Twenty-five minutes', 'Forty minutes', 'Sixty minutes'], 1, 'Lời thoại nêu: work for twenty-five minutes ... then take a five-minute break.'),
            ('What should students do after each video?', ['Watch it again without stopping', 'Write three key points in a notebook', 'Turn off the desk light', 'Send ten messages'], 1, 'Mẹo thứ ba: write three key points in a notebook after each video.'),
        ],
        writing=('Write a paragraph (120–150 words) about the benefits of blended learning.', 'Định nghĩa ngắn gọn học kết hợp → 3 lợi ích kèm ví dụ (chủ động tốc độ, tương tác sâu trên lớp, rèn kỹ năng tự học/số) → câu kết cân bằng.', 'Blended learning, which combines face-to-face classes with online resources, offers several clear benefits for high school students. First, it lets learners study at their own pace. Students who find a grammar point difficult can pause and replay video explanations at home without slowing down the whole class. Second, classroom time becomes more interactive. Because basic theory is previewed online, teachers can spend more face-to-face minutes on speaking activities, problem-solving, and group feedback. Third, blended learning helps students build essential digital skills and self-discipline, such as planning schedules and avoiding online distractions. Although it requires focus and a reliable device, this flexible approach prepares young people well for university and lifelong learning.'),
    ),
    dict(
        title='Protecting the Environment',
        vocab=[
            ('endangered species', 'loài có nguy cơ tuyệt chủng'),
            ('habitat', 'môi trường sống tự nhiên'),
            ('deforestation', 'nạn phá rừng'),
            ('global warming', 'nóng lên toàn cầu'),
            ('biodiversity', 'đa dạng sinh học'),
            ('conservation', 'bảo tồn'),
        ],
        pronunciation=(
            'Rhythm in spoken English',
            'Tiếng Anh có nhịp dựa trên các âm tiết mang trọng âm (stress-timed rhythm). '
            'Các âm tiết được nhấn giữ khoảng cách thời gian tương đối đều, còn từ chức năng nói nhanh và nhẹ hơn.',
        ),
        grammar='Reported speech (Statements and questions)',
        rules=[
            ('Lùi thì trong câu tường thuật', 'Khi động từ tường thuật ở quá khứ (said, told, asked), động từ thường lùi một thì: hiện tại đơn → quá khứ đơn; hiện tại tiếp diễn → quá khứ tiếp diễn; hiện tại hoàn thành/quá khứ đơn → quá khứ hoàn thành; will → would; can → could.'),
            ('Đổi đại từ và trạng từ thời gian/nơi chốn', 'today → that day; tomorrow → the next day; yesterday → the day before; now → then; here → there; this → that.'),
            ('Câu hỏi tường thuật', 'Đưa về trật tự câu khẳng định (S + V), không đảo trợ động từ. Yes/No dùng if/whether: He asked me if I recycled plastic. Wh-question giữ từ để hỏi: She asked where the forest was.'),
        ],
        grammar_questions=[
            ('Minh said, "I am reading a report on deforestation." → Minh said that he ___ a report on deforestation.', ['is reading', 'was reading', 'reads', 'has read'], 1, 'Hiện tại tiếp diễn lùi thành quá khứ tiếp diễn (was reading).'),
            ('Lan asked me, "Will you join the wildlife campaign tomorrow?" → Lan asked me if I ___ the wildlife campaign the next day.', ['will join', 'join', 'would join', 'joined'], 2, 'Will lùi thành would; câu hỏi Yes/No dùng if và không đảo ngữ.'),
            ('The teacher told us that we ___ protect local habitats.', ['must/had to', 'should to', 'are having', 'will to'], 0, 'Must thường đổi thành had to (hoặc giữ nguyên khi nói quy định chung).'),
            ('Choose the correct reported Wh-question for: "Where do sea turtles lay eggs?"', ['She asked where did sea turtles lay eggs.', 'She asked where sea turtles laid eggs.', 'She asked if sea turtles laid eggs.', 'She asked where sea turtles lay eggs did.'], 1, 'Câu hỏi tường thuật không đảo trợ động từ did và lùi thì → laid.'),
        ],
        dialogue="Nam: Our science teacher said that deforestation threatens thousands of species.\nHoa: Yes, she also asked whether our class could suggest local conservation actions.\nNam: We can stop buying products made from endangered animals and reduce paper waste.\nHoa: Good point. Raising awareness at school is the first step toward protecting biodiversity.",
        reading="Biodiversity keeps natural ecosystems balanced, yet human activities such as deforestation, pollution, and illegal hunting put many species at risk. When a forest is cleared for short-term profit, countless plants and animals lose their habitat at the same time. Protecting wildlife therefore means more than rescuing a single famous animal; it requires saving healthy forests, rivers, and coastal areas. Local communities often play the most decisive role in conservation. When residents benefit from protecting nature through education and sustainable jobs, illegal logging and hunting decrease noticeably. Effective conservation combines clear laws, scientific research, and community participation.",
        reading_questions=[
            ('What happens when a forest is cleared?', ['Biodiversity increases', 'Many plants and animals lose their habitat', 'Rivers become cleaner', 'Wildlife hunting stops'], 1, 'Đoạn đọc nêu rõ: countless plants and animals lose their habitat.'),
            ('Why is protecting only one famous animal not enough?', ['Other habitats also need to be saved', 'Famous animals live indoors', 'Forests do not need water', 'Research cannot help animals'], 0, 'Bảo tồn hiệu quả đòi hỏi giữ gìn toàn bộ hệ sinh thái và môi trường sống.'),
            ('What helps illegal logging decrease noticeably?', ['Ignoring local residents', 'Involving communities with sustainable benefits', 'Removing all conservation laws', 'Reducing education'], 1, 'Cộng đồng tham gia và hưởng lợi bền vững giúp giảm khai thác trái phép.'),
        ],
        speaking=('Discuss one environmental problem and its solutions.', 'One serious environmental problem today is plastic pollution. It harms marine animals and blocks city drains. To solve it, schools can ban single-use bottles, and citizens should sort waste carefully so more plastic gets recycled.', 'Nêu vấn đề → hậu quả cụ thể → 2 giải pháp cá nhân và cộng đồng.'),
        listening="Ranger: Welcome to the national park visitor centre. Last year, our team noticed that hikers sometimes left food wrappers along the trail, which attracted wild monkeys to the road. So we placed secure bins at the start and end of every path and asked visitors to carry their own rubbish back down. Since then, the trails have been much cleaner and wildlife stays safer in the forest.",
        listening_questions=[
            ('Why did wild monkeys come near the road?', ['They were looking for tourists\' backpacks', 'Hikers left food wrappers on the trail', 'There were no trees in the forest', 'The centre fed them every hour'], 1, 'Lời thoại nêu: left food wrappers along the trail, which attracted wild monkeys.'),
            ('What were visitors asked to do with their rubbish?', ['Hide it under leaves', 'Give it to rangers at night', 'Carry it back down the trail', 'Throw it into the stream'], 2, 'Người kiểm lâm yêu cầu: carry their own rubbish back down.'),
        ],
        writing=('Write a paragraph (120–150 words) about a wildlife organisation or local conservation solution.', 'Nêu vấn đề bảo tồn → mục tiêu của giải pháp/chương trình → 2–3 hành động chính (tuyên truyền, bảo vệ môi trường sống, giảm rác thải) → kết quả mong đợi.', 'Protecting endangered species requires practical action from both organisations and ordinary citizens. In our community, a youth conservation group focuses on two clear goals: raising awareness and protecting local habitats. First, members give short presentations at schools to explain how deforestation and plastic waste harm biodiversity. Second, they organise weekend clean-ups along canals and plant native trees around public parks to provide shelter for birds and insects. Third, the group encourages families to refuse products made from rare animals and to save paper by printing on both sides. Although these steps seem small, they build long-term respect for nature. If more young people join conservation efforts, future generations will still enjoy healthy forests and wildlife.'),
    ),
    dict(
        title='Ecotourism',
        vocab=[
            ('ecotourism', 'du lịch sinh thái'),
            ('local community', 'cộng đồng địa phương'),
            ('profit', 'lợi nhuận'),
            ('souvenir', 'quà lưu niệm'),
            ('damage', 'gây hại, làm hư hại'),
            ('responsible', 'có trách nhiệm'),
        ],
        pronunciation=(
            'Intonation in statements, questions, and lists',
            'Câu kể và câu hỏi Wh- thường hạ giọng ở cuối (falling intonation). '
            'Câu hỏi Yes/No thường lên giọng ở cuối (rising intonation). '
            'Khi liệt kê, lên giọng ở các mục trước và hạ giọng ở mục cuối: maps↗, hats↗, and water↘.',
        ),
        grammar='Conditional sentences Type 1 and Type 2',
        rules=[
            ('Câu điều kiện loại 1 (Real present/future)', 'If + S + V(s/es), S + will/can/may + V. Diễn tả điều có thể xảy ra thật: If tourists follow the trails, they will protect rare plants.'),
            ('Câu điều kiện loại 2 (Unreal present/future)', 'If + S + V2/ed (be → were), S + would/could + V. Diễn tả giả định trái thực tế hiện tại hoặc lời khuyên: If I were a tour guide, I would teach visitors about local customs.'),
            ('Lưu ý dấu phẩy và thì', 'Khi mệnh đề If đứng đầu có dấu phẩy ngăn cách; đứng giữa không cần dấu phẩy. Không dùng will hoặc would trong mệnh đề If cơ bản.'),
        ],
        grammar_questions=[
            ('If visitors ___ litter in the forest, they will harm wild animals.', ['drop', 'dropped', 'will drop', 'would drop'], 0, 'Mệnh đề If loại 1 chia hiện tại đơn (drop) vì vế chính có will harm.'),
            ('If I ___ you, I would buy handmade souvenirs from local artisans.', ['am', 'was been', 'were', 'will be'], 2, 'Lời khuyên giả định loại 2 dùng If I were you, ... would + V.'),
            ('More local people could earn a living if tourists ___ eco-friendly tours.', ['choose', 'chose', 'will choose', 'chosen'], 1, 'Vế chính dùng could earn → điều kiện loại 2 nên mệnh đề If chia quá khứ đơn (chose).'),
            ('Which intonation pattern is typical for a Yes/No question like "Do you enjoy hiking?"', ['Falling at the end', 'Rising at the end', 'Completely flat', 'Whispering the last word'], 1, 'Câu hỏi Yes/No thường lên giọng ở cuối câu.'),
        ],
        dialogue="Lan: Are you travelling anywhere this holiday?\nMinh: Yes, my family booked an ecotour to a coastal mangrove reserve.\nLan: Sounds amazing! What makes it different from mass tourism?\nMinh: We stay in a local homestay, explore in small groups, and learn from local guides. If more travellers chose responsible tours, nature would stay much healthier.",
        reading="Ecotourism aims to let travellers enjoy natural places while protecting the environment and supporting the local community. Unlike crowded mass tourism, which can strain water supplies and leave heavy pollution behind, responsible ecotours limit group sizes and follow strict rules about wildlife distance. Visitors are encouraged to buy handmade souvenirs directly from local artisans and stay at locally owned homestays so profits remain in the area. However, travellers must read descriptions carefully: simply using the word 'green' in an advertisement does not guarantee a tour is truly sustainable. Asking how waste is managed and how local staff are paid helps tourists make better choices.",
        reading_questions=[
            ('How does ecotourism support local communities?', ['By limiting all visitors forever', 'By keeping profits in locally owned homestays and crafts', 'By importing all souvenirs', 'By replacing local guides'], 1, 'Khách mua đồ thủ công trực tiếp và ở homestay địa phương để lợi nhuận ở lại cộng đồng.'),
            ('What warning does the author give about tour advertisements?', ['Every ad is illegal', 'The word "green" alone does not prove sustainability', 'Tours never cost money', 'Homestays cannot serve food'], 1, 'Đoạn đọc nhắc người đi du lịch không nên chỉ tin chữ "green" trong quảng cáo.'),
            ('Which question helps tourists check a tour\'s responsibility?', ['How big is the swimming pool?', 'How are waste and staff pay managed?', 'Can we buy wild animal parts?', 'How fast is the bus?'], 1, 'Câu cuối nêu rõ hỏi cách xử lý rác và trả lương nhân viên địa phương.'),
        ],
        speaking=('Discuss how to be a responsible ecotourist.', 'If we want to be responsible ecotourists, we should stay on marked paths, carry reusable bottles, and respect local culture. We should also support local food stalls and never take coral or rare plants home as souvenirs.', 'Nêu 3 việc nên làm và 1–2 việc không nên làm khi đi du lịch sinh thái.'),
        listening="Guide: Welcome to our village ecotour. During today's walk, please keep your voice low near the bird-watching area and never feed wild animals. Our lunch will be prepared by local families using vegetables from their gardens. After eating, we will visit a weaving workshop where profits directly support the artisans. If you have any plastic bottles, please place them in the recycling crate at the exit.",
        listening_questions=[
            ('What should tourists avoid doing near the bird-watching area?', ['Taking notes', 'Talking loudly and feeding wild animals', 'Wearing hats', 'Using binoculars'], 1, 'Hướng dẫn viên dặn giữ giọng nhỏ và không cho động vật ăn.'),
            ('Where do the profits from the weaving workshop go?', ['To foreign factories', 'Directly to the local artisans', 'To an airport shop', 'To city hotels'], 1, 'Lời thoại nêu: profits directly support the artisans.'),
        ],
        writing=('Write a website advertisement (120–150 words) for an ecotour to a natural area in Viet Nam.', 'Tiêu đề thu hút → điểm nổi bật về thiên nhiên và văn hóa → lịch trình ngắn (3 hoạt động thân thiện môi trường) → lời nhắc du lịch có trách nhiệm và thông tin liên hệ giả định.', 'Discover Green Can Gio: One-Day Mangrove Ecotour!\nDo you want to escape the noisy city and explore nature responsibly? Join our small-group ecotour to a peaceful mangrove forest this weekend!\nWhat you will experience:\n- Boat gently through quiet waterways with a trained local guide and learn how mangroves protect the coastline.\n- Enjoy a fresh lunch cooked by a local family using seasonal ingredients.\n- Visit a traditional craft stall where all profits support community artisans.\nIf you bring a reusable bottle and follow the marked paths, you will help keep this fragile habitat clean for wildlife. Group size is limited to twelve guests to minimise noise and waste.\nBook your spot at our school travel club desk (hypothetical contact for writing practice).'),
    ),
]
