import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const words = [
  // CET-4 常用词汇 (100个)
  { word: 'abandon', phonetic: '/əˈbændən/', translation: '放弃；抛弃', example: 'They had to abandon the car.', exampleZh: '他们不得不弃车而去。', category: 'cet4', difficulty: 2 },
  { word: 'ability', phonetic: '/əˈbɪləti/', translation: '能力；才能', example: 'She has the ability to speak three languages.', exampleZh: '她有说三种语言的能力。', category: 'cet4', difficulty: 1 },
  { word: 'abroad', phonetic: '/əˈbrɔːd/', translation: '在国外；到国外', example: 'He is studying abroad.', exampleZh: '他正在国外学习。', category: 'cet4', difficulty: 1 },
  { word: 'absence', phonetic: '/ˈæbsəns/', translation: '缺席；不在', example: 'His absence was noted by the teacher.', exampleZh: '老师注意到了他的缺席。', category: 'cet4', difficulty: 2 },
  { word: 'absolute', phonetic: '/ˈæbsəluːt/', translation: '绝对的；完全的', example: 'There is no absolute truth.', exampleZh: '没有绝对的真理。', category: 'cet4', difficulty: 2 },
  { word: 'absorb', phonetic: '/əbˈsɔːrb/', translation: '吸收；理解', example: 'Plants absorb carbon dioxide.', exampleZh: '植物吸收二氧化碳。', category: 'cet4', difficulty: 2 },
  { word: 'abstract', phonetic: '/ˈæbstrækt/', translation: '抽象的；摘要', example: 'It is an abstract concept.', exampleZh: '这是一个抽象的概念。', category: 'cet4', difficulty: 3 },
  { word: 'abundant', phonetic: '/əˈbʌndənt/', translation: '丰富的；充裕的', example: 'The country has abundant natural resources.', exampleZh: '这个国家有丰富的自然资源。', category: 'cet4', difficulty: 2 },
  { word: 'academic', phonetic: '/ˌækəˈdemɪk/', translation: '学术的；学院的', example: 'She has an excellent academic record.', exampleZh: '她有优秀的学业成绩。', category: 'cet4', difficulty: 2 },
  { word: 'accelerate', phonetic: '/əkˈseləreɪt/', translation: '加速；促进', example: 'The car accelerated rapidly.', exampleZh: '汽车迅速加速。', category: 'cet4', difficulty: 3 },
  { word: 'accept', phonetic: '/əkˈsept/', translation: '接受；承认', example: 'I accept your apology.', exampleZh: '我接受你的道歉。', category: 'cet4', difficulty: 1 },
  { word: 'access', phonetic: '/ˈækses/', translation: '通道；访问', example: 'Students have access to the library.', exampleZh: '学生可以使用图书馆。', category: 'cet4', difficulty: 2 },
  { word: 'accident', phonetic: '/ˈæksɪdənt/', translation: '事故；意外', example: 'There was a car accident yesterday.', exampleZh: '昨天发生了一起车祸。', category: 'cet4', difficulty: 1 },
  { word: 'accompany', phonetic: '/əˈkʌmpəni/', translation: '陪伴；伴随', example: 'She accompanied me to the station.', exampleZh: '她陪我去了车站。', category: 'cet4', difficulty: 2 },
  { word: 'accomplish', phonetic: '/əˈkɑːmplɪʃ/', translation: '完成；实现', example: 'We accomplished our mission.', exampleZh: '我们完成了任务。', category: 'cet4', difficulty: 2 },
  { word: 'according', phonetic: '/əˈkɔːrdɪŋ/', translation: '根据；按照', example: 'According to the report, sales increased.', exampleZh: '根据报告，销售额增加了。', category: 'cet4', difficulty: 1 },
  { word: 'account', phonetic: '/əˈkaʊnt/', translation: '账户；解释', example: 'I opened a bank account.', exampleZh: '我开了一个银行账户。', category: 'cet4', difficulty: 2 },
  { word: 'accurate', phonetic: '/ˈækjərət/', translation: '准确的；精确的', example: 'The information is accurate.', exampleZh: '这个信息是准确的。', category: 'cet4', difficulty: 2 },
  { word: 'achieve', phonetic: '/əˈtʃiːv/', translation: '达到；完成', example: 'She achieved her goal.', exampleZh: '她达到了目标。', category: 'cet4', difficulty: 2 },
  { word: 'acknowledge', phonetic: '/əkˈnɑːlɪdʒ/', translation: '承认；感谢', example: 'He acknowledged his mistake.', exampleZh: '他承认了自己的错误。', category: 'cet4', difficulty: 3 },
  { word: 'acquire', phonetic: '/əˈkwaɪər/', translation: '获得；学到', example: 'She acquired a new skill.', exampleZh: '她学到了一项新技能。', category: 'cet4', difficulty: 2 },
  { word: 'active', phonetic: '/ˈæktɪv/', translation: '积极的；活跃的', example: 'He is an active member of the club.', exampleZh: '他是俱乐部的活跃成员。', category: 'cet4', difficulty: 1 },
  { word: 'actual', phonetic: '/ˈæktʃuəl/', translation: '实际的；真实的', example: 'What is the actual cost?', exampleZh: '实际成本是多少？', category: 'cet4', difficulty: 2 },
  { word: 'adapt', phonetic: '/əˈdæpt/', translation: '适应；改编', example: 'Animals adapt to their environment.', exampleZh: '动物适应它们的环境。', category: 'cet4', difficulty: 2 },
  { word: 'addition', phonetic: '/əˈdɪʃn/', translation: '增加；加法', example: 'In addition to English, she speaks French.', exampleZh: '除了英语，她还会说法语。', category: 'cet4', difficulty: 1 },
  { word: 'address', phonetic: '/əˈdres/', translation: '地址；演讲', example: 'What is your address?', exampleZh: '你的地址是什么？', category: 'cet4', difficulty: 1 },
  { word: 'adequate', phonetic: '/ˈædɪkwət/', translation: '足够的；适当的', example: 'We have adequate supplies.', exampleZh: '我们有足够的供应。', category: 'cet4', difficulty: 2 },
  { word: 'adjust', phonetic: '/əˈdʒʌst/', translation: '调整；适应', example: 'You can adjust the seat.', exampleZh: '你可以调整座位。', category: 'cet4', difficulty: 2 },
  { word: 'administration', phonetic: '/ədˌmɪnɪˈstreɪʃn/', translation: '管理；行政', example: 'The administration of the company is efficient.', exampleZh: '公司的管理很高效。', category: 'cet4', difficulty: 3 },
  { word: 'admire', phonetic: '/ədˈmaɪər/', translation: '钦佩；欣赏', example: 'I admire her courage.', exampleZh: '我钦佩她的勇气。', category: 'cet4', difficulty: 2 },
  { word: 'admit', phonetic: '/ədˈmɪt/', translation: '承认；允许进入', example: 'He admitted his guilt.', exampleZh: '他承认了自己的罪行。', category: 'cet4', difficulty: 2 },
  { word: 'adopt', phonetic: '/əˈdɑːpt/', translation: '采用；收养', example: 'They decided to adopt a child.', exampleZh: '他们决定收养一个孩子。', category: 'cet4', difficulty: 2 },
  { word: 'adult', phonetic: '/əˈdʌlt/', translation: '成年人；成人的', example: 'This movie is for adults only.', exampleZh: '这部电影仅供成人观看。', category: 'cet4', difficulty: 1 },
  { word: 'advance', phonetic: '/ədˈvæns/', translation: '前进；进步', example: 'Technology continues to advance.', exampleZh: '技术在不断进步。', category: 'cet4', difficulty: 2 },
  { word: 'advantage', phonetic: '/ədˈvæntɪdʒ/', translation: '优势；好处', example: 'What are the advantages of this plan?', exampleZh: '这个计划有什么优势？', category: 'cet4', difficulty: 2 },
  { word: 'adventure', phonetic: '/ədˈventʃər/', translation: '冒险；奇遇', example: 'Life is an adventure.', exampleZh: '生活是一场冒险。', category: 'cet4', difficulty: 2 },
  { word: 'advertise', phonetic: '/ˈædvərtaɪz/', translation: '做广告；宣传', example: 'They advertise on television.', exampleZh: '他们在电视上做广告。', category: 'cet4', difficulty: 2 },
  { word: 'advice', phonetic: '/ədˈvaɪs/', translation: '建议；忠告', example: 'Can you give me some advice?', exampleZh: '你能给我一些建议吗？', category: 'cet4', difficulty: 1 },
  { word: 'affect', phonetic: '/əˈfekt/', translation: '影响；感动', example: 'The weather affects my mood.', exampleZh: '天气影响我的心情。', category: 'cet4', difficulty: 2 },
  { word: 'afford', phonetic: '/əˈfɔːrd/', translation: '负担得起；提供', example: 'I cannot afford a new car.', exampleZh: '我买不起新车。', category: 'cet4', difficulty: 2 },
  { word: 'afraid', phonetic: '/əˈfreɪd/', translation: '害怕的；担心的', example: 'I am afraid of heights.', exampleZh: '我恐高。', category: 'cet4', difficulty: 1 },
  { word: 'agency', phonetic: '/ˈeɪdʒənsi/', translation: '代理；机构', example: 'She works for a travel agency.', exampleZh: '她在一家旅行社工作。', category: 'cet4', difficulty: 2 },
  { word: 'agenda', phonetic: '/əˈdʒendə/', translation: '议程；日程', example: 'What is on the agenda today?', exampleZh: '今天的议程是什么？', category: 'cet4', difficulty: 2 },
  { word: 'aggressive', phonetic: '/əˈɡresɪv/', translation: '侵略的；好斗的', example: 'He has an aggressive personality.', exampleZh: '他性格好斗。', category: 'cet4', difficulty: 3 },
  { word: 'agriculture', phonetic: '/ˈæɡrɪkʌltʃər/', translation: '农业', example: 'Agriculture is important to the economy.', exampleZh: '农业对经济很重要。', category: 'cet4', difficulty: 2 },
  { word: 'ahead', phonetic: '/əˈhed/', translation: '在前面；提前', example: 'Go straight ahead.', exampleZh: '一直往前走。', category: 'cet4', difficulty: 1 },
  { word: 'aid', phonetic: '/eɪd/', translation: '帮助；援助', example: 'They provided aid to the victims.', exampleZh: '他们向受害者提供了援助。', category: 'cet4', difficulty: 2 },
  { word: 'aim', phonetic: '/eɪm/', translation: '目标；瞄准', example: 'What is your aim in life?', exampleZh: '你的人生目标是什么？', category: 'cet4', difficulty: 1 },
  { word: 'aircraft', phonetic: '/ˈerkræft/', translation: '飞机；航空器', example: 'The aircraft took off on time.', exampleZh: '飞机准时起飞了。', category: 'cet4', difficulty: 2 },
  { word: 'alarm', phonetic: '/əˈlɑːrm/', translation: '警报；惊恐', example: 'The alarm went off at 6 AM.', exampleZh: '闹钟在早上6点响了。', category: 'cet4', difficulty: 2 },

  // CET-6 进阶词汇 (50个)
  { word: 'ambiguous', phonetic: '/æmˈbɪɡjuəs/', translation: '模糊的；含糊的', example: 'His answer was ambiguous.', exampleZh: '他的回答很含糊。', category: 'cet6', difficulty: 3 },
  { word: 'ambitious', phonetic: '/æmˈbɪʃəs/', translation: '有雄心的；野心勃勃的', example: 'She is an ambitious young woman.', exampleZh: '她是一个有雄心的年轻女性。', category: 'cet6', difficulty: 2 },
  { word: 'analogy', phonetic: '/əˈnælədʒi/', translation: '类比；类推', example: 'He drew an analogy between the brain and a computer.', exampleZh: '他把大脑和计算机做了类比。', category: 'cet6', difficulty: 3 },
  { word: 'analyze', phonetic: '/ˈænəlaɪz/', translation: '分析；解析', example: 'We need to analyze the data.', exampleZh: '我们需要分析数据。', category: 'cet6', difficulty: 2 },
  { word: 'ancestor', phonetic: '/ˈænsestər/', translation: '祖先；祖宗', example: 'My ancestors came from Ireland.', exampleZh: '我的祖先来自爱尔兰。', category: 'cet6', difficulty: 2 },
  { word: 'ancient', phonetic: '/ˈeɪnʃənt/', translation: '古代的；古老的', example: 'This is an ancient temple.', exampleZh: '这是一座古老的寺庙。', category: 'cet6', difficulty: 2 },
  { word: 'anniversary', phonetic: '/ˌænɪˈvɜːrsəri/', translation: '周年纪念日', example: 'Today is our wedding anniversary.', exampleZh: '今天是我们的结婚纪念日。', category: 'cet6', difficulty: 2 },
  { word: 'annual', phonetic: '/ˈænjuəl/', translation: '每年的；年度的', example: 'This is our annual meeting.', exampleZh: '这是我们的年度会议。', category: 'cet6', difficulty: 2 },
  { word: 'anticipate', phonetic: '/ænˈtɪsɪpeɪt/', translation: '预期；期望', example: 'We anticipate a good result.', exampleZh: '我们期待好的结果。', category: 'cet6', difficulty: 3 },
  { word: 'anxiety', phonetic: '/æŋˈzaɪəti/', translation: '焦虑；担心', example: 'She suffers from anxiety.', exampleZh: '她患有焦虑症。', category: 'cet6', difficulty: 2 },
  { word: 'apparatus', phonetic: '/ˌæpəˈreɪtəs/', translation: '器械；装置', example: 'The laboratory has modern apparatus.', exampleZh: '实验室有现代化的设备。', category: 'cet6', difficulty: 3 },
  { word: 'apparent', phonetic: '/əˈpærənt/', translation: '明显的；表面上的', example: 'It was apparent that he was lying.', exampleZh: '很明显他在撒谎。', category: 'cet6', difficulty: 2 },
  { word: 'appeal', phonetic: '/əˈpiːl/', translation: '呼吁；吸引力', example: 'The charity made an appeal for donations.', exampleZh: '慈善机构呼吁捐款。', category: 'cet6', difficulty: 2 },
  { word: 'appetite', phonetic: '/ˈæpɪtaɪt/', translation: '食欲；欲望', example: 'I have a good appetite.', exampleZh: '我胃口很好。', category: 'cet6', difficulty: 2 },
  { word: 'appliance', phonetic: '/əˈplaɪəns/', translation: '器具；家用电器', example: 'The kitchen has modern appliances.', exampleZh: '厨房有现代化的电器。', category: 'cet6', difficulty: 2 },
  { word: 'applicable', phonetic: '/əˈplɪkəbl/', translation: '适用的；可应用的', example: 'This rule is applicable to everyone.', exampleZh: '这条规则适用于每个人。', category: 'cet6', difficulty: 3 },
  { word: 'appreciate', phonetic: '/əˈpriːʃieɪt/', translation: '欣赏；感激', example: 'I appreciate your help.', exampleZh: '我感谢你的帮助。', category: 'cet6', difficulty: 2 },
  { word: 'approach', phonetic: '/əˈproʊtʃ/', translation: '方法；接近', example: 'We need a new approach.', exampleZh: '我们需要一个新方法。', category: 'cet6', difficulty: 2 },
  { word: 'appropriate', phonetic: '/əˈproʊpriət/', translation: '适当的；恰当的', example: 'This is not appropriate behavior.', exampleZh: '这不是恰当的行为。', category: 'cet6', difficulty: 2 },
  { word: 'approximate', phonetic: '/əˈprɑːksɪmət/', translation: '近似的；大约的', example: 'The approximate cost is $100.', exampleZh: '大约费用是100美元。', category: 'cet6', difficulty: 3 },
  { word: 'arbitrary', phonetic: '/ˈɑːrbɪtreri/', translation: '任意的；武断的', example: 'The decision seems arbitrary.', exampleZh: '这个决定似乎很武断。', category: 'cet6', difficulty: 3 },
  { word: 'architect', phonetic: '/ˈɑːrkɪtekt/', translation: '建筑师', example: 'She is a famous architect.', exampleZh: '她是一位著名的建筑师。', category: 'cet6', difficulty: 2 },
  { word: 'architecture', phonetic: '/ˈɑːrkɪtektʃər/', translation: '建筑学；建筑风格', example: 'I study architecture.', exampleZh: '我学习建筑学。', category: 'cet6', difficulty: 2 },
  { word: 'argue', phonetic: '/ˈɑːrɡjuː/', translation: '争论；主张', example: 'They argue about politics.', exampleZh: '他们争论政治。', category: 'cet6', difficulty: 2 },
  { word: 'arise', phonetic: '/əˈraɪz/', translation: '出现；产生', example: 'Problems may arise.', exampleZh: '可能会出现问题。', category: 'cet6', difficulty: 2 },
  { word: 'arouse', phonetic: '/əˈraʊz/', translation: '唤醒；激起', example: 'The speech aroused strong emotions.', exampleZh: '演讲激起了强烈的情感。', category: 'cet6', difficulty: 3 },
  { word: 'arrange', phonetic: '/əˈreɪndʒ/', translation: '安排；整理', example: 'I will arrange a meeting.', exampleZh: '我会安排一次会议。', category: 'cet6', difficulty: 2 },
  { word: 'array', phonetic: '/əˈreɪ/', translation: '数组；一系列', example: 'There is an array of options.', exampleZh: '有一系列的选择。', category: 'cet6', difficulty: 3 },
  { word: 'article', phonetic: '/ˈɑːrtɪkl/', translation: '文章；物品', example: 'I read an interesting article.', exampleZh: '我读了一篇有趣的文章。', category: 'cet6', difficulty: 1 },
  { word: 'artificial', phonetic: '/ˌɑːrtɪˈfɪʃl/', translation: '人工的；人造的', example: 'This is artificial intelligence.', exampleZh: '这是人工智能。', category: 'cet6', difficulty: 2 },
  { word: 'ascend', phonetic: '/əˈsend/', translation: '上升；攀登', example: 'We ascended the mountain.', exampleZh: '我们登上了山。', category: 'cet6', difficulty: 3 },
  { word: 'ashamed', phonetic: '/əˈʃeɪmd/', translation: '羞愧的；惭愧的', example: 'He felt ashamed of his behavior.', exampleZh: '他为自己的行为感到羞愧。', category: 'cet6', difficulty: 2 },
  { word: 'aspect', phonetic: '/ˈæspekt/', translation: '方面；外观', example: 'Consider every aspect of the problem.', exampleZh: '考虑问题的每个方面。', category: 'cet6', difficulty: 2 },
  { word: 'assemble', phonetic: '/əˈsembl/', translation: '集合；组装', example: 'The students assembled in the hall.', exampleZh: '学生们在大厅集合。', category: 'cet6', difficulty: 2 },
  { word: 'assert', phonetic: '/əˈsɜːrt/', translation: '断言；维护', example: 'He asserted his innocence.', exampleZh: '他坚称自己无罪。', category: 'cet6', difficulty: 3 },
  { word: 'assess', phonetic: '/əˈses/', translation: '评估；估价', example: 'We need to assess the situation.', exampleZh: '我们需要评估形势。', category: 'cet6', difficulty: 2 },
  { word: 'assign', phonetic: '/əˈsaɪn/', translation: '分配；指派', example: 'The teacher assigned homework.', exampleZh: '老师布置了作业。', category: 'cet6', difficulty: 2 },
  { word: 'assist', phonetic: '/əˈsɪst/', translation: '帮助；协助', example: 'Can you assist me with this?', exampleZh: '你能帮我做这个吗？', category: 'cet6', difficulty: 2 },
  { word: 'associate', phonetic: '/əˈsoʊʃieɪt/', translation: '联系；交往', example: 'I associate this song with summer.', exampleZh: '我把这首歌和夏天联系在一起。', category: 'cet6', difficulty: 2 },
  { word: 'assume', phonetic: '/əˈsuːm/', translation: '假定；承担', example: 'I assume you are right.', exampleZh: '我认为你是对的。', category: 'cet6', difficulty: 2 },
  { word: 'assure', phonetic: '/əˈʃʊr/', translation: '保证；使确信', example: 'I assure you it is safe.', exampleZh: '我向你保证这是安全的。', category: 'cet6', difficulty: 2 },
  { word: 'astonish', phonetic: '/əˈstɑːnɪʃ/', translation: '使惊讶', example: 'The news astonished everyone.', exampleZh: '这个消息使每个人都很惊讶。', category: 'cet6', difficulty: 3 },
  { word: 'atmosphere', phonetic: '/ˈætməsfɪr/', translation: '大气；气氛', example: 'The atmosphere was tense.', exampleZh: '气氛很紧张。', category: 'cet6', difficulty: 2 },
  { word: 'attach', phonetic: '/əˈtætʃ/', translation: '附上；系上', example: 'Please attach the file.', exampleZh: '请附上文件。', category: 'cet6', difficulty: 2 },
  { word: 'attack', phonetic: '/əˈtæk/', translation: '攻击；抨击', example: 'The army attacked at dawn.', exampleZh: '军队在黎明时发起了攻击。', category: 'cet6', difficulty: 2 },
  { word: 'attain', phonetic: '/əˈteɪn/', translation: '达到；获得', example: 'She attained her goal.', exampleZh: '她达到了目标。', category: 'cet6', difficulty: 3 },
  { word: 'attempt', phonetic: '/əˈtempt/', translation: '尝试；企图', example: 'He made an attempt to escape.', exampleZh: '他试图逃跑。', category: 'cet6', difficulty: 2 },
  { word: 'attend', phonetic: '/əˈtend/', translation: '出席；照料', example: 'I will attend the meeting.', exampleZh: '我会参加会议。', category: 'cet6', difficulty: 2 },
  { word: 'attention', phonetic: '/əˈtenʃn/', translation: '注意；关注', example: 'Pay attention to the teacher.', exampleZh: '注意听老师讲。', category: 'cet6', difficulty: 1 },
  { word: 'attitude', phonetic: '/ˈætɪtuːd/', translation: '态度；看法', example: 'He has a positive attitude.', exampleZh: '他有积极的态度。', category: 'cet6', difficulty: 2 },

  // 雅思/托福高频词 (50个)
  { word: 'attorney', phonetic: '/əˈtɜːrni/', translation: '律师', example: 'She hired an attorney.', exampleZh: '她聘请了一位律师。', category: 'ielts', difficulty: 3 },
  { word: 'attract', phonetic: '/əˈtrækt/', translation: '吸引；引起', example: 'The show attracts many visitors.', exampleZh: '这个展览吸引了许多游客。', category: 'ielts', difficulty: 2 },
  { word: 'attribute', phonetic: '/əˈtrɪbjuːt/', translation: '归因于；属性', example: 'We attribute our success to hard work.', exampleZh: '我们把成功归功于努力工作。', category: 'ielts', difficulty: 3 },
  { word: 'audience', phonetic: '/ˈɔːdiəns/', translation: '观众；听众', example: 'The audience applauded loudly.', exampleZh: '观众热烈鼓掌。', category: 'ielts', difficulty: 2 },
  { word: 'authentic', phonetic: '/ɔːˈθentɪk/', translation: '真实的；可信的', example: 'This is an authentic painting.', exampleZh: '这是一幅真迹。', category: 'ielts', difficulty: 3 },
  { word: 'author', phonetic: '/ˈɔːθər/', translation: '作者；作家', example: 'Who is the author of this book?', exampleZh: '这本书的作者是谁？', category: 'ielts', difficulty: 1 },
  { word: 'authority', phonetic: '/əˈθɔːrəti/', translation: '权威；当局', example: 'He is an authority on this subject.', exampleZh: '他是这个领域的权威。', category: 'ielts', difficulty: 2 },
  { word: 'automatic', phonetic: '/ˌɔːtəˈmætɪk/', translation: '自动的；无意识的', example: 'The door is automatic.', exampleZh: '这扇门是自动的。', category: 'ielts', difficulty: 2 },
  { word: 'autonomous', phonetic: '/ɔːˈtɑːnəməs/', translation: '自治的；自主的', example: 'It is an autonomous region.', exampleZh: '这是一个自治区。', category: 'ielts', difficulty: 3 },
  { word: 'available', phonetic: '/əˈveɪləbl/', translation: '可用的；可得到的', example: 'The book is available online.', exampleZh: '这本书可以在网上买到。', category: 'ielts', difficulty: 2 },
  { word: 'average', phonetic: '/ˈævərɪdʒ/', translation: '平均的；普通的', example: 'The average age is 25.', exampleZh: '平均年龄是25岁。', category: 'ielts', difficulty: 1 },
  { word: 'avoid', phonetic: '/əˈvɔɪd/', translation: '避免；回避', example: 'Try to avoid mistakes.', exampleZh: '尽量避免错误。', category: 'ielts', difficulty: 2 },
  { word: 'aware', phonetic: '/əˈwer/', translation: '意识到的；知道的', example: 'I am aware of the problem.', exampleZh: '我意识到了这个问题。', category: 'ielts', difficulty: 2 },
  { word: 'awkward', phonetic: '/ˈɔːkwərd/', translation: '尴尬的；笨拙的', example: 'There was an awkward silence.', exampleZh: '出现了尴尬的沉默。', category: 'ielts', difficulty: 2 },
  { word: 'background', phonetic: '/ˈbækɡraʊnd/', translation: '背景；经历', example: 'What is your educational background?', exampleZh: '你的教育背景是什么？', category: 'ielts', difficulty: 2 },
  { word: 'balance', phonetic: '/ˈbæləns/', translation: '平衡；余额', example: 'Try to maintain a balance.', exampleZh: '尽量保持平衡。', category: 'ielts', difficulty: 2 },
  { word: 'barrier', phonetic: '/ˈbæriər/', translation: '障碍；屏障', example: 'Language is not a barrier.', exampleZh: '语言不是障碍。', category: 'ielts', difficulty: 2 },
  { word: 'basic', phonetic: '/ˈbeɪsɪk/', translation: '基本的；基础的', example: 'These are basic skills.', exampleZh: '这些是基本技能。', category: 'ielts', difficulty: 1 },
  { word: 'behalf', phonetic: '/bɪˈhæf/', translation: '代表；利益', example: 'I am speaking on behalf of the team.', exampleZh: '我代表团队发言。', category: 'ielts', difficulty: 3 },
  { word: 'behavior', phonetic: '/bɪˈheɪvjər/', translation: '行为；举止', example: 'His behavior is unacceptable.', exampleZh: '他的行为是不可接受的。', category: 'ielts', difficulty: 2 },
  { word: 'belief', phonetic: '/bɪˈliːf/', translation: '信念；信仰', example: 'Everyone has different beliefs.', exampleZh: '每个人都有不同的信仰。', category: 'ielts', difficulty: 2 },
  { word: 'beneficial', phonetic: '/ˌbenɪˈfɪʃl/', translation: '有益的；有利的', example: 'Exercise is beneficial to health.', exampleZh: '锻炼对健康有益。', category: 'ielts', difficulty: 3 },
  { word: 'benefit', phonetic: '/ˈbenɪfɪt/', translation: '利益；好处', example: 'What are the benefits?', exampleZh: '有什么好处？', category: 'ielts', difficulty: 2 },
  { word: 'bias', phonetic: '/ˈbaɪəs/', translation: '偏见；偏向', example: 'The report shows bias.', exampleZh: '这份报告显示出偏见。', category: 'ielts', difficulty: 3 },
  { word: 'billion', phonetic: '/ˈbɪljən/', translation: '十亿', example: 'The population is over one billion.', exampleZh: '人口超过十亿。', category: 'ielts', difficulty: 1 },
  { word: 'biography', phonetic: '/baɪˈɑːɡrəfi/', translation: '传记', example: 'I read his biography.', exampleZh: '我读了他的传记。', category: 'ielts', difficulty: 2 },
  { word: 'biology', phonetic: '/baɪˈɑːlədʒi/', translation: '生物学', example: 'She studies biology.', exampleZh: '她学习生物学。', category: 'ielts', difficulty: 2 },
  { word: 'blame', phonetic: '/bleɪm/', translation: '责备；归咎于', example: 'Do not blame yourself.', exampleZh: '不要责备自己。', category: 'ielts', difficulty: 2 },
  { word: 'blend', phonetic: '/blend/', translation: '混合；融合', example: 'Blend the ingredients together.', exampleZh: '把配料混合在一起。', category: 'ielts', difficulty: 2 },
  { word: 'bloom', phonetic: '/bluːm/', translation: '开花；繁荣', example: 'The flowers bloom in spring.', exampleZh: '花在春天开放。', category: 'ielts', difficulty: 2 },
  { word: 'boost', phonetic: '/buːst/', translation: '促进；增加', example: 'This will boost sales.', exampleZh: '这将促进销售。', category: 'ielts', difficulty: 2 },
  { word: 'border', phonetic: '/ˈbɔːrdər/', translation: '边界；边缘', example: 'They crossed the border.', exampleZh: '他们越过了边界。', category: 'ielts', difficulty: 2 },
  { word: 'boundary', phonetic: '/ˈbaʊndri/', translation: '界限；边界', example: 'Respect personal boundaries.', exampleZh: '尊重个人界限。', category: 'ielts', difficulty: 2 },
  { word: 'brain', phonetic: '/breɪn/', translation: '大脑；智力', example: 'The brain is complex.', exampleZh: '大脑很复杂。', category: 'ielts', difficulty: 1 },
  { word: 'branch', phonetic: '/bræntʃ/', translation: '分支；树枝', example: 'The company has many branches.', exampleZh: '公司有很多分支机构。', category: 'ielts', difficulty: 2 },
  { word: 'brand', phonetic: '/brænd/', translation: '品牌；商标', example: 'This is a famous brand.', exampleZh: '这是一个著名品牌。', category: 'ielts', difficulty: 2 },
  { word: 'breakthrough', phonetic: '/ˈbreɪkθruː/', translation: '突破；重大进展', example: 'Scientists made a breakthrough.', exampleZh: '科学家们取得了突破。', category: 'ielts', difficulty: 3 },
  { word: 'brief', phonetic: '/briːf/', translation: '简短的；简洁的', example: 'Please be brief.', exampleZh: '请简短一点。', category: 'ielts', difficulty: 2 },
  { word: 'brilliant', phonetic: '/ˈbrɪliənt/', translation: '杰出的；明亮的', example: 'She is a brilliant student.', exampleZh: '她是一个杰出的学生。', category: 'ielts', difficulty: 2 },
  { word: 'broad', phonetic: '/brɔːd/', translation: '宽的；广泛的', example: 'He has broad shoulders.', exampleZh: '他肩膀很宽。', category: 'ielts', difficulty: 2 },
  { word: 'budget', phonetic: '/ˈbʌdʒɪt/', translation: '预算；经费', example: 'We need to plan the budget.', exampleZh: '我们需要规划预算。', category: 'ielts', difficulty: 2 },
  { word: 'bulk', phonetic: '/bʌlk/', translation: '大量；体积', example: 'We buy in bulk.', exampleZh: '我们批量购买。', category: 'ielts', difficulty: 3 },
  { word: 'burden', phonetic: '/ˈbɜːrdn/', translation: '负担；重担', example: 'Do not be a burden.', exampleZh: '不要成为负担。', category: 'ielts', difficulty: 2 },
  { word: 'bureau', phonetic: '/ˈbjʊroʊ/', translation: '局；办公室', example: 'He works at the bureau.', exampleZh: '他在办公室工作。', category: 'ielts', difficulty: 3 },
  { word: 'bureaucracy', phonetic: '/bjʊˈrɑːkrəsi/', translation: '官僚主义；官僚机构', example: 'The bureaucracy is inefficient.', exampleZh: '官僚机构效率低下。', category: 'ielts', difficulty: 4 },
  { word: 'calculate', phonetic: '/ˈkælkjuleɪt/', translation: '计算；估计', example: 'Calculate the total cost.', exampleZh: '计算总成本。', category: 'ielts', difficulty: 2 },
  { word: 'campaign', phonetic: '/kæmˈpeɪn/', translation: '运动；战役', example: 'They launched a campaign.', exampleZh: '他们发起了一场运动。', category: 'ielts', difficulty: 2 },
  { word: 'cancel', phonetic: '/ˈkænsl/', translation: '取消；撤销', example: 'We had to cancel the meeting.', exampleZh: '我们不得不取消会议。', category: 'ielts', difficulty: 2 },
  { word: 'candidate', phonetic: '/ˈkændɪdət/', translation: '候选人；应试者', example: 'She is a strong candidate.', exampleZh: '她是一个强有力的候选人。', category: 'ielts', difficulty: 2 },
  { word: 'capable', phonetic: '/ˈkeɪpəbl/', translation: '有能力的；能干的', example: 'He is capable of doing it.', exampleZh: '他有能力做这件事。', category: 'ielts', difficulty: 2 },

  // 通用高频词 (50个)
  { word: 'capacity', phonetic: '/kəˈpæsəti/', translation: '容量；能力', example: 'The stadium has a large capacity.', exampleZh: '体育场容量很大。', category: 'general', difficulty: 2 },
  { word: 'capital', phonetic: '/ˈkæpɪtl/', translation: '首都；资本', example: 'Beijing is the capital of China.', exampleZh: '北京是中国的首都。', category: 'general', difficulty: 1 },
  { word: 'capture', phonetic: '/ˈkæptʃər/', translation: '捕获；俘虏', example: 'They captured the criminal.', exampleZh: '他们抓住了罪犯。', category: 'general', difficulty: 2 },
  { word: 'career', phonetic: '/kəˈrɪr/', translation: '职业；生涯', example: 'She has a successful career.', exampleZh: '她有成功的职业生涯。', category: 'general', difficulty: 2 },
  { word: 'careful', phonetic: '/ˈkerfəl/', translation: '小心的；仔细的', example: 'Be careful when crossing the road.', exampleZh: '过马路时要小心。', category: 'general', difficulty: 1 },
  { word: 'category', phonetic: '/ˈkætəɡɔːri/', translation: '类别；种类', example: 'Which category does this belong to?', exampleZh: '这属于哪个类别？', category: 'general', difficulty: 2 },
  { word: 'cause', phonetic: '/kɔːz/', translation: '原因；导致', example: 'What is the cause of the problem?', exampleZh: '问题的原因是什么？', category: 'general', difficulty: 1 },
  { word: 'caution', phonetic: '/ˈkɔːʃn/', translation: '谨慎；警告', example: 'Proceed with caution.', exampleZh: '谨慎行事。', category: 'general', difficulty: 2 },
  { word: 'celebrate', phonetic: '/ˈselɪbreɪt/', translation: '庆祝；赞美', example: 'Let us celebrate your success.', exampleZh: '让我们庆祝你的成功。', category: 'general', difficulty: 2 },
  { word: 'cell', phonetic: '/sel/', translation: '细胞；小房间', example: 'The human body has trillions of cells.', exampleZh: '人体有数万亿个细胞。', category: 'general', difficulty: 2 },
  { word: 'century', phonetic: '/ˈsentʃəri/', translation: '世纪；百年', example: 'We live in the 21st century.', exampleZh: '我们生活在21世纪。', category: 'general', difficulty: 1 },
  { word: 'ceremony', phonetic: '/ˈserəmoʊni/', translation: '典礼；仪式', example: 'The wedding ceremony was beautiful.', exampleZh: '婚礼很美。', category: 'general', difficulty: 2 },
  { word: 'certain', phonetic: '/ˈsɜːrtn/', translation: '确定的；某个', example: 'I am certain about this.', exampleZh: '我对此很确定。', category: 'general', difficulty: 1 },
  { word: 'certificate', phonetic: '/sərˈtɪfɪkət/', translation: '证书；执照', example: 'She received a certificate.', exampleZh: '她收到了证书。', category: 'general', difficulty: 2 },
  { word: 'chain', phonetic: '/tʃeɪn/', translation: '链条；连锁', example: 'This is a chain of events.', exampleZh: '这是一连串的事件。', category: 'general', difficulty: 2 },
  { word: 'challenge', phonetic: '/ˈtʃælɪndʒ/', translation: '挑战；质疑', example: 'This is a big challenge.', exampleZh: '这是一个大挑战。', category: 'general', difficulty: 2 },
  { word: 'champion', phonetic: '/ˈtʃæmpiən/', translation: '冠军；拥护者', example: 'He is the world champion.', exampleZh: '他是世界冠军。', category: 'general', difficulty: 2 },
  { word: 'chance', phonetic: '/tʃæns/', translation: '机会；可能性', example: 'Give me another chance.', exampleZh: '再给我一次机会。', category: 'general', difficulty: 1 },
  { word: 'change', phonetic: '/tʃeɪndʒ/', translation: '改变；零钱', example: 'Things change over time.', exampleZh: '事情会随时间改变。', category: 'general', difficulty: 1 },
  { word: 'channel', phonetic: '/ˈtʃænl/', translation: '频道；渠道', example: 'Switch to another channel.', exampleZh: '换到另一个频道。', category: 'general', difficulty: 2 },
  { word: 'chapter', phonetic: '/ˈtʃæptər/', translation: '章节；时期', example: 'Read the first chapter.', exampleZh: '读第一章。', category: 'general', difficulty: 1 },
  { word: 'character', phonetic: '/ˈkærəktər/', translation: '性格；角色', example: 'He has a strong character.', exampleZh: '他性格坚强。', category: 'general', difficulty: 2 },
  { word: 'characteristic', phonetic: '/ˌkærəktəˈrɪstɪk/', translation: '特征；特性', example: 'What are the main characteristics?', exampleZh: '主要特征是什么？', category: 'general', difficulty: 3 },
  { word: 'charge', phonetic: '/tʃɑːrdʒ/', translation: '收费；指控', example: 'There is no charge for this service.', exampleZh: '这项服务不收费。', category: 'general', difficulty: 2 },
  { word: 'charity', phonetic: '/ˈtʃærəti/', translation: '慈善；施舍', example: 'She donates to charity.', exampleZh: '她向慈善机构捐款。', category: 'general', difficulty: 2 },
  { word: 'chart', phonetic: '/tʃɑːrt/', translation: '图表；海图', example: 'Look at the chart.', exampleZh: '看这个图表。', category: 'general', difficulty: 2 },
  { word: 'chase', phonetic: '/tʃeɪs/', translation: '追逐；追求', example: 'The dog chased the cat.', exampleZh: '狗追猫。', category: 'general', difficulty: 2 },
  { word: 'cheap', phonetic: '/tʃiːp/', translation: '便宜的；廉价的', example: 'This is very cheap.', exampleZh: '这很便宜。', category: 'general', difficulty: 1 },
  { word: 'cheat', phonetic: '/tʃiːt/', translation: '欺骗；作弊', example: 'Do not cheat on the exam.', exampleZh: '考试不要作弊。', category: 'general', difficulty: 2 },
  { word: 'check', phonetic: '/tʃek/', translation: '检查；支票', example: 'Check your answers.', exampleZh: '检查你的答案。', category: 'general', difficulty: 1 },
  { word: 'chemical', phonetic: '/ˈkemɪkl/', translation: '化学的；化学品', example: 'This is a chemical reaction.', exampleZh: '这是化学反应。', category: 'general', difficulty: 2 },
  { word: 'chemistry', phonetic: '/ˈkemɪstri/', translation: '化学', example: 'I study chemistry.', exampleZh: '我学习化学。', category: 'general', difficulty: 2 },
  { word: 'chief', phonetic: '/tʃiːf/', translation: '首领；主要的', example: 'He is the chief executive.', exampleZh: '他是首席执行官。', category: 'general', difficulty: 2 },
  { word: 'child', phonetic: '/tʃaɪld/', translation: '孩子；儿童', example: 'She has two children.', exampleZh: '她有两个孩子。', category: 'general', difficulty: 1 },
  { word: 'choice', phonetic: '/tʃɔɪs/', translation: '选择；精选品', example: 'You have a choice.', exampleZh: '你有选择。', category: 'general', difficulty: 1 },
  { word: 'choose', phonetic: '/tʃuːz/', translation: '选择；挑选', example: 'Choose the best option.', exampleZh: '选择最好的选项。', category: 'general', difficulty: 1 },
  { word: 'circle', phonetic: '/ˈsɜːrkl/', translation: '圆圈；循环', example: 'Draw a circle.', exampleZh: '画一个圆圈。', category: 'general', difficulty: 1 },
  { word: 'circumstance', phonetic: '/ˈsɜːrkəmstæns/', translation: '环境；情况', example: 'Under the circumstances, we had no choice.', exampleZh: '在这种情况下，我们别无选择。', category: 'general', difficulty: 3 },
  { word: 'citizen', phonetic: '/ˈsɪtɪzn/', translation: '公民；市民', example: 'He is a Chinese citizen.', exampleZh: '他是中国公民。', category: 'general', difficulty: 2 },
  { word: 'city', phonetic: '/ˈsɪti/', translation: '城市', example: 'New York is a big city.', exampleZh: '纽约是一个大城市。', category: 'general', difficulty: 1 },
  { word: 'civil', phonetic: '/ˈsɪvl/', translation: '公民的；文明的', example: 'This is a civil matter.', exampleZh: '这是民事问题。', category: 'general', difficulty: 2 },
  { word: 'civilization', phonetic: '/ˌsɪvələˈzeɪʃn/', translation: '文明；文化', example: 'Ancient civilizations were advanced.', exampleZh: '古代文明很先进。', category: 'general', difficulty: 3 },
  { word: 'claim', phonetic: '/kleɪm/', translation: '声称；索赔', example: 'He claims to be innocent.', exampleZh: '他声称自己无辜。', category: 'general', difficulty: 2 },
  { word: 'class', phonetic: '/klæs/', translation: '班级；阶级', example: 'I am in the same class.', exampleZh: '我在同一个班级。', category: 'general', difficulty: 1 },
  { word: 'classic', phonetic: '/ˈklæsɪk/', translation: '经典的；古典的', example: 'This is a classic novel.', exampleZh: '这是一部经典小说。', category: 'general', difficulty: 2 },
  { word: 'classify', phonetic: '/ˈklæsɪfaɪ/', translation: '分类；归类', example: 'Classify the items by type.', exampleZh: '按类型对物品进行分类。', category: 'general', difficulty: 2 },
  { word: 'clean', phonetic: '/kliːn/', translation: '干净的；清洁', example: 'Keep the room clean.', exampleZh: '保持房间干净。', category: 'general', difficulty: 1 },
  { word: 'clear', phonetic: '/klɪr/', translation: '清楚的；清晰的', example: 'The instructions are clear.', exampleZh: '说明很清楚。', category: 'general', difficulty: 1 },
  { word: 'climate', phonetic: '/ˈklaɪmət/', translation: '气候；风气', example: 'The climate is changing.', exampleZh: '气候正在变化。', category: 'general', difficulty: 2 },
  { word: 'climb', phonetic: '/klaɪm/', translation: '爬；攀登', example: 'We climbed the mountain.', exampleZh: '我们爬了山。', category: 'general', difficulty: 1 },
]

async function main() {
  console.log('🌱 Starting seed...')

  // 清空现有数据
  await prisma.studyLog.deleteMany()
  await prisma.progress.deleteMany()
  await prisma.word.deleteMany()
  await prisma.settings.deleteMany()

  // 插入单词
  console.log('📚 Seeding words...')
  for (const word of words) {
    await prisma.word.create({
      data: word,
    })
  }

  // 创建默认设置
  console.log('⚙️  Creating default settings...')
  await prisma.settings.create({
    data: {
      id: 'default',
      dailyNewWords: 20,
      dailyReviewWords: 50,
      voiceType: 'en-US',
      autoPlayVoice: true,
      showPhonetic: true,
    },
  })

  console.log('✅ Seed completed!')
  console.log(`📊 Total words: ${words.length}`)
  console.log(`   - CET-4: ${words.filter(w => w.category === 'cet4').length}`)
  console.log(`   - CET-6: ${words.filter(w => w.category === 'cet6').length}`)
  console.log(`   - IELTS: ${words.filter(w => w.category === 'ielts').length}`)
  console.log(`   - General: ${words.filter(w => w.category === 'general').length}`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
