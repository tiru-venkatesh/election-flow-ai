/**
 * aiResponses.js
 * Predefined AI chat responses mapped to keywords.
 * Each response is structured as: intro, keyPoints (array), and example.
 * The ChatBox component renders these in a consistent format.
 */

export const AI_RESPONSES = [
  {
    keywords: ["register", "registration", "sign up", "eligible", "roll", "voter id"],
    response: {
      intro:
        "**Voter Registration** is like creating an account before you can use an app — you can't skip it!",
      keyPoints: [
        "It's the government's way of building an official list of who can legally vote",
        "Prevents fraud: stops the same person from voting multiple times",
        "In India, you register at voters.eci.gov.in once you turn 18",
        "Some countries (like Australia) auto-register citizens; others require you to do it yourself",
      ],
      example:
        "💡 **Real talk:** In the 2020 US election, millions of eligible citizens couldn't vote because they forgot to register before the deadline. Registration deadlines are strict — sometimes 30 days before election day!",
    },
  },
  {
    keywords: ["campaign", "rally", "advertis", "manifesto", "promise", "debate", "party"],
    response: {
      intro:
        "**Campaigning** is basically candidates going on their biggest job interview ever — except *you* and millions of other citizens are the interviewers!",
      keyPoints: [
        "Candidates use rallies, debates, social media, and door-to-door visits to share their vision",
        "A 'manifesto' is like a written contract — candidates promise what they'll do if elected",
        "Watch out for misleading ads and fake news — always fact-check claims!",
        "Campaign finance laws exist to prevent the richest person from simply 'buying' an election",
      ],
      example:
        "💡 **Real talk:** In the 2024 US election, candidates spent over $10 billion combined. A single viral debate clip could shift national polls overnight — proving that *what you say* matters more than *how much you spend*.",
    },
  },
  {
    keywords: ["vot", "ballot", "booth", "secret", "evm", "polling", "cast"],
    response: {
      intro:
        "**Voting** is your superpower as a citizen — and it only takes about 5 minutes to use it!",
      keyPoints: [
        "Show your Voter ID, collect your ballot, and mark your choice in a private booth",
        "Your vote is completely secret — even election officials can't see who you voted for",
        "In India, EVMs (Electronic Voting Machines) record votes digitally and tamper-proof",
        "In some countries voting is compulsory (Belgium, Australia) — you get fined for not voting!",
      ],
      example:
        "💡 **Real talk:** The secret ballot was invented in Australia in 1856, which is why it's sometimes called the 'Australian ballot'. Before that, people voted publicly — bosses could pressure workers to vote a certain way!",
    },
  },
  {
    keywords: ["count", "result", "winner", "tally", "recount", "declare", "concede", "margin"],
    response: {
      intro:
        "**Counting & Results** is where every vote — including yours — finally gets its moment in the spotlight.",
      keyPoints: [
        "Counting is done by officials and observed by representatives from ALL competing parties",
        "Results are announced constituency by constituency before a final national tally",
        "The losing candidate must formally 'concede' — accept the result — for democracy to work",
        "A recount is triggered when the margin of victory is extremely thin (sometimes just hundreds of votes!)",
      ],
      example:
        "💡 **Real talk:** In the 2000 US election, George W. Bush beat Al Gore in Florida by just 537 votes out of 6 million — triggering a 36-day recount and a Supreme Court case. That's how close elections can get!",
    },
  },
  {
    keywords: ["tie", "draw", "equal", "same votes", "deadlock"],
    response: {
      intro: "Great question! **Tied elections** are rare but do happen — and each country has its own wild tiebreaker rule.",
      keyPoints: [
        "In some US local elections, tied races have been decided by drawing a name from a hat!",
        "Some countries hold a second 'runoff' election between just the tied candidates",
        "In India, a tied result triggers an immediate fresh election in that constituency",
        "The tiebreaker method is always defined in law *before* the election — never decided after",
      ],
      example:
        "💡 **Real talk:** In 2017, a Virginia state house race ended in a 11,608–11,608 tie. They literally drew a name from a bowl — and it flipped control of the entire state legislature!",
    },
  },
  {
    keywords: ["democracy", "what is", "how does", "explain", "work", "system"],
    response: {
      intro:
        "**Democracy** literally means 'rule by the people' (from Greek: *demos* = people, *kratos* = power). Here's the big picture:",
      keyPoints: [
        "Citizens elect representatives who make laws and decisions on their behalf",
        "Regular elections ensure leaders stay accountable — they can be voted out!",
        "Independent courts, free press, and opposition parties keep power balanced",
        "There are 195 countries in the world; about 167 hold some form of elections",
      ],
      example:
        "💡 **Real talk:** The world's oldest democracy is Athens, Greece (around 507 BCE) — but only free men could vote! True universal suffrage (all adults voting) is surprisingly recent — India achieved it in 1950, women got full US voting rights in 1920.",
    },
  },
  {
    keywords: ["india", "lok sabha", "eci", "election commission", "general election"],
    response: {
      intro: "India runs the **world's largest democratic election** — and the numbers are staggering:",
      keyPoints: [
        "543 Lok Sabha seats are contested; a party needs 272+ to form a majority government",
        "The Election Commission of India (ECI) is a fully independent body — no government interference",
        "Over 1 million polling stations are set up, including in the most remote locations",
        "The entire process uses EVMs — India phased out paper ballots in 2004 for efficiency",
      ],
      example:
        "💡 **Real talk:** For the 2024 Indian General Election, EVMs were transported by helicopter to a single voter — a forest officer living alone deep in the Gir forest — because every vote counts, no matter where you live.",
    },
  },
];

/**
 * Default fallback response when no keyword matches
 */
export const DEFAULT_RESPONSE = {
  intro: "That's a great question about elections! Here's what I can help you with:",
  keyPoints: [
    "How **voter registration** works and why it matters",
    "What candidates do during **campaigning** (and how to spot fake promises!)",
    "The **voting process** — what actually happens inside the booth",
    "How **votes are counted** and results are declared",
    "Specific questions about Indian or US elections",
  ],
  example:
    "💡 **Try asking:** 'How does voting work?', 'What is a manifesto?', 'What happens if there's a tie?', or 'Tell me about India's election system.'",
};

/**
 * Quick-question suggestions shown above the chat input
 */
export const QUICK_QUESTIONS = [
  "How does voter registration work?",
  "Is my vote really secret?",
  "What happens if votes are tied?",
  "Tell me about India's elections",
  "What is a manifesto?",
  "How does vote counting work?",
];
