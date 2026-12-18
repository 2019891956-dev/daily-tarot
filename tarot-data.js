// 22 张大阿卡纳完整塔罗牌库（含正逆位牌义、分场景解读、元素属性与定制 SVG 象征徽章）
window.TAROT_SPREADS = {
  time: {
    id: 'time',
    name: '经典三牌阵 · 过去 / 现在 / 未来',
    shortName: '过去 · 现在 · 未来',
    count: 3,
    positions: [
      { key: 'past', label: '过去 · 根源', desc: '塑造当前局面的背景与前期能量' },
      { key: 'present', label: '现在 · 当下', desc: '你此刻所处的核心状态与关注点' },
      { key: 'future', label: '未来 · 走向', desc: '顺着当前轨迹最可能展开的发展方向' }
    ]
  },
  guidance: {
    id: 'guidance',
    name: '决策三牌阵 · 现状 / 阻碍 / 建议',
    shortName: '现状 · 阻碍 · 建议',
    count: 3,
    positions: [
      { key: 'situation', label: '现状 · 局势', desc: '这件事目前最真实的底色' },
      { key: 'challenge', label: '阻碍 · 课题', desc: '需要看清的阻力、盲区或内心顾虑' },
      { key: 'advice', label: '建议 · 破局', desc: '当下最值得采取的视角与行动方向' }
    ]
  },
  single: {
    id: 'single',
    name: '今日单牌 · 每日一抽',
    shortName: '今日单牌',
    count: 1,
    positions: [
      { key: 'daily', label: '今日核心指引', desc: '今天最值得你觉察与把握的主题能量' }
    ]
  }
};

window.TAROT_TOPICS = [
  { id: 'general', label: '今日指引', prompt: '我想看清当下的生活状态，以及接下来最值得把握的方向。' },
  { id: 'love', label: '感情关系', prompt: '这段关系目前的真实能量是什么？接下来会如何发展？' },
  { id: 'career', label: '事业发展', prompt: '我目前在工作或事业上该如何突破？接下来有什么机会与提醒？' },
  { id: 'decision', label: '重要决策', prompt: '面对眼前这个选择，我需要看清什么关键点才能做出更好的决定？' }
];

