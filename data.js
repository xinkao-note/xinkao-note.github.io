/* 心考笔记 · 心理线门户内容数据
 * 维护方式：新增文章只改 picksByColumn 对应合集的 items；栏目名称/篇数/封面改 columns。
 * 栏目名称、篇数与文章链接以公众号「心考笔记」（xkbiji）后台为准。
 * 口吻口径：不承诺结果、不写具体考试通过表述，题目一律称「模拟题」。
 */
window.XINKAO_DATA = {
  forms: {
    consult: {
      name: "心理咨询预约表",
      url: "https://fmfbvi4z.jsjform.com/f/OOlkMp",
      weixinOnly: false
    },
    whitelist: {
      name: "心考刷题小程序｜激活码申请",
      url: "https://fmfbvi4z.jsjform.com/f/r9LNh2",
      weixinOnly: true
    }
  },

  columns: [
    {
      no: "01",
      albumUrl: "https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzcwNjUxOTkyMA==&action=getalbum&album_id=4789638448595025921#wechat_redirect",
      title: "人物心理分析",
      count: 8,
      desc: "一个心理学理论 × 一个文学人物，读懂角色，也顺手读懂自己。文学形象分析，非临床诊断。",
      cover: "../assets/cat-renwu.png",
      coverAlt: "人物心理分析合集封面"
    },
    {
      no: "02",
      albumUrl: "https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzcwNjUxOTkyMA==&action=getalbum&album_id=4796123876676288512#wechat_redirect",
      title: "心理理论科普",
      count: 12,
      desc: "从真实热点与常见概念出发，讲清一个理论的来龙去脉和它的边界。",
      cover: "../assets/cat-science.png",
      coverAlt: "心理理论科普合集封面"
    },
    {
      no: "03",
      albumUrl: "https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzcwNjUxOTkyMA==&action=getalbum&album_id=4808354211438739458#wechat_redirect",
      title: "人物速写",
      count: 14,
      desc: "不写完整传记，只切一刀。一顿饭、一条推文、一次失态，十分钟读完一个人的人格底色。",
      cover: "../assets/cat-sketch.png",
      coverAlt: "人物速写合集封面"
    },
    {
      no: "04",
      albumUrl: "https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzcwNjUxOTkyMA==&action=getalbum&album_id=4789637643087331330#wechat_redirect",
      title: "考证干货",
      count: 9,
      desc: "考纲拆解、章节重点、模拟题精讲与避坑指南，把零散知识点理成一条线。",
      cover: "../assets/cat-kaozheng.png",
      coverAlt: "考证干货合集封面"
    },
    {
      no: "05",
      albumUrl: "https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzcwNjUxOTkyMA==&action=getalbum&album_id=4792104072617345028#wechat_redirect",
      title: "每日一题",
      count: 35,
      desc: "短、高频、追更型考点题，答案次日公布，适合每天花几分钟保持手感。",
      cover: "../assets/cat-daily.png",
      coverAlt: "每日一题合集封面"
    },
    {
      no: "06",
      albumUrl: "https://mp.weixin.qq.com/mp/appmsgalbum?__biz=MzcwNjUxOTkyMA==&action=getalbum&album_id=4789639119264235525#wechat_redirect",
      title: "咨询师成长",
      count: 2,
      desc: "真实备考过程、踩坑记录与行业见闻，不吹不装，写给同样在路上的你。",
      cover: "../assets/cat-growth.png",
      coverAlt: "咨询师成长合集封面"
    }
  ],

  picksByColumn: [
    {
      title: "人物心理分析",
      items: [
        {
          title: "围城·方鸿渐：一个理论 × 一个人物",
          cover: "../assets/picks/p01.png",
          summary: "用心理学理论读《围城》里的方鸿渐，文学形象分析，非临床诊断。",
          url: "https://mp.weixin.qq.com/s/ezgKHXGmmZaQZiHHCTjqZg"
        },
        {
          title: "直子到底在怕什么？重读《挪威的森林》",
          cover: "../assets/picks/p02.png",
          summary: "重读《挪威的森林》，从人物行为看她回避的是什么。",
          url: "https://mp.weixin.qq.com/s/Ij4aUeuAPtY-7xsyGih60Q"
        },
        {
          title: "福贵不是麻木，《活着》里藏着一场最朴素的心理急救",
          cover: "../assets/picks/p03.png",
          summary: "用心理急救的视角读福贵的三次危机，也诚实说明它的局限。",
          url: "https://mp.weixin.qq.com/s/RjwWuKt-jU1EstbV_vZXPg"
        }
      ]
    },
    {
      title: "心理理论科普",
      items: [
        {
          title: "刷题刷到苏格拉底式提问，把这个高频考点重扒了一遍",
          cover: "../assets/picks/p04.png",
          summary: "从刷题时遇到的概念出发，把这个高频考点的来龙去脉重扒一遍。",
          url: "https://mp.weixin.qq.com/s/LLIi9dgY6S0BnXpAWcRxrw"
        },
        {
          title: "对着空椅子发泄遗憾，就能疗愈？",
          cover: "../assets/picks/p05.png",
          summary: "从常见概念切入，讲清空椅子技术的适用范围与边界。",
          url: "https://mp.weixin.qq.com/s/bjvlWrJSdtHM7Hwl75JaZw"
        },
        {
          title: "背完就忘，不是你记性差——把艾宾浩斯遗忘曲线拆开看",
          cover: "../assets/picks/p06.png",
          summary: "把曲线、测量方法与复习节奏拆开讲，回应对遗忘的常见误解。",
          url: "https://mp.weixin.qq.com/s/agW-sv8oRzLLVf6Jgo_ZQg"
        },
        {
          title: "越想越糟，其实是四个坑：心理过滤、否定正面、消极预测、灾难化",
          cover: "../assets/picks/p07.png",
          summary: "把容易混在一起的四种认知偏差逐个拆开，讲清它们的区别。",
          url: "https://mp.weixin.qq.com/s/SkfdBEEUYPI7zmSPVY2OKQ"
        }
      ]
    },
    {
      title: "人物速写",
      items: [
        {
          title: "巴菲特走了，那个花 456 万和他吃饭的人，后来怎样了",
          cover: "../assets/picks/p08.png",
          summary: "从一个具体片段切进去，看一个人的人格底色。",
          url: "https://mp.weixin.qq.com/s/0avYW1V7jXaa4dASRy1tXQ"
        },
        {
          title: "黄仁勋的年薪降到 1 美元：那一刀，是他自己砍的",
          cover: "../assets/picks/p09.png",
          summary: "从年薪降到 1 美元这件事，看一次主动取舍背后的动机。",
          url: "https://mp.weixin.qq.com/s/lwvBkIHGfvRW-IG5ZghSJA"
        },
        {
          title: "潘张欣被公告提醒，为什么潘石屹没在名单上",
          cover: "../assets/picks/p10.png",
          summary: "从一则公告切入，看人物关系与责任边界。",
          url: "https://mp.weixin.qq.com/s/ff8m-_Zn7_TNXr9KcBsWRQ"
        }
      ]
    },
    {
      title: "考证干货",
      items: [
        {
          title: "认知行为咨询方法考点梳理（全章）",
          cover: "../assets/picks/p11.png",
          summary: "按章节把认知行为咨询的核心考点理成一条线，适合系统复盘。",
          url: "https://mp.weixin.qq.com/s/IxptcpMuPhkWehaAz6BGOQ"
        },
        {
          title: "8 道题答案对不上，我却庆幸自己没背答案",
          cover: "../assets/picks/p12.png",
          summary: "一次对答案时的意外发现，聊背答案和真理解之间的差别。",
          url: "https://mp.weixin.qq.com/s/IaMIwGeN1vmmnJpf5CMVYg"
        },
        {
          title: "47人听了一场CBT公益课：吵架的两个人，脑子里各自在转什么",
          cover: "../assets/picks/p13.png",
          summary: "从一次公益课里的真实提问出发，拆解冲突中的认知与情绪。",
          url: "https://mp.weixin.qq.com/s/U4jaGz9aojxxKen91SF-iQ"
        },
        {
          title: "中国心理学会2027年度心理咨询师水平评价考试安排",
          cover: "../assets/picks/p14.png",
          summary: "把新考期的安排与报考节奏整理成一份速览，方便对照时间。",
          url: "https://mp.weixin.qq.com/s/QH-YA_J2IFqVq94hRtR05g"
        }
      ]
    },
    {
      title: "每日一题",
      items: [
        {
          title: "每日一题 第33期｜动力系统里最基础的成分",
          cover: "../assets/picks/p15.png",
          summary: "一道短题带你看清动力系统里最基础的那个成分，附解析。",
          url: "https://mp.weixin.qq.com/s/5RszNfp3pj4yAf18vQDDLg"
        },
        {
          title: "每日一题 第26期｜人本主义的时间导向，两道像题答案怎么不一样",
          cover: "../assets/picks/p16.png",
          summary: "两道看着很像的题，差别藏在时间导向上，逐项拆给你看。",
          url: "https://mp.weixin.qq.com/s/VgdYEKQI-VD5O8RvZZlrTA"
        },
        {
          title: "每日一题 第22期｜亚隆说的核心疗效因子，四个选项你分得清吗",
          cover: "../assets/picks/p17.png",
          summary: "从一道四选一小题入手，把几个容易混淆的疗效因子分开。",
          url: "https://mp.weixin.qq.com/s/9uvXiqxEYu3KoN8NYQS1ag"
        },
        {
          title: "每日一题 第19期｜不是一刀切：多重关系先量这把尺",
          cover: "../assets/picks/p18.png",
          summary: "多重关系不是简单的是非题，先看清判断的尺度。",
          url: "https://mp.weixin.qq.com/s/CSj5gCoLZuU5ZsuKnpC5qQ"
        }
      ]
    },
    {
      title: "咨询师成长",
      items: [
        {
          title: "心考笔记 · 导航页",
          cover: "../assets/picks/p19.png",
          summary: "两条关键词、六个栏目与刷题工具入口，一页看清这个号怎么用。",
          url: "https://mp.weixin.qq.com/s/Ai-ITIe-3LrR_OiEKE6AAg"
        },
        {
          title: "关于我",
          cover: "../assets/picks/p20.png",
          summary: "从团队管理转向心理学：系统学习、行业身份，以及常说的边界。",
          url: "https://mp.weixin.qq.com/s/JH6hknBQh5_NNe2FCfsvdA"
        }
      ]
    }
  ]
};
