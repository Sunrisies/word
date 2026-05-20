import pkg from '@prisma/client'
const { PrismaClient } = pkg

const prisma = new PrismaClient()

// 扩展到 200+ 个单词
const words = [
  // CET-4 基础词汇 (100个)
  { word: 'abandon', phonetic: '/əˈbændən/', translation: '放弃；抛弃', example: 'They had to abandon the car.', exampleZh: '他们不得不弃车而去。', category: 'cet4', difficulty: 2 },
  { word: 'ability', phonetic: '/əˈbɪləti/', translation: '能力；才能', example: 'She has the ability to speak three languages.', exampleZh: '她有说三种语言的能力。', category: 'cet4', difficulty: 1 },
  { word: 'abroad', phonetic: '/əˈbrɔːd/', translation: '在国外；到国外', example: 'He is studying abroad.', exampleZh: '他正在国外学习。', category: 'cet4', difficulty: 1 },
  { word: 'absence', phonetic: '/ˈæbsəns/', translation: '缺席；不在', example: 'His absence was noted.', exampleZh: '他的缺席被注意到了。', category: 'cet4', difficulty: 2 },
  { word: 'absolute', phonetic: '/ˈæbsəluːt/', translation: '绝对的；完全的', example: 'There is no absolute truth.', exampleZh: '没有绝对的真理。', category: 'cet4', difficulty: 2 },
  { word: 'absorb', phonetic: '/əbˈsɔːrb/', translation: '吸收；理解', example: 'Plants absorb carbon dioxide.', exampleZh: '植物吸收二氧化碳。', category: 'cet4', difficulty: 2 },
  { word: 'abstract', phonetic: '/ˈæbstrækt/', translation: '抽象的；摘要', example: 'It is an abstract concept.', exampleZh: '这是一个抽象的概念。', category: 'cet4', difficulty: 3 },
  { word: 'abundant', phonetic: '/əˈbʌndənt/', translation: '丰富的；充裕的', example: 'The country has abundant resources.', exampleZh: '这个国家资源丰富。', category: 'cet4', difficulty: 2 },
  { word: 'academic', phonetic: '/ˌækəˈdemɪk/', translation: '学术的；学院的', example: 'She has an excellent academic record.', exampleZh: '她有优秀的学业成绩。', category: 'cet4', difficulty: 2 },
  { word: 'accelerate', phonetic: '/əkˈseləreɪt/', translation: '加速；促进', example: 'The car accelerated rapidly.', exampleZh: '汽车迅速加速。', category: 'cet4', difficulty: 3 },
  { word: 'accept', phonetic: '/əkˈsept/', translation: '接受；承认', example: 'I accept your apology.', exampleZh: '我接受你的道歉。', category: 'cet4', difficulty: 1 },
  { word: 'access', phonetic: '/ˈækses/', translation: '通道；访问', example: 'Students have access to the library.', exampleZh: '学生可以使用图书馆。', category: 'cet4', difficulty: 2 },
  { word: 'accident', phonetic: '/ˈæksɪdənt/', translation: '事故；意外', example: 'There was a car accident.', exampleZh: '发生了一起车祸。', category: 'cet4', difficulty: 1 },
  { word: 'accompany', phonetic: '/əˈkʌmpəni/', translation: '陪伴；伴随', example: 'She accompanied me to the station.', exampleZh: '她陪我去了车站。', category: 'cet4', difficulty: 2 },
  { word: 'accomplish', phonetic: '/əˈkɑːmplɪʃ/', translation: '完成；实现', example: 'We accomplished our mission.', exampleZh: '我们完成了任务。', category: 'cet4', difficulty: 2 },
  { word: 'according', phonetic: '/əˈkɔːrdɪŋ/', translation: '根据；按照', example: 'According to the report, sales increased.', exampleZh: '根据报告，销售额增加了。', category: 'cet4', difficulty: 1 },
  { word: 'account', phonetic: '/əˈkaʊnt/', translation: '账户；解释', example: 'I opened a bank account.', exampleZh: '我开了一个银行账户。', category: 'cet4', difficulty: 2 },
  { word: 'accurate', phonetic: '/ˈækjərət/', translation: '准确的；精确的', example: 'The information is accurate.', exampleZh: '这个信息是准确的。', category: 'cet4', difficulty: 2 },
  { word: 'achieve', phonetic: '/əˈtʃiːv/', translation: '达到；完成', example: 'She achieved her goal.', exampleZh: '她达到了目标。', category: 'cet4', difficulty: 2 },
  { word: 'acknowledge', phonetic: '/əkˈnɑːlɪdʒ/', translation: '承认；感谢', example: 'He acknowledged his mistake.', exampleZh: '他承认了自己的错误。', category: 'cet4', difficulty: 3 },
  { word: 'acquire', phonetic: '/əˈkwaɪər/', translation: '获得；学到', example: 'She acquired a new skill.', exampleZh: '她学到了一项新技能。', category: 'cet4', difficulty: 2 },
  { word: 'active', phonetic: '/ˈæktɪv/', translation: '积极的；活跃的', example: 'He is an active member.', exampleZh: '他是一个活跃成员。', category: 'cet4', difficulty: 1 },
  { word: 'actual', phonetic: '/ˈæktʃuəl/', translation: '实际的；真实的', example: 'What is the actual cost?', exampleZh: '实际成本是多少？', category: 'cet4', difficulty: 2 },
  { word: 'adapt', phonetic: '/əˈdæpt/', translation: '适应；改编', example: 'Animals adapt to their environment.', exampleZh: '动物适应它们的环境。', category: 'cet4', difficulty: 2 },
  { word: 'addition', phonetic: '/əˈdɪʃn/', translation: '增加；加法', example: 'In addition to English, she speaks French.', exampleZh: '除了英语，她还会说法语。', category: 'cet4', difficulty: 1 },
  { word: 'address', phonetic: '/əˈdres/', translation: '地址；演讲', example: 'What is your address?', exampleZh: '你的地址是什么？', category: 'cet4', difficulty: 1 },
  { word: 'adequate', phonetic: '/ˈædɪkwət/', translation: '足够的；适当的', example: 'We have adequate supplies.', exampleZh: '我们有足够的供应。', category: 'cet4', difficulty: 2 },
  { word: 'adjust', phonetic: '/əˈdʒʌst/', translation: '调整；适应', example: 'You can adjust the seat.', exampleZh: '你可以调整座位。', category: 'cet4', difficulty: 2 },
  { word: 'admire', phonetic: '/ədˈmaɪər/', translation: '钦佩；欣赏', example: 'I admire her courage.', exampleZh: '我钦佩她的勇气。', category: 'cet4', difficulty: 2 },
  { word: 'admit', phonetic: '/ədˈmɪt/', translation: '承认；允许进入', example: 'He admitted his guilt.', exampleZh: '他承认了自己的罪行。', category: 'cet4', difficulty: 2 },
  { word: 'adopt', phonetic: '/əˈdɑːpt/', translation: '采用；收养', example: 'They decided to adopt a child.', exampleZh: '他们决定收养一个孩子。', category: 'cet4', difficulty: 2 },
  { word: 'adult', phonetic: '/əˈdʌlt/', translation: '成年人；成人的', example: 'This movie is for adults only.', exampleZh: '这部电影仅供成人观看。', category: 'cet4', difficulty: 1 },
  { word: 'advance', phonetic: '/ədˈvæns/', translation: '前进；进步', example: 'Technology continues to advance.', exampleZh: '技术在不断进步。', category: 'cet4', difficulty: 2 },
  { word: 'advantage', phonetic: '/ədˈvæntɪdʒ/', translation: '优势；好处', example: 'What are the advantages?', exampleZh: '有什么优势？', category: 'cet4', difficulty: 2 },
  { word: 'adventure', phonetic: '/ədˈventʃər/', translation: '冒险；奇遇', example: 'Life is an adventure.', exampleZh: '生活是一场冒险。', category: 'cet4', difficulty: 2 },
  { word: 'advertise', phonetic: '/ˈædvərtaɪz/', translation: '做广告；宣传', example: 'They advertise on television.', exampleZh: '他们在电视上做广告。', category: 'cet4', difficulty: 2 },
  { word: 'advice', phonetic: '/ədˈvaɪs/', translation: '建议；忠告', example: 'Can you give me some advice?', exampleZh: '你能给我一些建议吗？', category: 'cet4', difficulty: 1 },
  { word: 'affect', phonetic: '/əˈfekt/', translation: '影响；感动', example: 'The weather affects my mood.', exampleZh: '天气影响我的心情。', category: 'cet4', difficulty: 2 },
  { word: 'afford', phonetic: '/əˈfɔːrd/', translation: '负担得起；提供', example: 'I cannot afford a new car.', exampleZh: '我买不起新车。', category: 'cet4', difficulty: 2 },
  { word: 'afraid', phonetic: '/əˈfreɪd/', translation: '害怕的；担心的', example: 'I am afraid of heights.', exampleZh: '我恐高。', category: 'cet4', difficulty: 1 },
  { word: 'agency', phonetic: '/ˈeɪdʒənsi/', translation: '代理；机构', example: 'She works for a travel agency.', exampleZh: '她在一家旅行社工作。', category: 'cet4', difficulty: 2 },
  { word: 'agenda', phonetic: '/əˈdʒendə/', translation: '议程；日程', example: 'What is on the agenda?', exampleZh: '议程是什么？', category: 'cet4', difficulty: 2 },
  { word: 'aggressive', phonetic: '/əˈɡresɪv/', translation: '侵略的；好斗的', example: 'He has an aggressive personality.', exampleZh: '他性格好斗。', category: 'cet4', difficulty: 3 },
  { word: 'agriculture', phonetic: '/ˈæɡrɪkʌltʃər/', translation: '农业', example: 'Agriculture is important.', exampleZh: '农业很重要。', category: 'cet4', difficulty: 2 },
  { word: 'ahead', phonetic: '/əˈhed/', translation: '在前面；提前', example: 'Go straight ahead.', exampleZh: '一直往前走。', category: 'cet4', difficulty: 1 },
  { word: 'aid', phonetic: '/eɪd/', translation: '帮助；援助', example: 'They provided aid.', exampleZh: '他们提供了援助。', category: 'cet4', difficulty: 2 },
  { word: 'aim', phonetic: '/eɪm/', translation: '目标；瞄准', example: 'What is your aim?', exampleZh: '你的目标是什么？', category: 'cet4', difficulty: 1 },
  { word: 'aircraft', phonetic: '/ˈerkræft/', translation: '飞机；航空器', example: 'The aircraft took off.', exampleZh: '飞机起飞了。', category: 'cet4', difficulty: 2 },
  { word: 'alarm', phonetic: '/əˈlɑːrm/', translation: '警报；惊恐', example: 'The alarm went off.', exampleZh: '警报响了。', category: 'cet4', difficulty: 2 },
  { word: 'alcohol', phonetic: '/ˈælkəhɔːl/', translation: '酒精；酒', example: 'He does not drink alcohol.', exampleZh: '他不喝酒。', category: 'cet4', difficulty: 1 },
  { word: 'alert', phonetic: '/əˈlɜːrt/', translation: '警觉的；警报', example: 'Stay alert at all times.', exampleZh: '时刻保持警觉。', category: 'cet4', difficulty: 2 },
  { word: 'alien', phonetic: '/ˈeɪliən/', translation: '外星人；外国的', example: 'The concept seems alien to me.', exampleZh: '这个概念对我来说很陌生。', category: 'cet4', difficulty: 2 },
  { word: 'alike', phonetic: '/əˈlaɪk/', translation: '相似的；同样地', example: 'They look alike.', exampleZh: '他们看起来很像。', category: 'cet4', difficulty: 1 },
  { word: 'alive', phonetic: '/əˈlaɪv/', translation: '活着的；有活力的', example: 'He is still alive.', exampleZh: '他还活着。', category: 'cet4', difficulty: 1 },
  { word: 'allow', phonetic: '/əˈlaʊ/', translation: '允许；准许', example: 'Smoking is not allowed.', exampleZh: '不允许吸烟。', category: 'cet4', difficulty: 1 },
  { word: 'almost', phonetic: '/ˈɔːlmoʊst/', translation: '几乎；差不多', example: 'It is almost time to go.', exampleZh: '差不多该走了。', category: 'cet4', difficulty: 1 },
  { word: 'alone', phonetic: '/əˈloʊn/', translation: '单独的；独自地', example: 'She lives alone.', exampleZh: '她独自生活。', category: 'cet4', difficulty: 1 },
  { word: 'along', phonetic: '/əˈlɔːŋ/', translation: '沿着；一起', example: 'Walk along this street.', exampleZh: '沿着这条街走。', category: 'cet4', difficulty: 1 },
  { word: 'aloud', phonetic: '/əˈlaʊd/', translation: '大声地', example: 'Read the text aloud.', exampleZh: '大声朗读课文。', category: 'cet4', difficulty: 1 },
  { word: 'alphabet', phonetic: '/ˈælfəbet/', translation: '字母表', example: 'The English alphabet has 26 letters.', exampleZh: '英语字母表有26个字母。', category: 'cet4', difficulty: 1 },
  { word: 'already', phonetic: '/ɔːlˈredi/', translation: '已经；早已', example: 'I have already finished.', exampleZh: '我已经完成了。', category: 'cet4', difficulty: 1 },
  { word: 'also', phonetic: '/ˈɔːlsoʊ/', translation: '也；同样', example: 'She is also coming.', exampleZh: '她也要来。', category: 'cet4', difficulty: 1 },
  { word: 'alter', phonetic: '/ˈɔːltər/', translation: '改变；修改', example: 'We need to alter our plans.', exampleZh: '我们需要改变计划。', category: 'cet4', difficulty: 2 },
  { word: 'alternative', phonetic: '/ɔːlˈtɜːrnətɪv/', translation: '可供选择的；替代品', example: 'There is no alternative.', exampleZh: '没有其他选择。', category: 'cet4', difficulty: 2 },
  { word: 'although', phonetic: '/ɔːlˈðoʊ/', translation: '虽然；尽管', example: 'Although it rained, we went out.', exampleZh: '虽然下雨了，我们还是出去了。', category: 'cet4', difficulty: 1 },
  { word: 'altitude', phonetic: '/ˈæltɪtuːd/', translation: '海拔；高度', example: 'The plane is flying at high altitude.', exampleZh: '飞机在高空飞行。', category: 'cet4', difficulty: 2 },
  { word: 'altogether', phonetic: '/ˌɔːltəˈɡeðər/', translation: '完全地；总共', example: 'Altogether, there were 50 people.', exampleZh: '总共有50个人。', category: 'cet4', difficulty: 2 },
  { word: 'always', phonetic: '/ˈɔːlweɪz/', translation: '总是；一直', example: 'She is always happy.', exampleZh: '她总是很开心。', category: 'cet4', difficulty: 1 },
  { word: 'amaze', phonetic: '/əˈmeɪz/', translation: '使惊奇；使惊愕', example: 'The magic trick amazed everyone.', exampleZh: '魔术让每个人都很惊讶。', category: 'cet4', difficulty: 2 },
  { word: 'ambition', phonetic: '/æmˈbɪʃn/', translation: '雄心；野心', example: 'He has great ambition.', exampleZh: '他有远大的抱负。', category: 'cet4', difficulty: 2 },
  { word: 'ambulance', phonetic: '/ˈæmbjələns/', translation: '救护车', example: 'Call an ambulance!', exampleZh: '叫救护车！', category: 'cet4', difficulty: 1 },
  { word: 'among', phonetic: '/əˈmʌŋ/', translation: '在...之中', example: 'He is among the best students.', exampleZh: '他是最好的学生之一。', category: 'cet4', difficulty: 1 },
  { word: 'amount', phonetic: '/əˈmaʊnt/', translation: '数量；总额', example: 'A large amount of money.', exampleZh: '一大笔钱。', category: 'cet4', difficulty: 1 },
  { word: 'amuse', phonetic: '/əˈmjuːz/', translation: '使发笑；娱乐', example: 'The story amused the children.', exampleZh: '这个故事逗乐了孩子们。', category: 'cet4', difficulty: 2 },
  { word: 'analyze', phonetic: '/ˈænəlaɪz/', translation: '分析；解析', example: 'We need to analyze the data.', exampleZh: '我们需要分析数据。', category: 'cet4', difficulty: 2 },
  { word: 'ancestor', phonetic: '/ˈænsestər/', translation: '祖先；祖宗', example: 'My ancestors came from China.', exampleZh: '我的祖先来自中国。', category: 'cet4', difficulty: 2 },
  { word: 'ancient', phonetic: '/ˈeɪnʃənt/', translation: '古代的；古老的', example: 'This is an ancient temple.', exampleZh: '这是一座古老的寺庙。', category: 'cet4', difficulty: 2 },
  { word: 'anger', phonetic: '/ˈæŋɡər/', translation: '愤怒；生气', example: 'He could not control his anger.', exampleZh: '他无法控制自己的愤怒。', category: 'cet4', difficulty: 1 },
  { word: 'angle', phonetic: '/ˈæŋɡl/', translation: '角；角度', example: 'Look at it from a different angle.', exampleZh: '从不同的角度看它。', category: 'cet4', difficulty: 2 },
  { word: 'angry', phonetic: '/ˈæŋɡri/', translation: '生气的；愤怒的', example: 'She was very angry.', exampleZh: '她非常生气。', category: 'cet4', difficulty: 1 },
  { word: 'animal', phonetic: '/ˈænɪml/', translation: '动物', example: 'Dogs are animals.', exampleZh: '狗是动物。', category: 'cet4', difficulty: 1 },
  { word: 'ankle', phonetic: '/ˈæŋkl/', translation: '脚踝', example: 'She twisted her ankle.', exampleZh: '她扭伤了脚踝。', category: 'cet4', difficulty: 1 },
  { word: 'anniversary', phonetic: '/ˌænɪˈvɜːrsəri/', translation: '周年纪念日', example: 'Today is our anniversary.', exampleZh: '今天是我们的纪念日。', category: 'cet4', difficulty: 2 },
  { word: 'announce', phonetic: '/əˈnaʊns/', translation: '宣布；通知', example: 'They announced the results.', exampleZh: '他们宣布了结果。', category: 'cet4', difficulty: 2 },
  { word: 'annoy', phonetic: '/əˈnɔɪ/', translation: '使烦恼；打扰', example: 'The noise annoyed me.', exampleZh: '噪音让我很烦。', category: 'cet4', difficulty: 2 },
  { word: 'annual', phonetic: '/ˈænjuəl/', translation: '每年的；年度的', example: 'This is our annual meeting.', exampleZh: '这是我们的年度会议。', category: 'cet4', difficulty: 2 },
  { word: 'another', phonetic: '/əˈnʌðər/', translation: '另一个；又一个', example: 'Would you like another cup?', exampleZh: '你想再来一杯吗？', category: 'cet4', difficulty: 1 },
  { word: 'answer', phonetic: '/ˈænsər/', translation: '回答；答案', example: 'Please answer the question.', exampleZh: '请回答问题。', category: 'cet4', difficulty: 1 },
  { word: 'anticipate', phonetic: '/ænˈtɪsɪpeɪt/', translation: '预期；期望', example: 'We anticipate success.', exampleZh: '我们期待成功。', category: 'cet4', difficulty: 3 },
  { word: 'anxiety', phonetic: '/æŋˈzaɪəti/', translation: '焦虑；担心', example: 'She suffers from anxiety.', exampleZh: '她患有焦虑症。', category: 'cet4', difficulty: 2 },
  { word: 'anxious', phonetic: '/ˈæŋkʃəs/', translation: '焦虑的；渴望的', example: 'I am anxious about the exam.', exampleZh: '我对考试感到焦虑。', category: 'cet4', difficulty: 2 },
  { word: 'any', phonetic: '/ˈeni/', translation: '任何的；一些', example: 'Do you have any questions?', exampleZh: '你有什么问题吗？', category: 'cet4', difficulty: 1 },
  { word: 'anybody', phonetic: '/ˈenibɑːdi/', translation: '任何人', example: 'Is anybody home?', exampleZh: '有人在家吗？', category: 'cet4', difficulty: 1 },
  { word: 'anyhow', phonetic: '/ˈenihaʊ/', translation: '无论如何；不管怎样', example: 'Anyhow, we must try.', exampleZh: '无论如何，我们必须试试。', category: 'cet4', difficulty: 2 },
  { word: 'anyone', phonetic: '/ˈeniwʌn/', translation: '任何人', example: 'Anyone can do it.', exampleZh: '任何人都能做到。', category: 'cet4', difficulty: 1 },
  { word: 'anything', phonetic: '/ˈeniθɪŋ/', translation: '任何事物', example: 'Is there anything I can do?', exampleZh: '有什么我能做的吗？', category: 'cet4', difficulty: 1 },
  { word: 'anyway', phonetic: '/ˈeniweɪ/', translation: '无论如何；总之', example: 'Anyway, let us start.', exampleZh: '总之，让我们开始吧。', category: 'cet4', difficulty: 1 },
  { word: 'anywhere', phonetic: '/ˈeniwer/', translation: '任何地方', example: 'You can sit anywhere.', exampleZh: '你可以坐在任何地方。', category: 'cet4', difficulty: 1 },
  { word: 'apart', phonetic: '/əˈpɑːrt/', translation: '分开；相距', example: 'They live apart.', exampleZh: '他们分开住。', category: 'cet4', difficulty: 2 },

  // CET-6 进阶词汇 (50个)
  { word: 'apartment', phonetic: '/əˈpɑːrtmənt/', translation: '公寓', example: 'She lives in an apartment.', exampleZh: '她住在公寓里。', category: 'cet6', difficulty: 1 },
  { word: 'apologize', phonetic: '/əˈpɑːlədʒaɪz/', translation: '道歉', example: 'I apologize for being late.', exampleZh: '我为迟到道歉。', category: 'cet6', difficulty: 2 },
  { word: 'apparent', phonetic: '/əˈpærənt/', translation: '明显的；表面上的', example: 'It was apparent that he lied.', exampleZh: '很明显他在撒谎。', category: 'cet6', difficulty: 2 },
  { word: 'appeal', phonetic: '/əˈpiːl/', translation: '呼吁；吸引力', example: 'The charity made an appeal.', exampleZh: '慈善机构发出了呼吁。', category: 'cet6', difficulty: 2 },
  { word: 'appear', phonetic: '/əˈpɪr/', translation: '出现；似乎', example: 'He appeared suddenly.', exampleZh: '他突然出现了。', category: 'cet6', difficulty: 1 },
  { word: 'appetite', phonetic: '/ˈæpɪtaɪt/', translation: '食欲；欲望', example: 'I have a good appetite.', exampleZh: '我胃口很好。', category: 'cet6', difficulty: 2 },
  { word: 'applaud', phonetic: '/əˈplɔːd/', translation: '鼓掌；称赞', example: 'The audience applauded.', exampleZh: '观众鼓掌了。', category: 'cet6', difficulty: 2 },
  { word: 'appliance', phonetic: '/əˈplaɪəns/', translation: '器具；家用电器', example: 'Kitchen appliances are expensive.', exampleZh: '厨房电器很贵。', category: 'cet6', difficulty: 2 },
  { word: 'applicable', phonetic: '/əˈplɪkəbl/', translation: '适用的；可应用的', example: 'This rule is applicable.', exampleZh: '这条规则适用。', category: 'cet6', difficulty: 3 },
  { word: 'application', phonetic: '/ˌæplɪˈkeɪʃn/', translation: '申请；应用', example: 'Submit your application.', exampleZh: '提交你的申请。', category: 'cet6', difficulty: 2 },
  { word: 'apply', phonetic: '/əˈplaɪ/', translation: '申请；应用', example: 'I will apply for the job.', exampleZh: '我会申请这份工作。', category: 'cet6', difficulty: 1 },
  { word: 'appoint', phonetic: '/əˈpɔɪnt/', translation: '任命；约定', example: 'They appointed him manager.', exampleZh: '他们任命他为经理。', category: 'cet6', difficulty: 2 },
  { word: 'appreciate', phonetic: '/əˈpriːʃieɪt/', translation: '欣赏；感激', example: 'I appreciate your help.', exampleZh: '我感谢你的帮助。', category: 'cet6', difficulty: 2 },
  { word: 'approach', phonetic: '/əˈproʊtʃ/', translation: '方法；接近', example: 'We need a new approach.', exampleZh: '我们需要新方法。', category: 'cet6', difficulty: 2 },
  { word: 'appropriate', phonetic: '/əˈproʊpriət/', translation: '适当的；恰当的', example: 'This is not appropriate.', exampleZh: '这不恰当。', category: 'cet6', difficulty: 2 },
  { word: 'approval', phonetic: '/əˈpruːvl/', translation: '批准；赞成', example: 'We need your approval.', exampleZh: '我们需要你的批准。', category: 'cet6', difficulty: 2 },
  { word: 'approve', phonetic: '/əˈpruːv/', translation: '批准；赞成', example: 'The plan was approved.', exampleZh: '计划被批准了。', category: 'cet6', difficulty: 2 },
  { word: 'approximate', phonetic: '/əˈprɑːksɪmət/', translation: '近似的；大约的', example: 'The approximate cost is $100.', exampleZh: '大约费用是100美元。', category: 'cet6', difficulty: 3 },
  { word: 'arbitrary', phonetic: '/ˈɑːrbɪtreri/', translation: '任意的；武断的', example: 'The decision was arbitrary.', exampleZh: '这个决定很武断。', category: 'cet6', difficulty: 3 },
  { word: 'architect', phonetic: '/ˈɑːrkɪtekt/', translation: '建筑师', example: 'She is an architect.', exampleZh: '她是建筑师。', category: 'cet6', difficulty: 2 },
  { word: 'architecture', phonetic: '/ˈɑːrkɪtektʃər/', translation: '建筑学；建筑风格', example: 'I study architecture.', exampleZh: '我学习建筑学。', category: 'cet6', difficulty: 2 },
  { word: 'area', phonetic: '/ˈeriə/', translation: '地区；面积', example: 'This is a residential area.', exampleZh: '这是住宅区。', category: 'cet6', difficulty: 1 },
  { word: 'argue', phonetic: '/ˈɑːrɡjuː/', translation: '争论；主张', example: 'They argue about politics.', exampleZh: '他们争论政治。', category: 'cet6', difficulty: 2 },
  { word: 'argument', phonetic: '/ˈɑːrɡjumənt/', translation: '争论；论据', example: 'They had an argument.', exampleZh: '他们吵了一架。', category: 'cet6', difficulty: 2 },
  { word: 'arise', phonetic: '/əˈraɪz/', translation: '出现；产生', example: 'Problems may arise.', exampleZh: '可能会出现问题。', category: 'cet6', difficulty: 2 },
  { word: 'arithmetic', phonetic: '/əˈrɪθmətɪk/', translation: '算术', example: 'She is good at arithmetic.', exampleZh: '她擅长算术。', category: 'cet6', difficulty: 2 },
  { word: 'arm', phonetic: '/ɑːrm/', translation: '手臂；武器', example: 'He broke his arm.', exampleZh: '他摔断了手臂。', category: 'cet6', difficulty: 1 },
  { word: 'army', phonetic: '/ˈɑːrmi/', translation: '军队；陆军', example: 'He joined the army.', exampleZh: '他参军了。', category: 'cet6', difficulty: 1 },
  { word: 'around', phonetic: '/əˈraʊnd/', translation: '在周围；大约', example: 'Look around you.', exampleZh: '看看你周围。', category: 'cet6', difficulty: 1 },
  { word: 'arouse', phonetic: '/əˈraʊz/', translation: '唤醒；激起', example: 'The speech aroused emotions.', exampleZh: '演讲激起了情感。', category: 'cet6', difficulty: 3 },
  { word: 'arrange', phonetic: '/əˈreɪndʒ/', translation: '安排；整理', example: 'I will arrange a meeting.', exampleZh: '我会安排会议。', category: 'cet6', difficulty: 2 },
  { word: 'arrangement', phonetic: '/əˈreɪndʒmənt/', translation: '安排；布置', example: 'Make the necessary arrangements.', exampleZh: '做必要的安排。', category: 'cet6', difficulty: 2 },
  { word: 'array', phonetic: '/əˈreɪ/', translation: '数组；一系列', example: 'An array of options.', exampleZh: '一系列选择。', category: 'cet6', difficulty: 3 },
  { word: 'arrest', phonetic: '/əˈrest/', translation: '逮捕；阻止', example: 'The police arrested him.', exampleZh: '警察逮捕了他。', category: 'cet6', difficulty: 2 },
  { word: 'arrival', phonetic: '/əˈraɪvl/', translation: '到达；到来', example: 'We await your arrival.', exampleZh: '我们等待你的到来。', category: 'cet6', difficulty: 2 },
  { word: 'arrive', phonetic: '/əˈraɪv/', translation: '到达；来临', example: 'When did you arrive?', exampleZh: '你什么时候到的？', category: 'cet6', difficulty: 1 },
  { word: 'arrow', phonetic: '/ˈæroʊ/', translation: '箭；箭头', example: 'Follow the arrow.', exampleZh: '跟着箭头走。', category: 'cet6', difficulty: 1 },
  { word: 'art', phonetic: '/ɑːrt/', translation: '艺术；美术', example: 'She studies art.', exampleZh: '她学习艺术。', category: 'cet6', difficulty: 1 },
  { word: 'article', phonetic: '/ˈɑːrtɪkl/', translation: '文章；物品', example: 'I read an article.', exampleZh: '我读了一篇文章。', category: 'cet6', difficulty: 1 },
  { word: 'artificial', phonetic: '/ˌɑːrtɪˈfɪʃl/', translation: '人工的；人造的', example: 'Artificial intelligence.', exampleZh: '人工智能。', category: 'cet6', difficulty: 2 },
  { word: 'artist', phonetic: '/ˈɑːrtɪst/', translation: '艺术家；画家', example: 'He is a famous artist.', exampleZh: '他是著名艺术家。', category: 'cet6', difficulty: 1 },
  { word: 'artistic', phonetic: '/ɑːrˈtɪstɪk/', translation: '艺术的；有艺术才能的', example: 'She is very artistic.', exampleZh: '她很有艺术天赋。', category: 'cet6', difficulty: 2 },
  { word: 'ascend', phonetic: '/əˈsend/', translation: '上升；攀登', example: 'We ascended the mountain.', exampleZh: '我们登上了山。', category: 'cet6', difficulty: 3 },
  { word: 'ashamed', phonetic: '/əˈʃeɪmd/', translation: '羞愧的；惭愧的', example: 'He felt ashamed.', exampleZh: '他感到羞愧。', category: 'cet6', difficulty: 2 },
  { word: 'aside', phonetic: '/əˈsaɪd/', translation: '在旁边；到旁边', example: 'Step aside please.', exampleZh: '请让一下。', category: 'cet6', difficulty: 2 },
  { word: 'ask', phonetic: '/æsk/', translation: '问；要求', example: 'May I ask a question?', exampleZh: '我可以问个问题吗？', category: 'cet6', difficulty: 1 },
  { word: 'asleep', phonetic: '/əˈsliːp/', translation: '睡着的', example: 'The baby is asleep.', exampleZh: '宝宝睡着了。', category: 'cet6', difficulty: 1 },
  { word: 'aspect', phonetic: '/ˈæspekt/', translation: '方面；外观', example: 'Consider every aspect.', exampleZh: '考虑每个方面。', category: 'cet6', difficulty: 2 },
  { word: 'assemble', phonetic: '/əˈsembl/', translation: '集合；组装', example: 'Students assembled in the hall.', exampleZh: '学生们在大厅集合。', category: 'cet6', difficulty: 2 },

  // 雅思/托福高频词 (50个)
  { word: 'assembly', phonetic: '/əˈsembli/', translation: '集会；装配', example: 'The school assembly.', exampleZh: '学校集会。', category: 'ielts', difficulty: 2 },
  { word: 'assert', phonetic: '/əˈsɜːrt/', translation: '断言；维护', example: 'He asserted his innocence.', exampleZh: '他坚称无罪。', category: 'ielts', difficulty: 3 },
  { word: 'assess', phonetic: '/əˈses/', translation: '评估；估价', example: 'Assess the situation.', exampleZh: '评估形势。', category: 'ielts', difficulty: 2 },
  { word: 'asset', phonetic: '/ˈæset/', translation: '资产；优点', example: 'Knowledge is an asset.', exampleZh: '知识是财富。', category: 'ielts', difficulty: 2 },
  { word: 'assign', phonetic: '/əˈsaɪn/', translation: '分配；指派', example: 'The teacher assigned homework.', exampleZh: '老师布置了作业。', category: 'ielts', difficulty: 2 },
  { word: 'assignment', phonetic: '/əˈsaɪnmənt/', translation: '任务；作业', example: 'Complete the assignment.', exampleZh: '完成作业。', category: 'ielts', difficulty: 2 },
  { word: 'assist', phonetic: '/əˈsɪst/', translation: '帮助；协助', example: 'Can you assist me?', exampleZh: '你能帮我吗？', category: 'ielts', difficulty: 2 },
  { word: 'assistance', phonetic: '/əˈsɪstəns/', translation: '帮助；援助', example: 'Thank you for your assistance.', exampleZh: '谢谢你的帮助。', category: 'ielts', difficulty: 2 },
  { word: 'assistant', phonetic: '/əˈsɪstənt/', translation: '助手；助理', example: 'She is my assistant.', exampleZh: '她是我的助手。', category: 'ielts', difficulty: 1 },
  { word: 'associate', phonetic: '/əˈsoʊʃieɪt/', translation: '联系；交往', example: 'I associate this with summer.', exampleZh: '我把这和夏天联系在一起。', category: 'ielts', difficulty: 2 },
  { word: 'association', phonetic: '/əˌsoʊsiˈeɪʃn/', translation: '协会；联想', example: 'Join the association.', exampleZh: '加入协会。', category: 'ielts', difficulty: 2 },
  { word: 'assume', phonetic: '/əˈsuːm/', translation: '假定；承担', example: 'I assume you are right.', exampleZh: '我认为你是对的。', category: 'ielts', difficulty: 2 },
  { word: 'assumption', phonetic: '/əˈsʌmpʃn/', translation: '假定；假设', example: 'That is a false assumption.', exampleZh: '那是错误的假设。', category: 'ielts', difficulty: 3 },
  { word: 'assure', phonetic: '/əˈʃʊr/', translation: '保证；使确信', example: 'I assure you it is safe.', exampleZh: '我向你保证这是安全的。', category: 'ielts', difficulty: 2 },
  { word: 'astonish', phonetic: '/əˈstɑːnɪʃ/', translation: '使惊讶', example: 'The news astonished everyone.', exampleZh: '这个消息让每个人都很惊讶。', category: 'ielts', difficulty: 3 },
  { word: 'astronaut', phonetic: '/ˈæstrənɔːt/', translation: '宇航员', example: 'He wants to be an astronaut.', exampleZh: '他想成为宇航员。', category: 'ielts', difficulty: 2 },
  { word: 'athlete', phonetic: '/ˈæθliːt/', translation: '运动员', example: 'She is a professional athlete.', exampleZh: '她是职业运动员。', category: 'ielts', difficulty: 1 },
  { word: 'athletic', phonetic: '/æθˈletɪk/', translation: '运动的；健壮的', example: 'He has an athletic build.', exampleZh: '他体格健壮。', category: 'ielts', difficulty: 2 },
  { word: 'atmosphere', phonetic: '/ˈætməsfɪr/', translation: '大气；气氛', example: 'The atmosphere was tense.', exampleZh: '气氛很紧张。', category: 'ielts', difficulty: 2 },
  { word: 'atom', phonetic: '/ˈætəm/', translation: '原子', example: 'An atom is very small.', exampleZh: '原子非常小。', category: 'ielts', difficulty: 2 },
  { word: 'atomic', phonetic: '/əˈtɑːmɪk/', translation: '原子的；原子能的', example: 'Atomic energy.', exampleZh: '原子能。', category: 'ielts', difficulty: 2 },
  { word: 'attach', phonetic: '/əˈtætʃ/', translation: '附上；系上', example: 'Please attach the file.', exampleZh: '请附上文件。', category: 'ielts', difficulty: 2 },
  { word: 'attack', phonetic: '/əˈtæk/', translation: '攻击；抨击', example: 'The army attacked.', exampleZh: '军队发起了攻击。', category: 'ielts', difficulty: 2 },
  { word: 'attain', phonetic: '/əˈteɪn/', translation: '达到；获得', example: 'She attained her goal.', exampleZh: '她达到了目标。', category: 'ielts', difficulty: 3 },
  { word: 'attempt', phonetic: '/əˈtempt/', translation: '尝试；企图', example: 'He made an attempt.', exampleZh: '他做了尝试。', category: 'ielts', difficulty: 2 },
  { word: 'attend', phonetic: '/əˈtend/', translation: '出席；照料', example: 'I will attend the meeting.', exampleZh: '我会参加会议。', category: 'ielts', difficulty: 2 },
  { word: 'attendance', phonetic: '/əˈtendəns/', translation: '出席；到场', example: 'Attendance is mandatory.', exampleZh: '必须出席。', category: 'ielts', difficulty: 2 },
  { word: 'attention', phonetic: '/əˈtenʃn/', translation: '注意；关注', example: 'Pay attention!', exampleZh: '注意！', category: 'ielts', difficulty: 1 },
  { word: 'attitude', phonetic: '/ˈætɪtuːd/', translation: '态度；看法', example: 'He has a positive attitude.', exampleZh: '他态度积极。', category: 'ielts', difficulty: 2 },
  { word: 'attorney', phonetic: '/əˈtɜːrni/', translation: '律师', example: 'She hired an attorney.', exampleZh: '她聘请了律师。', category: 'ielts', difficulty: 3 },
  { word: 'attract', phonetic: '/əˈtrækt/', translation: '吸引；引起', example: 'The show attracts visitors.', exampleZh: '这个展览吸引游客。', category: 'ielts', difficulty: 2 },
  { word: 'attraction', phonetic: '/əˈtrækʃn/', translation: '吸引力；景点', example: 'The main attraction.', exampleZh: '主要景点。', category: 'ielts', difficulty: 2 },
  { word: 'attractive', phonetic: '/əˈtræktɪv/', translation: '有吸引力的；迷人的', example: 'She is very attractive.', exampleZh: '她很迷人。', category: 'ielts', difficulty: 2 },
  { word: 'attribute', phonetic: '/əˈtrɪbjuːt/', translation: '归因于；属性', example: 'We attribute success to hard work.', exampleZh: '我们把成功归功于努力。', category: 'ielts', difficulty: 3 },
  { word: 'audience', phonetic: '/ˈɔːdiəns/', translation: '观众；听众', example: 'The audience applauded.', exampleZh: '观众鼓掌了。', category: 'ielts', difficulty: 2 },
  { word: 'audio', phonetic: '/ˈɔːdioʊ/', translation: '音频的；声音的', example: 'Audio equipment.', exampleZh: '音频设备。', category: 'ielts', difficulty: 2 },
  { word: 'audit', phonetic: '/ˈɔːdɪt/', translation: '审计；旁听', example: 'Conduct an audit.', exampleZh: '进行审计。', category: 'ielts', difficulty: 3 },
  { word: 'august', phonetic: '/ɔːˈɡʌst/', translation: '八月；威严的', example: 'August is hot.', exampleZh: '八月很热。', category: 'ielts', difficulty: 1 },
  { word: 'aunt', phonetic: '/ænt/', translation: '姑妈；阿姨', example: 'My aunt lives nearby.', exampleZh: '我阿姨住在附近。', category: 'ielts', difficulty: 1 },
  { word: 'authentic', phonetic: '/ɔːˈθentɪk/', translation: '真实的；可信的', example: 'An authentic painting.', exampleZh: '一幅真迹。', category: 'ielts', difficulty: 3 },
  { word: 'author', phonetic: '/ˈɔːθər/', translation: '作者；作家', example: 'Who is the author?', exampleZh: '作者是谁？', category: 'ielts', difficulty: 1 },
  { word: 'authority', phonetic: '/əˈθɔːrəti/', translation: '权威；当局', example: 'He is an authority.', exampleZh: '他是权威。', category: 'ielts', difficulty: 2 },
  { word: 'auto', phonetic: '/ˈɔːtoʊ/', translation: '汽车；自动的', example: 'Auto industry.', exampleZh: '汽车工业。', category: 'ielts', difficulty: 1 },
  { word: 'automatic', phonetic: '/ˌɔːtəˈmætɪk/', translation: '自动的；无意识的', example: 'Automatic door.', exampleZh: '自动门。', category: 'ielts', difficulty: 2 },
  { word: 'automobile', phonetic: '/ˈɔːtəməbiːl/', translation: '汽车', example: 'He drives an automobile.', exampleZh: '他开汽车。', category: 'ielts', difficulty: 2 },
  { word: 'autonomous', phonetic: '/ɔːˈtɑːnəməs/', translation: '自治的；自主的', example: 'An autonomous region.', exampleZh: '一个自治区。', category: 'ielts', difficulty: 3 },
  { word: 'autumn', phonetic: '/ˈɔːtəm/', translation: '秋天', example: 'Autumn is beautiful.', exampleZh: '秋天很美。', category: 'ielts', difficulty: 1 },
  { word: 'available', phonetic: '/əˈveɪləbl/', translation: '可用的；可得到的', example: 'The book is available.', exampleZh: '这本书有货。', category: 'ielts', difficulty: 2 },
  { word: 'avenue', phonetic: '/ˈævənuː/', translation: '大街；途径', example: 'Fifth Avenue.', exampleZh: '第五大道。', category: 'ielts', difficulty: 2 },
]

async function main() {
  console.log('🌱 Starting seed...')

  try {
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
  } catch (error) {
    console.error('❌ Seed failed:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

main()