window.TAROT_DECK = [
  {
    id: 0,
    roman: '0',
    name: '愚者',
    en: 'The Fool',
    element: '风',
    elementEn: 'Air',
    archetype: '新的起点',
    symbol: 'sunburst',
    upright: {
      keywords: ['新开始', '自由', '信任直觉', '无畏探索'],
      meaning: '一段全新的旅程正在你面前展开。愚者提醒你放下过度的预设与包袱，以开放、好奇的心态迈出第一步。',
      love: '关系迎来轻松新鲜的阶段，适合放下防备、自然相处，或开启一段不设限的新缘分。',
      career: '非常适合尝试新项目、新方向或跳出舒适区，别被过往经验束缚了创意。',
      decision: '勇敢选那个让你感到兴奋和自由的选项，先行动起来，路会在脚下慢慢清晰。',
      reflection: '如果暂时不考虑“万一失败怎么办”，你内心最想先迈出哪一小步？'
    },
    reversed: {
      keywords: ['犹豫迟疑', '盲目冲动', '忽略风险', '害怕改变'],
      meaning: '你可能在“想立刻出发”和“担心踩坑”之间反复拉扯，或者在细节尚未看清时就急着下结论。',
      love: '在感情中容易逃避承诺或凭一时冲动做决定，先确认彼此是否在同一频道。',
      career: '启动新计划前还缺一块关键拼图，建议先做好基础调研与风险兜底再推进。',
      decision: '现在还不适合盲目孤注一掷，给自己一点缓冲时间把边界条件核对清楚。',
      reflection: '你此刻的犹豫，究竟是出于理性评估，还是只是害怕走出熟悉区？'
    }
  },
  {
    id: 1,
    roman: 'I',
    name: '魔术师',
    en: 'The Magician',
    element: '风',
    elementEn: 'Air',
    archetype: '显化与掌控',
    symbol: 'infinity',
    upright: {
      keywords: ['行动力', '资源齐备', '专注创造', '化想为真'],
      meaning: '你手上已经握有所需的工具与能力，现在最关键的是把分散的注意力收拢，把想法落到具体动作上。',
      love: '主动沟通与真诚表达会带来明显升温，你完全有能力引导关系朝理想方向走。',
      career: '表达力、执行力与专业度都处在高位，适合提案、谈判、启动个人主导的任务。',
      decision: '相信自己的判断与统筹能力，选定方案后立刻做第一版原型或实际推进。',
      reflection: '你已经拥有哪些现成优势，只要立刻动用就能打开局面？'
    },
    reversed: {
      keywords: ['精力分散', '自我怀疑', '华而不实', '拖延落地'],
      meaning: '想法很多但执行断层，或是低估了自己的能力而迟迟不肯亮出底牌；同时也要警惕过度包装的承诺。',
      love: '沟通里可能存在言不由衷或试探，少一点套路，多一点坦诚会更有效。',
      career: '项目容易停留在“计划很完美但没动工”，建议先砍掉次要枝节，只攻一个核心目标。',
      decision: '核实信息来源是否真实可靠，避免被表面光鲜的选项迷惑。',
      reflection: '是什么让你迟迟没有把那个其实能做到的想法付诸实践？'
    }
  },
  {
    id: 2,
    roman: 'II',
    name: '女祭司',
    en: 'The High Priestess',
    element: '水',
    elementEn: 'Water',
    archetype: '直觉与静观',
    symbol: 'crescent',
    upright: {
      keywords: ['深层直觉', '静观其变', '内在智慧', '隐藏真相'],
      meaning: '表面信息并不代表全部，答案正藏在安静的观察与直觉之中。此刻不必急于表态，先沉下心来倾听内在声音。',
      love: '双方之间有细腻的情感流动，适合用温柔的觉察代替急躁逼问，真相会自然浮现。',
      career: '先做暗中观察与资料沉淀，暂时不必把底牌全盘托出，等待更明朗的时机。',
      decision: '理性清单之外，留意你身体和直觉的第一反应，它往往比喧嚣的外部意见更准。',
      reflection: '当外界声音安静下来时，你内心深处其实早已知道哪个答案？'
    },
    reversed: {
      keywords: ['忽略直觉', '情绪噪点', '信息封闭', '过度猜测'],
      meaning: '你可能因为太在意他人评价而压抑了自己的真实感受，或者在缺乏沟通的情况下陷入胡思乱想。',
      love: '心里有话憋着不说容易滋生误会，适度敞开心扉比默默揣测更能化解隔阂。',
      career: '别只埋头自己琢磨，关键信息可能就在一次直接对齐的沟通里。',
      decision: '你已经收集了足够多信号，不要再借“再等等看”来逃避面对现实。',
      reflection: '你最近是否忽略了某个反复出现、却一直被你按下去的直觉提醒？'
    }
  },
  {
    id: 3,
    roman: 'III',
    name: '皇后',
    en: 'The Empress',
    element: '土',
    elementEn: 'Earth',
    archetype: '丰盛与滋养',
    symbol: 'venus',
    upright: {
      keywords: ['丰盛富足', '创造力', '温柔滋养', '自然生长'],
      meaning: '这是一张充满生命力与丰盛感的牌。你投入心血的事正在稳步孕育成果，也提醒你好好照顾自己的身心感受。',
      love: '关系温暖、包容且富有吸引力，适合表达爱意、享受陪伴，让彼此都感到被滋养。',
      career: '创意与审美灵感充沛，适合打磨产品体验、内容创作或长期培育有复利价值的项目。',
      decision: '选择那个能让你长期舒展、持续成长且具备丰厚回报的方向。',
      reflection: '今天你可以做哪件小事，让自己的身心状态变得更松弛、更丰盈？'
    },
    reversed: {
      keywords: ['过度付出', '创意枯竭', '自我消耗', '急于求成'],
      meaning: '你可能把太多能量给了别人或琐事，忘了给自己补给；或者太着急看到结果，反而打断了自然的生长节奏。',
      love: '警惕过度照顾对方而委屈自己，健康的关系需要双向流动而非单方透支。',
      career: '灵感卡壳往往不是能力问题，而是太累了，先恢复精力再继续打磨。',
      decision: '别为了讨好他人而妥协自己的核心需求，先问问什么对你真正有益。',
      reflection: '你最近是不是把“照顾好自己”排在了待办清单的最后一位？'
    }
  },
  {
    id: 4,
    roman: 'IV',
    name: '皇帝',
    en: 'The Emperor',
    element: '火',
    elementEn: 'Fire',
    archetype: '秩序与定力',
    symbol: 'crown',
    upright: {
      keywords: ['结构秩序', '果断担当', '稳固根基', '清晰边界'],
      meaning: '现在需要理性、规则与掌控感。把模糊的愿望拆成清晰的边界和可执行框架，你就能稳稳托住整个局面。',
      love: '关系需要安全感、责任感与明确承诺，用实际行动兑现比口头浪漫更有分量。',
      career: '适合建立标准流程、明确权责、展现领导力，稳扎稳打会为你赢得话语权。',
      decision: '用清晰的标准和长远利益来做判断，定下原则后就坚定执行，不轻易动摇。',
      reflection: '在这件事里，建立哪一条清晰的规则或边界，能立刻让你拿回主动权？'
    },
    reversed: {
      keywords: ['过度控制', '僵化固执', '缺乏章法', '权威摩擦'],
      meaning: '要么控制欲太强让自己和他人都紧绷，要么因为缺少纪律和规划导致节奏失控。',
      love: '少一点“必须按我说的来”的强势，多留一点倾听与弹性空间。',
      career: '与上级或制度容易出现摩擦，或内部流程混乱，需要灵活沟通而非硬碰硬。',
      decision: '检查自己是否只是因为固执面子而不愿调整原本已经不适用的方案。',
      reflection: '哪些事其实不必事事攥在手里，松开一点反而能运转得更顺畅？'
    }
  },
  {
    id: 5,
    roman: 'V',
    name: '教皇',
    en: 'The Hierophant',
    element: '土',
    elementEn: 'Earth',
    archetype: '传统与指引',
    symbol: 'keys',
    upright: {
      keywords: ['经验传承', '系统学习', '共识契约', '良师益友'],
      meaning: '遵循经过验证的方法、向资深前辈请教，或回归你内心认同的价值观，会比盲目另起炉灶更稳妥。',
      love: '关系走向更踏实的共识阶段，价值观契合与彼此尊重是长久的关键。',
      career: '适合深度学习专业体系、考证、寻找导师，或按行业成熟规范稳步推进。',
      decision: '不妨咨询一位你信任且有实战经验的人，他们的视角会帮你省去弯路。',
      reflection: '在当前课题上，有哪些成熟的经验或值得信赖的前辈可以借力？'
    },
    reversed: {
      keywords: ['打破陈规', '独立思考', '质疑旧制', '走自己的路'],
      meaning: '既有的“标准答案”已经不再贴合你的真实情况。教皇逆位鼓励你跳出条条框框，找到属于自己的节奏。',
      love: '不必按外界定义的模板去经营感情，适合你们两个人的相处方式才最重要。',
      career: '传统做法可能正在失效，是时候尝试更轻快、非传统的创新解法。',
      decision: '别因为“大家都这么选”而勉强自己，忠于自己的独立判断。',
      reflection: '你一直遵守的哪条“应该如此”，其实早就不再适合现在的你了？'
    }
  },
  {
    id: 6,
    roman: 'VI',
    name: '恋人',
    en: 'The Lovers',
    element: '风',
    elementEn: 'Air',
    archetype: '连接与抉择',
    symbol: 'hearts',
    upright: {
      keywords: ['真心共振', '双向奔赴', '价值抉择', '和谐合作'],
      meaning: '恋人既象征深刻的情感与默契连接，也象征一次忠于内心的关键选择——当你对齐自己的真心，合作与关系都会顺理成章。',
      love: '彼此吸引力强、沟通顺畅，是深化承诺或敞开心扉表达爱意的好时机。',
      career: '适合寻找理念一致的搭档或推进共赢合作，选对人比单打独斗更重要。',
      decision: '这不是一道纯算账的题，选那个与你核心价值观真正一致的选项。',
      reflection: '你眼前的选择，哪一个更符合你真正想成为的那个人？'
    },
    reversed: {
      keywords: ['摇摆失衡', '步调不一', '逃避表态', '内在拉扯'],
      meaning: '你可能在两个选项或两种期待之间犹豫不决，或是某段关系/合作中出现了付出与目标的不对等。',
      love: '沟通出现温差或期望落差，需要先摊开各自真正在意的事，而不是委屈迁就。',
      career: '合作方目标不完全一致，推进前务必把分工和利益预期对齐。',
      decision: '继续两头兼顾只会消耗精力，先明确取舍底线再做决定。',
      reflection: '如果必须放弃其中一个次要选项，什么才是你绝对不想妥协的？'
    }
  },
  {
    id: 7,
    roman: 'VII',
    name: '战车',
    en: 'The Chariot',
    element: '水',
    elementEn: 'Water',
    archetype: '冲破与胜利',
    symbol: 'chariot',
    upright: {
      keywords: ['坚定推进', '掌控方向', '突破阻力', '凯旋在望'],
      meaning: '目标已经明确，现在是收起犹豫、全速向前的时刻。只要稳住内在情绪的缰绳，外在阻力都会被你一一跨越。',
      love: '关系进入主动推进期，勇敢迈出下一步或一起奔赴共同目标会带来突破。',
      career: '冲刺阶段！集中火力攻克关键里程碑，你的执行力与韧性会带来亮眼成果。',
      decision: '看准方向就果断出击，行动力本身就会替你扫清一半顾虑。',
      reflection: '如果接下来一周只专注攻克一个目标，你会把全部火力放在哪里？'
    },
    reversed: {
      keywords: ['方向失焦', '用力过猛', '受阻停滞', '情绪内耗'],
      meaning: '你可能一直在加速却没确认方向盘是否对齐，或者因为急躁而陷入与外部节奏的硬碰硬。',
      love: '别把推进关系变成一场输赢较量，放慢步调听听对方的感受。',
      career: '项目推进遇到卡点，先停下来校准方向与优先级，避免无意义的盲目加班。',
      decision: '暂时不要在情绪上头时硬冲，先稳住心态再决定下一步。',
      reflection: '你现在是在朝真正想去的地方前进，还是只是在惯性地加速？'
    }
  },
  {
    id: 8,
    roman: 'VIII',
    name: '力量',
    en: 'Strength',
    element: '火',
    elementEn: 'Fire',
    archetype: '柔韧与勇气',
    symbol: 'lion',
    upright: {
      keywords: ['以柔克刚', '内在定力', '温柔自信', '持久耐力'],
      meaning: '真正的强大不是硬碰硬，而是用笃定、耐心和同理心驯服内心的焦虑与外界的难题。你比自己以为的更有韧性。',
      love: '用温柔而坚定的态度相处，接纳彼此的不完美，反而能让感情更有安全感。',
      career: '面对棘手问题或难搞对象，保持冷静与专业气场，耐心沟通比强硬施压更奏效。',
      decision: '相信自己有能力承受并驾驭后续挑战，稳步坚持你认定的方向。',
      reflection: '面对当下的压力，如何用“温和而坚定”的方式替代焦虑对抗？'
    },
    reversed: {
      keywords: ['信心不足', '情绪紧绷', '精力透支', '自我苛责'],
      meaning: '你可能因为连续消耗而感到力不从心，或者对自己要求太苛刻，稍微不完美就否定全部努力。',
      love: '安全感偏低时容易敏感或退缩，先安抚自己的情绪，再和对方沟通需求。',
      career: '别硬扛所有压力，适当休息或拆分任务，恢复节奏比硬撑更重要。',
      decision: '先别在疲惫或自我怀疑时下重大决定，给自己充完电再看会清晰很多。',
      reflection: '如果换作安慰最好的朋友，你会怎么温柔地看待现在努力的自己？'
    }
  },
  {
    id: 9,
    roman: 'IX',
    name: '隐士',
    en: 'The Hermit',
    element: '土',
    elementEn: 'Earth',
    archetype: '独处与明灯',
    symbol: 'lantern',
    upright: {
      keywords: ['向内探索', '清醒复盘', '独立思考', '沉淀蓄力'],
      meaning: '隐士提着灯照亮脚下一步，提醒你暂时从喧嚣中抽离，给自己留出独处和深度复盘的空间，真正的清晰来自内部。',
      love: '适合给彼此一点呼吸空间，理清自己真正需要的情感模式，而不是盲目迎合。',
      career: '潜心打磨核心能力、复盘得失的黄金时期，不必急于和别人比拼表面热闹。',
      decision: '关掉外界的催促和杂音，静下来写一页思路整理，答案会自己浮现。',
      reflection: '如果给自己安排一小时完全不被打扰的独处，你最想理清哪件事？'
    },
    reversed: {
      keywords: ['过度孤立', '钻牛角尖', '逃避连接', '闭门造车'],
      meaning: '适度独处是清醒，但过度封闭则会变成孤独和内耗。你可能把问题藏在心里太久了，需要透透气。',
      love: '别用冷处理或疏离来保护自己，主动递出一个善意信号会好得多。',
      career: '单打独斗容易陷入盲区，把阶段性想法拿出来和靠谱的人聊聊会瞬间打开思路。',
      decision: '已经想得够久了，走出书房、在现实中做一次小测试比继续空想更有用。',
      reflection: '你是在享受清醒的独处，还是在用回避来躲开某个需要面对的对话？'
    }
  },
  {
    id: 10,
    roman: 'X',
    name: '命运之轮',
    en: 'Wheel of Fortune',
    element: '火',
    elementEn: 'Fire',
    archetype: '转机与周期',
    symbol: 'wheel',
    upright: {
      keywords: ['关键转折', '顺势而为', '好运契机', '周期更迭'],
      meaning: '局面正在转动，新的周期和意料之外的契机正在靠近。顺应变化的风向、灵活接住机会，事情会迎来漂亮转机。',
      love: '关系迎来重要节点或惊喜际遇，保持开放心态，让缘分和变化自然发生。',
      career: '外部环境或项目节奏出现新窗口期，敏锐捕捉风向并快速调整身位非常有利。',
      decision: '抓住眼前正在打开的机会窗口，同时接受“变化本身就是常态”。',
      reflection: '最近生活里出现的小变化，有没有可能是把你推向更好位置的转机？'
    },
    reversed: {
      keywords: ['短暂卡顿', '抗拒变化', '旧循环重演', '等待时机'],
      meaning: '节奏暂时慢下来，或者你发现类似的问题又绕回来了——这正是在提醒你打破旧习惯，而不是被动等运气。',
      love: '留意是否陷入了重复的相处循环，换一种沟通回应方式才能打破僵局。',
      career: '外部进展暂时不受控，先把精力收回到自己能掌控的打磨与准备上。',
      decision: '风向尚未明朗，不必强行逆势操作，做好预案静待下一轮窗口。',
      reflection: '有没有一个反复出现的模式，其实只要你换一种反应就能彻底改写？'
    }
  },
  {
    id: 11,
    roman: 'XI',
    name: '正义',
    en: 'Justice',
    element: '风',
    elementEn: 'Air',
    archetype: '平衡与因果',
    symbol: 'scales',
    upright: {
      keywords: ['客观公正', '因果清晰', '权衡利弊', '诚实负责'],
      meaning: '一切都在走向透明与平衡。你过去的投入正在迎来客观回响，此刻最需要的是不带滤镜的理性判断与诚实担当。',
      love: '平等、坦诚与互相尊重是关系的核心，把话说清楚反而能让彼此更安心。',
      career: '合同、评估、分工与绩效将得到公正对待，坚持专业标准和透明记录对你最有利。',
      decision: '列出事实与长期后果，像公正的裁判一样做决定，结果经得起时间检验。',
      reflection: '如果拿掉情绪滤镜，只看客观事实，这件事最公平合理的做法是什么？'
    },
    reversed: {
      keywords: ['判断失衡', '回避责任', '标准不一', '信息偏差'],
      meaning: '你可能因为情绪偏向而忽略了另一面事实，或者在某件事上感到委屈失衡，却还没说出口。',
      love: '别在心里默默记账，觉得不公平的地方要温和而明确地表达出来。',
      career: '签约、承诺或权责划分要格外留意细节漏洞，避免日后扯皮。',
      decision: '先核实自己是否遗漏了关键信息，再判断这件事是否真的对等划算。',
      reflection: '在这件事上，你是对自己太宽容了，还是对自己太苛刻了？'
    }
  },
  {
    id: 12,
    roman: 'XII',
    name: '倒吊人',
    en: 'The Hanged Man',
    element: '水',
    elementEn: 'Water',
    archetype: '换位与沉淀',
    symbol: 'pendant',
    upright: {
      keywords: ['换个视角', '主动暂停', '以退为进', '豁然开朗'],
      meaning: '暂时的停顿不是停滞，而是为了让你换一个完全不同的角度看问题。放下硬推的执念，你会突然看见新的出口。',
      love: '试着站在对方的立场理解这段关系，慢下来反而能看清真正珍贵的东西。',
      career: '与其沿用旧思路死磕，不如主动暂停半步，换个切入点往往能四两拨千斤。',
      decision: '如果当下怎么算都别扭，说明还可以再等一等，或者跳出二选一寻找第三方案。',
      reflection: '如果把这件事完全反过来看，你会发现什么之前没注意到的好处？'
    },
    reversed: {
      keywords: ['无谓僵持', '犹豫拖延', '不愿放手', '准备重启'],
      meaning: '停滞期其实已经差不多到头了，继续原地消耗只会白白耗费心神——是时候结束观望、重新动起来了。',
      love: '别再为一段已经明显消耗你的僵局无限妥协，给自己设定清晰底线。',
      career: '拖延已久的调整该落地了，果断舍弃沉没成本才能轻装前行。',
      decision: '不要再把精力浪费在无法改变的过去上，做出取舍并立刻翻篇。',
      reflection: '有哪些早该松手的执念，正悄悄拖慢你进入下一阶段的速度？'
    }
  },
  {
    id: 13,
    roman: 'XIII',
    name: '死神',
    en: 'Death',
    element: '水',
    elementEn: 'Water',
    archetype: '蜕变与新生',
    symbol: 'eclipse',
    upright: {
      keywords: ['阶段结束', '深度蜕变', '断舍离', '焕然新生'],
      meaning: '死神代表自然且必要的句点：旧模式、旧身份或旧阶段正在落幕，只有给过去腾出空间，真正的新生才能走进来。',
      love: '关系要么彻底告别旧的相处死结进入新阶段，要么体面翻篇迎接更适合的人。',
      career: '非常适合转型、结束低效业务、重构工作方式，一次干脆的升级会带来脱胎换骨。',
      decision: '顺应更新换代的趋势，果断告别已经没有生命力的选项。',
      reflection: '为了迎接全新的阶段，你此刻最需要体面告别哪一个旧习惯或旧包袱？'
    },
    reversed: {
      keywords: ['抗拒改变', '留恋过去', '转型缓慢', '害怕翻篇'],
      meaning: '你心里其实知道某些东西已经过时，但因为舍不得熟悉感而迟迟不肯放手，结果让转型变得更累。',
      love: '抓住过去不放只会阻碍当下幸福，先接受变化已经发生。',
      career: '修修补补已经很难解决根本问题，小步但坚定地开始转型比原地硬撑更好。',
      decision: '别让“已经投入了很多”绑架你未来的时间，及时止损也是一种智慧。',
      reflection: '如果你今天终于允许自己翻篇，心里会不会反而松一口气？'
    }
  },
  {
    id: 14,
    roman: 'XIV',
    name: '节制',
    en: 'Temperance',
    element: '火',
    elementEn: 'Fire',
    archetype: '调和与疗愈',
    symbol: 'chalice',
    upright: {
      keywords: ['恰到好处', '融合平衡', '从容疗愈', '稳步磨合'],
      meaning: '节制带来柔和而持久的调和能量。不必走极端，把不同想法、节奏与需求耐心融合，事情会在从容中达到最佳状态。',
      love: '相处进入舒服、默契、互相包容的节奏，细水长流的陪伴最动人。',
      career: '跨界协作、资源整合与节奏管理都很顺畅，保持稳定输出会越走越稳。',
      decision: '寻找那个兼顾多方、可持续且不透支自己的“中庸最优解”。',
      reflection: '在最近的生活节奏里，哪两件事需要重新调配比例才能让你更舒服？'
    },
    reversed: {
      keywords: ['节奏失衡', '操之过急', '极端摇摆', '缺乏耐心'],
      meaning: '你可能在“拼命透支”和“彻底摆烂”之间来回横跳，或者对进展太着急而破坏了原本良好的平衡。',
      love: '沟通火候没拿捏好容易擦枪走火，先降降温再谈分歧。',
      career: '作息、精力或工作与生活的边界失衡，先回调到可持续的节奏。',
      decision: '避开过于极端的方案，给自己留出回旋余地。',
      reflection: '你最近在哪件事上用力过猛，反而让自己失去了原本的从容？'
    }
  },
  {
    id: 15,
    roman: 'XV',
    name: '恶魔',
    en: 'The Devil',
    element: '土',
    elementEn: 'Earth',
    archetype: '欲望与束缚',
    symbol: 'chain',
    upright: {
      keywords: ['强烈执念', '诱惑考验', '隐形束缚', '直面欲望'],
      meaning: '恶魔照见我们内心的渴望与依赖：你可能被某个习惯、焦虑或短期诱惑牵着走，但仔细看，锁链其实并没有真正锁死你。',
      love: '吸引力强烈但也伴随占有欲或依赖感，保持清醒的自我边界很重要。',
      career: '警惕高回报背后的隐形代价，或因过度追求外在认可而让自己陷入过劳。',
      decision: '看清自己是被“真正想要”驱动，还是被“害怕失去/虚荣焦虑”推着走。',
      reflection: '哪一根让你感到被绑住的“隐形锁链”，其实只要你愿意就能自己摘下来？'
    },
    reversed: {
      keywords: ['挣脱束缚', '清醒觉察', '拿回主导', '戒除内耗'],
      meaning: '非常积极的觉醒信号！你正在看穿之前困住你的执念或消耗性关系，重新拿回对自己生活的主导权。',
      love: '走出不健康的拉扯或过度依赖，开始以更独立清爽的状态面对感情。',
      career: '摆脱低效内卷或不再被不合理的要求绑架，工作状态明显松绑。',
      decision: '你已经看清了陷阱所在，大胆选那个能让你重获自由和底气的路。',
      reflection: '挣脱束缚后，你最想把省下来的心力重新投入到什么值得的事情里？'
    }
  },
  {
    id: 16,
    roman: 'XVI',
    name: '高塔',
    en: 'The Tower',
    element: '火',
    elementEn: 'Fire',
    archetype: '破局与真相',
    symbol: 'tower',
    upright: {
      keywords: ['突发变化', '打破幻象', '真相显露', '推倒重建'],
      meaning: '高塔虽然来得突然，但它击碎的往往是原本就根基不稳的假象。与其害怕震动，不如借这股力量彻底清理隐患、重建更牢固的新基石。',
      love: '隐藏已久的问题浮出水面，虽然一时刺痛，却能让你彻底看清关系的真实底色。',
      career: '突发变动打乱原计划，快速止损并顺势革新，反而能跳出长期僵局。',
      decision: '不要再维护一个摇摇欲坠的旧框架，坦然面对真相并果断重构。',
      reflection: '如果旧结构本来就让你很不舒服，这次变化是不是恰好给了你重建的契机？'
    },
    reversed: {
      keywords: ['缓冲冲击', '内部震荡', '延迟爆发', '主动微调'],
      meaning: '大震荡被缓冲了下来，但隐忧仍在提醒你：与其等外部倒逼，不如趁现在主动做一次小规模的自我革新。',
      love: '避免把小裂痕拖成大爆发，趁现在温和地把关键矛盾聊透。',
      career: '提前排查流程和风险点，主动调整就能化解大部分突发冲击。',
      decision: '正视那些你一直想绕开的隐患，早一点处理成本最低。',
      reflection: '有没有一件你明知迟早要调整的事，趁现在主动改会比被动应对轻松得多？'
    }
  },
  {
    id: 17,
    roman: 'XVII',
    name: '星星',
    en: 'The Star',
    element: '风',
    elementEn: 'Air',
    archetype: '希望与灵感',
    symbol: 'star',
    upright: {
      keywords: ['希望之光', '内心平静', '灵感涌现', '长远愿景'],
      meaning: '风雨之后的清澈星空。星星带来深层的疗愈、信心与清晰愿景——你正走在正确的方向上，保持真诚与笃定，好消息正在路上。',
      love: '关系清澈真诚、充满善意与治愈感，对未来的期待正在照进现实。',
      career: '创意灵感、品牌影响力与长期愿景非常亮眼，适合做让你真正有热忱的事。',
      decision: '顺着让你感到明亮、舒展、充满希望的方向去选，不用怀疑自己的眼光。',
      reflection: '此刻生活里哪一点微光，最值得你心怀感激并继续守护？'
    },
    reversed: {
      keywords: ['短暂迷茫', '信心动摇', '期待落差', '重拾初心'],
      meaning: '并不是希望消失了，而是你最近太累或太心急，暂时没抬头看星星。放低一点完美主义，慢慢找回最初的热情。',
      love: '别因为一次小失望就否定整段关系的可能，给自己和对方一点恢复时间。',
      career: '觉得方向模糊时，回到“我最初为什么想做这件事”往往能重新点亮动力。',
      decision: '先照顾好当下能掌控的小确幸，信心会在一点点正向反馈里回来。',
      reflection: '是什么让你最近对未来有点泄气？如果把期待调回脚下，第一步会是什么？'
    }
  },
  {
    id: 18,
    roman: 'XVIII',
    name: '月亮',
    en: 'The Moon',
    element: '水',
    elementEn: 'Water',
    archetype: '潜意识与迷雾',
    symbol: 'moon',
    upright: {
      keywords: ['迷雾未散', '情绪敏感', '潜意识信号', '谨慎前行'],
      meaning: '月光下影子会被拉长，很多不安其实来自信息不全时的自我放大。此刻不必急着下定论，保持敏锐，等晨光照清路径。',
      love: '情绪起伏与猜测较多，别把想象当成事实，温和求证比胡思乱想更安心。',
      career: '局势里还有未明朗的变量，重要承诺和细节务必落到白纸黑字再确认。',
      decision: '信息尚不充分，尽量不要在焦虑或深夜情绪波动时拍板。',
      reflection: '你现在担心的事情里，有多少是客观事实，又有多少是脑海自动脑补的影子？'
    },
    reversed: {
      keywords: ['迷雾渐散', '真相浮现', '走出不安', '思路清晰'],
      meaning: '困惑和误解正在慢慢消退！之前让你睡不安稳的疑问即将得到解答，你可以逐步放下不必要的防备。',
      love: '心结打开、误会澄清，关系重新回到坦诚轻松的轨道。',
      career: '隐藏的问题终于露头，看清对手或难点反而让你知道该怎么下手了。',
      decision: '情况正在明朗化，顺着刚刚看清的事实推进即可。',
      reflection: '当迷雾散去一点后，你发现哪件事其实并没有原本想象的那么可怕？'
    }
  },
  {
    id: 19,
    roman: 'XIX',
    name: '太阳',
    en: 'The Sun',
    element: '火',
    elementEn: 'Fire',
    archetype: '光明与喜悦',
    symbol: 'sun',
    upright: {
      keywords: ['明朗成功', '纯粹喜悦', '活力满满', '坦荡自信'],
      meaning: '大阿卡纳中最温暖明亮的祝福之一！阴霾散去，努力被看见，成果清晰可见。大方展现你的热情与真诚，好运正与你同频。',
      love: '关系阳光坦荡、甜蜜升温，单身者也容易凭借自信和好状态吸引优质缘分。',
      career: '项目推进顺利、表现亮眼，适合公开展示成果、拓展合作或收获应得的认可。',
      decision: '非常正向的“Yes”信号，放心按内心敞亮的想法大胆去做！',
      reflection: '今天最值得你大方庆祝或分享出去的好消息是什么？'
    },
    reversed: {
      keywords: ['好事多磨', '短暂阴云', '过度乐观', '低调积蓄'],
      meaning: '大方向依然是积极的，只是成果可能晚来半拍，或者你因为一个小插曲就忘了自己其实已经做得很好。',
      love: '小别扭无伤大雅，别把小事放大，主动给彼此一个台阶就能重回温暖。',
      career: '进展略慢于预期但底子扎实，检查一下细节别因大意漏掉临门一脚。',
      decision: '前景看好，但落地执行时多保留一份务实预算会更稳妥。',
      reflection: '即便还没到满分，你现在已经达成的进步里，有哪些值得先给自己鼓鼓掌？'
    }
  },
  {
    id: 20,
    roman: 'XX',
    name: '审判',
    en: 'Judgement',
    element: '火',
    elementEn: 'Fire',
    archetype: '觉醒与召唤',
    symbol: 'trumpet',
    upright: {
      keywords: ['重要觉醒', '阶段验收', '回应召唤', '全新跃迁'],
      meaning: '号角已经吹响，过去一段时间的积累正在迎来关键总结与跃迁。放下旧日遗憾，回应内心真正呼唤你的更高目标。',
      love: '关系迎来重要节点（复合、升华或彻底释怀），彼此都看清了真正想要的未来。',
      career: '迎来关键评估、晋升机会或职业方向觉醒，你之前的沉淀正在兑现价值。',
      decision: '听从内心那个清晰而笃定的召唤，勇敢迈向更高一级的人生舞台。',
      reflection: '如果把过去一年当成序章，你觉得此刻生命正在召唤你开启什么新篇章？'
    },
    reversed: {
      keywords: ['自我怀疑', '害怕评判', '错过信号', '尚未放过自己'],
      meaning: '你可能因为太在意别人的眼光，或一直抓着过去的失误自责，而迟迟不敢回应眼前的成长机会。',
      love: '别拿过去的伤痕去预判现在的人，先学会与旧经历和解。',
      career: '机会就在眼前，别因为觉得自己“还不够完美”而主动退缩。',
      decision: '停止反复懊悔已经做过的旧决定，把注意力拉回到现在能做出的最好选择。',
      reflection: '如果彻底原谅自己过去的某个不完美，你现在最敢去尝试什么？'
    }
  },
  {
    id: 21,
    roman: 'XXI',
    name: '世界',
    en: 'The World',
    element: '土',
    elementEn: 'Earth',
    archetype: '圆满与跨越',
    symbol: 'wreath',
    upright: {
      keywords: ['圆满达成', '阶段收官', '视野拓展', '自在完整'],
      meaning: '一个重要周期圆满画上句号！你把一路上的经验整合成了真正的底气，既值得好好庆祝收获，也准备好迈向更广阔的天地。',
      love: '关系完整、融洽且有归属感，或个人内心达到圆满自足的松弛状态。',
      career: '核心项目顺利收官、目标达成，具备向更大平台、跨界或更广阔市场拓展的条件。',
      decision: '这是一个完整且极具潜力的方向，放开眼界去做，结果会非常圆满。',
      reflection: '回顾这一路走来，你最想为自己的哪份坚持和成长画上一个圆满的肯定？'
    },
    reversed: {
      keywords: ['只差临门一脚', '收尾未完', '寻找闭环', '即将完成'],
      meaning: '你离圆满其实只差最后 10% 的收尾工作！不要在终点线前松劲，把最后那几个小细节补齐就能真正闭环。',
      love: '心里还留着一点没说透的小结，认真收尾才能轻装进入下一个甜蜜阶段。',
      career: '项目主体已完成，最后一步的交付、复盘或验收务必善始善终。',
      decision: '先把眼下这件事漂亮收尾，再开启新坑，节奏会顺得多。',
      reflection: '距离让这件事彻底圆满，还差哪最后一件只要完成就能安心的小事？'
    }
  }
];

