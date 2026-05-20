import pkg from '@prisma/client'
const { PrismaClient } = pkg

const prisma = new PrismaClient()

const words = [
  // CET-4 常用词汇 (50个)
  { word: 'abandon', phonetic: '/əˈbændən/', translation: '放弃；抛弃', example: 'They had to abandon the car.', exampleZh: '他们不得不弃车而去。', category: 'cet4', difficulty: 2 },
  { word: 'ability', phonetic: '/əˈbɪləti/', translation: '能力；才能', example: 'She has the ability to speak three languages.', exampleZh: '她有说三种语言的能力。', category: 'cet4', difficulty: 1 },
  { word: 'abroad', phonetic: '/əˈbrɔːd/', translation: '在国外；到国外', example: 'He is studying abroad.', exampleZh: '他正在国外学习。', category: 'cet4', difficulty: 1 },
  { word: 'accept', phonetic: '/əkˈsept/', translation: '接受；承认', example: 'I accept your apology.', exampleZh: '我接受你的道歉。', category: 'cet4', difficulty: 1 },
  { word: 'achieve', phonetic: '/əˈtʃiːv/', translation: '达到；完成', example: 'She achieved her goal.', exampleZh: '她达到了目标。', category: 'cet4', difficulty: 2 },
  { word: 'active', phonetic: '/ˈæktɪv/', translation: '积极的；活跃的', example: 'He is an active member of the club.', exampleZh: '他是俱乐部的活跃成员。', category: 'cet4', difficulty: 1 },
  { word: 'address', phonetic: '/əˈdres/', translation: '地址；演讲', example: 'What is your address?', exampleZh: '你的地址是什么？', category: 'cet4', difficulty: 1 },
  { word: 'admire', phonetic: '/ədˈmaɪər/', translation: '钦佩；欣赏', example: 'I admire her courage.', exampleZh: '我钦佩她的勇气。', category: 'cet4', difficulty: 2 },
  { word: 'advice', phonetic: '/ədˈvaɪs/', translation: '建议；忠告', example: 'Can you give me some advice?', exampleZh: '你能给我一些建议吗？', category: 'cet4', difficulty: 1 },
  { word: 'afraid', phonetic: '/əˈfreɪd/', translation: '害怕的；担心的', example: 'I am afraid of heights.', exampleZh: '我恐高。', category: 'cet4', difficulty: 1 },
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
  } catch (error) {
    console.error('❌ Seed failed:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

main()
