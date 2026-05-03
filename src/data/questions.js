export const questions = [
  {
    id: "problem",
    title: "What is the deepest problem in the church?",
    prompt:
      "A reform-minded Christian sees corruption, confusion, anxiety, and conflict. What is the deepest problem?",
    answers: [
      {
        text: "The gospel of grace has been obscured.",
        scores: { luther: 3, melanchthon: 2 },
        dimensions: { gospelGrace: 3, magisterial: 1 }
      },
      {
        text: "Worship and practice contain too many human traditions.",
        scores: { zwingli: 3 },
        dimensions: { worshipPurity: 3, civicReform: 1 }
      },
      {
        text: "The church lacks disciplined moral and pastoral order.",
        scores: { calvin: 2, bucer: 2 },
        dimensions: { discipline: 3, pastoral: 2 }
      },
      {
        text: "The church has confused true discipleship with membership in society.",
        scores: { menno: 3 },
        dimensions: { gatheredChurch: 3, separatist: 2 }
      },
      {
        text: "Coercion and persecution have corrupted Christianity.",
        scores: { castellio: 3 },
        dimensions: { toleration: 3, libertyConscience: 3 }
      }
    ]
  },

  {
    id: "authority",
    title: "What should guide Christian reform?",
    prompt:
      "When old authorities are questioned, what should guide reform most directly?",
    answers: [
      {
        text: "Scripture preached clearly and interpreted with ancient Christian faith.",
        scores: { luther: 2, melanchthon: 2 },
        dimensions: { scripturalConfessional: 3 }
      },
      {
        text: "Scripture alone, applied rigorously to worship and public life.",
        scores: { zwingli: 2 },
        dimensions: { worshipPurity: 2, civicReform: 2 }
      },
      {
        text: "Scripture interpreted through disciplined church order.",
        scores: { calvin: 3 },
        dimensions: { discipline: 3, confessional: 2 }
      },
      {
        text: "Scripture, tradition, and reason held together.",
        scores: { hooker: 3 },
        dimensions: { traditionReason: 3 }
      },
      {
        text: "The gathered community of believers.",
        scores: { menno: 2 },
        dimensions: { gatheredChurch: 3 }
      }
    ]
  },

  {
    id: "supper",
    title: "What is the Lord’s Supper?",
    prompt:
      "Reformers disagreed sharply over Christ’s presence in the Eucharist. Which answer is closest to you?",
    answers: [
      {
        text: "Christ is truly present in the sacrament.",
        scores: { luther: 3, melanchthon: 1 },
        dimensions: { realPresence: 3 }
      },
      {
        text: "It is chiefly a memorial and public sign.",
        scores: { zwingli: 3 },
        dimensions: { memorialSupper: 3 }
      },
      {
        text: "Christ is truly received spiritually by faith.",
        scores: { calvin: 3, bucer: 1 },
        dimensions: { spiritualPresence: 3 }
      },
      {
        text: "It should be understood within a reverent liturgical church.",
        scores: { hooker: 2 },
        dimensions: { liturgicalModeration: 3 }
      },
      {
        text: "It expresses the unity of the gathered community.",
        scores: { menno: 2 },
        dimensions: { gatheredChurch: 2, discipleship: 1 }
      }
    ]
  },

  {
    id: "baptism",
    title: "What should baptism mean?",
    prompt:
      "Baptism became one of the most divisive issues of the Reformation. What is your instinct?",
    answers: [
      {
        text: "Infant baptism should be retained as God’s promise to the community.",
        scores: { luther: 2, melanchthon: 2, calvin: 1 },
        dimensions: { infantBaptism: 3, magisterial: 1 }
      },
      {
        text: "It is a covenant sign within the visible church.",
        scores: { calvin: 2 },
        dimensions: { infantBaptism: 2, discipline: 1 }
      },
      {
        text: "It should be received by conscious believers.",
        scores: { menno: 3 },
        dimensions: { believersBaptism: 3, gatheredChurch: 3 }
      },
      {
        text: "Baptism matters less than inner rebirth.",
        scores: {},
        dimensions: { inwardSpirit: 3 }
      }
    ]
  },

  {
    id: "church_state",
    title: "What is the proper relation between church and state?",
    prompt:
      "Should civil authority protect, reform, tolerate, or stay separate from the church?",
    answers: [
      {
        text: "The state should support true preaching and public order.",
        scores: { luther: 2, melanchthon: 1 },
        dimensions: { magisterial: 3 }
      },
      {
        text: "The city should become visibly reformed.",
        scores: { zwingli: 2 },
        dimensions: { civicReform: 3 }
      },
      {
        text: "The church may cooperate with magistrates but needs its own discipline.",
        scores: { calvin: 3, bucer: 1 },
        dimensions: { discipline: 2, magisterial: 1 }
      },
      {
        text: "A national church can be reformed through lawful authority and liturgy.",
        scores: { hooker: 2 },
        dimensions: { nationalChurch: 3, liturgicalModeration: 2 }
      },
      {
        text: "Political power should not enforce theological uniformity.",
        scores: { castellio: 3 },
        dimensions: { toleration: 3, libertyConscience: 2 }
      }
    ]
  },

  {
    id: "discipline",
    title: "How important is church discipline?",
    prompt:
      "Should a reformed church actively supervise moral life, or should it focus mainly on preaching and conscience?",
    answers: [
      {
        text: "Mainly preaching, catechism, and pastoral care.",
        scores: { luther: 2, melanchthon: 2 },
        dimensions: { pastoral: 3 }
      },
      {
        text: "Civic laws should support public morality.",
        scores: { zwingli: 2 },
        dimensions: { civicReform: 2 }
      },
      {
        text: "Elders and ministers should supervise moral life.",
        scores: { calvin: 3 },
        dimensions: { discipline: 3 }
      },
      {
        text: "Discipline belongs to a voluntary gathered church.",
        scores: { menno: 3 },
        dimensions: { gatheredChurch: 2, discipline: 1 }
      },
      {
        text: "Discipline must never become persecution.",
        scores: { castellio: 3 },
        dimensions: { toleration: 3, libertyConscience: 2 }
      }
    ]
  },

  {
    id: "heresy",
    title: "What should happen to those judged heretical?",
    prompt:
      "When someone teaches doctrine considered dangerously false, how should the church or society respond?",
    answers: [
      {
        text: "Error should be corrected by preaching and teaching.",
        scores: { melanchthon: 2, bucer: 2 },
        dimensions: { pastoral: 2, irenic: 2 }
      },
      {
        text: "A disciplined church needs doctrinal boundaries.",
        scores: { calvin: 2 },
        dimensions: { confessional: 3 }
      },
      {
        text: "The church may excommunicate, but coercion is dangerous.",
        scores: { menno: 2 },
        dimensions: { discipline: 1, libertyConscience: 1 }
      },
      {
        text: "Persecution for doctrine betrays Christian truth.",
        scores: { castellio: 3 },
        dimensions: { toleration: 3, libertyConscience: 3 }
      }
    ]
  },

  {
    id: "self_id",
    title: "Which reforming instinct feels closest to you?",
    prompt:
      "This final question helps stabilize the result by asking what kind of reformer you feel closest to.",
    answers: [
      {
        text: "I want to restore the gospel.",
        scores: { luther: 3 },
        dimensions: { gospelGrace: 3 }
      },
      {
        text: "I want to teach, organize, and moderate reform.",
        scores: { melanchthon: 3, bucer: 1 },
        dimensions: { pastoral: 2, irenic: 2 }
      },
      {
        text: "I want to reform public worship by Scripture.",
        scores: { zwingli: 3 },
        dimensions: { worshipPurity: 3 }
      },
      {
        text: "I want to build a disciplined Reformed church.",
        scores: { calvin: 3 },
        dimensions: { discipline: 3 }
      },
      {
        text: "I want a reformed church with liturgy, reason, and historical continuity.",
        scores: { hooker: 3 },
        dimensions: { traditionReason: 3, liturgicalModeration: 2 }
      },
      {
        text: "I want a gathered church of believers.",
        scores: { menno: 3 },
        dimensions: { gatheredChurch: 3 }
      },
      {
        text: "I want to defend conscience and religious liberty.",
        scores: { castellio: 3 },
        dimensions: { libertyConscience: 3, toleration: 3 }
      }
    ]
  }
];