// 每张牌的专属金色线稿 SVG 徽章（完全离线矢量渲染，精致耐看）
window.TAROT_SVGS = {
  sunburst: `<circle cx="60" cy="60" r="18" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <path d="M60 22v14M60 84v14M22 60h14M84 60h14M33 33l10 10M77 77l10 10M87 33L77 43M43 77L33 87" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="60" cy="60" r="5" fill="currentColor"/>`,
  infinity: `<path d="M30 58c0-10 10-16 18-10l24 20c8 6 18 0 18-10s-10-16-18-10L48 68c-8 6-18 0-18-10z" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <path d="M60 24v12M60 84v12M54 30h12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
  crescent: `<path d="M68 28a30 30 0 1 0 0 64 23 23 0 1 1 0-64z" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="72" cy="60" r="4" fill="currentColor"/>
    <path d="M72 44v6M72 70v6M56 60h6M82 60h6" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>`,
  venus: `<circle cx="60" cy="48" r="18" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <path d="M60 66v28M48 80h24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="60" cy="48" r="4" fill="currentColor"/>`,
  crown: `<path d="M26 74L34 40l14 16 12-22 12 22 14-16 8 34z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M26 82h68" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>`,
  keys: `<circle cx="48" cy="44" r="11" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <circle cx="72" cy="44" r="11" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <path d="M48 55v34m0-10h8m-8 6h6M72 55v34m0-10h-8m8 6h-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
  hearts: `<path d="M60 88S28 68 28 46c0-10 8-17 17-17 7 0 12 4 15 9 3-5 8-9 15-9 9 0 17 7 17 17 0 22-32 42-32 42z" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <path d="M60 20v6M42 22l3 5M78 22l-3 5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>`,
  chariot: `<polygon points="60,22 88,76 32,76" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <circle cx="38" cy="84" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="82" cy="84" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <circle cx="60" cy="56" r="6" fill="currentColor"/>`,
  lion: `<circle cx="60" cy="60" r="24" fill="none" stroke="currentColor" stroke-width="1.6"/>
    <polygon points="60,26 68,48 92,48 72,62 80,86 60,72 40,86 48,62 28,48 52,48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  lantern: `<polygon points="60,24 78,44 72,78 48,78 42,44" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M48 78h24M52 86h16M60 24v-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    <polygon points="60,44 66,58 60,68 54,58" fill="currentColor"/>`,
  wheel: `<circle cx="60" cy="60" r="30" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <circle cx="60" cy="60" r="14" fill="none" stroke="currentColor" stroke-width="1.4"/>
    <path d="M60 30v60M30 60h60M39 39l42 42M81 39L39 81" stroke="currentColor" stroke-width="1.3"/>`,
  scales: `<path d="M60 24v64M32 40h56M46 88h28" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M32 40l-10 22h20zM88 40L78 62h20z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>`,
  pendant: `<path d="M32 30h56M60 30v36" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    <polygon points="60,88 44,62 76,62" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <circle cx="60" cy="72" r="4" fill="currentColor"/>`,
  eclipse: `<circle cx="60" cy="60" r="24" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <circle cx="68" cy="60" r="18" fill="currentColor" opacity="0.22"/>
    <path d="M24 60h12M84 60h12M60 24v12M60 84v12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
  chalice: `<path d="M36 32h48c0 20-10 32-24 32S36 52 36 32z" fill="none" stroke="currentColor" stroke-width="1.7"/>
    <path d="M60 64v22M44 86h32" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
    <path d="M46 46c5 4 9-4 14 0s9-4 14 0" fill="none" stroke="currentColor" stroke-width="1.4"/>`,
  chain: `<rect x="34" y="42" width="24" height="36" rx="12" fill="none" stroke="currentColor" stroke-width="1.7" transform="rotate(-25 46 60)"/>
    <rect x="62" y="42" width="24" height="36" rx="12" fill="none" stroke="currentColor" stroke-width="1.7" transform="rotate(25 74 60)"/>`,
  tower: `<path d="M42 88V44h36v44M38 44h44M46 44l-4-12 10 6 8-12 8 12 10-6-4 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M78 24L62 42h12L58 60" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`,
  star: `<polygon points="60,20 67,48 96,48 72,64 81,92 60,75 39,92 48,64 24,48 53,48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="60" cy="58" r="5" fill="currentColor"/>`,
  moon: `<path d="M66 26a32 32 0 1 0 0 68 25 25 0 1 1 0-68z" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <path d="M28 84c10-6 20 6 30 0s20 6 32 0" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
  sun: `<circle cx="60" cy="60" r="16" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <circle cx="60" cy="60" r="7" fill="currentColor"/>
    <path d="M60 18v16M60 86v16M18 60h16M86 60h16M30 30l12 12M78 78l12 12M90 30L78 42M42 78L30 90" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>`,
  trumpet: `<path d="M60 22v44M44 66h32l10 18H34z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
    <path d="M40 34l8 6M80 34l-8 6M36 50h10M74 50h10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>`,
  wreath: `<ellipse cx="60" cy="60" rx="24" ry="34" fill="none" stroke="currentColor" stroke-width="1.8"/>
    <ellipse cx="60" cy="60" rx="16" ry="26" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 4"/>
    <polygon points="60,46 64,56 74,60 64,64 60,74 56,64 46,60 56,56" fill="currentColor"/>`
};
