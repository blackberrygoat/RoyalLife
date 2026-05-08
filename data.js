// === ROYALLIFE DATA ===

const KINGDOMS = {
  britannia: { name: "Britannia", emoji: "🏰", currency: "£", language: "English" },
  franconia: { name: "Franconia", emoji: "⚜️", currency: "₣", language: "French" },
  iberia: { name: "Iberia", emoji: "🌞", currency: "₧", language: "Spanish" },
  nordheim: { name: "Nordheim", emoji: "❄️", currency: "Kr", language: "Norse" },
  orientalis: { name: "Orientalis", emoji: "🌸", currency: "¥", language: "Eastern" }
};

const TITLE_NAMES = {
  male: {
    prince: ["Prince", "Crown Prince", "Regent Prince"],
    duke: ["Duke", "Grand Duke", "Archduke"],
    noble: ["Lord", "Baron", "Count"]
  },
  female: {
    prince: ["Princess", "Crown Princess", "Regent Princess"],
    duke: ["Duchess", "Grand Duchess", "Archduchess"],
    noble: ["Lady", "Baroness", "Countess"]
  }
};

const TITLE_PROGRESSION = {
  male: { noble: "Count", duke: "Grand Duke", prince: "King" },
  female: { noble: "Countess", duke: "Grand Duchess", prince: "Queen" }
};

const SEASONS = [
  { name: "Spring of Your Birth", emoji: "🌸", days: 26 },
  { name: "Summer of Childhood", emoji: "☀️", days: 28 },
  { name: "Autumn of Learning", emoji: "🍂", days: 30 },
  { name: "Winter of Trials", emoji: "❄️", days: 25 }
];

const AGE_EVENTS = {
  0: [
    { text: "You were born into the royal family, greeted by trumpets and celebration.", type: "royal" },
    { text: "The court astrologer declared you would bring glory to the kingdom.", type: "special" }
  ],
  1: [
    { text: "You spoke your first word. The court erupted in applause.", type: "royal" },
    { text: "You took your first steps across the marble palace floors.", type: "positive" }
  ],
  2: [
    { text: "You discovered the royal kitchens and ate an entire tart meant for the king.", type: "positive" },
    { text: "Your nursemaid, {name}, became your closest companion.", type: "positive" }
  ],
  3: [
    { text: "You played in the royal gardens and befriended a stray cat.", type: "positive" },
    { text: "You threw a tantrum and accidentally knocked over a priceless vase.", type: "negative" }
  ],
  5: [
    { text: "You began your royal education under Master {name}.", type: "royal" },
    { text: "You learned the names of all the noble houses.", type: "positive" }
  ],
  7: [
    { text: "You began sword training with the royal guard captain.", type: "royal" },
    { text: "You sneaked into the treasury and tried on the crown. It fell over your eyes.", type: "special" }
  ],
  10: [
    { text: "Your first official royal portrait was painted.", type: "royal" },
    { text: "You attended your first state banquet and had to sit through a 4-hour speech.", type: "negative" }
  ],
  13: [
    { text: "You were introduced to the foreign ambassadors at court.", type: "royal" },
    { text: "You started secretly writing poetry about the kingdom.", type: "positive" }
  ],
  16: [
    { text: "You received your royal signet ring — your seal of authority.", type: "royal" },
    { text: "You passed your riding examination and received your first warhorse.", type: "positive" }
  ],
  18: [
    { text: "You were declared an adult member of the royal family.", type: "royal" },
    { text: "You attended your first council meeting as an official observer.", type: "royal" }
  ],
  21: [
    { text: "You hosted your first royal banquet as the primary host.", type: "royal" },
    { text: "You led your first diplomatic mission to a neighboring lord.", type: "special" }
  ],
  25: [
    { text: "Rumors spread that a rival noble house is plotting against you.", type: "negative" },
    { text: "You commissioned a new wing of the palace in your name.", type: "royal" }
  ],
  30: [
    { text: "Your reputation throughout the kingdom grows stronger.", type: "prestige" },
    { text: "You celebrated 30 years with a grand royal feast.", type: "royal" }
  ],
  40: [
    { text: "The elder advisors look to you for wisdom in council.", type: "prestige" },
    { text: "Your portrait now hangs in the great hall alongside your ancestors.", type: "royal" }
  ],
  50: [
    { text: "Half a century of royal life behind you — the people sing songs of your reign.", type: "royal" },
    { text: "You begin writing your royal memoirs.", type: "positive" }
  ],
  60: [
    { text: "Your silver hair is said to give you the look of a wise sage-king.", type: "prestige" }
  ],
  70: [
    { text: "Poets compose ballads of your legendary life.", type: "special" },
    { text: "You visit the royal crypts and reflect on your legacy.", type: "negative" }
  ]
};

