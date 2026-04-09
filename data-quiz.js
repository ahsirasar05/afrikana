// ═══════════════════════════════════════════════════════
// QUIZ QUESTIONS — African-Centered
// Answer positions are RANDOMIZED at runtime — not fixed
// ═══════════════════════════════════════════════════════
const QUIZ_QUESTIONS = [
  // ── GOVERNANCE ────────────────────────────────────────
  {
    cat:'gov',
    q:"In the Mbôngi system, who holds ultimate authority over governance decisions?",
    correct:"The Village Assembly — the people themselves",
    wrong:["The Monarch (King or Queen)","The Nzonzi (legal expert)","The colonial-appointed Dūki (intermediary)"]
  },
  {
    cat:'gov',
    q:"What does the Kikongo word 'Bônga' — the root of Mbôngi — mean?",
    correct:"To take, to accept, to assume responsibility",
    wrong:["To rule by force","To judge the community","To protect the borders"]
  },
  {
    cat:'gov',
    q:"What was the role of the 'Dūki' (from French 'duc') in colonized African villages?",
    correct:"A colonial go-between who served colonial interests, not the community — the Mbôngi never recognized him as a legitimate leader",
    wrong:["The elected head of the Mbôngi assembly","A traditional elder chosen by the Queen Mother","A military commander who protected the village"]
  },
  {
    cat:'gov',
    q:"Why must the Nzonzi (legal expert in the Mbôngi system) come from outside the community?",
    correct:"To ensure neutrality and impartial judgment — African legal thinking about conflicts of interest centuries before modern legal ethics",
    wrong:["Because local people are forbidden from all legal roles","Because they have more formal education than community members","It was purely ceremonial tradition with no practical purpose"]
  },
  {
    cat:'gov',
    q:"What is the Mfundu system in Bantu governance?",
    correct:"Commissions of 3–5 qualified experts who must agree before any action — described in Kikongo proverb as incorruptible",
    wrong:["The military wing of the Mbôngi","A taxation system for community goods","A religious council that selects the monarch"]
  },
  {
    cat:'gov',
    q:"What did Marcus Garvey's UNIA stand for, and what were its three core principles?",
    correct:"Universal Negro Improvement Association — Race First, Self-Reliance, Nationhood",
    wrong:["United Nations Integration Alliance — Equality, Justice, Integration","Universal Negro Integration Act — Voting Rights, Civil Rights, Legal Rights","United Nations of Indigenous Africans — Land, Language, Liberation"]
  },
  {
    cat:'gov',
    q:"John Henrik Clarke said: 'A powerful people will never teach a powerless people...' — finish the quote.",
    correct:"...how to take their power",
    wrong:["...to be peaceful","...to vote","...to read and write"]
  },
  {
    cat:'gov',
    q:"What is the key difference between African and European models of sovereignty?",
    correct:"In Africa, the people are sovereign — leaders serve the people. In European/authoritarian models, the monarch is sovereign — people serve the ruler.",
    wrong:["African systems had no written laws; European systems did","African monarchs were always women; European monarchs were always men","African sovereignty was based on religion; European sovereignty was based on military power"]
  },

  // ── HISTORY ────────────────────────────────────────
  {
    cat:'his',
    q:"What was the Berlin Conference of 1884 and why does it matter?",
    correct:"European powers formally divided Africa among themselves without African input — the official starting point of modern African colonization",
    wrong:["A peace treaty between African kingdoms","A conference where African leaders negotiated trade terms with Europe","A scientific conference that mapped African resources"]
  },
  {
    cat:'his',
    q:"Who was Imhotep and why is he significant?",
    correct:"The oldest recorded male multi-genius — Scientist, Healer, and Architect who served King Djoser in Kemet's 3rd Dynasty. The original doctor, architect, and philosopher — African.",
    wrong:["A Greek philosopher who studied in Egypt","A Roman architect who designed the pyramids","A Nubian king who conquered Kemet"]
  },
  {
    cat:'his',
    q:"What does 'Maafa' mean and who coined the term?",
    correct:"Swahili for 'great disaster' — coined by scholar Marimba Ani to describe the total catastrophe of African enslavement, colonization, and their ongoing legacies",
    wrong:["Arabic for 'the crossing' — referring to the Middle Passage","Kikongo for 'resistance' — coined by Cheikh Anta Diop","Yoruba for 'remembrance' — coined by Marcus Garvey"]
  },
  {
    cat:'his',
    q:"The Haitian Revolution of 1791–1804 was one of many successful African-led rebellions. Name another.",
    correct:"The German Coast Uprising (Louisiana, 1811) — the largest slave rebellion in U.S. history, led by Charles Deslondes with 500+ freedom fighters",
    wrong:["The Civil War (1861–1865)","The Montgomery Bus Boycott (1955–1956)","The March on Washington (1963)"]
  },
  {
    cat:'his',
    q:"Which African general crossed the Alps with war elephants and nearly destroyed Rome?",
    correct:"Hannibal Barca of Carthage — an African general whose story is an African story of military genius, not a Roman story",
    wrong:["Shaka Zulu of the Zulu Kingdom","Mansa Musa of the Mali Empire","Thutmosis III of Kemet"]
  },
  {
    cat:'his',
    q:"When did Arabs first enslave Africans, and when did Europeans begin?",
    correct:"Arabs: circa 646 AD. Portuguese: 1442. Spanish: 1555. British: 1619. The European Transatlantic Slave Trade built on an earlier Arab slave trade.",
    wrong:["Arabs: 1200 AD. Europeans: 1776.","Arabs: 300 BC. Europeans: 1000 AD.","Arabs and Europeans began simultaneously in the 1400s."]
  },
  {
    cat:'his',
    q:"What was the Battle of Adwa (1896) and why is it a landmark in African history?",
    correct:"Ethiopia defeated Italy — the only African nation to defeat a European colonial power during the Scramble for Africa. A foundational moment in African resistance history.",
    wrong:["A battle where Ghana won independence from Britain","The Zulu defeat of British forces at Isandlwana in 1879","A naval battle where West African kingdoms stopped Portuguese slave ships"]
  },
  {
    cat:'his',
    q:"Amos Wilson said: '10% can only control 90% if...' — complete the quote.",
    correct:"...they keep the 90% out of their minds",
    wrong:["...they control the military","...they control the food supply","...they keep the 90% separated from each other"]
  },
  {
    cat:'his',
    q:"What does the Kemetic term 'Ma'at' represent?",
    correct:"The deity of truth, justice, balance, order, reciprocity, and propriety — the moral foundation of Kemetic civilization",
    wrong:["The god of war and conquest in ancient Kemet","The Kemetic name for the Nile River","The title given to the Pharaoh in ceremonial contexts"]
  },

  // ── CULTURE ────────────────────────────────────────
  {
    cat:'cul',
    q:"Amílcar Cabral said: 'You measure a people's potential for liberation based on...' — complete the quote.",
    correct:"...how different their culture is from their oppressors",
    wrong:["...how many weapons they possess","...how many people support their movement","...how educated their leadership is"]
  },
  {
    cat:'cul',
    q:"What was the Coromantee known for in the context of African resistance?",
    correct:"Masters of escape and evasion — a West African group who were a major force in Caribbean resistance movements, particularly among the Maroons of Jamaica",
    wrong:["Pioneers of the Transatlantic trade networks","A Kemetic priestly class who preserved ancient texts","West African merchants who negotiated with European traders"]
  },
  {
    cat:'cul',
    q:"What is 'Faso Dan Fani' and who promoted it?",
    correct:"Traditional African cloth promoted by Thomas Sankara as a symbol of cultural pride and economic self-reliance — wear what we make, not what colonizers sell us",
    wrong:["A Swahili greeting used in East African governance assemblies","A Kemetic ritual for honoring ancestors","A Yoruba proverb about community solidarity"]
  },
  {
    cat:'cul',
    q:"What does the African proverb 'Enemies don't share heroes' mean for African people?",
    correct:"A people with a common history know their own heroes. When a people can't name their own heroes, they have lost their cultural memory — and cultural memory is power.",
    wrong:["Enemies should always be respected for their achievements","Heroes should be chosen based on military victories only","Sharing heroes across cultures creates conflict"]
  },

  // ── EDUCATION ────────────────────────────────────────
  {
    cat:'edu',
    q:"What were the Namacolo in Kongo tradition?",
    correct:"Community archivists who preserved history through intricate knot systems in ropes and wood — trained readers could extract full historical records from the patterns",
    wrong:["Military scouts who mapped territory for the Mbôngi","Religious priests who performed ancestor ceremonies","Trade negotiators who traveled between kingdoms"]
  },
  {
    cat:'edu',
    q:"John Henrik Clarke said 'All history is a current event.' What does this mean?",
    correct:"History is not the past — it is the living context for everything happening now. Understanding history is understanding the present moment and your place in it.",
    wrong:["Historical events repeat themselves exactly on a fixed schedule","Current events are more important than studying history","Only recent history matters for understanding today's world"]
  },
  {
    cat:'edu',
    q:"What African-centered scholars should be studied to understand the truth of African history? (Name one from the following.)",
    correct:"Cheikh Anta Diop — linguist, physicist, and historian who proved through science and linguistics that ancient Kemetic people were African",
    wrong:["Aristotle — Greek philosopher who documented Egyptian history","Herodotus — Greek historian who first called Egypt 'civilized'","Columbus — who documented African presence in the Americas"]
  },
  {
    cat:'edu',
    q:"What does the Akan proverb 'Knowledge is like a garden, if it is not cultivated, it cannot be harvested' mean?",
    correct:"Knowledge requires active, ongoing cultivation — reading, studying, applying, and teaching. Passive exposure to information is not education.",
    wrong:["Education is only valuable in formal school settings","Knowledge grows naturally without effort if you have talent","Books are the only valid source of knowledge"]
  },

  // ── MILITARY ────────────────────────────────────────
  {
    cat:'mil',
    q:"What were the four specialized roles of the N'Swamy (Kongo security force)?",
    correct:"N'Kengi (border guards), N'Langi (investigators/intelligence), N'Suing (internal community detectives), N'Neki (spies disguised as traders)",
    wrong:["Generals, Captains, Sergeants, and Privates","Warriors, Archers, Scouts, and Cavalry","Watchmen, Priests, Elders, and Merchants"]
  },
  {
    cat:'mil',
    q:"What was the Zulu Impondo Zankomo formation, and what European formation did it parallel?",
    correct:"The 'bull horn' formation — two flanks encircle the enemy while the center engages. It paralleled the Macedonian phalanx. The Zulu used it to defeat British forces at Isandlwana in 1879.",
    wrong:["A defensive wall formation borrowed from Roman legions","A naval formation designed for river warfare","A loose skirmish line designed for jungle terrain"]
  },
  {
    cat:'mil',
    q:"Why is it significant that the N'Swamy (Kongo security forces) were accountable to the Mbôngi assembly?",
    correct:"When the military serves the community and answers to it, it cannot be turned against the people. Post-colonial African coups happened because colonial-imposed militaries severed this community accountability.",
    wrong:["It made the military stronger because they had more resources","It was simply a traditional ceremony with no governance function","It allowed the military to make faster decisions in battle"]
  },
  {
    cat:'mil',
    q:"What made Hannibal Barca's campaign against Rome historically remarkable?",
    correct:"He was an African general from Carthage who crossed the Alps with war elephants — nearly destroying Rome in the Second Punic War. His story is an African story of military genius, not a Roman one.",
    wrong:["He was the first general to use cavalry in battle","He invented the concept of siege warfare","He built the first African navy that controlled the Mediterranean"]
  },

  // ── PHILOSOPHY ────────────────────────────────────────
  {
    cat:'phl',
    q:"Amílcar Cabral said 'Return to the Source.' What does this mean?",
    correct:"Before liberation is possible, African people must return to their own culture, traditions, and knowledge systems — reclaiming what colonialism destroyed is the first act of resistance.",
    wrong:["African people should return physically to the African continent","Liberation requires adopting Western democratic values","The source of African problems is African tradition itself"]
  },
  {
    cat:'phl',
    q:"What does the proverb 'The axe forgets, but the tree remembers' mean?",
    correct:"Those who cause harm move on and forget; those who receive it carry it. History lives in the bodies and communities of those who were harmed — their memory is valid.",
    wrong:["Tools are more important than the people who use them","Nature has no memory; humans must record everything","Trees represent knowledge that survives beyond individual lives"]
  },
  {
    cat:'phl',
    q:"Vincent Harding wrote 'Self-Reliance meant the death of slavery.' What is the full implication of this statement?",
    correct:"Economic and cultural independence is the foundation of political freedom. As long as African people depend on their oppressors for necessities, freedom is theoretical — not real.",
    wrong:["Enslaved people who worked harder gained freedom faster","Self-reliance is dangerous and leads to social isolation","Physical self-defense was the primary tool of liberation"]
  },
  {
    cat:'phl',
    q:"What is the difference between a Fool, an Intelligent person, and a Wise person — as described in the course?",
    correct:"A fool can't learn. An intelligent person learns from their own mistakes. A wise person learns from the mistakes of others — without needing to experience the cost personally.",
    wrong:["A fool reads no books; an intelligent person reads some; a wise person reads all of them","A fool acts fast; an intelligent person acts slowly; a wise person never acts","A fool follows others; an intelligent person leads; a wise person does both"]
  },
];

if (typeof module !== 'undefined') module.exports = QUIZ_QUESTIONS;
