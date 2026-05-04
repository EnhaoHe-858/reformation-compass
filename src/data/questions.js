export const questions = [
  {
    id: "problem",
    title: "What is the deepest problem in the church?",
    prompt:
      "A reform-minded Christian sees corruption, confusion, anxiety, and conflict. What is the deepest problem?",
    answers: [
      {
        text: "The gospel of grace has been obscured.",
        scores: { luther: 3, melanchthon: 2, cranmer: 1 },
        dimensions: { gospelGrace: 3, magisterial: 1 }
      },
      {
        text: "Worship and practice contain too many human traditions.",
        scores: { zwingli: 3, karlstadt: 2, bullinger: 1 },
        dimensions: { worshipPurity: 3, civicReform: 1 }
      },
      {
        text: "The church lacks disciplined moral and pastoral order.",
        scores: { calvin: 2, bucer: 2, perkins: 1 },
        dimensions: { discipline: 3, pastoral: 2 }
      },
      {
        text: "The church has confused true discipleship with membership in society.",
        scores: { menno: 3, grebel: 2, smyth: 2, marpeck: 1 },
        dimensions: { gatheredChurch: 3, separatist: 2, discipleship: 2 }
      },
      {
        text: "External religion has replaced inward spiritual truth.",
        scores: { franck: 3, schwenckfeld: 2, denck: 1 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Coercion and persecution have corrupted Christianity.",
        scores: { castellio: 3, williams: 3, coornhert: 2 },
        dimensions: { toleration: 3, libertyConscience: 3 }
      },
      {
        text: "Inherited doctrines need to be reexamined through Scripture and reason.",
        scores: { servetus: 3, socinus: 3 },
        dimensions: { rationalCritique: 3 }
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
        scores: { luther: 2, melanchthon: 2, cranmer: 1 },
        dimensions: { scripturalConfessional: 3, gospelGrace: 1 }
      },
      {
        text: "Scripture alone, applied rigorously to worship and public life.",
        scores: { zwingli: 2, bullinger: 2, karlstadt: 1 },
        dimensions: { worshipPurity: 2, civicReform: 2 }
      },
      {
        text: "Scripture interpreted through disciplined church order.",
        scores: { calvin: 3, beza: 2, turretin: 1, owen: 1 },
        dimensions: { discipline: 3, confessional: 2 }
      },
      {
        text: "Scripture, tradition, and reason held together.",
        scores: { hooker: 3, cranmer: 1 },
        dimensions: { traditionReason: 3, liturgicalModeration: 1 }
      },
      {
        text: "The Spirit’s inward witness.",
        scores: { franck: 3, schwenckfeld: 3, denck: 1 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "The gathered community of believers.",
        scores: { menno: 2, grebel: 2, smyth: 2, marpeck: 1 },
        dimensions: { gatheredChurch: 3, discipleship: 1 }
      },
      {
        text: "Scripture and reason against inherited dogma.",
        scores: { servetus: 3, socinus: 3, coornhert: 1 },
        dimensions: { rationalCritique: 3 }
      }
    ]
  },

  {
    id: "speed",
    title: "How quickly should reform proceed?",
    prompt:
      "Once reforming ideas spread, should reform proceed slowly, rapidly, institutionally, or radically?",
    answers: [
      {
        text: "Carefully and pastorally; disorder can damage the gospel.",
        scores: { luther: 3, melanchthon: 2, bucer: 1, cranmer: 1 },
        dimensions: { pastoral: 3, magisterial: 1 }
      },
      {
        text: "Quickly; false worship should be removed once recognized.",
        scores: { karlstadt: 3, zwingli: 2 },
        dimensions: { worshipPurity: 3, radicalVisible: 2 }
      },
      {
        text: "Through civic order, preaching, and public disputation.",
        scores: { zwingli: 2, bullinger: 2, bucer: 1 },
        dimensions: { civicReform: 3, worshipPurity: 1 }
      },
      {
        text: "Through disciplined institutions built over time.",
        scores: { calvin: 2, beza: 2, ursinus: 1, owen: 1 },
        dimensions: { discipline: 3, confessional: 1 }
      },
      {
        text: "Reform cannot wait; corrupt rulers and clergy must be confronted.",
        scores: { muntzer: 3 },
        dimensions: { radicalSocial: 3 }
      },
      {
        text: "True reform begins inwardly, not with external policy.",
        scores: { franck: 2, schwenckfeld: 2, denck: 1 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Reform should avoid coercion and protect conscience.",
        scores: { castellio: 2, williams: 2, coornhert: 2 },
        dimensions: { toleration: 2, libertyConscience: 2 }
      }
    ]
  },

  {
    id: "worship",
    title: "What should worship look like?",
    prompt:
      "The Reformation forced Christians to rethink preaching, sacraments, ceremonies, images, music, and liturgy. What worship style fits you best?",
    answers: [
      {
        text: "Centered on preaching and sacraments, while retaining useful traditional forms.",
        scores: { luther: 3, cranmer: 2, melanchthon: 1 },
        dimensions: { gospelGrace: 1, liturgicalModeration: 2 }
      },
      {
        text: "Simple, biblical, and stripped of unscriptural ceremonies.",
        scores: { zwingli: 3, bullinger: 2, karlstadt: 1, calvin: 1 },
        dimensions: { worshipPurity: 3 }
      },
      {
        text: "Ordered, disciplined, psalm-centered, and morally serious.",
        scores: { calvin: 3, beza: 1, perkins: 1, owen: 1 },
        dimensions: { discipline: 2, confessional: 1 }
      },
      {
        text: "Liturgical, balanced, and shaped by Scripture, tradition, and reason.",
        scores: { hooker: 3, cranmer: 3 },
        dimensions: { traditionReason: 3, liturgicalModeration: 3 }
      },
      {
        text: "Simple and communal, belonging to gathered believers.",
        scores: { menno: 3, smyth: 2, grebel: 2, marpeck: 2 },
        dimensions: { gatheredChurch: 3, discipleship: 2 }
      },
      {
        text: "External forms matter less than spiritual life.",
        scores: { franck: 3, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 3 }
      }
    ]
  },

  {
    id: "images",
    title: "What should happen to images in churches?",
    prompt:
      "Many reformers worried that images could encourage idolatry. Others feared disorder and destruction. What is closest to your view?",
    answers: [
      {
        text: "They are dangerous if abused, but reform should avoid chaos.",
        scores: { luther: 2, melanchthon: 1 },
        dimensions: { pastoral: 2, magisterial: 1 }
      },
      {
        text: "Remove them; worship should not depend on images.",
        scores: { zwingli: 2, bullinger: 2, calvin: 1 },
        dimensions: { worshipPurity: 3 }
      },
      {
        text: "Remove them immediately as visible idolatry.",
        scores: { karlstadt: 3, zwingli: 1 },
        dimensions: { worshipPurity: 2, radicalVisible: 3 }
      },
      {
        text: "Their status should be governed by lawful church order.",
        scores: { cranmer: 1, hooker: 2, bucer: 1 },
        dimensions: { liturgicalModeration: 2, traditionReason: 1 }
      },
      {
        text: "The deeper problem is attachment to outward things.",
        scores: { franck: 2, schwenckfeld: 1 },
        dimensions: { inwardSpirit: 2 }
      },
      {
        text: "A gathered church should keep worship simple and separate from worldly display.",
        scores: { menno: 2, grebel: 1, marpeck: 1 },
        dimensions: { gatheredChurch: 2, worshipPurity: 1 }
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
        scores: { zwingli: 3, bullinger: 1 },
        dimensions: { memorialSupper: 3 }
      },
      {
        text: "Christ is truly received spiritually by faith.",
        scores: { calvin: 3, bucer: 1, vermigli: 2 },
        dimensions: { spiritualPresence: 3 }
      },
      {
        text: "It should be understood within a reverent liturgical church.",
        scores: { cranmer: 2, hooker: 2 },
        dimensions: { liturgicalModeration: 3 }
      },
      {
        text: "It expresses the unity and discipline of the gathered community.",
        scores: { menno: 2, marpeck: 2, smyth: 1 },
        dimensions: { gatheredChurch: 2, discipleship: 1 }
      },
      {
        text: "External sacraments are secondary to inward spiritual communion.",
        scores: { schwenckfeld: 3, franck: 2 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Sacramental disputes show that inherited theology needs radical reexamination.",
        scores: { servetus: 2, socinus: 1 },
        dimensions: { rationalCritique: 2 }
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
        text: "Infant baptism should be retained as God’s promise to the Christian community.",
        scores: { luther: 2, melanchthon: 2, calvin: 1, cranmer: 1 },
        dimensions: { infantBaptism: 3, magisterial: 1 }
      },
      {
        text: "It is a covenant sign within the visible church.",
        scores: { calvin: 2, bullinger: 2, ursinus: 1 },
        dimensions: { infantBaptism: 2, discipline: 1 }
      },
      {
        text: "It should be received by conscious believers.",
        scores: { grebel: 3, menno: 3, hubmaier: 2, smyth: 3, marpeck: 2 },
        dimensions: { believersBaptism: 3, gatheredChurch: 3 }
      },
      {
        text: "Baptism matters less than inner rebirth.",
        scores: { franck: 2, schwenckfeld: 2, denck: 1 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Baptism should be reexamined from Scripture even if it breaks with tradition.",
        scores: { hubmaier: 2, servetus: 1, grebel: 1 },
        dimensions: { rationalCritique: 1, believersBaptism: 2 }
      }
    ]
  },

  {
    id: "who_reforms",
    title: "Who should reform the church?",
    prompt:
      "Should reform be led by princes, cities, pastors, bishops, gathered communities, prophets, or defenders of conscience?",
    answers: [
      {
        text: "Princes and magistrates should protect evangelical preaching.",
        scores: { luther: 3, melanchthon: 2, bugenhagen: 2 },
        dimensions: { magisterial: 3 }
      },
      {
        text: "City councils should reform public worship and morals.",
        scores: { zwingli: 3, bullinger: 2, bucer: 1 },
        dimensions: { civicReform: 3 }
      },
      {
        text: "Pastors and elders should guide a disciplined church.",
        scores: { calvin: 3, beza: 2, owen: 1, perkins: 1 },
        dimensions: { discipline: 3 }
      },
      {
        text: "Bishops, liturgy, and lawful institutions should be reformed, not abolished.",
        scores: { cranmer: 3, hooker: 3 },
        dimensions: { nationalChurch: 2, liturgicalModeration: 2, traditionReason: 2 }
      },
      {
        text: "The true church should be voluntary and separate from coercive religion.",
        scores: { menno: 3, grebel: 2, smyth: 2, williams: 2 },
        dimensions: { gatheredChurch: 3, separatist: 3, libertyConscience: 1 }
      },
      {
        text: "Prophetic voices should challenge corrupt authorities.",
        scores: { muntzer: 3, denck: 1 },
        dimensions: { radicalSocial: 3 }
      },
      {
        text: "No authority should persecute people over doctrine.",
        scores: { castellio: 3, williams: 3, coornhert: 2 },
        dimensions: { toleration: 3, libertyConscience: 3 }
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
        scores: { luther: 2, melanchthon: 1, bugenhagen: 2 },
        dimensions: { magisterial: 3 }
      },
      {
        text: "The city should become visibly reformed.",
        scores: { zwingli: 2, bullinger: 2 },
        dimensions: { civicReform: 3 }
      },
      {
        text: "The church may cooperate with magistrates but needs its own discipline.",
        scores: { calvin: 3, beza: 1, bucer: 1 },
        dimensions: { discipline: 2, magisterial: 1 }
      },
      {
        text: "A national church can be reformed through lawful authority and liturgy.",
        scores: { cranmer: 3, hooker: 2 },
        dimensions: { nationalChurch: 3, liturgicalModeration: 2 }
      },
      {
        text: "Church and state should be separated to protect conscience.",
        scores: { williams: 3, smyth: 2, menno: 1 },
        dimensions: { libertyConscience: 3, separatist: 2 }
      },
      {
        text: "Political power should not enforce theological uniformity.",
        scores: { castellio: 3, coornhert: 3, arminius: 1 },
        dimensions: { toleration: 3, libertyConscience: 2 }
      },
      {
        text: "Corrupt rulers may need to be resisted or judged.",
        scores: { muntzer: 2, beza: 1 },
        dimensions: { radicalSocial: 3 }
      }
    ]
  },

  {
    id: "true_church",
    title: "What is the true church?",
    prompt:
      "Different Protestant movements defined the true church in very different ways. Which answer fits you best?",
    answers: [
      {
        text: "Where the gospel is preached and the sacraments are rightly administered.",
        scores: { luther: 3, melanchthon: 1 },
        dimensions: { gospelGrace: 2, scripturalConfessional: 2 }
      },
      {
        text: "A reformed civic Christian community ordered by Scripture.",
        scores: { zwingli: 2, bullinger: 2 },
        dimensions: { civicReform: 3 }
      },
      {
        text: "A disciplined community governed by Word, sacraments, pastors, and elders.",
        scores: { calvin: 3, beza: 2, owen: 1 },
        dimensions: { discipline: 3, confessional: 1 }
      },
      {
        text: "A historic visible church reformed by Scripture, tradition, and reason.",
        scores: { hooker: 3, cranmer: 2 },
        dimensions: { traditionReason: 3, nationalChurch: 1 }
      },
      {
        text: "A voluntary community of baptized believers.",
        scores: { menno: 3, grebel: 3, smyth: 3, marpeck: 2 },
        dimensions: { gatheredChurch: 3, believersBaptism: 2 }
      },
      {
        text: "An invisible fellowship of the Spirit across institutions.",
        scores: { franck: 3, schwenckfeld: 2, denck: 1 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "A community of conscience where coercion is rejected.",
        scores: { williams: 3, castellio: 2, coornhert: 2 },
        dimensions: { libertyConscience: 3, toleration: 2 }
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
        text: "Important, but mainly through preaching, catechism, and pastoral care.",
        scores: { luther: 2, melanchthon: 2, bugenhagen: 1 },
        dimensions: { pastoral: 3, gospelGrace: 1 }
      },
      {
        text: "Important for the moral health of the city.",
        scores: { zwingli: 2, bullinger: 1 },
        dimensions: { civicReform: 2, discipline: 1 }
      },
      {
        text: "Essential; elders and ministers should supervise moral life.",
        scores: { calvin: 3, beza: 2, perkins: 2, owen: 1 },
        dimensions: { discipline: 3 }
      },
      {
        text: "Essential, but only within a voluntary believers’ community.",
        scores: { menno: 3, marpeck: 2, grebel: 1, smyth: 1 },
        dimensions: { gatheredChurch: 2, discipline: 2, discipleship: 2 }
      },
      {
        text: "It must be pastoral rather than merely punitive.",
        scores: { baxter: 3, bucer: 2, ames: 1 },
        dimensions: { pastoral: 3, discipline: 1 }
      },
      {
        text: "External discipline cannot create true faith.",
        scores: { franck: 3, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Discipline must never become persecution.",
        scores: { castellio: 3, coornhert: 2, williams: 2 },
        dimensions: { toleration: 3, libertyConscience: 2 }
      }
    ]
  },

  {
    id: "predestination",
    title: "What is your instinct about predestination?",
    prompt:
      "How should Christians talk about divine election, grace, and human response?",
    answers: [
      {
        text: "Emphasize grace, but avoid excessive speculation.",
        scores: { luther: 2, melanchthon: 2, bucer: 1 },
        dimensions: { gospelGrace: 2, pastoral: 1 }
      },
      {
        text: "God’s sovereign election is central and should be taught clearly.",
        scores: { calvin: 3, beza: 3, perkins: 2, owen: 2 },
        dimensions: { predestination: 3, confessional: 2 }
      },
      {
        text: "Predestination belongs in a careful doctrinal system.",
        scores: { turretin: 3, beza: 2, ursinus: 1 },
        dimensions: { predestination: 2, scholasticPrecision: 3 }
      },
      {
        text: "The focus should be discipleship, not speculative doctrine.",
        scores: { menno: 2, marpeck: 2 },
        dimensions: { discipleship: 3 }
      },
      {
        text: "Rigid predestinarian systems are spiritually dangerous.",
        scores: { castellio: 2, coornhert: 2, baxter: 1 },
        dimensions: { toleration: 1, pastoral: 2 }
      },
      {
        text: "Election should be understood conditionally, preserving real human response.",
        scores: { arminius: 3, wesley: 2, baxter: 1 },
        dimensions: { humanResponse: 3 }
      }
    ]
  },

  {
    id: "grace_freedom",
    title: "How do grace and human freedom relate?",
    prompt:
      "Protestant traditions disagreed over whether grace is irresistible, enabling, covenantal, or best understood through discipleship.",
    answers: [
      {
        text: "Human beings are bound by sin and saved by grace alone.",
        scores: { luther: 3, calvin: 2, owen: 1 },
        dimensions: { gospelGrace: 3, predestination: 1 }
      },
      {
        text: "Grace is sovereign and effectual for the elect.",
        scores: { beza: 3, turretin: 3, owen: 2, calvin: 2 },
        dimensions: { predestination: 3, scholasticPrecision: 2 }
      },
      {
        text: "Grace enables a real human response.",
        scores: { arminius: 3, baxter: 2, wesley: 2 },
        dimensions: { humanResponse: 3, pastoral: 1 }
      },
      {
        text: "The key issue is faithful discipleship.",
        scores: { menno: 2, marpeck: 2, wesley: 1 },
        dimensions: { discipleship: 3 }
      },
      {
        text: "Moral responsibility must not be swallowed by theological systems.",
        scores: { coornhert: 2, castellio: 2, socinus: 2, arminius: 1 },
        dimensions: { humanResponse: 2, rationalCritique: 1 }
      }
    ]
  },

  {
    id: "creeds",
    title: "How should Christians understand the ancient creeds?",
    prompt:
      "Should the ancient creeds be retained, subordinated to Scripture, reinterpreted, or radically reexamined?",
    answers: [
      {
        text: "They faithfully summarize Scripture and should be retained.",
        scores: { luther: 2, melanchthon: 2, calvin: 2, cranmer: 1 },
        dimensions: { scripturalConfessional: 3 }
      },
      {
        text: "They are useful, but Scripture remains above them.",
        scores: { zwingli: 1, bullinger: 2, bucer: 1 },
        dimensions: { scripturalConfessional: 2, worshipPurity: 1 }
      },
      {
        text: "They preserve orthodoxy and doctrinal order.",
        scores: { beza: 2, turretin: 3, ursinus: 2, owen: 1 },
        dimensions: { confessional: 3, scholasticPrecision: 1 }
      },
      {
        text: "They should be received within the living tradition of the church.",
        scores: { hooker: 3, cranmer: 2 },
        dimensions: { traditionReason: 3, liturgicalModeration: 1 }
      },
      {
        text: "They are human formulations and may obscure inward truth.",
        scores: { franck: 2, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 2 }
      },
      {
        text: "They must be radically reexamined, including the doctrine of the Trinity.",
        scores: { servetus: 3, socinus: 3 },
        dimensions: { rationalCritique: 3 }
      },
      {
        text: "Even false doctrine should be answered by argument, not execution.",
        scores: { castellio: 3, coornhert: 1 },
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
        text: "False teaching is dangerous and public order must be protected.",
        scores: { flacius: 2, beza: 2, calvin: 1 },
        dimensions: { confessional: 3, magisterial: 1 }
      },
      {
        text: "Error should be corrected by preaching, teaching, and disputation.",
        scores: { melanchthon: 2, bucer: 2, bullinger: 1 },
        dimensions: { pastoral: 2, irenic: 2 }
      },
      {
        text: "A disciplined church may excommunicate, but coercion is dangerous.",
        scores: { menno: 2, marpeck: 1, baxter: 1 },
        dimensions: { discipline: 1, libertyConscience: 1 }
      },
      {
        text: "Persecution for doctrine is a betrayal of Christian truth.",
        scores: { castellio: 3, williams: 3, coornhert: 3 },
        dimensions: { toleration: 3, libertyConscience: 3 }
      },
      {
        text: "Heresy language often protects corrupt institutions.",
        scores: { franck: 2, servetus: 1 },
        dimensions: { inwardSpirit: 1, rationalCritique: 1 }
      },
      {
        text: "Every doctrine, even ancient doctrine, must be open to rational scriptural testing.",
        scores: { servetus: 3, socinus: 3 },
        dimensions: { rationalCritique: 3 }
      }
    ]
  },

  {
    id: "confessions",
    title: "What is your attitude toward confessions and catechisms?",
    prompt:
      "As Protestant traditions developed, confessions and catechisms became central tools of teaching and boundary-making. How do you view them?",
    answers: [
      {
        text: "They are necessary for teaching the gospel clearly.",
        scores: { melanchthon: 3, luther: 1, ursinus: 2 },
        dimensions: { confessional: 2, gospelGrace: 1, pastoral: 1 }
      },
      {
        text: "They are necessary for defending true doctrine against error.",
        scores: { flacius: 3, beza: 2, turretin: 3 },
        dimensions: { confessional: 3, scholasticPrecision: 2 }
      },
      {
        text: "They are useful, but should not destroy evangelical unity.",
        scores: { bucer: 3, melanchthon: 1, baxter: 1 },
        dimensions: { irenic: 3, pastoral: 1 }
      },
      {
        text: "They are helpful for Reformed churches and catechesis.",
        scores: { calvin: 1, bullinger: 1, ursinus: 3 },
        dimensions: { confessional: 2, discipline: 1 }
      },
      {
        text: "They are dangerous if they replace living faith.",
        scores: { franck: 3, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "They are dangerous if enforced by persecution.",
        scores: { castellio: 3, williams: 2, coornhert: 2 },
        dimensions: { toleration: 3, libertyConscience: 2 }
      }
    ]
  },

  {
    id: "scripture_tradition_reason",
    title: "How do Scripture, tradition, and reason relate?",
    prompt:
      "Different Protestant thinkers balanced Scripture, inherited tradition, and reason in different ways.",
    answers: [
      {
        text: "Scripture is supreme; tradition helps only when it serves the gospel.",
        scores: { luther: 2, melanchthon: 1 },
        dimensions: { scripturalConfessional: 2, gospelGrace: 1 }
      },
      {
        text: "Scripture alone should regulate worship and doctrine.",
        scores: { zwingli: 2, calvin: 2, beza: 1 },
        dimensions: { worshipPurity: 2, confessional: 1 }
      },
      {
        text: "Scripture is supreme, but tradition and reason help preserve order.",
        scores: { hooker: 3, cranmer: 2 },
        dimensions: { traditionReason: 3, liturgicalModeration: 1 }
      },
      {
        text: "Reason should test inherited doctrine more boldly.",
        scores: { socinus: 3, servetus: 2 },
        dimensions: { rationalCritique: 3 }
      },
      {
        text: "The inward Spirit matters more than external authorities.",
        scores: { franck: 3, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "The gathered church discerns Scripture through discipleship.",
        scores: { menno: 2, smyth: 2, marpeck: 1 },
        dimensions: { gatheredChurch: 2, discipleship: 2 }
      }
    ]
  },

  {
    id: "goal_theology",
    title: "What is the goal of theology?",
    prompt:
      "Theology can comfort, purify, organize, discipline, liberate, or challenge. Which goal matters most?",
    answers: [
      {
        text: "To comfort terrified consciences with the promise of the gospel.",
        scores: { luther: 3, melanchthon: 1 },
        dimensions: { gospelGrace: 3, pastoral: 1 }
      },
      {
        text: "To purify worship and public life according to Scripture.",
        scores: { zwingli: 3, bullinger: 1, karlstadt: 1 },
        dimensions: { worshipPurity: 3, civicReform: 1 }
      },
      {
        text: "To build a disciplined, God-centered church.",
        scores: { calvin: 3, beza: 1, owen: 1 },
        dimensions: { discipline: 3, predestination: 1 }
      },
      {
        text: "To organize doctrine with precision and clarity.",
        scores: { turretin: 3, beza: 2, ames: 2 },
        dimensions: { scholasticPrecision: 3, confessional: 2 }
      },
      {
        text: "To guide practical godliness and conscience.",
        scores: { perkins: 3, ames: 2, baxter: 2, wesley: 1 },
        dimensions: { pastoral: 2, discipleship: 2 }
      },
      {
        text: "To form a community of obedient disciples.",
        scores: { menno: 3, marpeck: 2 },
        dimensions: { gatheredChurch: 2, discipleship: 3 }
      },
      {
        text: "To defend conscience and resist persecution.",
        scores: { castellio: 3, williams: 3, coornhert: 2 },
        dimensions: { libertyConscience: 3, toleration: 3 }
      }
    ]
  },

  {
    id: "spread",
    title: "How should reform spread?",
    prompt:
      "Should reform spread through preaching, cities, schools, exile networks, national liturgy, small communities, or public argument?",
    answers: [
      {
        text: "Through preaching, catechism, and church orders.",
        scores: { luther: 2, bugenhagen: 3, melanchthon: 1 },
        dimensions: { gospelGrace: 1, magisterial: 2, pastoral: 1 }
      },
      {
        text: "Through city reform and public disputation.",
        scores: { zwingli: 2, bullinger: 2 },
        dimensions: { civicReform: 3 }
      },
      {
        text: "Through exiles, schools, letters, and trained ministers.",
        scores: { calvin: 2, beza: 2, vermigli: 2, ursinus: 1 },
        dimensions: { confessional: 2, discipline: 1 }
      },
      {
        text: "Through national liturgy and lawful ecclesiastical reform.",
        scores: { cranmer: 3, hooker: 1 },
        dimensions: { nationalChurch: 3, liturgicalModeration: 2 }
      },
      {
        text: "Through small communities of disciples.",
        scores: { menno: 3, marpeck: 2, smyth: 2 },
        dimensions: { gatheredChurch: 3, discipleship: 2 }
      },
      {
        text: "Through inner awakening rather than institutions.",
        scores: { franck: 3, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Through public argument and liberty of conscience.",
        scores: { castellio: 2, williams: 2, coornhert: 2, socinus: 1 },
        dimensions: { toleration: 2, libertyConscience: 2, rationalCritique: 1 }
      }
    ]
  },

  {
    id: "uniformity",
    title: "What is your attitude toward religious uniformity?",
    prompt:
      "Should a society share one public religion, or should religious disagreement be tolerated?",
    answers: [
      {
        text: "Uniformity is necessary for social peace and true public worship.",
        scores: { luther: 1, zwingli: 1, beza: 1, flacius: 1 },
        dimensions: { magisterial: 2, confessional: 1 }
      },
      {
        text: "Uniformity is desirable, but should be achieved through teaching and persuasion.",
        scores: { melanchthon: 2, bucer: 2, baxter: 1 },
        dimensions: { pastoral: 2, irenic: 2 }
      },
      {
        text: "A disciplined church needs doctrinal boundaries.",
        scores: { calvin: 2, beza: 3, turretin: 2, owen: 1 },
        dimensions: { discipline: 2, confessional: 3 }
      },
      {
        text: "Coerced religion is not true religion.",
        scores: { menno: 2, smyth: 2, williams: 3 },
        dimensions: { libertyConscience: 3, separatist: 2 }
      },
      {
        text: "Persecution corrupts the church.",
        scores: { castellio: 3, coornhert: 3, williams: 1 },
        dimensions: { toleration: 3, libertyConscience: 2 }
      },
      {
        text: "Uniformity is impossible because the true church is spiritual and invisible.",
        scores: { franck: 3, schwenckfeld: 1 },
        dimensions: { inwardSpirit: 3 }
      }
    ]
  },

  {
    id: "minister",
    title: "What kind of minister matters most?",
    prompt:
      "If you had to choose one model of ministry, which would you choose?",
    answers: [
      {
        text: "The preacher of the gospel.",
        scores: { luther: 3 },
        dimensions: { gospelGrace: 3 }
      },
      {
        text: "The teacher and school organizer.",
        scores: { melanchthon: 3, ursinus: 1, bugenhagen: 1 },
        dimensions: { pastoral: 2, confessional: 1 }
      },
      {
        text: "The civic reformer.",
        scores: { zwingli: 3, bullinger: 1 },
        dimensions: { civicReform: 3 }
      },
      {
        text: "The pastor-elder within disciplined church order.",
        scores: { calvin: 3, bucer: 1, owen: 1, perkins: 1 },
        dimensions: { discipline: 3, pastoral: 1 }
      },
      {
        text: "The liturgical bishop or pastor of a reformed national church.",
        scores: { cranmer: 2, hooker: 2 },
        dimensions: { liturgicalModeration: 2, nationalChurch: 2 }
      },
      {
        text: "The gathered-church elder or teacher.",
        scores: { menno: 2, smyth: 2, marpeck: 2 },
        dimensions: { gatheredChurch: 2, discipleship: 2 }
      },
      {
        text: "The witness to conscience and toleration.",
        scores: { williams: 3, castellio: 2, coornhert: 1 },
        dimensions: { libertyConscience: 3, toleration: 2 }
      }
    ]
  },

  {
    id: "liturgy",
    title: "What is your attitude toward liturgy?",
    prompt:
      "Should worship forms be retained, simplified, nationalized, or treated as secondary?",
    answers: [
      {
        text: "Keep what serves the gospel; remove what obscures it.",
        scores: { luther: 2, cranmer: 2, melanchthon: 1 },
        dimensions: { liturgicalModeration: 2, gospelGrace: 1 }
      },
      {
        text: "Simplify strongly according to Scripture.",
        scores: { zwingli: 2, calvin: 2, bullinger: 1 },
        dimensions: { worshipPurity: 3 }
      },
      {
        text: "Liturgy should form a national Protestant church.",
        scores: { cranmer: 3 },
        dimensions: { nationalChurch: 3, liturgicalModeration: 2 }
      },
      {
        text: "Liturgy should be historically rooted and rationally ordered.",
        scores: { hooker: 3 },
        dimensions: { traditionReason: 3, liturgicalModeration: 2 }
      },
      {
        text: "Liturgy is less important than gathered obedience.",
        scores: { menno: 2, smyth: 2, marpeck: 1 },
        dimensions: { gatheredChurch: 2, discipleship: 2 }
      },
      {
        text: "Liturgy risks replacing inward faith.",
        scores: { franck: 3, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 3 }
      }
    ]
  },

  {
    id: "moral_reform",
    title: "What is your view of moral reform?",
    prompt:
      "Should Christian reform mainly preach grace, reform public morals, discipline the church, or cultivate practical holiness?",
    answers: [
      {
        text: "Moral reform follows from preaching the gospel.",
        scores: { luther: 2, melanchthon: 1 },
        dimensions: { gospelGrace: 2, pastoral: 1 }
      },
      {
        text: "The city should publicly reform morals.",
        scores: { zwingli: 2, bullinger: 1 },
        dimensions: { civicReform: 2, discipline: 1 }
      },
      {
        text: "The church should actively discipline moral life.",
        scores: { calvin: 3, beza: 2, perkins: 1 },
        dimensions: { discipline: 3 }
      },
      {
        text: "Practical godliness is central to theology.",
        scores: { perkins: 3, ames: 3, baxter: 2, wesley: 2 },
        dimensions: { pastoral: 2, discipleship: 2 }
      },
      {
        text: "Discipleship and visible obedience define the church.",
        scores: { menno: 3, marpeck: 2 },
        dimensions: { discipleship: 3, gatheredChurch: 2 }
      },
      {
        text: "Morality requires freedom of conscience, not coercion.",
        scores: { coornhert: 3, castellio: 2, williams: 2 },
        dimensions: { libertyConscience: 3, toleration: 2 }
      }
    ]
  },

  {
    id: "political_power",
    title: "What should Christians do with political power?",
    prompt:
      "If Christians gain political influence, how should they use it?",
    answers: [
      {
        text: "Use it to protect preaching and suppress disorder.",
        scores: { luther: 2, bugenhagen: 1, melanchthon: 1 },
        dimensions: { magisterial: 3 }
      },
      {
        text: "Use it to reform the city according to Scripture.",
        scores: { zwingli: 2, bullinger: 1 },
        dimensions: { civicReform: 3 }
      },
      {
        text: "Use it carefully, while preserving church discipline.",
        scores: { calvin: 2, beza: 1, bucer: 1 },
        dimensions: { discipline: 2, magisterial: 1 }
      },
      {
        text: "Use it to reform national worship and law.",
        scores: { cranmer: 2, hooker: 1 },
        dimensions: { nationalChurch: 3 }
      },
      {
        text: "Avoid using coercive power for the church.",
        scores: { menno: 3, smyth: 2, williams: 3 },
        dimensions: { libertyConscience: 3, separatist: 2 }
      },
      {
        text: "Resist oppressive religious coercion.",
        scores: { williams: 3, castellio: 2, coornhert: 2 },
        dimensions: { toleration: 2, libertyConscience: 3 }
      },
      {
        text: "Overturn corrupt rulers when divine justice demands it.",
        scores: { muntzer: 3 },
        dimensions: { radicalSocial: 3 }
      }
    ]
  },

  {
    id: "unity",
    title: "What kind of Protestant unity do you prefer?",
    prompt:
      "Protestants quickly disagreed with each other. What kind of unity, if any, should they seek?",
    answers: [
      {
        text: "Unity around the gospel, even if some ceremonies differ.",
        scores: { luther: 1, melanchthon: 2, bucer: 2 },
        dimensions: { gospelGrace: 2, irenic: 2 }
      },
      {
        text: "Unity requires doctrinal clarity.",
        scores: { flacius: 3, beza: 2, turretin: 2 },
        dimensions: { confessional: 3 }
      },
      {
        text: "Unity through Reformed confessional consensus.",
        scores: { calvin: 2, bullinger: 2, ursinus: 2 },
        dimensions: { confessional: 2, discipline: 1 }
      },
      {
        text: "Unity through a national church and shared liturgy.",
        scores: { cranmer: 2, hooker: 2 },
        dimensions: { nationalChurch: 2, liturgicalModeration: 2 }
      },
      {
        text: "Unity is found in true discipleship, not state churches.",
        scores: { menno: 2, smyth: 2, marpeck: 1 },
        dimensions: { gatheredChurch: 2, discipleship: 2 }
      },
      {
        text: "Unity of conscience is more important than uniform doctrine.",
        scores: { castellio: 3, coornhert: 2, williams: 2 },
        dimensions: { libertyConscience: 3, toleration: 2 }
      },
      {
        text: "Institutional unity is mostly an illusion.",
        scores: { franck: 3 },
        dimensions: { inwardSpirit: 3 }
      }
    ]
  },

  {
    id: "reason",
    title: "What is your view of reason?",
    prompt:
      "Reason could serve education, doctrinal precision, church order, toleration, or radical critique. Which role matters most?",
    answers: [
      {
        text: "Useful for education, but subordinate to gospel proclamation.",
        scores: { melanchthon: 3, luther: 1 },
        dimensions: { pastoral: 1, gospelGrace: 1 }
      },
      {
        text: "Useful for organizing doctrine carefully.",
        scores: { turretin: 3, beza: 2, ames: 2 },
        dimensions: { scholasticPrecision: 3, confessional: 1 }
      },
      {
        text: "Useful together with Scripture and tradition for church order.",
        scores: { hooker: 3 },
        dimensions: { traditionReason: 3 }
      },
      {
        text: "Essential for challenging inherited doctrines.",
        scores: { socinus: 3, servetus: 2 },
        dimensions: { rationalCritique: 3 }
      },
      {
        text: "Morally important for defending toleration.",
        scores: { castellio: 2, coornhert: 3, williams: 1 },
        dimensions: { toleration: 2, libertyConscience: 2 }
      },
      {
        text: "Dangerous if it replaces the Spirit.",
        scores: { franck: 2, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 2 }
      }
    ]
  },

  {
    id: "trinity",
    title: "What is your instinct about the Trinity?",
    prompt:
      "Most Protestant reformers retained classical Trinitarian doctrine, but some dissenters reopened the question.",
    answers: [
      {
        text: "The classical doctrine is biblical and non-negotiable.",
        scores: { luther: 2, calvin: 2, beza: 2, turretin: 2 },
        dimensions: { scripturalConfessional: 2, confessional: 2 }
      },
      {
        text: "It should be defended through careful theology.",
        scores: { melanchthon: 1, ursinus: 2, owen: 2, turretin: 1 },
        dimensions: { confessional: 2, scholasticPrecision: 2 }
      },
      {
        text: "It belongs within the inherited faith of the church.",
        scores: { hooker: 2, cranmer: 1 },
        dimensions: { traditionReason: 2, scripturalConfessional: 1 }
      },
      {
        text: "It should be reexamined radically from Scripture.",
        scores: { servetus: 3, socinus: 2 },
        dimensions: { rationalCritique: 3 }
      },
      {
        text: "The central issue is moral discipleship, not metaphysical doctrine.",
        scores: { socinus: 2, coornhert: 1, menno: 1 },
        dimensions: { discipleship: 2, rationalCritique: 1 }
      },
      {
        text: "Doctrinal disputes should not lead to persecution.",
        scores: { castellio: 3, williams: 2 },
        dimensions: { toleration: 3, libertyConscience: 2 }
      }
    ]
  },

  {
    id: "temperament",
    title: "What is your spiritual temperament?",
    prompt:
      "Beyond doctrine, which spiritual or intellectual temperament feels closest to you?",
    answers: [
      {
        text: "A troubled conscience seeking assurance.",
        scores: { luther: 3 },
        dimensions: { gospelGrace: 3 }
      },
      {
        text: "A scholarly teacher seeking clarity.",
        scores: { melanchthon: 2, ursinus: 2, ames: 1 },
        dimensions: { pastoral: 2, confessional: 1 }
      },
      {
        text: "A public reformer seeking a godly city.",
        scores: { zwingli: 3, bullinger: 1 },
        dimensions: { civicReform: 3 }
      },
      {
        text: "A pastor-theologian seeking disciplined order.",
        scores: { calvin: 3, bucer: 1 },
        dimensions: { discipline: 3, pastoral: 1 }
      },
      {
        text: "A systematic theologian seeking precision.",
        scores: { beza: 2, turretin: 3, owen: 2 },
        dimensions: { scholasticPrecision: 3, confessional: 2 }
      },
      {
        text: "A disciple seeking a pure gathered church.",
        scores: { menno: 3, smyth: 2, marpeck: 2 },
        dimensions: { gatheredChurch: 3, discipleship: 2 }
      },
      {
        text: "A spiritual outsider seeking inner truth.",
        scores: { franck: 3, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "A defender of conscience seeking toleration.",
        scores: { castellio: 3, williams: 3, coornhert: 2 },
        dimensions: { libertyConscience: 3, toleration: 3 }
      }
    ]
  },

  {
    id: "disagreement",
    title: "How do you respond to doctrinal disagreement?",
    prompt:
      "When Christians sharply disagree, what is your first instinct?",
    answers: [
      {
        text: "Return to the central gospel.",
        scores: { luther: 2, melanchthon: 1 },
        dimensions: { gospelGrace: 2, pastoral: 1 }
      },
      {
        text: "Debate publicly and reform according to Scripture.",
        scores: { zwingli: 2, bullinger: 1 },
        dimensions: { civicReform: 1, worshipPurity: 1 }
      },
      {
        text: "Clarify doctrine through confession and discipline.",
        scores: { calvin: 2, beza: 2, turretin: 2 },
        dimensions: { confessional: 3, discipline: 1 }
      },
      {
        text: "Seek mediation before division hardens.",
        scores: { bucer: 3, baxter: 2, melanchthon: 1 },
        dimensions: { irenic: 3, pastoral: 1 }
      },
      {
        text: "Separate peacefully if conscience requires.",
        scores: { menno: 2, smyth: 2, williams: 2 },
        dimensions: { libertyConscience: 2, separatist: 2 }
      },
      {
        text: "Permit disagreement where coercion would violate conscience.",
        scores: { castellio: 3, coornhert: 2, arminius: 1 },
        dimensions: { toleration: 3, libertyConscience: 2 }
      },
      {
        text: "Question whether institutional doctrine is itself the problem.",
        scores: { franck: 3 },
        dimensions: { inwardSpirit: 3 }
      }
    ]
  },

  {
    id: "christian_life",
    title: "What is the best model of Christian life?",
    prompt:
      "What image of Christian life do you find most compelling?",
    answers: [
      {
        text: "Faith receiving God’s promise.",
        scores: { luther: 3 },
        dimensions: { gospelGrace: 3 }
      },
      {
        text: "Learned piety and ordered doctrine.",
        scores: { melanchthon: 2, ursinus: 2, ames: 1 },
        dimensions: { pastoral: 1, confessional: 2 }
      },
      {
        text: "Publicly reformed worship and morals.",
        scores: { zwingli: 2, bullinger: 2 },
        dimensions: { civicReform: 2, worshipPurity: 2 }
      },
      {
        text: "Disciplined holiness under Word and elders.",
        scores: { calvin: 3, perkins: 2, owen: 1 },
        dimensions: { discipline: 3, discipleship: 1 }
      },
      {
        text: "Liturgical moderation within a historic church.",
        scores: { cranmer: 2, hooker: 3 },
        dimensions: { liturgicalModeration: 3, traditionReason: 2 }
      },
      {
        text: "Discipleship in a voluntary community.",
        scores: { menno: 3, marpeck: 2, smyth: 2 },
        dimensions: { gatheredChurch: 3, discipleship: 3 }
      },
      {
        text: "Inward spiritual freedom.",
        scores: { franck: 3, schwenckfeld: 2 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Conscience protected from coercion.",
        scores: { williams: 3, castellio: 2, coornhert: 2 },
        dimensions: { libertyConscience: 3, toleration: 2 }
      }
    ]
  },

  {
    id: "scholasticism",
    title: "What is your attitude toward later Protestant scholasticism?",
    prompt:
      "Later Protestant theologians developed increasingly precise systems of doctrine. How do you view that tendency?",
    answers: [
      {
        text: "It risks overcomplicating the gospel.",
        scores: { luther: 2, franck: 1 },
        dimensions: { gospelGrace: 1, inwardSpirit: 1 }
      },
      {
        text: "It is useful if it serves teaching and catechism.",
        scores: { melanchthon: 2, ursinus: 2 },
        dimensions: { pastoral: 2, confessional: 1 }
      },
      {
        text: "It is necessary for defending Reformed orthodoxy.",
        scores: { turretin: 3, beza: 2, owen: 2 },
        dimensions: { scholasticPrecision: 3, confessional: 3 }
      },
      {
        text: "It should be balanced with practical godliness.",
        scores: { perkins: 2, ames: 2, baxter: 3 },
        dimensions: { pastoral: 3, discipleship: 1 }
      },
      {
        text: "It can become rigid and pastorally harmful.",
        scores: { arminius: 2, baxter: 1, castellio: 1 },
        dimensions: { humanResponse: 2, pastoral: 1 }
      },
      {
        text: "It distracts from discipleship and community.",
        scores: { menno: 2, marpeck: 2 },
        dimensions: { discipleship: 2, gatheredChurch: 2 }
      }
    ]
  },

  {
    id: "holiness",
    title: "What role should holiness play in Protestant life?",
    prompt:
      "Some traditions emphasize assurance, some discipline, some practical divinity, and some holiness as the heart of Christian life.",
    answers: [
      {
        text: "Holiness follows from faith and the gospel promise.",
        scores: { luther: 2, melanchthon: 1 },
        dimensions: { gospelGrace: 2 }
      },
      {
        text: "Holiness should be cultivated through disciplined church life.",
        scores: { calvin: 2, perkins: 2, owen: 1 },
        dimensions: { discipline: 2, discipleship: 1 }
      },
      {
        text: "Holiness is practical godliness shaped by conscience and pastoral care.",
        scores: { perkins: 2, ames: 2, baxter: 3 },
        dimensions: { pastoral: 3, discipleship: 1 }
      },
      {
        text: "Holiness means visible discipleship in a gathered community.",
        scores: { menno: 3, marpeck: 2, smyth: 1 },
        dimensions: { discipleship: 3, gatheredChurch: 2 }
      },
      {
        text: "Holiness is inward transformation by the Spirit.",
        scores: { franck: 2, schwenckfeld: 2, denck: 1 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Holiness is central and should be pursued through grace-enabled discipline.",
        scores: { wesley: 3, arminius: 1, baxter: 1 },
        dimensions: { discipleship: 2, humanResponse: 2 }
      }
    ]
  },

  {
    id: "national_church",
    title: "What do you think of a national church?",
    prompt:
      "In England and elsewhere, reform often happened through national institutions. Is this good, dangerous, or secondary?",
    answers: [
      {
        text: "A national church can reform worship and teach the gospel broadly.",
        scores: { cranmer: 3, hooker: 2, luther: 1 },
        dimensions: { nationalChurch: 3, magisterial: 1 }
      },
      {
        text: "A national church is acceptable if it remains ordered by Scripture and reason.",
        scores: { hooker: 3, cranmer: 1 },
        dimensions: { traditionReason: 3, nationalChurch: 2 }
      },
      {
        text: "National churches easily become compromised; the true church should be gathered.",
        scores: { menno: 2, smyth: 3, williams: 2 },
        dimensions: { gatheredChurch: 2, separatist: 3 }
      },
      {
        text: "National churches are dangerous when they coerce conscience.",
        scores: { williams: 3, castellio: 2, coornhert: 2 },
        dimensions: { libertyConscience: 3, toleration: 2 }
      },
      {
        text: "The real issue is not national structure but inward spiritual truth.",
        scores: { franck: 2, schwenckfeld: 1 },
        dimensions: { inwardSpirit: 2 }
      },
      {
        text: "A national church should defend precise orthodoxy.",
        scores: { flacius: 2, beza: 1, turretin: 1 },
        dimensions: { confessional: 2, magisterial: 1 }
      }
    ]
  },

  {
    id: "radicalism",
    title: "What does radical reform mean to you?",
    prompt:
      "The word radical can mean many things: fast worship reform, social transformation, believers’ baptism, inward spirituality, or doctrinal revision.",
    answers: [
      {
        text: "Removing visible false worship quickly.",
        scores: { karlstadt: 3, zwingli: 1 },
        dimensions: { radicalVisible: 3, worshipPurity: 2 }
      },
      {
        text: "Confronting corrupt social and political power.",
        scores: { muntzer: 3 },
        dimensions: { radicalSocial: 3 }
      },
      {
        text: "Forming a gathered church of true believers.",
        scores: { grebel: 2, menno: 3, smyth: 2 },
        dimensions: { gatheredChurch: 3, believersBaptism: 2 }
      },
      {
        text: "Seeking inner spiritual truth beyond institutions.",
        scores: { franck: 3, schwenckfeld: 2, denck: 1 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "Reopening inherited doctrines to scriptural-rational critique.",
        scores: { servetus: 3, socinus: 3 },
        dimensions: { rationalCritique: 3 }
      },
      {
        text: "Defending conscience even against religious authorities.",
        scores: { castellio: 2, williams: 3, coornhert: 2 },
        dimensions: { libertyConscience: 3, toleration: 2 }
      }
    ]
  },

  {
    id: "pastoral_vs_polemical",
    title: "Should theology be more pastoral or polemical?",
    prompt:
      "Theologians often had to choose between mediation, pastoral care, and sharp doctrinal boundary-making.",
    answers: [
      {
        text: "Pastoral care should come first.",
        scores: { baxter: 3, bucer: 2, melanchthon: 1 },
        dimensions: { pastoral: 3, irenic: 1 }
      },
      {
        text: "Teaching and moderation should prevent unnecessary conflict.",
        scores: { melanchthon: 3, bucer: 2 },
        dimensions: { pastoral: 2, irenic: 3 }
      },
      {
        text: "Doctrinal error must be confronted sharply.",
        scores: { flacius: 3, beza: 2, turretin: 1 },
        dimensions: { confessional: 3 }
      },
      {
        text: "Precision matters, but it should serve the church.",
        scores: { ursinus: 2, ames: 2, owen: 1 },
        dimensions: { scholasticPrecision: 2, pastoral: 1 }
      },
      {
        text: "Polemic often becomes persecution.",
        scores: { castellio: 3, coornhert: 2 },
        dimensions: { toleration: 3 }
      },
      {
        text: "Institutional polemics miss inward truth.",
        scores: { franck: 3, schwenckfeld: 1 },
        dimensions: { inwardSpirit: 2 }
      }
    ]
  },

  {
    id: "anabaptist_diversity",
    title: "What kind of believers’ church appeals to you?",
    prompt:
      "If you are drawn to believers’ baptism or gathered-church ideas, which version fits best?",
    answers: [
      {
        text: "A peaceful, disciplined, nonviolent community.",
        scores: { menno: 3, marpeck: 2 },
        dimensions: { gatheredChurch: 3, discipleship: 2 }
      },
      {
        text: "An early break from civic Christendom and infant baptism.",
        scores: { grebel: 3, menno: 1 },
        dimensions: { believersBaptism: 3, separatist: 2 }
      },
      {
        text: "A learned, scriptural defense of believers’ baptism.",
        scores: { hubmaier: 3, grebel: 1 },
        dimensions: { believersBaptism: 2, rationalCritique: 1 }
      },
      {
        text: "A practical theology of community and discipleship.",
        scores: { marpeck: 3, menno: 1 },
        dimensions: { discipleship: 3, gatheredChurch: 2 }
      },
      {
        text: "A later separatist Baptist form of gathered church.",
        scores: { smyth: 3, williams: 1 },
        dimensions: { believersBaptism: 2, separatist: 2 }
      },
      {
        text: "I am not especially drawn to believers’ church ideas.",
        scores: { luther: 1, calvin: 1, hooker: 1 },
        dimensions: { magisterial: 1 }
      }
    ]
  },

  {
    id: "english_reform",
    title: "Which English Protestant tendency feels closest to you?",
    prompt:
      "If we include England, Protestantism ranges from Prayer Book reform to Puritan practical divinity to religious liberty.",
    answers: [
      {
        text: "Prayer Book reform and national Protestant liturgy.",
        scores: { cranmer: 3, hooker: 1 },
        dimensions: { nationalChurch: 3, liturgicalModeration: 2 }
      },
      {
        text: "Scripture, tradition, and reason in a reformed historic church.",
        scores: { hooker: 3 },
        dimensions: { traditionReason: 3, liturgicalModeration: 2 }
      },
      {
        text: "Puritan practical divinity and conscience.",
        scores: { perkins: 3, ames: 2 },
        dimensions: { pastoral: 2, discipleship: 1 }
      },
      {
        text: "High Reformed Puritan theology.",
        scores: { owen: 3, perkins: 1 },
        dimensions: { confessional: 2, predestination: 2 }
      },
      {
        text: "Moderate Puritan pastoral reform.",
        scores: { baxter: 3 },
        dimensions: { pastoral: 3, irenic: 1 }
      },
      {
        text: "Separatism and believers’ baptism.",
        scores: { smyth: 3 },
        dimensions: { separatist: 3, believersBaptism: 2 }
      },
      {
        text: "Religious liberty and separation of church and state.",
        scores: { williams: 3 },
        dimensions: { libertyConscience: 3, toleration: 2 }
      }
    ]
  },

  {
    id: "later_protestant",
    title: "Which later Protestant direction appeals to you?",
    prompt:
      "After the first Reformation generation, Protestant traditions developed in several directions. Which one attracts you most?",
    answers: [
      {
        text: "Precise Reformed scholastic orthodoxy.",
        scores: { turretin: 3, beza: 1 },
        dimensions: { scholasticPrecision: 3, confessional: 2 }
      },
      {
        text: "Puritan practical divinity.",
        scores: { perkins: 2, ames: 2, baxter: 1 },
        dimensions: { pastoral: 2, discipleship: 2 }
      },
      {
        text: "High Puritan Reformed theology.",
        scores: { owen: 3, turretin: 1 },
        dimensions: { confessional: 2, predestination: 2 }
      },
      {
        text: "Moderate pastoral Protestantism.",
        scores: { baxter: 3, bucer: 1 },
        dimensions: { pastoral: 3, irenic: 1 }
      },
      {
        text: "Conditional election and grace-enabled human response.",
        scores: { arminius: 3, wesley: 1 },
        dimensions: { humanResponse: 3 }
      },
      {
        text: "Holiness, revival, and practical discipleship.",
        scores: { wesley: 3, baxter: 1 },
        dimensions: { discipleship: 2, humanResponse: 2 }
      },
      {
        text: "Religious liberty and conscience.",
        scores: { williams: 3, castellio: 1 },
        dimensions: { libertyConscience: 3 }
      }
    ]
  },

  {
    id: "final_identity",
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
        text: "I want to organize practical church life and pastoral structures.",
        scores: { bugenhagen: 3, baxter: 1 },
        dimensions: { pastoral: 2, magisterial: 1 }
      },
      {
        text: "I want to defend strict Lutheran confessional clarity.",
        scores: { flacius: 3 },
        dimensions: { confessional: 3 }
      },
      {
        text: "I want to reform public worship by Scripture.",
        scores: { zwingli: 3 },
        dimensions: { worshipPurity: 3 }
      },
      {
        text: "I want stable Swiss Reformed consolidation.",
        scores: { bullinger: 3 },
        dimensions: { civicReform: 1, confessional: 1, pastoral: 1 }
      },
      {
        text: "I want Protestant mediation and unity.",
        scores: { bucer: 3 },
        dimensions: { irenic: 3, pastoral: 1 }
      },
      {
        text: "I want to build a disciplined Reformed church.",
        scores: { calvin: 3 },
        dimensions: { discipline: 3 }
      },
      {
        text: "I want to defend precise Reformed orthodoxy.",
        scores: { beza: 2, turretin: 3 },
        dimensions: { confessional: 3, scholasticPrecision: 2 }
      },
      {
        text: "I want international Reformed scholarship.",
        scores: { vermigli: 3 },
        dimensions: { confessional: 1, scholasticPrecision: 1 }
      },
      {
        text: "I want catechetical Reformed teaching.",
        scores: { ursinus: 3 },
        dimensions: { pastoral: 2, confessional: 1 }
      },
      {
        text: "I want a reformed church with liturgy, reason, and historical continuity.",
        scores: { hooker: 3, cranmer: 2 },
        dimensions: { traditionReason: 3, liturgicalModeration: 2 }
      },
      {
        text: "I want Puritan practical godliness.",
        scores: { perkins: 2, ames: 2, baxter: 1 },
        dimensions: { pastoral: 2, discipleship: 2 }
      },
      {
        text: "I want mature Reformed Puritan theology.",
        scores: { owen: 3 },
        dimensions: { confessional: 2, predestination: 2 }
      },
      {
        text: "I want a gathered church of believers.",
        scores: { menno: 3, smyth: 2, grebel: 1 },
        dimensions: { gatheredChurch: 3, believersBaptism: 2 }
      },
      {
        text: "I want learned Anabaptist reform.",
        scores: { hubmaier: 3, marpeck: 1 },
        dimensions: { believersBaptism: 2, rationalCritique: 1 }
      },
      {
        text: "I want inward spiritual Christianity.",
        scores: { franck: 3, schwenckfeld: 2, denck: 1 },
        dimensions: { inwardSpirit: 3 }
      },
      {
        text: "I want to challenge inherited doctrine through reason and Scripture.",
        scores: { servetus: 2, socinus: 3 },
        dimensions: { rationalCritique: 3 }
      },
      {
        text: "I want to defend conscience and religious liberty.",
        scores: { williams: 3, castellio: 3, coornhert: 2 },
        dimensions: { libertyConscience: 3, toleration: 3 }
      },
      {
        text: "I want to preserve grace while affirming human response.",
        scores: { arminius: 3, wesley: 1 },
        dimensions: { humanResponse: 3 }
      },
      {
        text: "I want holiness, revival, and grace-enabled discipleship.",
        scores: { wesley: 3, arminius: 1 },
        dimensions: { discipleship: 2, humanResponse: 2 }
      }
    ]
  }
];
