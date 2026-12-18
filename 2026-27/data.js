/*
  Everything on the class page comes from this one file.
  To update the page, edit the lists below and save. Nothing else needs to change.

  Dates are written "YYYY-MM-DD". For anything that happens on different days
  for A Day and B Day classes, give both:  a: "2026-11-10", b: "2026-11-11"
  For anything that's the same for everyone, use:  date: "2026-11-09"

  "added" is the day something was put on the page. Families who haven't
  visited since before that day see it marked "New".

  If a date moves, change it and record the old one in "was" (same shape:
  was: "2026-11-12"  or  was: { a: "2026-11-12", b: "2026-11-13" }).
  The page then shows it as "Moved" with the old date crossed out.

  Types (these control the colored tag):
    "no-school", "formative", "minor" (minor summative), "summative" (major summative),
    "reflection", "project", "homework", "event"
*/

window.CLASS = {
  teacher: "Mr. Dickerson",
  course: "6th Grade US History",
  school: "WMMS",
  email: "Jeb.Dickerson@lcps.org",

  // Leave null to use the real date. Set a date only to preview the page as of that day.
  pretendToday: null,

  // The day of the most recent update. Shown at the top of the page.
  updated: "2026-12-18",

  // The year's units, in order. Shown as the route across the top.
  units: ["Geography", "Indigenous Americans", "European Exploration", "Colonial America",
          "Revolution", "New Nation", "Westward Expansion and Reforms", "Civil War"],

  // The unit we're in now.
  unit: {
    number: 4,
    name: "Colonial America",
    // First day of the unit (A Day). "Past dates" only shows dates from this unit.
    starts: "2026-11-18",
    ends: "2026-12-18",
    bigQuestion: "How did different people experience life in Colonial America?",
    // Terms can be plain words, or { term, def } to show a definition on tap.
    terms: [
      { term: "Colonize", def: "When a country sends a group of settlers to a place and establishes political control over it." },
      { term: "Debtor", def: "A person who owes money." },
      { term: "Interdependence", def: "Depending or relying on one another." },
      { term: "Mayflower Compact", def: "A set of rules for self-governance written by the English settlers who traveled to the New World on the Mayflower." },
      { term: "Persecution", def: "Mistreatment of an individual or group by another group." },
      { term: "Abundant", def: "Existing or available in large quantities; plentiful." },
      { term: "Scarce", def: "Rare; not enough food, money, or other resources to meet the demand." },
      { term: "Specialization", def: "Being an expert in something. For example, tobacco was a specialization of the Southern Colonies." },
      { term: "Pilgrim", def: "A person who journeys to a sacred place for religious reasons." },
      { term: "Separatist", def: "A person who separates or withdraws from an established church." },
      { term: "Protestant", def: "A follower of any of the Western Christian churches that are separate from the Roman Catholic Church." },
      { term: "Quakers", def: "The Religious Society of Friends, a Christian movement founded by George Fox around 1650 and devoted to peaceful principles." },
      { term: "Catholic", def: "The oldest and largest branch of Christianity. At the time, the Roman Catholic Church claimed to be the only true Christian church." },
      { term: "Artisan", def: "A person who makes things using their skills." },
      { term: "Indentured servant", def: "Someone who sold their labor, usually for 5 to 7 years, in exchange for the cost of the trip from Europe to the colonies. Unlike enslaved people, they were eventually freed." },
      { term: "Merchant", def: "A person who buys and sells goods with other countries." },
      { term: "Proprietor", def: "A person who owns something, usually land, a business, or property." },
      { term: "Tenant", def: "A person who pays for the right to live in a residence owned by someone else." },
      { term: "Mercantilism", def: "An economic policy in which a country increases its wealth and power by exporting (selling) more than it imports (buying)." }
    ],
    // What the unit's major summative looks like. null hides the line.
    summative: "Mystery Colony. Working with a partner, students study an evidence file about a mystery colony and use clues about its geography, economy, and daily life to figure out which colonial region it belongs to, backing up their answer with evidence.",
    next: "Unit 5, Revolution, starts after winter break."
  },

  // Optional "Heads up" card right under This week. Use it when something needs real
  // emphasis; set to null when there's nothing to feature.
  spotlight: {
    label: "From Mr. Dickerson",
    title: "Thank you",
    body: [
      "As we head into winter break, I want to say thank you for the thoughtful holiday gifts your students shared with me. While they are certainly not necessary, and I would never want anyone feeling any pressure, they are very thoughtful and so appreciated.",
      "And thank you for the support you give at home: getting students to class, checking in on their work, and talking with them about what they're learning. It makes a real difference in our classroom, and I'm grateful to be teaching your kids.",
      "Have a restful, happy break, and I'll see everyone in January."
    ]
  },

  // The "This week" block at the top. Keep each to a sentence.
  thisWeek: {
    learning: "We wrapped up Unit 4 with our Socratic Seminar, leading into the Mystery Colony major summative. That finishes the unit, so we'll start Unit 5 with a clean slate in January.",
    // The thinking move we're leaning on right now. Must match a name in thinkingMoves below.
    thinking: "Uncovering Complexity & Going Deeply",
    thinkingNote: "Looking past \"success or failure\" to see how every colony did both, and who paid the price for each success.",
    // Which of the move's two poster questions to suggest (optional; defaults to the first).
    thinkingAsk: "In what ways was your colony successful, and who benefited?",
    // One thing families can do. null if there's nothing this week.
    todo: null
  },

  // Dates. Once a date passes it moves to "Past dates" on its own.
  dates: [
    { type: "no-school",  title: "No school for Diwali", date: "2026-11-09", added: "2026-11-02" },
    { type: "formative",  title: "Model & Practice",
      note: "Practice for the unit summative, and the formative before it.",
      a: "2026-11-10", b: "2026-11-11", added: "2026-11-02" },
    { type: "summative",  title: "Unit 3 major summative",
      a: "2026-11-16", b: "2026-11-13", added: "2026-11-02" },
    { type: "minor", title: "Sketchbook due",
      note: "Sketchbooks are always due the day of the unit's major summative.",
      a: "2026-11-16", b: "2026-11-13", added: "2026-11-11" },
    { type: "minor", title: "Unit 3 reflection due",
      note: "B Day: due by the end of class.",
      a: "2026-11-16", b: "2026-11-17", added: "2026-11-14" },
    { type: "event", title: "Unit 4 begins",
      note: "Starts with the Transatlantic Slave Trade and Point Comfort.",
      a: "2026-11-18", b: "2026-11-19", added: "2026-11-14" },
    { type: "no-school", title: "Thanksgiving break",
      note: "No school Wednesday 11/25 through Friday 11/27.",
      date: "2026-11-25", added: "2026-11-14" },
    { type: "formative", title: "Colonial Regions Chart + evidence file markup due",
      note: "The completed chart and a thorough markup of the evidence file for their assigned colony. Together they count as a formative.",
      a: "2026-12-07", b: "2026-12-08", added: "2026-12-04" },
    { type: "formative", title: "Mystery Colony practice",
      a: "2026-12-11", b: "2026-12-14", was: { a: "2026-12-07", b: "2026-12-08" }, added: "2026-11-14" },
    { type: "summative", title: "Mystery Colony",
      note: "The Unit 4 end-of-unit major.",
      a: "2026-12-15", b: "2026-12-16", was: { a: "2026-12-09", b: "2026-12-10" }, added: "2026-11-14" },
    { type: "minor", title: "Sketchbook due",
      note: "Sketchbooks are always due the day of the unit's major summative.",
      a: "2026-12-15", b: "2026-12-16", was: { a: "2026-12-09", b: "2026-12-10" }, added: "2026-11-14" },
    { type: "summative", title: "Socratic Seminar",
      note: "Four colonies, discussed one at a time. Each student is assigned one, and when their colony is up, everyone assigned to it discusses it together in the fishbowl.",
      a: "2026-12-09", b: "2026-12-10", was: { a: "2026-12-15", b: "2026-12-16" }, added: "2026-11-14" },
    { type: "no-school", title: "Winter break",
      note: "No school Monday 12/21 through Friday 1/1.",
      date: "2026-12-21", added: "2026-11-14" }
  ],

  // Weekly posts, newest first: one strong photo and two or three sentences.
  // The first photo is shown large; any others go in a row underneath.
  // The newest week shows in full; older weeks fold into "Earlier weeks."
  posts: [
    {
      week: "2026-12-14",
      added: "2026-12-18",
      title: "Slime to finish the year",
      text: "We had nothing planned for our last two class days, and I'd had a big question mark on the calendar for a couple of weeks, so I decided we'd make slime. It was utter mayhem and chaos at times, but every student seemed to really enjoy it, and it was a great way to finish off the year.",
      photos: [
        { src: "photos/slime-1.jpg", caption: "Slime day, in full swing" },
        { src: "photos/slime-2.jpg", caption: "How far can it stretch?" },
        { src: "photos/slime-3.jpg", caption: "Finished slime" },
        { src: "photos/slime-4.jpg", caption: "Mid-mayhem" },
        { src: "photos/slime-5.jpg", caption: "Santa hat optional, again" },
        { src: "photos/slime-6.jpg", caption: "Getting started" },
        { src: "photos/slime-7.jpg", caption: "The whiteboard by the end of the last day" }
      ]
    },
    {
      week: "2026-12-07",
      added: "2026-12-11",
      title: "Our first Socratic Seminar",
      text: "Our first Socratic Seminar went really well. We had a few hiccups along the way, but we made adjustments and students did great overall. Those who put in the time to prepare really made an impact.",
      photos: [
        { src: "photos/seminar-1.jpg", caption: "Making a claim in the fishbowl" },
        { src: "photos/seminar-2.jpg", caption: "Moving the colony token along the failure-to-success line" },
        { src: "photos/seminar-3.jpg", caption: "Evidence files and prep sheets on the table" },
        { src: "photos/seminar-4.jpg", caption: "Round 2: make a claim, then show who benefited and who paid a price" },
        { src: "photos/seminar-5.jpg", caption: "Seminar day, Santa hat optional" },
        { src: "photos/seminar-6.jpg", caption: "The sign on the door seminar day" },
        { src: "photos/seminar-7.jpg", caption: "The four seminar colonies" }
      ]
    },
    {
      week: "2026-11-30",
      added: "2026-12-05",
      title: "Failure, success, or both?",
      text: "Each colonial region started with a vote: where does it belong between failure and success? New England's votes clustered around \"mixed,\" and Pennsylvania split the room. Also pictured: the first page of the Massachusetts Bay evidence file, with the markup key students are using to get ready for the seminar.",
      photos: [
        { src: "photos/evidence-file-mass-bay.jpg", caption: "An evidence file and its markup key: S for success, P for a price paid, a star for the strongest evidence" },
        { src: "photos/pennsylvania-scale.jpg",     caption: "Where does Pennsylvania belong? The votes split the room" },
        { src: "photos/new-england-scale.jpg",      caption: "New England's votes clustered around \"mixed\"" }
      ],
      ask: "In what ways did your colony fall short, and who paid the price?",
      listenFor: "Specific people and specific costs from their evidence file, not just \"it was bad.\" Bonus if they can name a success and a price that are connected, like the land that made a colony rich and the Indigenous people who lost it."
    },
    {
      week: "2026-11-23",
      added: "2026-11-27",
      title: "Where does Jamestown belong?",
      text: "Just two days of class before Thanksgiving, so no major update this week. We opened Day 3 by having each class place Jamestown on a scale from failure to success. The votes were spread out, and most classes leaned toward success. Also pictured: sketchbook page 19, set up for Day 3, with a \"Keeping Track\" chart for weighing each success against its price.",
      photos: [
        { src: "photos/jamestown-scale-1.jpg", caption: "One class's votes: Jamestown, failure or success?" },
        { src: "photos/jamestown-scale-2.jpg", caption: "Another class leaned toward success" },
        { src: "photos/jamestown-scale-3.jpg", caption: "And one class spread out across the scale" },
        { src: "photos/sketchbook-p19.jpg",    caption: "Sketchbook page 19, ready for Day 3" }
      ]
    },
    {
      week: "2026-11-16",
      added: "2026-11-21",
      title: "Hello, my fine feathered friends",
      text: "Unit 4 is underway, and the turkey has already taken over the board. Friday's blocks ran a little short for the pep rally, so we watched the livestream together. Also on the board: Mila's drawing of me and my dog, Turk, who apparently says \"RAAAR!\"",
      photos: [
        { src: "photos/whiteboard-turkey-week.jpg", caption: "The week on the board, plus Mila's drawing of Mr. D and Turk" },
        { src: "photos/pep-rally-livestream.jpg",   caption: "Watching the pep rally livestream" },
        { src: "photos/three-friends.jpg",          caption: "Fine feathered friends" }
      ],
      ask: "How did Jamestown finally succeed as a colony? Who benefited from that success, and who didn't?",
      listenFor: "Tobacco as the crop that finally made Jamestown profitable. Then more than one side of it: tobacco planters and England gained, while the Powhatan people lost their land, indentured servants did years of hard labor, and enslaved Africans did the work without any of the benefits."
    },
    {
      week: "2026-11-09",
      added: "2026-11-14",
      title: "Explorer or exploiter?",
      text: "Students worked through evidence files, each on a single explorer, placed that explorer on a scale from explorer to exploiter, and backed up the claim with evidence from the file. Also pictured: the sketchbook checklist, and a name card from a student who knows I'm always asking whether anyone has freshly baked cookies. Thankfully, a few students regularly deliver.",
      photos: [
        { src: "photos/evidence-file-coronado.jpg", caption: "An evidence file on Coronado and the Zuni, with the explorer-to-exploiter scale" },
        { src: "photos/working-together.jpg",      caption: "Working through an evidence file together" },
        { src: "photos/sketchbook-checklist.jpg",  caption: "The sketchbook checklist: pages 9 to 16, plus all taped-in items" },
        { src: "photos/cookie-name-card.jpg",      caption: "A gift from a student. Still accepting cookies." }
      ],
      ask: "Who was your explorer for the summative, and did you decide they were more of an explorer or more of an exploiter?",
      listenFor: "Specific evidence from the file, not just \"because he was mean.\" Bonus if they can explain why someone might argue the other side."
    },
    {
      week: "2026-11-02",
      added: "2026-11-06",
      title: "The Columbian Exchange on big paper",
      text: "In groups, students built concept maps tracing the crops, animals and diseases that crossed the Atlantic, explaining each link along the way. The maps are up in the hallway now.",
      photos: [
        { src: "photos/concept-map-1.jpg", caption: "Brooke and Noelle's concept map" },
        { src: "photos/concept-map-2.jpg", caption: "Notes written along every trail across the Atlantic" },
        { src: "photos/hallway.jpg",       caption: "The view from the hallway" },
        { src: "photos/title-cards.jpg",   caption: "This week's thinking wall" }
      ]
    }
  ],

  // The eight thinking moves (Project Zero, Making Thinking Visible), in the
  // wording and colors of the classroom posters. Rarely changes.
  thinkingMoves: [
    { name: "Observing Closely & Describing What's There", icon: "target",  color: "#cf5c99",
      questions: ["What do you see and notice?", "How would you describe it to someone who can't see it?"] },
    { name: "Wondering & Asking Questions",                icon: "question", color: "#dc5d66",
      questions: ["What are you curious about or confused by?", "What question needs answering for you to truly understand this?"] },
    { name: "Making Connections",                          icon: "link",     color: "#da643a",
      questions: ["How does this fit with what you already know?", "What does it remind you of or make you think about?"] },
    { name: "Considering Different Viewpoints",            icon: "venn",     color: "#c77d04",
      questions: ["What's another angle on this?", "How, and why, might someone else see this differently?"] },
    { name: "Building Explanations & Interpretations",     icon: "blocks",   color: "#289e62",
      questions: ["What's really going on here?", "Does your explanation fit everything we know?"] },
    { name: "Reasoning with Evidence",                     icon: "pillars",  color: "#039ba5",
      questions: ["What makes you say that?", "How does that support your claim?"] },
    { name: "Uncovering Complexity & Going Deeply",        icon: "depth",    color: "#3178db",
      questions: ["What lies beneath the surface?", "What's missing from the simple version?"] },
    { name: "Capturing the Heart & Forming Conclusions",   icon: "diamond",  color: "#5d4dbf",
      questions: ["What is at the core or center of this?", "Can you describe your understanding of this in one sentence?"] }
  ],

  // Standing information. Always on the page, so it doesn't need repeating each week.
  reminders: [
    {
      title: "Missed a class?",
      body: "All of our resources are always posted in Schoology. When students miss class, they're expected to check Schoology and do the learning they missed, so they stay on pace."
    },
    {
      title: "Absent for an assessment?",
      body: "When a student misses an assessment (formative, minor or major), it's their responsibility to contact me within 1 or 2 days of their return to schedule a make-up. With 150 students, I can't manage that for them, so please help your student reach out."
    },
    {
      title: "Eligible for a retake?",
      body: "Request it right away rather than waiting weeks or, worse, until the end of the grading period. There's a 2-week window for retakes, and there's usually some remediation to do first, so time matters."
    },
    {
      title: "Check in on their sketchbook",
      body: "Sketchbooks are our main tool for keeping a solid record of learning. They should be neat, legible and organized, and your student should be able to talk you through the learning on any given day using theirs. Sketchbooks are always due on the day of the unit's major summative, and they count as a minor summative."
    }
  ]
};