const RANDOM_EVENTS = [
  {
    id: "plague",
    emoji: "🦠",
    title: "Plague in the Eastern Provinces",
    body: "A mysterious illness has swept through the eastern provinces. The people look to you for leadership.",
    minAge: 16,
    choices: [
      { text: "Send royal healers and gold immediately", effect: { happiness: 10, gold: -500, prestige: 8 }, outcome: "Your swift action is praised. The plague is contained." },
      { text: "Quarantine the region", effect: { happiness: -5, prestige: 3, health: 2 }, outcome: "The region is sealed. The plague slows but the people resent the isolation." },
      { text: "Ignore it and hope it passes", effect: { happiness: -15, prestige: -10, health: -5 }, outcome: "Your inaction is condemned. Many perish." }
    ]
  },
  {
    id: "marriage_proposal",
    emoji: "💍",
    title: "A Royal Marriage Proposal",
    body: "An emissary arrives from a neighboring kingdom with a marriage proposal that could forge a powerful alliance.",
    minAge: 18,
    maxUses: 1,
    choices: [
      { text: "Accept the proposal", effect: { happiness: 5, prestige: 15, gold: 2000 }, outcome: "The kingdoms are united in celebration. A grand wedding is planned.", spawnRelationship: true },
      { text: "Request more time to consider", effect: { prestige: -2 }, outcome: "The emissary departs, promising to return with patience." },
      { text: "Decline with a diplomatic gift", effect: { gold: -300, prestige: 5 }, outcome: "Your gracious decline keeps relations warm." }
    ]
  },
  {
    id: "tournament",
    emoji: "⚔️",
    title: "The Grand Royal Tournament",
    body: "A great tournament has been announced. Knights from across the land will compete for honor and gold.",
    minAge: 14,
    choices: [
      { text: "Compete in the joust yourself", effect: { happiness: 15, health: -5, prestige: 10 }, outcome: "You ride with valor! The crowd cheers your name." },
      { text: "Sponsor a favored champion", effect: { gold: -200, prestige: 8, happiness: 8 }, outcome: "Your champion fights brilliantly, bringing glory to your house." },
      { text: "Watch from the royal box and enjoy the feast", effect: { happiness: 10, smarts: 2 }, outcome: "You enjoy a magnificent day of sport and splendor." }
    ]
  },
  {
    id: "spy_network",
    emoji: "🕵️",
    title: "Intelligence Report",
    body: "Your spymaster brings alarming news — a neighboring house may be conspiring against your throne.",
    minAge: 18,
    choices: [
      { text: "Expand the royal spy network", effect: { gold: -800, prestige: 5, smarts: 5 }, outcome: "Your intelligence network grows stronger. You are better informed." },
      { text: "Confront the noble house directly", effect: { prestige: -5, happiness: 10 }, outcome: "The confrontation is tense but clears the air." },
      { text: "Invite them to court to observe them", effect: { smarts: 8, happiness: 5 }, outcome: "Keeping enemies close proves wise — you learn much about their intentions." }
    ]
  },
  {
    id: "harvest_failure",
    emoji: "🌾",
    title: "The Great Harvest Failure",
    body: "Drought and blight have devastated this year's harvest. The peasants face famine.",
    minAge: 16,
    choices: [
      { text: "Open the royal granaries", effect: { happiness: 20, gold: -1000, prestige: 12 }, outcome: "The people call you the Merciful. Your granaries feed thousands." },
      { text: "Reduce the grain tax temporarily", effect: { happiness: 10, gold: -400, prestige: 8 }, outcome: "The reduced burden provides relief. The people are grateful." },
      { text: "Maintain the normal tithe", effect: { happiness: -20, prestige: -15, gold: 500 }, outcome: "The coffers are maintained but your reputation suffers greatly." }
    ]
  },
  {
    id: "dragon_sighting",
    emoji: "🐉",
    title: "Dragon Sighted Near the Mountain Pass",
    body: "A great dragon has been spotted terrorizing villages near the northern pass. The people beg for royal protection.",
    minAge: 16,
    choices: [
      { text: "Lead a royal hunting party", effect: { happiness: 20, health: -10, prestige: 20 }, outcome: "You face the beast with courage! Songs will be sung of this day." },
      { text: "Hire a guild of dragonslayers", effect: { gold: -2000, prestige: 10 }, outcome: "The guild dispatches the beast. Expensive, but effective." },
      { text: "Negotiate and offer tribute", effect: { gold: -500, smarts: 8, prestige: 5 }, outcome: "Surprisingly, the dragon accepts. An uneasy peace is made." }
    ]
  },
  {
    id: "royal_feast",
    emoji: "🍖",
    title: "Grand Royal Banquet",
    body: "The time has come to host a feast that will be remembered for generations.",
    minAge: 18,
    choices: [
      { text: "Spare no expense — invite all nobles", effect: { happiness: 20, gold: -1500, prestige: 15 }, outcome: "The feast is legendary. Bards will sing of it for decades." },
      { text: "A modest but tasteful gathering", effect: { happiness: 10, gold: -400, prestige: 8 }, outcome: "A dignified evening that wins you admiration for your restraint." },
      { text: "Let the steward handle it", effect: { happiness: 5, gold: -200 }, outcome: "A forgettable meal. At least you saved money." }
    ]
  },
  {
    id: "merchant_deal",
    emoji: "🤝",
    title: "A Merchant Prince Seeks an Audience",
    body: "A fabulously wealthy merchant from the spice routes requests royal patronage in exchange for enormous profit sharing.",
    minAge: 18,
    choices: [
      { text: "Grant the royal charter", effect: { gold: 3000, prestige: 5, happiness: 5 }, outcome: "Gold flows into the treasury. A lucrative partnership begins." },
      { text: "Negotiate for a bigger cut", effect: { gold: 1500, smarts: 5 }, outcome: "Your sharp bargaining earns you more, though the merchant is less pleased." },
      { text: "Decline — merchants smell of fish", effect: { prestige: 2, happiness: 5 }, outcome: "Your royal dignity is maintained. The court appreciates your standards." }
    ]
  },
  {
    id: "astrologer",
    emoji: "🔮",
    title: "The Royal Astrologer's Prophecy",
    body: "The court astrologer delivers a prophecy: 'A great trial approaches. How you face it will define your legacy.'",
    minAge: 15,
    choices: [
      { text: "Heed the warning and prepare", effect: { smarts: 10, happiness: -5, prestige: 5 }, outcome: "You spend weeks in preparation. Whatever comes, you will be ready." },
      { text: "Dismiss it as superstition", effect: { smarts: -3, happiness: 5 }, outcome: "You sleep soundly, unbothered by prophecy. Perhaps wisely so." },
      { text: "Reward the astrologer with gold", effect: { gold: -300, happiness: 10, prestige: 3 }, outcome: "The astrologer is delighted and promises to watch the stars closely for you." }
    ]
  },
  {
    id: "illness",
    emoji: "🤒",
    title: "A Royal Ailment",
    body: "You have fallen ill with a mysterious fever. The royal physicians argue over the diagnosis.",
    minAge: 8,
    choices: [
      { text: "Trust the royal physician's herbal remedy", effect: { health: 10, happiness: -5 }, outcome: "The foul-tasting remedy works. You recover within a week." },
      { text: "Summon a foreign healer", effect: { gold: -500, health: 15 }, outcome: "The foreign healer's treatment is revolutionary. You recover fully." },
      { text: "Rest and drink plenty of broth", effect: { health: 5, happiness: 5 }, outcome: "Rest proves the best medicine. You recover slowly but steadily." }
    ]
  }
];

