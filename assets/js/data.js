
/* =========================================================
   2027 羊年好运签 · 内容数据
   主题 → 画面对应（小羊姿态 / 手持物 / 点缀元素 / 配色）
   组合数 = 14 主题 × 3 吉祥语 × 4 祝福语 × 2 签级 = 336
   ========================================================= */
const LUCK = {
  year: '2027',
  title: '2027 羊年好运签',
  signature: 'Evija',
  grades: ['上上签', '大吉签'],
  themes: [
    {
      id: 'peach', side: 'L', name: '桃花开好', tag: '桃花运',
      wools: ['peach', 'cream'], acc: ['flower', 'bell', 'scarf'],
      pose: 'leanL', prop: 'branch', orn: ['blossom', 'petal', 'cloud'],
      accent: '#FF7FA0', accent2: '#FFD2E0', deep: '#D93E5C',
      words: ['桃花朵朵', '情缘初动', '好事将近'],
      wishes: [
        '新的一年，先把自己哄开心',
        '桃花不用你找，它自己会来敲门',
        '愿你今年被喜欢得理直气壮',
        '有人偷偷惦记，也有人明目张胆'
      ]
    },
    {
      id: 'gold', side: 'R', name: '黄金满仓', tag: '财运',
      wools: ['cream', 'honey', 'apricot'], acc: ['bell', 'hat'],
      pose: 'squat', prop: 'ingot', orn: ['coin', 'ingot', 'sparkle'],
      accent: '#FFC94A', accent2: '#FFE9A8', deep: '#E08A18',
      words: ['黄金满仓', '财源广进', '富甲一方'],
      wishes: [
        '钱包会鼓，烦恼会缩，好事会来敲锣',
        '钱不着急，它在来的路上堵着呢',
        '愿你花钱不用解释，存钱不用理由',
        '今年的小目标：银行卡自己会涨'
      ]
    },
    {
      id: 'lantern', side: 'L', name: '团圆美满', tag: '团圆',
      wools: ['snow', 'cream'], acc: ['hat', 'bell', 'scarf'],
      pose: 'wave', prop: 'lantern', orn: ['lantern', 'cloud', 'sparkle'],
      accent: '#FF6A4D', accent2: '#FFB894', deep: '#D23526',
      words: ['团圆美满', '家和事兴', '灯火可亲'],
      wishes: [
        '愿灯火一直亮着，等你回家',
        '最想见的人，都在你身边',
        '愿你今年回的家，是想去的那种',
        '一顿饭的时间里，全是喜欢的人'
      ]
    },
    {
      id: 'study', side: 'R', name: '学业有成', tag: '学业',
      wools: ['snow', 'cream', 'apricot'], acc: ['none', 'scarf', 'flower'],
      pose: 'leanR', prop: 'scroll', orn: ['scroll', 'cloud', 'sparkle'],
      accent: '#F2A03D', accent2: '#FFE0A8', deep: '#C96F12',
      words: ['学业有成', '金榜题名', '步步登高'],
      wishes: [
        '愿你一开卷就会，一落笔就满分',
        '努力过的事，都在偷偷回报你',
        '愿你逢考必过，遇题全会',
        '书本能读进去，未来能走进去'
      ]
    },
    {
      id: 'career', side: 'L', name: '步步高升', tag: '升职',
      wools: ['honey', 'cream'], acc: ['hat', 'bell'],
      pose: 'ride', prop: 'banner', orn: ['cloud', 'sparkle', 'petal'],
      accent: '#FFD166', accent2: '#FFF0C0', deep: '#DE9411',
      words: ['步步高升', '鹏程万里', '前程似锦'],
      wishes: [
        '愿你升职加薪，记得分我一杯羹',
        '上面的位置一直空着，等你来坐',
        '愿你熬过的夜，都换成了涨幅',
        '你已经跑得够快了，记得看看风景'
      ]
    },
    {
      id: 'health', side: 'L', name: '平安喜乐', tag: '健康',
      wools: ['snow', 'cream'], acc: ['scarf', 'none', 'flower'],
      pose: 'squat', prop: 'gourd', orn: ['gourd', 'cloud', 'sparkle'],
      accent: '#FFD2A1', accent2: '#FFF0DA', deep: '#D08A46',
      words: ['平安喜乐', '身体康健', '岁岁无恙'],
      wishes: [
        '愿你电量满格，睡眠自由',
        '身体是革命的本钱，也是快乐的本钱',
        '愿你今年不生病、不emo、不加班',
        '所有辛苦，都被睡眠好好接住'
      ]
    },
    {
      id: 'wish', side: 'R', name: '心想事成', tag: '心愿',
      wools: ['peach', 'honey'], acc: ['none', 'flower', 'bell'],
      pose: 'peekR', prop: 'heart', orn: ['heart', 'sparkle', 'petal'],
      accent: '#FF8FB1', accent2: '#FFDCE6', deep: '#E0527B',
      words: ['心想事成', '万事遂愿', '所求皆得'],
      wishes: [
        '你许的愿，一个都没有食言',
        '愿你想要的，都不用开口要',
        '想到的事都能做成，想见的人都能见',
        '愿你心想事成，也愿你心想事睡'
      ]
    },
    {
      id: 'sweet', side: 'R', name: '甜蜜暴击', tag: '脱单',
      wools: ['peach', 'apricot'], acc: ['flower', 'scarf'],
      pose: 'wave', prop: 'candy', orn: ['candy', 'heart', 'petal'],
      accent: '#FF9EC4', accent2: '#FFD9E9', deep: '#EA5E92',
      words: ['良缘早至', '心有灵犀', '甜甜蜜蜜'],
      wishes: [
        '愿你的心动，一半是糖，一半是答案',
        '有人追着你的喜好长大',
        '愿你今年脱单，方式是自然发生',
        '喜欢你的人，也刚好喜欢被你喜欢'
      ]
    },
    {
      id: 'rich', side: 'R', name: '一路发发', tag: '暴富',
      wools: ['honey', 'apricot'], acc: ['bell', 'hat'],
      pose: 'leanR', prop: 'ingotPile', orn: ['coin', 'ingot', 'sparkle'],
      accent: '#FFC24A', accent2: '#FFE7A8', deep: '#DB8A12',
      words: ['一路发发', '富贵吉祥', '金玉满堂'],
      wishes: [
        '明年今日，记得给今年的我发红包',
        '愿你的余额，比年终奖先到位',
        '钱不问你配不配，它只认努力',
        '愿你暴富之后，还能睡得着'
      ]
    },
    {
      id: 'cloud', side: 'R', name: '云开见月', tag: '转运',
      wools: ['snow', 'cream'], acc: ['none', 'scarf'],
      pose: 'hugBack', prop: 'cloud', orn: ['cloud', 'sparkle', 'petal'],
      accent: '#FFD9A0', accent2: '#FFF0D6', deep: '#D8933C',
      words: ['云开见月', '好运连连', '时来运转'],
      wishes: [
        '难的事会过去，好的会留下',
        '愿你今天有点运气，明天更有',
        '所有的等待，都不算白等',
        '愿你穿过风雨，正好赶上晴天'
      ]
    },
    {
      id: 'joy', side: 'L', name: '喜气临门', tag: '喜事',
      wools: ['snow', 'cream', 'peach'], acc: ['hat', 'scarf', 'flower'],
      pose: 'lie', prop: 'firecracker', orn: ['firecracker', 'lantern', 'sparkle'],
      accent: '#FF6B4A', accent2: '#FFC09A', deep: '#D42E1E',
      words: ['喜气临门', '双喜盈门', '喜事连连'],
      wishes: [
        '喜事会自己排队来，你别着急',
        '愿你今年喜事多到数不过来',
        '开门有喜，关门也有喜',
        '愿你被偏爱这件事，年年有今日'
      ]
    },
    {
      id: 'koi', side: 'R', name: '鱼跃龙门', tag: '跃升',
      wools: ['snow', 'cream'], acc: ['none', 'bell'],
      pose: 'squat', prop: 'koi', orn: ['fish', 'sparkle', 'cloud'],
      accent: '#FF8A4C', accent2: '#FFC9A0', deep: '#DE5A18',
      words: ['鱼跃龙门', '一鸣惊人', '乘风而上'],
      wishes: [
        '愿你等的机会，一来就带风',
        '努力很久的人，该被好好看见了',
        '愿你今年游到想去的那片水域',
        '你比你以为的，还要再厉害一点'
      ]
    },
    {
      id: 'travel', side: 'R', name: '远方有光', tag: '旅行',
      wools: ['cream', 'apricot'], acc: ['hat', 'scarf'],
      pose: 'climbR', prop: 'suitcase', orn: ['cloud', 'petal', 'sparkle'],
      accent: '#F5B77A', accent2: '#FFE0BC', deep: '#CE7C3A',
      words: ['远行顺利', '一路向阳', '山海可平'],
      wishes: [
        '愿你出发时是晴天，归来时有故事',
        '路上堵车不堵心，平安到了就好',
        '愿你把想去的地方，都变成去过',
        '远方在等你，路费记得报销'
      ]
    },
    {
      id: 'dream', side: 'R', name: '好梦成真', tag: '好眠',
      wools: ['honey', 'snow'], acc: ['none', 'flower'],
      pose: 'lie', prop: 'moon', orn: ['moon', 'cloud', 'sparkle'],
      accent: '#FFC3D6', accent2: '#FFE8F0', deep: '#DE7C9C',
      words: ['好梦成真', '安然好眠', '岁月静好'],
      wishes: [
        '愿你今晚做个好梦，明早不赖床',
        '所有的疲惫，都在一觉里清零',
        '愿你梦里有人，醒来有糖',
        '睡得着的夜晚，都是你应得的'
      ]
    }
  ]
};
