export const zh = {
  // Navigation
  nav: {
    h1bData: "H1B数据",
    search: "搜索",
    topHealthcareSponsors: "顶级医疗H1B雇主",
    topHealthcareJobs: "顶级医疗H1B职位",
    greenCard: "绿卡",
    topGreenCardSponsors: "顶级医疗绿卡雇主",
    topGreenCardJobs: "顶级医疗绿卡职位",
    currentVisaBulletin: "当前签证排期",
    prevailingWages: "现行工资",
    forum: "论坛",
    more: "更多",
    resources: "资源",
    faq: "常见问题",
    contactUs: "联系我们",
    account: "账户",
    signOut: "退出登录",
    signIn: "登录"
  },
  
  // Forum
  forum: {
    title: "H1B医疗论坛",
    subtitle: "与同行医疗专业人士交流H1B申请经验。分享经历，提出问题，获得社区支持。",
    totalPosts: "总帖子数",
    activeMembers: "活跃成员",
    totalViews: "总浏览量",
    searchAndFilter: "搜索和筛选帖子",
    createNewPost: "发布新帖",
    loginToPost: "登录发帖",
    createFirstPost: "发布第一帖",
    searchPlaceholder: "搜索帖子...",
    filterByCategory: "按分类筛选",
    allCategories: "所有分类",
    noPostsYet: "暂无帖子",
    tryAdjusting: "尝试调整搜索或筛选条件",
    beFirstToPost: "成为社区第一个发帖的人！",
    viewDiscussion: "查看讨论",
    replies: "回复",
    views: "浏览",
    author: "作者",
    
    // Create post dialog
    createPost: {
      title: "发布新帖",
      subtitle: "与社区分享您的想法、问题或经验",
      titleLabel: "标题 *",
      titlePlaceholder: "输入帖子标题...",
      category: "分类",
      contentLabel: "内容 *",
      contentPlaceholder: "输入帖子内容...",
      cancel: "取消",
      publish: "发布帖子",
      publishing: "发布中..."
    },
    
    // Categories
    categories: {
      general: "一般讨论",
      h1bProcess: "H1B流程",
      jobSearch: "求职",
      visaIssues: "签证问题",
      careerAdvice: "职业建议",
      immigrationLaw: "移民法",
      successStories: "成功案例"
    },
    
    // Toast messages
    toast: {
      postCreated: "帖子发布成功！",
      postCreatedDesc: "您的帖子已添加到论坛。",
      errorCreating: "发布帖子失败",
      errorCreatingDesc: "请稍后重试。",
      pleaseLogin: "请先登录",
      pleaseLoginDesc: "您需要登录才能发布帖子",
      fillRequired: "请填写必填字段",
      fillRequiredDesc: "标题和内容为必填项"
    }
  },
  
  // Auth
  auth: {
    welcome: "欢迎",
    signInSubtitle: "登录您的账户以继续",
    signUpSubtitle: "创建新账户开始使用",
    email: "邮箱",
    emailPlaceholder: "请输入邮箱",
    password: "密码",
    passwordPlaceholder: "请输入密码",
    confirmPassword: "确认密码",
    confirmPasswordPlaceholder: "请确认密码",
    username: "用户名",
    usernamePlaceholder: "选择用户名",
    signIn: "登录",
    signUp: "注册",
    signingIn: "登录中...",
    signingUp: "注册中...",
    dontHaveAccount: "还没有账户？",
    alreadyHaveAccount: "已有账户？",
    
    // Toast messages
    toast: {
      welcomeBack: "欢迎回来！",
      signedInSuccess: "您已成功登录。",
      welcomeToForum: "欢迎来到H1B医疗论坛！",
      accountCreated: "您的账户已成功创建。",
      signInError: "登录失败",
      signUpError: "注册失败",
      tryAgain: "请使用有效凭据重试。",
      passwordsNotMatch: "密码不匹配",
      checkPasswords: "请确保两个密码字段匹配。",
      fillAllFields: "请填写所有字段",
      allFieldsRequired: "创建账户需要填写所有字段。"
    }
  },

  // Search and Filters
  search: {
    title: "美国医疗H1B搜索",
    subtitle: "探索医疗行业的H1B案例数据和雇主信息",
    searchPlaceholder: "搜索雇主名称或职位类别...",
    searchH1BData: "搜索H1B数据",
    advancedSearch: "高级搜索",
    newSearch: "新搜索",
    filter: "筛选",
    searchResults: "搜索结果",
    recordsFound: "条记录",
    searching: "搜索中...",
    loading: "加载H1B数据...",
    failedToLoad: "加载数据失败",
    retry: "重试",

    // Unified search box
    searchLabel: "搜索H1B案例",
    keywordPlaceholder: "例如：Mayo Clinic、物理治疗师、Houston",
    searchButton: "搜索",
    searchIn: "搜索范围",
    scopes: {
      all: "全部字段",
      employer: "雇主",
      jobTitle: "职位",
      location: "地点"
    },
    scopeHelp: {
      all: "同时搜索雇主名称、职位名称、职业类别和工作城市。留空可浏览全部案例。",
      employer: "只搜索雇主名称。",
      jobTitle: "只搜索职位名称和职业类别。",
      location: "只搜索工作城市和州代码（例如 Houston 或 TX）。"
    },
    advancedHint: "使用高级搜索可按季度、年份、州、雇主类型或薪资进一步筛选。",
    activeFilterCount: "已选 {count} 个筛选条件",
    resultsCount: "共找到 {count} 条记录",
    noResultsTitle: "没有找到结果",
    noResultsHint: "请尝试其他关键词，或移除部分筛选条件。",

    // Filter labels
    filters: {
      title: "高级搜索筛选",
      jobTitle: "职位名称",
      jobTitlePlaceholder: "输入职位名称",
      workState: "工作州",
      selectState: "选择州",
      allStates: "所有州",
      year: "年份",
      selectYear: "选择年份",
      allYears: "所有年份",
      quarter: "季度",
      selectQuarter: "选择季度",
      allQuarters: "所有季度",
      location: "位置（城市/州）",
      locationPlaceholder: "输入城市或州",
      minSalary: "最低薪资（$）",
      maxSalary: "最高薪资（$）",
      applyFilters: "应用筛选",
      resetAll: "重置全部",
      refineTitle: "进一步筛选结果",
      refineDescription: "以下筛选条件会与上方的关键词一起生效。可任意组合，选好后点击应用。",
      multiHint: "可多选",
      employerType: "雇主类型",
      anyState: "不限州",
      anyEmployerType: "不限雇主类型",
      selectedCount: "已选 {count} 项",
      clearSelection: "清除选择",
      done: "完成",
      salaryRange: "薪资范围",
      salaryError: "最低薪资不能高于最高薪资。",
      employerTypes: {
        "Hospital/Medical Center": "医院/医疗中心",
        "University/Academic": "大学/学术机构",
        "Health System": "医疗系统",
        "Clinic": "诊所",
        "For-Profit": "营利性公司",
        "Non-Profit": "非营利机构",
        "Government": "政府机构",
        "Government/VA": "政府/退伍军人事务部",
        "Staffing/Consulting": "人力派遣/咨询",
        "Other": "其他"
      }
    },

    // Sort controls
    sort: {
      sortBy: "排序方式：",
      salary: "薪资",
      employerName: "雇主名称",
      year: "年份",
      createdDate: "创建日期",
      ascending: "升序",
      descending: "降序",
      order: "排序顺序"
    },

    // Active filter chips
    chips: {
      heading: "当前筛选条件",
      clearAll: "清除全部",
      remove: "移除筛选条件：{label}",
      keyword: "关键词",
      minSalary: "最低薪资",
      maxSalary: "最高薪资"
    },

    // Pagination
    pagination: {
      navLabel: "结果分页",
      showing: "显示第 {start}–{end} 条，共 {total} 条",
      perPage: "每页条数",
      previous: "上一页",
      next: "下一页",
      goToPage: "前往第 {page} 页"
    },

    // Stats
    stats: {
      healthcareEmployers: "医疗雇主",
      h1bCases: "H1B案例",
      statesCovered: "覆盖州数",
      occupations: "职业类别",
      popularHealthcareEmployers: "热门医疗雇主"
    }
  },

  // Email Subscription
  email: {
    title: "H1B和移民更新通讯",
    subtitle: "订阅并获取H1B、绿卡、USCIS和最新数据更新到您的邮箱。",
    placeholder: "输入您的邮箱地址",
    subscribe: "订阅",
    thankYou: "谢谢您！",
    successMessage: "您已成功订阅我们的H1B和移民更新通讯。",
    privacy: "我们尊重您的隐私。随时可以取消订阅。"
  },

  // Rankings
  rankings: {
    topSponsors: "2025年医疗H1B顶级雇主",
    topJobTitles: "2025年医疗H1B顶级职位",
    topCities: "2025年医疗H1B顶级城市"
  },

  // Prevailing Wages
  prevailingWages: {
    title: "医疗H1B现行工资",
    subtitle: "查找美国医疗职位的官方现行工资标准。H1B签证申请和薪资谈判的必备信息。",
    officialTool: {
      title: "官方DOL工资搜索工具",
      subtitle: "访问劳工部官方现行工资数据库",
      description: "使用官方外国劳工申请门户(FLAG)按职位名称、地点和经验水平搜索现行工资。",
      buttonText: "访问DOL工资搜索工具",
      note: "在新标签页中打开 - 美国劳工部官方网站"
    },
    wageLevels: {
      title: "工资等级说明",
      level1: {
        level: "一级",
        description: "入门级",
        range: "第10-25百分位"
      },
      level2: {
        level: "二级", 
        description: "合格级",
        range: "第25-50百分位"
      },
      level3: {
        level: "三级",
        description: "有经验级",
        range: "第50-75百分位"
      },
      level4: {
        level: "四级",
        description: "完全胜任级",
        range: "第75-90百分位"
      }
    },
    quickFacts: {
      title: "快速了解",
      facts: [
        "现行工资由劳工部(DOL)确定",
        "工资因地理区域、职业和技能水平而异",
        "H1B申请必须达到或超过现行工资",
        "医疗职业通常具有较高的现行工资"
      ]
    },
    searchTips: {
      title: "医疗专业人士搜索技巧",
      showTips: "显示技巧",
      hideTips: "隐藏技巧",
      commonCodes: "常见医疗SOC代码：",
      codes: {
        nurses: "注册护士",
        dentists: "牙医",
        veterinarians: "兽医",
        respiratoryTherapists: "呼吸治疗师",
        occupationalTherapists: "职业治疗师"
      },
      strategy: "搜索策略：",
      tips: [
        "使用聘用函中的具体职位名称",
        "选择正确的地理区域(MSA/县)",
        "根据经验选择合适的工资等级",
        "验证调查来源和日期",
        "考虑OES和其他工资来源"
      ]
    },
    footerNote: {
      important: "重要提示：",
      text: "现行工资确定对H1B申请具有法律约束力。请始终从官方DOL来源验证最新数据。此工具提供快速访问官方政府数据，但不构成法律建议。"
    }
  },
  greenCard: {
    title: "绿卡赞助商搜索",
    searchPlaceholder: "搜索绿卡赞助商、公司或职位...",
    filters: "过滤器",
    advancedFilters: "高级过滤器",
    noResults: "没有找到相关结果",
    results: "搜索结果",
    company: "公司",
    position: "职位",
    location: "地点",
    priority: "优先级日期",
    category: "申请类别"
  },
  contact: {
    title: "联系我们",
    subtitle: "欢迎通过邮件、表单或小红书联系我。我会尽快回复。",
    metaDesc: "联系鹏霄万里，咨询H-1B、绿卡及医疗移民相关问题。",
    email: {
      title: "邮箱",
      copy: "复制",
      copied: "已复制！",
      send: "发送邮件",
    },
    xiaohongshu: {
      title: "小红书",
      accountName: "鹏霄万里 康复留学",
      copyName: "复制账号名",
      searchNote: "在小红书搜索以上账号名即可找到我",
      qrPlaceholder: "可在此放置小红书二维码",
    },
    responseTime: {
      title: "回复时间",
      content: "通常 24–48 小时内回复（工作日优先）",
    },
    form: {
      heading: "发送咨询",
      name: "姓名",
      namePlaceholder: "你的姓名",
      email: "邮箱",
      emailPlaceholder: "你的邮箱地址",
      topic: "咨询主题",
      topicPlaceholder: "选择一个主题",
      topics: {
        h1b: "H-1B",
        greenCard: "绿卡排期/移民路径",
        dpt: "DPT/康复留学申请",
        other: "其他",
      },
      message: "你想咨询的问题",
      messagePlaceholder: "描述你的问题...",
      consent: "我理解本页面内容不构成法律建议，提交信息仅用于联系沟通。",
      submit: "提交",
      submitting: "提交中...",
      success: "已收到！我会尽快通过邮件回复你。",
      errorRequired: "此字段为必填",
      errorEmail: "请输入有效的邮箱",
    },
    disclaimer: "免责声明：本页面信息仅用于一般沟通与信息分享，不构成法律建议。请在做重要决定前咨询合格移民律师。我们将尽力保护你的隐私信息，仅用于联系目的。",
  },
  common: {
    loading: "加载中...",
    error: "加载出错",
    search: "搜索",
    clear: "清除"
  }
};