const COURT_ROLES = [
  { title: "Lord Chamberlain", emoji: "📜", desc: "Oversee palace operations", salary: 200, prestige: 5 },
  { title: "Marshal of the Realm", emoji: "⚔️", desc: "Command the royal armies", salary: 350, prestige: 10 },
  { title: "Royal Treasurer", emoji: "💰", desc: "Manage kingdom finances", salary: 400, prestige: 8 },
  { title: "Lord High Steward", emoji: "🏛️", desc: "Administer royal estates", salary: 300, prestige: 7 },
  { title: "Master of Ceremonies", emoji: "🎭", desc: "Plan royal events", salary: 150, prestige: 4 }
];

const ACTIVITIES = [
  {
    category: "Warfare",
    items: [
      { name: "Sword Training", emoji: "⚔️", desc: "Train with the royal guard", cost: 0, effect: { health: 5, prestige: 2 } },
      { name: "War Games", emoji: "🏹", desc: "Lead mock battle exercises", cost: 100, effect: { prestige: 8, smarts: 3 } },
      { name: "Conquer a Village", emoji: "🔥", desc: "Annex a nearby settlement by force", cost: 500, effect: { prestige: 15, happiness: -10, gold: 1000 } },
      { name: "Crusade", emoji: "✝️", desc: "Lead a holy war for glory and territory", cost: 2000, effect: { prestige: 30, health: -15, gold: 5000 } }
    ]
  },
  {
    category: "Diplomacy",
    items: [
      { name: "Send Gifts to Allies", emoji: "🎁", desc: "Strengthen relations with noble houses", cost: 300, effect: { prestige: 10, happiness: 5 } },
      { name: "Host Foreign Dignitaries", emoji: "🤝", desc: "Welcome foreign ambassadors", cost: 500, effect: { prestige: 12, smarts: 5 } },
      { name: "Sign a Peace Treaty", emoji: "📜", desc: "End hostilities with a rival house", cost: 200, effect: { happiness: 15, prestige: 8 } },
      { name: "Arrange a Royal Marriage", emoji: "💍", desc: "Secure a political alliance through marriage", cost: 1000, effect: { prestige: 20, gold: 3000 } }
    ]
  },
  {
    category: "Education & Arts",
    items: [
      { name: "Study Royal History", emoji: "📚", desc: "Learn from the chronicles of past rulers", cost: 0, effect: { smarts: 8, prestige: 3 } },
      { name: "Commission a Painting", emoji: "🎨", desc: "Immortalize yourself in art", cost: 400, effect: { looks: 5, prestige: 6 } },
      { name: "Attend the Opera", emoji: "🎭", desc: "Enjoy a royal performance", cost: 150, effect: { happiness: 12, looks: 3 } },
      { name: "Philosophy Lessons", emoji: "🦉", desc: "Study under a great scholar", cost: 200, effect: { smarts: 12 } }
    ]
  },
  {
    category: "Leisure",
    items: [
      { name: "Royal Hunt", emoji: "🦌", desc: "Hunt in the royal forests", cost: 50, effect: { happiness: 10, health: 5 } },
      { name: "Grand Feast", emoji: "🍖", desc: "Host a lavish celebration", cost: 600, effect: { happiness: 20, prestige: 5 } },
      { name: "Falconry", emoji: "🦅", desc: "Train with your royal falcons", cost: 0, effect: { happiness: 8, looks: 2 } },
      { name: "Horse Racing", emoji: "🏇", desc: "Compete in the royal races", cost: 100, effect: { happiness: 12, health: 3 } }
    ]
  },
  {
    category: "Kingdom Management",
    items: [
      { name: "Collect Royal Taxes", emoji: "💰", desc: "Enforce the tithe from your lands", cost: 0, effect: { gold: 800, happiness: -5 } },
      { name: "Build New Roads", emoji: "🛤️", desc: "Improve trade routes", cost: 1500, effect: { prestige: 12, gold: 500 } },
      { name: "Fund the Church", emoji: "⛪", desc: "Make a generous donation", cost: 500, effect: { happiness: 15, prestige: 10 } },
      { name: "Expand the Palace", emoji: "🏰", desc: "Add a new wing to the palace", cost: 3000, effect: { prestige: 20, looks: 5 } }
    ]
  }
];

