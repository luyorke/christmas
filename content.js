/**
 * 《今夜，给妹宝的六场雪》唯一外部配置文件
 *
 * 修改本文件无需重新打包；刷新页面即可生效。
 * 注意：如果你改的是 dist/content.js，重新运行 npm.cmd run build 会覆盖它；
 * 长期保存请同步修改 public/content.js。
 */
window.GIFT_CONTENT = {
  recipient: '妹宝',

  // 贯穿六件作品与入口地图的专属题记
  motto: '悦动于心，霞落于眼',

  // 统一落款（可改为她平时叫你的称呼；如需手写图片可填相对路径如 './signature.png'）
  signature: {
    text: '我',
    image: '',
  },

  // 背景音乐配置：
  // 1) 已接入根目录 audio.mp3 -> ./bgm.mp3（28.34 秒副歌片段）。
  //    默认从 5.2 秒（主副歌起唱处）播至 28.2 秒并平滑循环；
  //    如果想从第 0 秒完整播放，把 start 改为 0 即可。
  // 2) 若改用原版完整歌曲，只需替换同目录 bgm.mp3 并修改 start / end。
  // 3) 若文件缺失或加载失败，会自动静默回退到内置零版权原创五声音阶琴音。
  // 4) 若只想听原创合成音，把 source 改为 'synth'。
  music: {
    source: 'file',
    url: './bgm.mp3',
    start: 5.2,     // 副歌起唱处（改为 0 可从头播完整 28.3 秒）
    end: 28.2,      // 填 null 则播到结尾
    fadeSec: 1.2,   // 片段边界等功率淡入淡出秒数
    volume: 0.42,   // 0 ~ 1
    loop: true,
  },

  map: {
    title: '今夜，给妹宝的六场雪',
    subtitle: '今年想送你一棵圣诞树。\n做到后来，有点挑不出来了。',
    allLitNote: '六扇窗都亮着。',
  },

  // 原创 6 音五声音阶主题动机（Hz，D 大调五声音阶）
  motif: {
    notes: [587.33, 739.99, 659.25, 880.0, 739.99, 587.33],
    durations: [0.55, 0.48, 0.55, 0.78, 0.52, 1.15],
  },

  scenes: {
    // ⑤《冬夜校样》—— 如想放你手写的「妹宝，我想你了」照片，填 handwritingImage: './handwriting.jpg'
    a: {
      title: '冬夜校样',
      edition: '送审一册',
      reviewerPrefix: '审稿人　',
      marginNote: '有些地方写得不好，\n你先别笑。',
      originalBefore: '今夜有雪，宜',
      deletedChar: '早',
      originalAfter: '归。',
      editNote1: '「早」字删去。',
      editNote2: '其实还想跟你多走一会儿。',
      backDrafts: [
        '冬日安好，顺颂时祺。',
        '写完觉得太客气了。',
        '想写几句像样的，删了三遍。',
      ],
      backFinal: '妹宝，我想你了。',
      handwritingImage: '',
      colophon: '初版。印数一册。\n已赠。',
      bookmarkTitle: '夹页',
      bookmarkBody:
        '本来想找一本够体面的书送你。\n翻来翻去，最想递到你手里的，还是这一页没怎么写顺、却反复改过的草稿。\n\n圣诞快乐，妹宝。',
      bookmarkPhoto: '',
      ending: '妹宝，划掉的那句，算数。',
    },

    // ②《恰好站在这里》—— 三个反刻字模，可替换成属于你们的三个动作
    b: {
      title: '恰好站在这里',
      plaqueSubtitle: '反刻木活字、铜、棉纸',
      introNote: '麻烦你，\n替我印。',
      blocks: [
        { char: '等', caption: '等你把话说完。' },
        { char: '记', caption: '记得你随口提过的小事。' },
        { char: '来', caption: '你说一声，我就来。' },
      ],
      subEnding: '站在别人那边，看不出来。\n站在你这边，正好。',
      ending: '原来站在你这儿，能看见整棵树。',
    },

    // ①《打烊以后》—— 书名与摘录可随时换成你们的真实经历，每本也支持 photo: './photos/1.jpg'
    c: {
      title: '打烊以后',
      signOpen: '今日营业至九点。',
      signNote: '妹宝来了另算。',
      signClosed: '打烊了。\n现在陪你。',
      books: [
        {
          title: '先别急着走',
          tone: 'oxblood',
          featured: true,
          excerpt: '门外下雪的时候，最适合假装没看见墙上的钟。',
          note: '外头冷，茶还热着。',
        },
        {
          title: '你别停',
          tone: 'pine',
          featured: true,
          excerpt: '你讲起喜欢的东西，有时会突然停下来，问我听懂没有。\n\n有几次确实没听懂。不过你别停。',
          note: '我听着呢。',
        },
        {
          title: '留给你的那盏灯',
          tone: 'indigo',
          featured: true,
          excerpt: '别人问起怎么还没拉卷帘门，我说再等一位，她挑书向来慢。',
          note: '慢慢看，不催你。',
        },
        {
          title: '冬夜备忘',
          tone: 'walnut',
          excerpt: '围巾搭在椅背上。热水壶再续一次。',
        },
        {
          title: '两件不冲突的事',
          tone: 'teal',
          excerpt: '就算偶尔拌两句嘴，该站在你这边的时候，我还是站在你这边。\n\n这两件事又不冲突。',
        },
        {
          title: '窗边空位',
          tone: 'pine',
          excerpt: '靠暖气的那张椅子，一直没往里推。',
        },
        {
          title: '下一次',
          tone: 'oxblood',
          excerpt: '等这一页翻完，还有好多顿饭、好多场雪，排在后面。',
        },
        {
          title: '闲书一册',
          tone: 'walnut',
          excerpt: '里头夹了一张空白书签，留给你写下一个想去的冬夜。',
        },
        {
          title: '九点零五分',
          tone: 'indigo',
          excerpt: '街上行人少了，屋里的光反而更清楚。',
        },
        {
          title: '小雪记事',
          tone: 'teal',
          excerpt: '这一年最让人心安的，是有个人随时可以分享一点小事。',
        },
      ],
      letterTitle: '留在柜台下的一页',
      letterBody:
        '妹宝：\n\n外面的灯一盏一盏熄了，这一间专门替你留着。\n平时总觉得时间过得太快，好多话来不及慢慢讲，今天把整晚都空出来，你想看哪一本都行，不想看书，坐着发呆也行。\n\n圣诞快乐。',
      ending: '九点了，妹宝。再读一章给我听。',
    },

    // ④《绕一程》—— bridgeName 可改为你们舍不得说再见的真实地名
    d: {
      title: '绕一程',
      bridgeName: '缓归桥',
      boatmanAsk: '前头就到了。\n还是再绕一程？',
      longChoice: '再绕一程',
      shortChoice: '穿桥回去',
      longReveal1: '姑娘，多收了一份，退给你。',
      longReveal2: '方才那位也悄悄给过了。\n也是叫我划慢些。',
      shortReveal1: '姑娘，多付的绕路钱退给你。',
      shortReveal2: '那位还嘱咐过，若你累了，\n就早些送你回去。',
      ending: '我认得路。刚才是故意划得慢。',
      shortEnding: '我也想再绕一程。不过，听你的。',
    },

    // ③《加演一场雪》—— insideJoke 可填一句只有你们懂的暗号/小梗（留空则不显示）
    f: {
      title: '加演一场雪',
      whisper1: '「人都走了？」',
      whisper2: '「还有一位。」',
      whisper3: '「她刚才看雪，看了好久。」',
      insideJoke: '',
      signAfter: '今夜加演\n妹宝一人',
      ending: '星星挂歪了。怪我，光顾着看你了。',
    },

    // 终章《第七场雪》—— 六扇窗全亮后在地图隐藏解锁，也可直接访问 ./g.html
    g: {
      title: '第七场雪',
      introHint: '拖动环顾雪夜 · 轻触树冠或夜空',
      cardTitle: '六扇窗外',
      cardBody:
        '妹宝：\n\n前面的六扇窗，我把想送你的冬天拆成了六种样子。\n最后这一棵，什么也不借了——就站在真的雪、真的风和极光底下，一盏一盏点亮给你看。\n\n圣诞快乐。',
      modes: ['极光夜', '落霞雪', '月白夜'],
      ending: '妹宝，第七场雪，想和你一起看。',
    },

    // ⑥《我跟着你弹》
    h: {
      title: '我跟着你弹',
      introHint: '轻拨一下红弦',
      echoHint: '再拨两三声，我跟着你弹',
      stillLearning: '等一下，我再试一遍',
      learnedLine: '听清了。把两枚玉扣合在一起吧。',
      claspHint: '轻点或拖近玉扣',
      ending: '妹宝，你刚才弹的那句，我会了。',
    },
  },
};
