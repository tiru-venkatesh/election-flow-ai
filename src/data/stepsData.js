/**
 * stepsData.js
 * Central data file for all 4 election steps.
 * Each step has: id, icon, name, tag, explanation, bullets, and example.
 * Keeping data separate from UI makes the app easy to update.
 */

export const STEPS = [
  {
    id: 0,
    icon: "📝",
    name: "Voter Registration",
    tag: "Step 1 of 4",
    color: "from-brand-400/20 to-brand-500/5",
    accentColor: "text-brand-200",
    explanation:
      "Before you can vote, you need to sign up — like creating an account before using an app. Voter registration is how the government builds an official list of everyone allowed to vote. It stops people from voting twice and ensures only eligible citizens participate. Think of it as getting your name on the 'official guest list' before the big party.",
    bullets: [
      "Fill out a registration form with your name, age, address, and ID proof",
      "The government verifies your eligibility — right age, citizenship, and no disqualifications",
      "You receive a Voter ID card — your official 'ticket' to the polling booth",
    ],
    example:
      "In India, when a teenager turns 18, they can register at voters.eci.gov.in to get their name added to the Electoral Roll. Without this step, they simply can't vote — even if they show up at the booth on election day!",
  },
  {
    id: 1,
    icon: "📣",
    name: "Campaigning",
    tag: "Step 2 of 4",
    color: "from-amber-500/20 to-amber-600/5",
    accentColor: "text-amber-300",
    explanation:
      "Campaigning is when candidates go out and try to convince you to vote for them — like the world's biggest job interview where millions of citizens are the interviewers. They make speeches, run ads, shake hands, and publish 'manifestos' listing their promises. Your job is to listen carefully, fact-check, and decide who you actually trust with power.",
    bullets: [
      "Candidates announce their vision and hold public rallies, debates, and town halls",
      "Political parties run ads on TV, social media, radio, and put up posters everywhere",
      "Voters research candidates' track records, promises, and past performance",
    ],
    example:
      "During the 2024 US Presidential election, candidates spent over $10 billion combined on campaigning. A single 90-minute debate could shift national polls by several percentage points — showing how powerful honest communication is in democracy.",
  },
  {
    id: 2,
    icon: "🗳️",
    name: "Voting",
    tag: "Step 3 of 4",
    color: "from-blue-500/20 to-blue-600/5",
    accentColor: "text-blue-300",
    explanation:
      "Election Day! This is where everything leads. You walk into a polling booth — a private curtained area — mark your choice, and your vote is counted. In most democracies, your vote is completely secret. Nobody can know who you voted for. This secrecy is crucial so nobody can pressure, bribe, or threaten you into changing your choice.",
    bullets: [
      "Show your Voter ID at the polling station and get your ballot paper or EVM access",
      "Enter the private booth and mark your choice — completely secret and yours alone",
      "Your ballot is sealed and secured — your voice is now permanently on record!",
    ],
    example:
      "In India's 2024 General Election, over 640 million people voted across 1 million+ polling stations in just 44 days — the largest democratic exercise in human history. Even remote Himalayan villages and tiny islands got their own dedicated polling booths!",
  },
  {
    id: 3,
    icon: "📊",
    name: "Counting & Results",
    tag: "Step 4 of 4",
    color: "from-purple-500/20 to-purple-600/5",
    accentColor: "text-purple-300",
    explanation:
      "After all votes are cast, officials count every single one — and this must be done accurately, fairly, and in public view. Representatives from all parties watch to ensure no cheating. Once every vote is tallied, the candidate with the most votes wins. The loser must accept the result (called a 'concession'), and the winner is sworn into office — democracy has spoken.",
    bullets: [
      "Ballot boxes are opened and votes are counted under strict multi-party supervision",
      "Results from each constituency are compiled, verified, and officially declared",
      "The winner is sworn in — a peaceful transfer of power completes the cycle",
    ],
    example:
      "In the 2000 US Presidential election between Bush and Gore, Florida's result was decided by just 537 votes out of 6 million cast — triggering weeks of recounts and court battles. It proved to the entire world that every single vote genuinely matters.",
  },
];