const PROPERTIES = [
  { name: "Country Manor", emoji: "🏡", cost: 2000, income: 100, desc: "A modest estate in the countryside" },
  { name: "Hunting Lodge", emoji: "🌲", cost: 1500, income: 60, desc: "Deep in the royal forest" },
  { name: "Coastal Castle", emoji: "🏰", cost: 8000, income: 400, desc: "Commanding the sea routes" },
  { name: "Mountain Fortress", emoji: "⛰️", cost: 12000, income: 600, desc: "Impregnable highland stronghold" },
  { name: "Merchant District", emoji: "🏪", cost: 5000, income: 500, desc: "Income from a bustling trade district" },
  { name: "Royal Fleet", emoji: "⚓", cost: 15000, income: 1000, desc: "A fleet of trading vessels" }
];

const NOBLE_NAMES_MALE = [
  "Edmund", "Aldric", "Godfrey", "Percival", "Tristan", "Roland", "Baldwin", 
  "Reginald", "Geoffrey", "Leopold", "Maximilian", "Alistair", "Caspian", "Dorian"
];
const NOBLE_NAMES_FEMALE = [
  "Isolde", "Matilda", "Guinevere", "Eleanor", "Rosalind", "Vivienne", "Celestine",
  "Arabella", "Seraphina", "Constance", "Millicent", "Adeline", "Genevieve", "Beatrix"
];

function randomName(gender) {
  const pool = gender === 'male' ? NOBLE_NAMES_MALE : NOBLE_NAMES_FEMALE;
  return pool[Math.floor(Math.random() * pool.length)];
}

function randomFrom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
