// ═══════════════════════════════════════════════════════
// PROVERBS — African & Diaspora Wisdom
// Curated by Ahsir Wright
// ═══════════════════════════════════════════════════════
const PROVERBS = [
  // ── GOVERNANCE & LEADERSHIP ────────────────────────
  { text:"Mbôngi yakôndwa ntungasani ka nkote ko.", source:"Kikongo Proverb", category:"gov", meaning:"A Mbôngi where self-criticism is not tolerated is an inconceivable political institution. Governance without accountability destroys itself." },
  { text:"Kânda diakôndwa mbôngi difwîdi.", source:"Kikongo Proverb", category:"gov", meaning:"A community without the Mbôngi is subject to death. Without its central governing institution, a people cannot survive as a people." },
  { text:"Mfûndu za mbôngi ka zisûmbwanga ko.", source:"Kikongo Proverb", category:"gov", meaning:"The commissions of the Mbôngi are incorruptible. True community governance cannot be bought." },
  { text:"A powerful people will never teach a powerless people how to take their power.", source:"John Henrik Clarke", category:"gov", meaning:"Liberation must be self-generated. No oppressor will hand you the tools of your freedom." },
  { text:"10% can only control 90% if they keep the 90% out of their minds.", source:"Amos Wilson", category:"gov", meaning:"Mental colonization is the foundation of physical control. Political consciousness is the first act of resistance." },
  { text:"Black faces in high places on behalf of white racists.", source:"Caribbean Proverb", category:"gov", meaning:"Representation without power is decoration. What matters is not who holds office but whose interests they serve." },
  { text:"Enemies don't share heroes.", source:"African Proverb", category:"gov", meaning:"A people with a common history know who their heroes are. When a people can't name their own heroes, they've lost their cultural memory." },
  { text:"If two brothers fight, it's the stranger who inherits the land.", source:"African Proverb", category:"gov", meaning:"Internal division is the primary tool of conquest. Black-on-Black conflict serves those who want to take what belongs to us." },
  { text:"When the axe entered the forest, the trees said: look, the handle is one of us.", source:"Yoruba Proverb", category:"gov", meaning:"Colonialism was made possible by African collaborators. The weapon that destroys a people is often built from among them." },
  { text:"An army of sheep led by a lion can defeat an army of lions led by sheep.", source:"African Proverb", category:"gov", meaning:"Leadership quality matters more than raw numbers or individual strength. Collective vision under strong direction is unbeatable." },

  // ── KNOWLEDGE & EDUCATION ────────────────────────
  { text:"The role of the teacher is to open the door; the student's job is to walk through it.", source:"African Proverb", category:"edu", meaning:"Education is a collaboration — the teacher creates the opportunity, but the student must take initiative and responsibility for their own learning." },
  { text:"Knowledge is like a garden, if it is not cultivated, it cannot be harvested.", source:"Akan Proverb", category:"edu", meaning:"Knowledge requires active tending. Reading, studying, and applying what you learn are ongoing responsibilities, not one-time events." },
  { text:"When an old man dies, a library burns to the ground.", source:"African Proverb", category:"edu", meaning:"Oral tradition carries irreplaceable knowledge. Elders are living archives. Their loss is a community's intellectual catastrophe." },
  { text:"When an old woman dies, a library burns to the ground.", source:"Malian Proverb", category:"edu", meaning:"Women are central carriers of cultural knowledge, history, and wisdom. Their passing is equally catastrophic to community memory." },
  { text:"He who learns, teaches.", source:"Ethiopian Proverb", category:"edu", meaning:"Knowledge is meant to be shared. Those who acquire it have a responsibility to pass it on — this is how community survives." },
  { text:"One who knows proverbs knows the wisdom of their ancestors.", source:"African Proverb", category:"edu", meaning:"Proverbs are compressed ancestral knowledge. Knowing them means knowing your people's accumulated wisdom across generations." },
  { text:"The wise person who ceases to learn ceases to be wise.", source:"African Proverb", category:"edu", meaning:"Wisdom is not a destination — it's a practice. Stopping learning means losing the very thing that made you wise." },
  { text:"If you don't know your history, anyone can make a fool out of you.", source:"African Proverb", category:"edu", meaning:"Historical ignorance is a vulnerability. Those who control the past control the present." },
  { text:"Reading, like training, is not just that you did it — it is the intensity at which you do it that matters.", source:"T'Shango Mbilishaka", category:"edu", meaning:"Passive consumption of information is not education. Deep, engaged study is what transforms knowledge into power." },
  { text:"They have to work hard to make you dumb.", source:"Amos Wilson", category:"edu", meaning:"Ignorance in an oppressed population is not natural — it is manufactured. The miseducation system requires constant effort to maintain." },
  { text:"All history is a current event.", source:"John Henrik Clarke", category:"edu", meaning:"History is not the past — it is the context for everything happening now. Understanding history is understanding the present." },

  // ── UNITY & COMMUNITY ────────────────────────
  { text:"If you want to go fast, go alone. If you want to go far, go together.", source:"African Proverb", category:"unity", meaning:"Individual speed is no substitute for collective endurance. Sustainable progress requires community." },
  { text:"The poorest man in this world is not the one without money, but the one without people.", source:"African Proverb", category:"unity", meaning:"Social wealth is the foundation of all other wealth. Isolation is the deepest poverty." },
  { text:"One person can't build a house, but two people can build a thousand homes.", source:"Ethiopian Proverb", category:"unity", meaning:"Collective effort multiplies output exponentially. What is impossible alone becomes inevitable together." },
  { text:"It takes a village of Afrikanized Afrikans to raise an Afrikan child.", source:"Baba Sanyika", category:"unity", meaning:"Not just any village — a village that has returned to its own values and culture. Community raises children, but the community must first be culturally grounded." },
  { text:"The lone wolf doesn't live long.", source:"African Proverb", category:"unity", meaning:"Individualism is a survival risk in hostile environments. Community is protection." },
  { text:"Never think that small groups can't change the world. In fact it's the only thing that has.", source:"African Proverb", category:"unity", meaning:"Historical change has always been made by committed minorities. Numbers matter less than focus and determination." },

  // ── STRATEGY & STRUGGLE ────────────────────────
  { text:"Strategy is better than strength.", source:"Hausa Proverb", category:"strategy", meaning:"Intelligence and planning defeat brute force. This is why smaller African forces defeated larger European armies — strategy, terrain knowledge, and unity." },
  { text:"A crocodile's strength is in the water.", source:"African Proverb", category:"strategy", meaning:"Every people has a terrain where they are strongest. Know yours. Fight where your strengths are maximized." },
  { text:"Real warriors move in silence.", source:"African Proverb", category:"strategy", meaning:"Announcing your plans to your enemy is self-defeating. Strategic discipline requires knowing what to say, to whom, and when." },
  { text:"Go to the source, stop the source, and don't be distracted by the derivative problems of the source.", source:"Course Notes", category:"strategy", meaning:"Focus on root causes, not symptoms. Derivative problems (crime, poverty, addiction) flow from source problems (colonialism, economic exclusion). Address the source." },
  { text:"You can't be a peacemaker until you get rid of the peace breaker.", source:"Khalid Muhammad", category:"strategy", meaning:"Peace on the terms of the oppressor is not peace. True peace requires first removing the source of violence and injustice." },
  { text:"Never interrupt your enemy when they are making mistakes.", source:"Napoleon Bonaparte", category:"strategy", meaning:"Patience in struggle. Let opposition errors unfold fully rather than saving them from themselves with premature action." },
  { text:"Do not stand in a place of danger trusting in miracles.", source:"African Proverb", category:"strategy", meaning:"Preparation, not faith in luck. The ancestors didn't survive through hope alone — they survived through preparation, planning, and action." },

  // ── TRUTH & INTEGRITY ────────────────────────
  { text:"One falsehood spoils a thousand truths.", source:"Ashanti Proverb", category:"truth", meaning:"Credibility is hard-won and easily lost. One lie destroys the value of everything true you've ever said." },
  { text:"A lie has many variations, the truth none.", source:"African Proverb", category:"truth", meaning:"Truth is singular and consistent. Lies multiply and contradict each other. This is how you identify them." },
  { text:"Hate lies even if they help you, and love truth even if it hurts you.", source:"African Proverb", category:"truth", meaning:"Comfortable lies are more dangerous than painful truths. Build your life on what is real." },
  { text:"The axe forgets, but the tree remembers.", source:"African Proverb", category:"truth", meaning:"Those who cause harm move on and forget. Those who receive it carry it. History is written in the bodies of the wounded." },

  // ── SELF-RELIANCE & EXCELLENCE ────────────────────────
  { text:"Self-Reliance meant the death of slavery.", source:"Vincent Harding, There is a River", category:"self", meaning:"Economic and cultural independence is the foundation of political freedom. As long as African people depend on their oppressors for necessities, freedom remains theoretical." },
  { text:"To go back to tradition is the first step forward.", source:"African Proverb", category:"self", meaning:"Before moving forward, reclaim what was taken. Cultural restoration is not regression — it is the foundation of authentic progress." },
  { text:"All powerful people build their future on the best of their past.", source:"African Proverb", category:"self", meaning:"Tradition is not a limitation — it is a resource. Great peoples draw strength from their history while building toward their future." },
  { text:"Strive for excellence in all that you do, so that no fault may be found in your character.", source:"Ptahhotep (Kemetic Sage)", category:"self", meaning:"Character is the foundation of everything. Excellence is not optional for a people fighting to reclaim their place in the world." },
  { text:"You measure a people's potential for liberation based on how different their culture is from their oppressors.", source:"Amílcar Cabral", category:"self", meaning:"Cultural distance from the oppressor is the measure of resistance capacity. A people who have internalized the oppressor's values cannot liberate themselves." },
  { text:"Take your trauma and turn it into armor.", source:"African Proverb", category:"self", meaning:"The suffering of African people is real. The task is to transform it into strength, wisdom, and protection — not to deny it or be destroyed by it." },
  { text:"Discomfort is the breeding ground for confidence.", source:"Will Jackson", category:"self", meaning:"Growth requires leaving the comfort zone. Confidence is not given — it is built through doing difficult things." },
  { text:"A comfort zone is a beautiful place, but nothing grows there.", source:"African Proverb", category:"self", meaning:"Safety and growth are often incompatible. Choosing comfort over growth is choosing slow death over difficult life." },

  // ── NATURE & WISDOM ────────────────────────
  { text:"A man does not run among thorns for no reason: either he is chasing a snake or a snake is chasing him.", source:"African Proverb", category:"wisdom", meaning:"There is always a reason for behavior. Before judging, understand the context. Before acting, understand what drives you." },
  { text:"A fool and water will go the way they are diverted.", source:"African Proverb", category:"wisdom", meaning:"Those without principle or knowledge are easily manipulated and redirected by others' agendas. Study and values are protection." },
  { text:"Knowledge is like a fish, eat the meat, but get rid of the bones.", source:"Yoruba Proverb", category:"wisdom", meaning:"Be discerning with information. Take what is useful and nourishing; discard what is harmful or irrelevant. Critical thinking, not passive consumption." },
  { text:"If you think you are too small to make a difference, you haven't spent a night with a mosquito.", source:"African Proverb", category:"wisdom", meaning:"Scale is no barrier to impact. The most persistent force — however small — changes outcomes." },
  { text:"A bridge is repaired only when someone falls into the water.", source:"African Proverb", category:"wisdom", meaning:"Systems change when crisis makes the problem undeniable. Proactive prevention is wisdom; reactive repair is the fool's pattern." },
  { text:"No storm comes without warning.", source:"African Proverb", category:"wisdom", meaning:"Crises have signs that those paying attention can read. Prepare before the storm, not during it." },
  { text:"You may not know your ancestors, but your ancestors know you.", source:"African Proverb", category:"wisdom", meaning:"Ancestral connection is not severed by ignorance — it is maintained through action and character. Live in a way your ancestors would recognize." },
  { text:"A journey of a thousand miles starts with a single step.", source:"African/Chinese Proverb", category:"wisdom", meaning:"Begin. The most important action is always the first one. Waiting for perfect conditions is how nothing gets done." },
  { text:"If you wish to move mountains tomorrow, you must start by lifting stones today.", source:"African Proverb", category:"wisdom", meaning:"Transformation requires daily practice. Big things are accomplished through small, consistent tasks. Your liberation can be found in your daily routine." },
  { text:"A critic is a legless man who teaches running.", source:"African Proverb", category:"wisdom", meaning:"Those who have never done the work are unqualified to criticize those who have. Beware of Showbiz Revolutionaries — people who perform revolution but don't do it." },
  { text:"He who gets lost in the forest takes it out on the one who leads him back to the right road.", source:"Democratic Republic of Congo Proverb", category:"wisdom", meaning:"People often resent the ones who save them. Do not let ingratitude stop you from doing what is right and necessary." },
  { text:"Artificial Intelligence vs. Ancestral Intuition.", source:"Course Notes", category:"wisdom", meaning:"As AI replaces human knowledge systems, African people must not lose connection to ancestral wisdom — the accumulated intelligence of millennia that no algorithm can replicate." },
];

if (typeof module !== 'undefined') module.exports = PROVERBS;
