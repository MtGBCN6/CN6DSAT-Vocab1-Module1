import React, { useState, useEffect, useRef } from "react";
import {
  Bookmark,
  MapPin,
  X,
  ChevronUp,
  ChevronDown,
  Maximize2,
  Send,
  CheckCircle,
  ArrowLeftRight,
  PenTool,
} from "lucide-react";

// ==========================================
// 🛠️ CONFIGURATION ZONE 🛠️
// Change the settings and questions below for each new test you create!
// ==========================================

const TEST_CONFIG = {
  title: (
    <>
      Digital SAT <br /> Module 1 (Reading & Writing)
    </>
  ),
  durationSeconds: 32 * 60,
  logoPath: "CN6- Logo.png",
  teacherEmail: "minhtribachdang@gmail.com",
  module2ALink: "https://example.com/module2a",
  module2BLink: "https://example.com/module2b",
};

const testQuestions = [
  // ... Questions 1-16 remain same ...
  {
    id: 1,
    passage:
      "Fungus beetles <b>thrive</b> in moist conditions where they feed on the mold that forms in these environments. Because their food is readily available and easily accessed, they are quite _________ and seldom move more than a foot or two in any direction.",
    question:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: [
      { label: "A", text: "aggressive" },
      { label: "B", text: "unpredictable" },
      { label: "C", text: "migratory" },
      { label: "D", text: "sedentary" },
    ],
    correctAnswer: "D",
    explanation:
      'The text states that the beetles "seldom move more than a foot or two," meaning they are highly inactive. The word "sedentary" (Unit 4) means tending to spend much time seated or inactive, making it the perfect fit.',
  },
  {
    id: 2,
    passage:
      "The following text is adapted from Edith Nesbit’s 1906 novel <i>The Railway Children</i>.<br><br>Mother did not spend all her time in paying dull visits to dull ladies, and sitting <b>dully</b> at home waiting for dull ladies to pay visits to her. She was almost always there, ready to play with the children, and read to them, and help them to do their home-lessons. Besides this she used to write stories for them while they were at school, and read them aloud after tea, and she always made up funny pieces of poetry for their birthdays and for other great <b>occasions</b>.",
    question: "According to the text, what is true about Mother?",
    options: [
      { label: "A", text: "She wishes that more ladies would visit her." },
      { label: "B", text: "Birthdays are her favorite special occasion." },
      { label: "C", text: "She creates stories and poems for her children." },
      { label: "D", text: "Reading to her children is her favorite activity." },
    ],
    correctAnswer: "C",
    explanation:
      'The passage states that "she used to write stories for them" and "she always made up funny pieces of poetry." This directly supports Choice C.',
  },
  {
    id: 3,
    passage:
      "Despite his initial hesitation and public criticisms of the project, the mayor was ultimately forced to ______ the undeniable success of the new public transportation initiative. The ridership numbers were staggering, proving his earlier doubts to be completely unfounded.",
    question:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: [
      { label: "A", text: "concede" },
      { label: "B", text: "subjugate" },
      { label: "C", text: "allude" },
      { label: "D", text: "rebuff" },
    ],
    correctAnswer: "A",
    explanation:
      'Because the success proved his doubts "unfounded," he must now admit or accept that the project worked. To "concede" (Unit 3) means to admit that something is true or valid after first denying or resisting it.',
  },
  {
    id: 4,
    passage:
      "Psychologists wanted to test how young children think about rewards and fairness. In an experiment, two teachers handed out rewards while children (ages four to six) watched. The teachers gave out the exact same number of rewards, but one of them counted the rewards out loud. The children were then asked who was fairer. 73% chose the teacher who counted. The psychologists think that counting showed the children that the teacher wanted to be fair. The children may have believed that the teacher who did not count did not care about fairness.",
    question: "Which choice best states the main idea of the text?",
    options: [
      {
        label: "A",
        text: "Children are more likely to share their rewards if they are counted out loud.",
      },
      {
        label: "B",
        text: "Young children seem to link the act of counting out loud with a desire to be fair.",
      },
      {
        label: "C",
        text: "Teachers who do not count rewards out loud are generally unfair to students.",
      },
      {
        label: "D",
        text: "The impetus for children's fairness is completely misunderstood by psychologists.",
      },
    ],
    correctAnswer: "B",
    explanation:
      'The text describes an experiment showing that the vast majority of young children thought the teacher who counted out loud was "fairer." The psychologists conclude that the children associate the act of counting with caring about fairness.',
  },
  {
    id: 5,
    passage:
      "The equipment from the Apollo Moon landings (1969–1972), such as radiation detectors and temperature probes, remains there to this day. For decades, the data from these missions were mostly inaccessible, sitting on forgotten magnetic tapes, until a recent data-transfer project made them ______. This project has finally allowed researcher Seiichi Nagihara to make use of the information to investigate temperature changes on the Moon.",
    question:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: [
      { label: "A", text: "obsolete" },
      { label: "B", text: "extraneous" },
      { label: "C", text: "impenetrable" },
      { label: "D", text: "available" },
    ],
    correctAnswer: "D",
    explanation:
      'The context clue is that the data was "mostly inaccessible" in the past, but the new project allowed a researcher to "make use of the information." Therefore, the blank must mean "able to be used or accessed."',
  },
  {
    id: 6,
    passage:
      "The Minneapolis Institute of Art (MIA) has over 90,000 works of art. Digital images of thousands of those works have been put online through the museum’s website and the Google Arts & Culture project. One of the images is of <i>Mississippi Delta</i>, a drawing by Siah Armajani. In a paper, a student claims that putting a work from the museum online greatly increases the number of people who experience that work.",
    question:
      "Which finding, if true, would most directly support the student's claim?",
    options: [
      {
        label: "A",
        text: "Visitors to the MIA's website frequently view the digital image of Mississippi Delta.",
      },
      {
        label: "B",
        text: "Mississippi Delta is the most popular piece of art inside the physical museum.",
      },
      {
        label: "C",
        text: "The Google Arts & Culture project has partnered with museums around the world.",
      },
      {
        label: "D",
        text: "Siah Armajani's profound drawing Mississippi Delta was created using charcoal.",
      },
    ],
    correctAnswer: "A",
    explanation:
      "The student's claim is that putting a museum work online increases the number of people who experience it. Choice A directly supports this by showing that people are, in fact, frequently viewing the digital version online.",
  },
  {
    id: 7,
    passage:
      "In most building demolitions, the building materials are destroyed and sent to landfills. City officials in Portland, Oregon, wanted to reduce this waste. The officials passed a law requiring demolition companies to deconstruct some buildings instead. Deconstruction involves carefully taking buildings apart piece by piece. Damage to the materials is avoided so that they can be reused in new constructions. A 2019 study found that 27 percent of materials from deconstructions in Portland were able to be reused.",
    question: "Which choice best describes the overall structure of the text?",
    options: [
      {
        label: "A",
        text: "It describes a common practice, explains a local policy designed to change that practice, and then details the results of that policy.",
      },
      {
        label: "B",
        text: "It introduces a new recycling technology, criticizes city officials for ignoring it, and provides a pragmatic solution.",
      },
      {
        label: "C",
        text: "It compares Portland's environmental policies with those of other cities and then recommends further reforms.",
      },
      {
        label: "D",
        text: "It outlines a problem caused by the construction industry, praises the industry's response, and notes the cost of the changes.",
      },
    ],
    correctAnswer: "A",
    explanation:
      "The text clearly follows a chronological flow of ideas: First, it states the common practice. Next, it explains Portland's policy to change this. Finally, it gives the result of the policy.",
  },
  {
    id: 8,
    passage:
      "The world’s largest bristlecone pine, the Patriarch Tree, is located in Patriarch Grove, ______ splendid remoteness and moonscape appearance give the landscape a surreal atmosphere.",
    question:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      { label: "A", text: "California whose" },
      { label: "B", text: "California. Whose" },
      { label: "C", text: "California, whose" },
      { label: "D", text: "California; whose" },
    ],
    correctAnswer: "C",
    explanation:
      'The phrase "whose splendid remoteness... give the landscape a surreal atmosphere" is a dependent relative clause providing non-essential, modifying information. It must be connected to an independent main clause using a comma.',
  },
  {
    id: 9,
    passage:
      "During the Renaissance, many prominent artists relied heavily on wealthy patrons to fund their work, as selling individual pieces to the general public was not yet a viable way to make a living. ______ Michelangelo received substantial financial support from the powerful Medici family, allowing him to focus entirely on producing his masterpieces.",
    question:
      "Which choice completes the text with the most logical transition?",
    options: [
      { label: "A", text: "However," },
      { label: "B", text: "Furthermore," },
      { label: "C", text: "Consequently," },
      { label: "D", text: "For example," },
    ],
    correctAnswer: "D",
    explanation:
      'The second sentence introduces Michelangelo and the Medici family as a specific, concrete illustration of the general claim made in the first sentence. "For example," is the correct transition.',
  },
  {
    id: 10,
    passage:
      '"Often Rebuked, Yet Always Back Returning" is an 1846 poem by Emily Brontë. The poem conveys the speaker’s determination to experience the untamed natural world around her: ______',
    question:
      "Which quotation from the poem most effectively illustrates the claim?",
    options: [
      {
        label: "A",
        text: '"Often <b>rebuked</b>, yet always back returning<br>To those first feelings that were born with me,"',
      },
      {
        label: "B",
        text: '"I’ll walk, but not in old heroic <b>traces</b>,<br>And not in paths of high morality,"',
      },
      {
        label: "C",
        text: '"I’ll walk where my own nature would be leading:<br>It vexes me to choose another guide:<br>Where the grey flocks in ferny glens are feeding;<br>Where the wild wind blows on the mountain side."',
      },
      {
        label: "D",
        text: '"To-day, I will seek not the shadowy region;<br>Its unsustaining vastness waxes <b>drear</b>;"',
      },
    ],
    correctAnswer: "C",
    explanation:
      'Choice C explicitly describes the speaker being led into nature, referencing "grey flocks in ferny glens" and the "wild wind" on the "mountain side."',
  },
  {
    id: 11,
    passage:
      "In <i>Nature Poem</i> (2017), Kumeyaay poet Tommy Pico portrays his ______ the natural world by honoring the <b>centrality</b> of nature within his tribe’s traditional beliefs while <b>simultaneously</b> expressing his deep, personal distaste for being in wilderness settings himself.",
    question:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: [
      { label: "A", text: "responsiveness to" },
      { label: "B", text: "ambivalence toward" },
      { label: "C", text: "mastery of" },
      { label: "D", text: "detachment from" },
    ],
    correctAnswer: "B",
    explanation:
      'Having mixed, contradictory, or conflicting feelings about something is the exact definition of "ambivalence" (Unit 3).',
  },
  {
    id: 12,
    passage:
      "Austin McCoy has argued that historians have tended to ______ rank-and-file workers in analyses of changes in organized labor in the United States in the decades following the Second World War, presenting political, business, and labor leaders as the major actors and ordinary workers as nearly devoid of agency.",
    question:
      "Which choice completes the text with the most logical and precise word or phrase?",
    options: [
      { label: "A", text: "epitomize" },
      { label: "B", text: "marginalize" },
      { label: "C", text: "extol" },
      { label: "D", text: "substantiate" },
    ],
    correctAnswer: "B",
    explanation:
      'To "marginalize" means to push to the edges or treat as powerless, perfectly fitting the context of treating ordinary workers as devoid of agency.',
  },
  {
    id: 13,
    passage:
      'The following text is from Charlotte Perkins Gilman’s 1910 poem "The Earth’s Entail."<br><br>No matter how we cultivate the land,<br>Taming the forest and the prairie free;<br>No matter how we irrigate the sand,<br>Making the desert blossom at command,<br>We must always leave the borders of the sea;<br>The immeasureable reaches<br>Of the windy wave-wet beaches,<br>The million-mile-long margin of the sea.',
    question: "Which choice best describes the overall structure of the text?",
    options: [
      {
        label: "A",
        text: "The speaker argues against interfering with nature and then gives evidence supporting this interference.",
      },
      {
        label: "B",
        text: "The speaker presents an account of efforts to dominate nature and then cautions that such efforts are only temporary.",
      },
      {
        label: "C",
        text: "The speaker provides examples of an admirable way of approaching nature and then challenges that approach.",
      },
      {
        label: "D",
        text: "The speaker describes attempts to control nature and then offers a reminder that not all nature is controllable.",
      },
    ],
    correctAnswer: "D",
    explanation:
      'In the first four lines, the speaker lists humans\' attempts to control and alter land. In the final four lines, the speaker shifts, stating that we must "always leave the borders of the sea," acknowledging an untamable part of nature.',
  },
  {
    id: 14,
    passage:
      "The ghazal, a poetic form originating in seventh-century Arabic poetry, has an <b>intricate</b> structure. The twentieth-century Kashmiri American poet Agha Shahid Ali explains that each one of a ghazal’s couplets, while <b>adhering</b> to the patterns of rhyme and refrain established in the poem’s opening lines, ______ thematically and logically <b>autonomous</b>, resulting in a poem with “a stringently formal disunity.”",
    question:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      { label: "A", text: "is" },
      { label: "B", text: "were" },
      { label: "C", text: "have been" },
      { label: "D", text: "are" },
    ],
    correctAnswer: "A",
    explanation:
      'The subject of the clause is "each one" (which is always singular). Therefore, the singular present-tense verb "is" must be used.',
  },
  {
    id: 15,
    passage:
      "While researching a topic, a student has taken the following notes:<ul><li>A <b>copyright</b> prevents a book’s contents from being <b>reproduced</b> without permission.</li><li>When a copyright expires, the book enters the public <b>domain</b>.</li><li><i>Harmonium</i> is a poetry collection by Wallace Stevens.</li><li>It entered the public domain in 2019.</li><li><i>The Secret of Chimneys</i> is a novel by Agatha Christie.</li><li>It entered the public domain in 2021.</li></ul>",
    question:
      "The student wants to emphasize the order in which Harmonium and The Secret of Chimneys entered the public domain. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: [
      {
        label: "A",
        text: "Harmonium, a poetry collection by Wallace Stevens, and The Secret of Chimneys, a novel by Agatha Christie, are both in the public domain.",
      },
      {
        label: "B",
        text: "The year was 2021, and the copyrights to Harmonium and The Secret of Chimneys had finally expired.",
      },
      {
        label: "C",
        text: "Though they once were copyrighted works, Harmonium and The Secret of Chimneys are now in the public domain.",
      },
      {
        label: "D",
        text: "Wallace Stevens's Harmonium entered the public domain in 2019, two years before Agatha Christie's The Secret of Chimneys did.",
      },
    ],
    correctAnswer: "D",
    explanation:
      'Choice D is the only option that addresses the sequence of events, explicitly comparing the timeline by noting that Harmonium entered "two years before" the other.',
  },
  {
    id: 16,
    passage:
      "It is generally true that technological change is a linear process, in which once-useful technologies are replaced by new and better ______ the reawakening of interest in the steam engine (from advocates of carbon-neutral rail travel) reminds us that <b>ostensibly</b> obsolete technologies may be brought back into service to address society’s changing needs.",
    question:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      { label: "A", text: "ones, even so;" },
      { label: "B", text: "ones even so," },
      { label: "C", text: "ones; even so," },
      { label: "D", text: "ones, even so," },
    ],
    correctAnswer: "C",
    explanation:
      'This tests the coordination of main clauses. To connect two independent clauses, you need a semicolon (or a period). Choice C correctly uses a semicolon after "ones" to separate the clauses.',
  },
  {
    id: 17,
    passage:
      "While researching a topic, a student has taken the following notes:<ul><li><i>Hina Hanta</i> is an online archive curated by the Choctaw Nation of Oklahoma.</li><li><i>Hina Hanta</i> means “bright path” in Choctaw.</li><li>It features images of cultural artifacts relevant to the history of the Choctaw people.</li><li>It includes a fanner basket (<i>ufko tapushik</i> in Choctaw) made from cane.</li><li>It includes a robe (<i>nita anchi</i>) made from bear fur.</li></ul>",
    question:
      "The student wants to emphasize the variety of objects in the Hina Hanta archive. Which choice most effectively uses relevant information from the notes to accomplish this goal?",
    options: [
      {
        label: "A",
        text: "Hina Hanta, which translates to “bright path” in Choctaw, is an online archive curated by the Choctaw Nation of Oklahoma.",
      },
      {
        label: "B",
        text: "Featuring items ranging from a cane fanner basket to a bear fur robe, the Hina Hanta archive contains a diverse array of Choctaw cultural artifacts.",
      },
      {
        label: "C",
        text: "The Choctaw Nation of Oklahoma curates an online archive called Hina Hanta, which features images of cultural artifacts.",
      },
      {
        label: "D",
        text: "Among the cultural artifacts preserved in the Hina Hanta archive is a fanner basket (ufko tapushik).",
      },
    ],
    correctAnswer: "B",
    explanation:
      'Choice B is the only option that highlights variety by explicitly mentioning "diverse array" and contrasting two very different items from the notes.',
  },
  {
    id: 18,
    passage:
      "A brilliant tactician and fearless leader during the Hundred Years' War, ______",
    question:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      {
        label: "A",
        text: "the French troops were heavily inspired by Joan of Arc's determination.",
      },
      {
        label: "B",
        text: "the Siege of Orléans was won largely due to Joan of Arc's strategy.",
      },
      {
        label: "C",
        text: "Joan of Arc inspired her troops to an unlikely victory against English forces.",
      },
      {
        label: "D",
        text: "victory was achieved by Joan of Arc against overwhelmingly difficult odds.",
      },
    ],
    correctAnswer: "C",
    explanation:
      'The introductory modifying phrase must be followed immediately by the person it describes. Only "Joan of Arc" (C) is the logical subject.',
  },
  {
    id: 19,
    passage:
      "The following text is Emily Dickinson’s circa 1859 poem “Setting Sail.”<br><br>Exultation is the going<br>Of an inland soul to sea, —<br>Past the houses, past the headlands,<br>Into deep eternity!<br><br>Bred as we, among the mountains,<br>Can the sailor understand<br>The divine <b>intoxication</b><br>Of the first league out from land?",
    question: "Which choice best describes the overall structure of the text?",
    options: [
      {
        label: "A",
        text: "It describes the exhilarating release of venturing out to sea, then asks whether those who are accustomed to the ocean can fully appreciate that feeling.",
      },
      {
        label: "B",
        text: "It recounts feeling profoundly moved by a recent undertaking, then questions the widespread perception that such undertakings are unremarkable.",
      },
      {
        label: "C",
        text: "It outlines the dangers associated with a long voyage, then contrasts those dangers with the safety of the mountains.",
      },
      {
        label: "D",
        text: "It depicts the joy of a sailor returning home, then reflects on the isolation experienced by those living inland.",
      },
    ],
    correctAnswer: "A",
    explanation:
      'In the first stanza, Dickinson describes the "exultation" of an "inland soul" heading to the sea. In the second stanza, she asks if a "sailor" can understand the "divine intoxication" felt by the mountain-bred person.',
  },
  {
    id: 20,
    passage:
      "Several artworks found among the ruins of the ancient Roman city of Pompeii depict a female figure fishing with a cupid nearby. Some scholars have <b>asserted</b> that the figure must be the goddess Venus, since she is known to have been frequently linked with cupids in Roman culture. However, University of Leicester archaeologist Carla Brain suggests that cupids may have also been associated with the act of fishing generally. The fact that a cupid is shown near the female figure, therefore, _______",
    question: "Which choice most logically completes the text?",
    options: [
      {
        label: "A",
        text: "is not conclusive evidence that the figure is Venus.",
      },
      {
        label: "B",
        text: "would be difficult to account for if the figure is not Venus.",
      },
      {
        label: "C",
        text: "eliminates the possibility that the figure is Venus.",
      },
      { label: "D", text: "suggests that Venus was often depicted fishing." },
    ],
    correctAnswer: "A",
    explanation:
      'If cupids are also linked to fishing in general, seeing a cupid next to someone fishing does not automatically guarantee the person is Venus. Therefore, it is not "conclusive" proof.',
  },
  {
    id: 21,
    passage:
      "Astronomers studying the Arabia Terra region of Mars have observed a series of massive craters that could be the result of ancient volcanic activity. Further reinforcing this possibility, researchers have found localized evidence of ash deposits consistent with massive eruptions. However, planetary geologists caution that eons of wind erosion and meteorite impacts have radically altered the surface of Mars since its volcanically active period. This observation suggests that ______",
    question: "Which choice most logically completes the text?",
    options: [
      {
        label: "A",
        text: "the current makeup of the Arabia Terra region might not accurately reflect the volcanic activity of Mars’s past.",
      },
      {
        label: "B",
        text: "eruptions from Mars’s volcanoes were likely not as massive as astronomers previously believed.",
      },
      {
        label: "C",
        text: "ash was most likely expelled from multiple different volcanoes on Mars’s surface simultaneously.",
      },
      {
        label: "D",
        text: "the craters found in the Arabia Terra region were necessarily created by events other than volcanic eruptions.",
      },
    ],
    correctAnswer: "A",
    explanation:
      'Because the surface of Mars has been "radically altered" by wind and impacts over eons, it logically follows that what we see today might not accurately reflect the past.',
  },
  {
    id: 22,
    passage:
      "<i>The Souls of Black Folk</i> is a 1903 book by W.E.B. Du Bois. In the book, Du Bois suggests that upon hearing Black folk songs, he felt an intuitive and sometimes unexpected sense of cultural recognition: ______",
    question:
      "Which quotation from The Souls of Black Folk most effectively illustrates the claim?",
    options: [
      {
        label: "A",
        text: '"I know that these songs are the articulate message of the slave to the world."',
      },
      {
        label: "B",
        text: '"Ever since I was a child these songs have stirred me strangely... I knew them as of me and of mine."',
      },
      {
        label: "C",
        text: '"They are the music of an unhappy people, of the children of disappointment; they tell of death and suffering."',
      },
      {
        label: "D",
        text: '"The songs are indeed the siftings of centuries; the music is far more ancient than the words."',
      },
    ],
    correctAnswer: "B",
    explanation:
      'Choice B provides the perfect illustration: the songs "stirred [him] strangely" (unexpectedly) and he "knew them as of me and of mine" (cultural recognition).',
  },
  {
    id: 23,
    passage:
      "<b>Text 1</b><br>Because we still lack <b>definitive</b> knowledge of exactly how and when plate tectonics on Earth began, some researchers contend that the movement of tectonic plates began around 3 billion years ago. To support this assertion, they cite computer models of the temperature in Earth’s mantle; these models suggest that 3 billion years ago, the mantle would have been sufficiently molten to allow for the shifting of plates.<br><br><b>Text 2</b><br>While models can provide useful parameters, <b>empirical</b> evidence from the geological record is necessary to make plausible claims about when tectonic movement began. Based on an analysis of the geochemistry of zircon crystals, Wriju Chowdhury and his team have argued that tectonic plates may have begun to move much earlier in Earth’s history than previous estimates suggested.",
    question:
      "Based on the texts, how would the author of Text 2 most likely respond to what “some researchers contend” as described in Text 1?",
    options: [
      {
        label: "A",
        text: "By suggesting that the temperature of Earth’s mantle 3 billion years ago was likely insufficient to allow for the level of tectonic movement predicted by computer models.",
      },
      {
        label: "B",
        text: "By distinguishing between computer models of Earth’s mantle temperature that reliably predict the onset of plate tectonics and those that do not.",
      },
      {
        label: "C",
        text: "By indicating that computer models of Earth’s mantle temperature are still being improved such that new models tend to be much more reliable than their predecessors.",
      },
      {
        label: "D",
        text: "By asserting that a more definitive form of evidence than the computer models suggests a different timeline for the onset of plate tectonics on Earth.",
      },
    ],
    correctAnswer: "D",
    explanation:
      'Text 2 states that "empirical evidence" (like zircon crystals) is necessary and suggests an earlier timeline. Therefore, the author of Text 2 would reject the model-based conclusion in Text 1 in favor of physical evidence.',
  },
  {
    id: 24,
    passage:
      "The haiku-like poems of Tomas Tranströmer, which present nature- and dream-influenced images in crisp, <b>spare</b> language, have earned the Swedish poet praise from leading <b>contemporary</b> ______ them Nigerian American essayist and novelist Teju Cole, who has written that Tranströmer’s works “contain a <b>luminous</b> simplicity.”",
    question:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      { label: "A", text: "writers. Among" },
      { label: "B", text: "writers among" },
      { label: "C", text: "writers; among" },
      { label: "D", text: "writers, among" },
    ],
    correctAnswer: "D",
    explanation:
      'The phrase starting with "among them..." is a dependent specifying phrase acting as a modifier. A comma is required to properly attach this supplementary phrase to the main clause.',
  },
  {
    id: 25,
    passage:
      "In Asiya Wadud’s 2022 poem “Shorn, Treaded Red,” the poet <b>contemplates</b> a painting that has inspired her: Etel Adnan’s 2020 work <i>Satellites 27</i>. The painting, which features overlapping <b>geometric</b> shapes, fuels the poem’s exploration of <b>temporality</b> and identity. ______ in responding to Adnan’s artwork, Wadud’s poem reflects on the relationship between poetry and other art forms.",
    question:
      "Which choice completes the text with the most logical transition?",
    options: [
      { label: "A", text: "In other words," },
      { label: "B", text: "For instance," },
      { label: "C", text: "What's more," },
      { label: "D", text: "Conversely," },
    ],
    correctAnswer: "C",
    explanation:
      'The final sentence provides an additional, separate way the painting inspired the poem. An additive transition is required. "What\'s more," correctly signals this addition.',
  },
  {
    id: 26,
    passage:
      "With her room-sized installation <i>The Interstitium</i>, Iranian American artist Laleh Mehran succeeded in creating a space that felt, as intended, both “familiar and distant.” ______ with a video screen placed at the far end of the coal slag-encrusted room, her installation was reminiscent of a typical movie theater—albeit one found in a subterranean coal mine.",
    question:
      "Which choice completes the text with the most logical transition?",
    options: [
      { label: "A", text: "Next," },
      { label: "B", text: "Nevertheless," },
      { label: "C", text: "Indeed," },
      { label: "D", text: "Instead," },
    ],
    correctAnswer: "C",
    explanation:
      'The second sentence provides specific details that prove and emphasize the claim in the first sentence. "Indeed" is the logical same-direction transition for providing emphasis.',
  },
  {
    id: 27,
    passage:
      "Forming extensive networks via mycorrhizal association—that is, a symbiotic relationship between plants and fungi—______",
    question:
      "Which choice completes the text so that it conforms to the conventions of Standard English?",
    options: [
      {
        label: "A",
        text: "it is the entanglement of pine trees’ roots and the fungus Tricholoma matsutake’s fungal hyphae that makes nutrient transport possible.",
      },
      {
        label: "B",
        text: "the transport of nutrients is possible through the entanglement of pine trees’ roots and the fungus Tricholoma matsutake’s fungal hyphae.",
      },
      {
        label: "C",
        text: "nutrients can be transported through the entanglement of pine trees’ roots and the fungus Tricholoma matsutake’s fungal hyphae.",
      },
      {
        label: "D",
        text: "pine trees and the fungus Tricholoma matsutake can transport nutrients through their entangled tree roots and fungal hyphae.",
      },
    ],
    correctAnswer: "D",
    explanation:
      'This tests subject-modifier placement. The noun immediately following the comma must be the entity "Forming extensive networks". Only the "pine trees and the fungus" are organisms capable of doing this.',
  },
];

// Helper function to shuffle arrays (Questions and Options)
const shuffleArray = (array) => {
  let shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// ==========================================
// 🚀 APP ENGINE (Do not edit below unless changing functionality) 🚀
// ==========================================

// --- Custom Confetti Component ---
const Confetti = () => {
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    const colors = [
      "#fce18a",
      "#ff726d",
      "#b48def",
      "#f4306d",
      "#60a5fa",
      "#34d399",
    ];
    const newPieces = Array.from({ length: 80 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100 + "%",
      animationDuration: Math.random() * 3 + 2 + "s",
      animationDelay: Math.random() * 0.5 + "s",
      backgroundColor: colors[Math.floor(Math.random() * colors.length)],
      width: Math.random() * 10 + 5 + "px",
      height: Math.random() * 10 + 5 + "px",
    }));
    setPieces(newPieces);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute top-[-20px] rounded-sm confetti-piece"
          style={{
            left: p.left,
            backgroundColor: p.backgroundColor,
            width: p.width,
            height: p.height,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
          }}
        />
      ))}
      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
        .confetti-piece {
          animation-name: confetti-fall;
          animation-timing-function: linear;
          animation-fill-mode: forwards;
        }
      `}</style>
    </div>
  );
};

// --- Main App Component ---
export default function App() {
  const [appState, setAppState] = useState("START"); // START, TEST, FINISH, REVIEW
  const [studentInfo, setStudentInfo] = useState({ name: "", email: "" });

  const [activeQuestions, setActiveQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [markedForReview, setMarkedForReview] = useState(new Set());
  const [isNavModalOpen, setIsNavModalOpen] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(
    TEST_CONFIG.durationSeconds
  );
  const [isTimerHidden, setIsTimerHidden] = useState(false);

  const [isEliminatorActive, setIsEliminatorActive] = useState(false);
  const [eliminatedChoices, setEliminatedChoices] = useState({});

  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [timeTakenStr, setTimeTakenStr] = useState("");

  // Split Pane Resizer States
  const [isDraggingPane, setIsDraggingPane] = useState(false);
  const [splitRatio, setSplitRatio] = useState(50);

  // Annotation States
  const [isAnnotateActive, setIsAnnotateActive] = useState(false);
  const [annotatedPassages, setAnnotatedPassages] = useState({}); // Store HTML of passages with highlights
  const [contextMenu, setContextMenu] = useState(null); // {x, y, markId, noteText}
  const passageRef = useRef(null);

  // Timer logic
  useEffect(() => {
    if (appState !== "TEST" || timeRemaining <= 0) return;
    const timerId = setInterval(() => {
      setTimeRemaining((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timerId);
  }, [timeRemaining, appState]);

  // Resizer Drag Logic
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDraggingPane) return;
      const newRatio = (e.clientX / window.innerWidth) * 100;
      if (newRatio > 20 && newRatio < 80) setSplitRatio(newRatio);
    };
    const handleMouseUp = () => setIsDraggingPane(false);

    if (isDraggingPane) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDraggingPane]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const s = (seconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleStartTest = (e) => {
    e.preventDefault();
    if (studentInfo.name.trim() && studentInfo.email.trim()) {
      // Shuffle questions and options dynamically at the start of the test
      const shuffledQs = shuffleArray(testQuestions).map((q) => {
        const correctText = q.options.find(
          (opt) => opt.label === q.correctAnswer
        ).text;
        const shuffledOptionsTexts = shuffleArray(
          q.options.map((opt) => opt.text)
        );
        const newOptions = shuffledOptionsTexts.map((text, i) => ({
          label: String.fromCharCode(65 + i), // Reassigns A, B, C, D to randomized text
          text: text,
        }));
        const newCorrectLabel = newOptions.find(
          (opt) => opt.text === correctText
        ).label;
        return { ...q, options: newOptions, correctAnswer: newCorrectLabel };
      });
      setActiveQuestions(shuffledQs);
      setAppState("TEST");
    }
  };

  const currentQ =
    activeQuestions.length > 0
      ? activeQuestions[currentIndex]
      : testQuestions[0];
  const displayPassage = annotatedPassages[currentIndex] || currentQ.passage;

  const handleOptionClick = (optionLabel) => {
    if (appState === "REVIEW") return; // Lock answers in review mode

    if (isEliminatorActive) {
      setEliminatedChoices((prev) => {
        const currentElims = prev[currentIndex] || [];
        if (currentElims.includes(optionLabel)) {
          return {
            ...prev,
            [currentIndex]: currentElims.filter((l) => l !== optionLabel),
          };
        } else {
          return { ...prev, [currentIndex]: [...currentElims, optionLabel] };
        }
      });
      if (answers[currentIndex] === optionLabel) {
        const newAnswers = { ...answers };
        delete newAnswers[currentIndex];
        setAnswers(newAnswers);
      }
    } else {
      const currentElims = eliminatedChoices[currentIndex] || [];
      if (currentElims.includes(optionLabel)) return; // Prevent selecting eliminated

      setAnswers({ ...answers, [currentIndex]: optionLabel });
    }
  };

  const toggleMarkForReview = () => {
    const newMarked = new Set(markedForReview);
    if (newMarked.has(currentIndex)) {
      newMarked.delete(currentIndex);
    } else {
      newMarked.add(currentIndex);
    }
    setMarkedForReview(newMarked);
  };

  const handleNext = () => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsEliminatorActive(false);
      setContextMenu(null);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsEliminatorActive(false);
      setContextMenu(null);
    }
  };

  const jumpToQuestion = (index) => {
    setCurrentIndex(index);
    setIsNavModalOpen(false);
    setIsEliminatorActive(false);
    setContextMenu(null);
  };

  const handleSubmitTest = () => {
    setIsNavModalOpen(false);

    let correctCount = 0;
    activeQuestions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) {
        correctCount++;
      }
    });

    const timeTakenSeconds = TEST_CONFIG.durationSeconds - timeRemaining;
    const timeStr = formatTime(timeTakenSeconds);

    setScore({ correct: correctCount, total: activeQuestions.length });
    setTimeTakenStr(timeStr);
    setAppState("FINISH");
  };

  // Annotation Handlers
  const handlePassageMouseUp = () => {
    if (!isAnnotateActive || appState === "REVIEW") return;

    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    if (range.toString().trim() === "") return;

    const mark = document.createElement("mark");
    mark.className =
      "bg-yellow-300 cursor-pointer rounded px-[1px] transition-colors hover:bg-yellow-400 relative";
    mark.id = `hl-${Date.now()}`;

    try {
      range.surroundContents(mark);
      window.getSelection().removeAllRanges();
      // Save HTML to state so it persists re-renders (like the timer ticking)
      setAnnotatedPassages((prev) => ({
        ...prev,
        [currentIndex]: passageRef.current.innerHTML,
      }));
    } catch (e) {
      // Fails silently if user tries to highlight across block HTML tags
    }
  };

  const handlePassageContextMenu = (e) => {
    if (!isAnnotateActive || appState === "REVIEW") return;

    let target = e.target;
    while (target && target !== passageRef.current) {
      if (target.tagName === "MARK") {
        e.preventDefault();
        setContextMenu({
          x: e.clientX,
          y: e.clientY,
          markId: target.id,
          noteText: target.getAttribute("data-note") || "",
        });
        return;
      }
      target = target.parentNode;
    }
  };

  const handleSaveNote = (newNote) => {
    const mark = document.getElementById(contextMenu.markId);
    if (mark) {
      if (newNote.trim()) {
        mark.setAttribute("data-note", newNote.trim());
        mark.setAttribute("title", `Note: ${newNote.trim()}`); // Native browser tooltip
        mark.classList.add("border-b-2", "border-dashed", "border-yellow-600");
      } else {
        mark.removeAttribute("data-note");
        mark.removeAttribute("title");
        mark.classList.remove(
          "border-b-2",
          "border-dashed",
          "border-yellow-600"
        );
      }
      setAnnotatedPassages({
        ...annotatedPassages,
        [currentIndex]: passageRef.current.innerHTML,
      });
    }
    setContextMenu(null);
  };

  const handleDeleteHighlight = () => {
    const mark = document.getElementById(contextMenu.markId);
    if (mark) {
      mark.outerHTML = mark.innerHTML; // Removes the <mark> tags, keeps the text inside intact
      setAnnotatedPassages({
        ...annotatedPassages,
        [currentIndex]: passageRef.current.innerHTML,
      });
    }
    setContextMenu(null);
  };

  const patternedBorder = {
    backgroundImage:
      "linear-gradient(to right, #9ca3af 33%, #fcd34d 33%, #fcd34d 66%, #60a5fa 66%, #60a5fa 100%)",
    backgroundSize: "30px 2px",
    backgroundRepeat: "repeat-x",
    height: "2px",
    width: "100%",
  };

  const isReviewMode = appState === "REVIEW";

  // --- RENDERING: START SCREEN ---
  if (appState === "START") {
    return (
      <div className="flex flex-col h-screen bg-gray-50 font-sans text-gray-900 relative">
        <div className="w-full p-6 flex justify-start">
          <img
            src={TEST_CONFIG.logoPath}
            alt="Logo"
            className="h-24 md:h-28 object-contain"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>

        <div className="flex-1 flex justify-center items-center p-4">
          <div className="bg-white p-10 rounded-xl shadow-lg max-w-md w-full border border-gray-200">
            <h1 className="text-2xl font-bold text-center mb-2">
              Welcome to Practice
            </h1>
            <p className="text-gray-500 text-center mb-8 font-medium">
              {TEST_CONFIG.title}
            </p>

            <form onSubmit={handleStartTest} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="e.g. John Doe"
                  value={studentInfo.name}
                  onChange={(e) =>
                    setStudentInfo({ ...studentInfo, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                  placeholder="student@example.com"
                  value={studentInfo.email}
                  onChange={(e) =>
                    setStudentInfo({ ...studentInfo, email: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mt-6 transition-colors shadow-sm"
              >
                Start Practice Session
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // --- RENDERING: FINISH SCREEN ---
  if (appState === "FINISH") {
    const isHarderModule = score.correct >= 18;
    const nextModuleLink = isHarderModule
      ? TEST_CONFIG.module2BLink
      : TEST_CONFIG.module2ALink;
    const nextModuleName = isHarderModule
      ? "Module 2B (Harder)"
      : "Module 2A (Easier)";

    return (
      <div className="flex flex-col h-screen bg-gray-50 font-sans text-gray-900 relative overflow-y-auto">
        <Confetti />

        <div className="w-full p-6 flex justify-start">
          <img
            src={TEST_CONFIG.logoPath}
            alt="Logo"
            className="h-24 md:h-28 object-contain"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        </div>

        <div className="flex-1 flex justify-center items-center p-4">
          <div className="bg-white p-8 md:p-10 rounded-xl shadow-lg max-w-md w-full border border-gray-200 text-center z-10 relative my-auto">
            <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="text-blue-600" size={32} />
            </div>
            <h1 className="text-2xl font-bold mb-2">
              Practice Session Complete!
            </h1>

            <div className="bg-gray-50 rounded-lg p-5 text-left border border-gray-200 mb-5 space-y-3">
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <span className="text-gray-500 font-medium">Student Name</span>
                <span className="font-bold text-gray-800 text-right">
                  {studentInfo.name}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <span className="text-gray-500 font-medium">Email Address</span>
                <span className="font-bold text-gray-800 text-right">
                  {studentInfo.email}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                <span className="text-gray-500 font-medium">Score</span>
                <span className="font-bold text-blue-600 text-lg">
                  {score.correct} / {score.total}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500 font-medium">Time Taken</span>
                <span className="font-bold text-gray-800">{timeTakenStr}</span>
              </div>
            </div>

            <p className="text-sm text-gray-700 mb-6 bg-yellow-50 p-3 rounded-lg border border-yellow-200 font-medium">
              Please take a <strong>screenshot</strong> of this entire results
              screen and send it to your teacher.
            </p>

            <div className="flex flex-col space-y-3">
              <button
                onClick={() => setAppState("REVIEW")}
                className="w-full bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 rounded-lg transition-colors shadow-sm"
              >
                Review Your Answers
              </button>

              <a
                href={nextModuleLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-sm text-center"
              >
                Move on to {nextModuleName}
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- RENDERING: MAIN TEST / REVIEW INTERFACE ---
  return (
    <div className="flex flex-col h-screen bg-white font-sans text-gray-900 overflow-hidden">
      {/* HEADER */}
      <header className="flex justify-between items-center px-6 py-4 bg-white z-10">
        <div className="w-2/5 flex items-center space-x-4">
          <img
            src={TEST_CONFIG.logoPath}
            alt="Logo"
            className="h-16 max-w-[200px] object-contain"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
          <h1 className="text-lg font-semibold tracking-wide border-l-2 border-gray-300 pl-4 leading-tight">
            {TEST_CONFIG.title}{" "}
            {isReviewMode && (
              <span className="text-blue-600 font-bold ml-1">
                (Review Mode)
              </span>
            )}
          </h1>
        </div>

        <div className="w-1/5 flex flex-col items-center justify-center">
          {isReviewMode ? (
            <div className="flex flex-col items-center">
              <span className="text-lg font-bold text-blue-600 uppercase tracking-widest">
                Reviewing Answers
              </span>
            </div>
          ) : (
            <div
              className="flex flex-col items-center group cursor-pointer"
              onClick={() => setIsTimerHidden(!isTimerHidden)}
            >
              {!isTimerHidden ? (
                <>
                  <span className="text-2xl font-bold tracking-widest">
                    {formatTime(timeRemaining)}
                  </span>
                  <span className="text-xs text-gray-500 border border-gray-300 rounded-full px-3 py-0.5 mt-1 group-hover:bg-gray-100">
                    Hide
                  </span>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center h-[48px]">
                  <span className="text-xl font-bold text-gray-400 mb-1">
                    ...
                  </span>
                  <span className="text-xs text-gray-500 border border-gray-300 rounded-full px-3 py-0.5 group-hover:bg-gray-100">
                    Show
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="w-2/5 flex justify-end space-x-4"></div>
      </header>

      <div style={patternedBorder}></div>

      {/* MAIN CONTENT SPLIT PANE */}
      <main
        className="flex-1 flex overflow-hidden relative"
        style={{ userSelect: isDraggingPane ? "none" : "auto" }}
      >
        {/* Left Pane: Passage */}
        <div
          style={{ width: `${splitRatio}%` }}
          className="p-8 overflow-y-auto pr-6 relative group"
        >
          {/* Render passage containing highlights */}
          {/* Note: Added Tailwind Arbitrary Variants here to properly render bullet points inside injected HTML */}
          <div
            ref={passageRef}
            onMouseUp={handlePassageMouseUp}
            onContextMenu={handlePassageContextMenu}
            className={`text-[17px] leading-relaxed max-w-3xl text-gray-800 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mt-3 [&_ul]:space-y-1.5 ${
              isAnnotateActive
                ? "cursor-text selection:bg-yellow-300 selection:text-black"
                : ""
            }`}
            dangerouslySetInnerHTML={{ __html: displayPassage }}
          />
        </div>

        {/* Vertical Resizer Handle */}
        <div
          className="w-1 bg-gray-200 hover:bg-blue-400 cursor-col-resize flex items-center justify-center relative z-20 transition-colors"
          onMouseDown={() => setIsDraggingPane(true)}
        >
          <div className="absolute w-8 h-8 bg-white border border-gray-300 hover:border-blue-400 rounded-full flex items-center justify-center shadow flex-shrink-0 cursor-col-resize transition-colors">
            <ArrowLeftRight size={16} className="text-gray-500" />
          </div>
        </div>

        {/* Right Pane: Question & Answers */}
        <div
          style={{ width: `${100 - splitRatio}%` }}
          className="p-8 overflow-y-auto pl-8 bg-[#fafafa]"
        >
          <div className="flex justify-between items-center mb-6 pb-2 border-b border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="bg-black text-white px-2.5 py-1 text-sm font-bold rounded-sm">
                {currentIndex + 1}
              </div>
              <button
                onClick={toggleMarkForReview}
                className="flex items-center space-x-1.5 text-sm font-semibold text-gray-600 hover:text-gray-900"
              >
                <Bookmark
                  size={18}
                  className={
                    markedForReview.has(currentIndex)
                      ? "fill-red-600 text-red-600"
                      : "text-gray-400"
                  }
                />
                <span>Mark for Review</span>
              </button>
            </div>

            <div className="flex items-center space-x-2">
              {/* Annotate Tool Toggle */}
              {!isReviewMode && (
                <button
                  onClick={() => setIsAnnotateActive(!isAnnotateActive)}
                  disabled={isReviewMode}
                  title="Highlight Text & Add Notes"
                  className={`h-8 px-2.5 border rounded-md shadow-sm transition-colors flex items-center justify-center ${
                    isAnnotateActive
                      ? "bg-blue-100 border-blue-500 text-blue-800"
                      : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                  } ${isReviewMode ? "opacity-50 cursor-not-allowed" : ""}`}
                >
                  <PenTool size={16} />
                </button>
              )}

              {/* ABC Crossout Tool */}
              <button
                onClick={() =>
                  !isReviewMode && setIsEliminatorActive(!isEliminatorActive)
                }
                disabled={isReviewMode}
                title="Eliminate Answer Choices"
                className={`h-8 px-2.5 border rounded-md shadow-sm transition-colors flex items-center justify-center ${
                  isEliminatorActive
                    ? "bg-blue-100 border-blue-500 text-blue-800"
                    : "bg-white border-gray-300 text-gray-600 hover:bg-gray-50"
                } ${isReviewMode ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                <div className="relative line-through decoration-current font-bold text-sm">
                  ABC
                </div>
              </button>
            </div>
          </div>

          <div className="text-[17px] mb-6 font-medium text-gray-900">
            {currentQ.question}
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option) => {
              const isSelected = answers[currentIndex] === option.label;
              const isEliminated = (
                eliminatedChoices[currentIndex] || []
              ).includes(option.label);
              const isCorrect = option.label === currentQ.correctAnswer;

              let optionClasses =
                "flex items-center p-3.5 border-2 rounded-lg transition-colors ";
              let circleClasses =
                "w-7 h-7 rounded-full border-2 flex items-center justify-center mr-4 flex-shrink-0 ";
              let textClasses = "text-[16px] relative w-full ";

              if (isReviewMode) {
                if (isCorrect) {
                  optionClasses +=
                    "bg-green-50 border-green-500 z-10 relative shadow-sm";
                  circleClasses += "border-green-600 bg-green-600 text-white";
                  textClasses += "text-green-900 font-medium";
                } else if (isSelected && !isCorrect) {
                  optionClasses += "bg-red-50 border-red-400";
                  circleClasses += "border-red-500 bg-red-500 text-white";
                  textClasses += "text-red-900";
                } else {
                  optionClasses += "bg-white border-gray-200 opacity-60";
                  circleClasses += "border-gray-300 text-gray-400";
                  textClasses += "text-gray-500";
                }
              } else {
                optionClasses += `cursor-pointer ${
                  isEliminated ? "bg-gray-50 border-gray-200" : "bg-white"
                } ${isSelected && !isEliminated ? "border-blue-500" : ""} ${
                  !isSelected &&
                  !isEliminated &&
                  "border-gray-300 hover:border-gray-400"
                } ${
                  isEliminatorActive
                    ? "hover:bg-red-50 hover:border-red-200"
                    : ""
                }`;
                circleClasses += `${
                  isSelected && !isEliminated
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-400 text-gray-600"
                } ${isEliminated ? "opacity-40" : ""}`;
                textClasses += `text-gray-800 ${
                  isEliminated
                    ? "opacity-40 line-through decoration-2 decoration-gray-500"
                    : ""
                }`;
              }

              return (
                <div
                  key={option.label}
                  onClick={() => handleOptionClick(option.label)}
                  className={optionClasses}
                >
                  <div className={circleClasses}>
                    <span className="text-sm font-bold">{option.label}</span>
                  </div>
                  <div
                    className={textClasses}
                    dangerouslySetInnerHTML={{ __html: option.text }}
                  />
                </div>
              );
            })}
          </div>

          {/* Explanation Box */}
          {isReviewMode && (
            <div className="mt-8 p-5 bg-blue-50 border border-blue-200 rounded-xl shadow-sm">
              <h3 className="flex items-center text-blue-800 font-bold mb-2">
                <CheckCircle size={18} className="mr-2" />
                Explanation
              </h3>
              <p className="text-blue-900 leading-relaxed text-[15px]">
                {currentQ.explanation}
              </p>
            </div>
          )}
        </div>
      </main>

      <div style={{ ...patternedBorder, backgroundPosition: "bottom" }}></div>

      {/* FOOTER */}
      <footer className="flex justify-between items-center px-6 py-4 bg-white z-10 border-t border-gray-200">
        <div className="w-1/3 text-sm font-semibold text-gray-700">
          {studentInfo.name || "Student"}
        </div>

        <div className="w-1/3 flex justify-center">
          <button
            onClick={() => setIsNavModalOpen(!isNavModalOpen)}
            className="flex items-center space-x-2 bg-black text-white px-4 py-2 rounded-md font-semibold text-sm hover:bg-gray-800 transition-colors shadow-sm"
          >
            <span>
              Question {currentIndex + 1} of {activeQuestions.length}
            </span>
            {isNavModalOpen ? (
              <ChevronDown size={18} />
            ) : (
              <ChevronUp size={18} />
            )}
          </button>
        </div>

        <div className="w-1/3 flex justify-end space-x-3">
          <button
            onClick={handleBack}
            disabled={currentIndex === 0}
            className="px-6 py-2 rounded-full font-semibold text-blue-600 bg-white border border-blue-600 hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === activeQuestions.length - 1}
            className="px-6 py-2 rounded-full font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            Next
          </button>
        </div>
      </footer>

      {/* ANNOTATION CONTEXT MENU (NOTEPAD) */}
      {contextMenu && (
        <div
          className="fixed inset-0 z-50"
          onClick={() => setContextMenu(null)}
          onContextMenu={(e) => {
            e.preventDefault();
            setContextMenu(null);
          }}
        >
          <div
            className="absolute bg-white border border-gray-200 rounded-lg shadow-xl p-3 w-64 flex flex-col"
            style={{ top: contextMenu.y, left: contextMenu.x }}
            onClick={(e) => e.stopPropagation()} // Prevent click inside from closing menu
          >
            <label className="text-xs font-bold text-gray-600 mb-1 uppercase tracking-wider">
              Highlight Note
            </label>
            <textarea
              className="w-full text-sm border border-gray-300 rounded p-2 mb-2 focus:ring-2 focus:ring-blue-500 focus:outline-none resize-none"
              rows="3"
              placeholder="Type your note here..."
              defaultValue={contextMenu.noteText}
              id="notepad-input"
              autoFocus
            ></textarea>
            <div className="flex justify-between items-center mt-1">
              <button
                onClick={handleDeleteHighlight}
                className="text-xs text-red-600 hover:text-red-800 font-semibold"
              >
                Delete Highlight
              </button>
              <button
                onClick={() =>
                  handleSaveNote(document.getElementById("notepad-input").value)
                }
                className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-1.5 px-3 rounded"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* NAVIGATION MODAL */}
      {isNavModalOpen && (
        <div className="absolute bottom-[80px] left-1/2 transform -translate-x-1/2 w-[600px] bg-white rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.15)] border border-gray-200 z-50 flex flex-col p-6 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-4">
            <h2 className="text-lg font-bold">
              {TEST_CONFIG.title} {isReviewMode ? "Review" : "Navigation"}
            </h2>
            <button
              onClick={() => setIsNavModalOpen(false)}
              className="p-1 text-gray-500 hover:bg-gray-100 rounded-md"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex justify-center items-center space-x-6 mb-6 text-sm text-gray-600">
            <div className="flex items-center">
              <MapPin size={16} className="text-gray-600 mr-1.5" /> Current
            </div>
            <div className="flex items-center">
              <div className="w-4 h-4 border border-dashed border-gray-400 mr-1.5"></div>{" "}
              Unanswered
            </div>
            <div className="flex items-center">
              <Bookmark
                size={16}
                className="fill-red-600 text-red-600 mr-1.5"
              />{" "}
              For Review
            </div>
          </div>

          <div className="grid grid-cols-10 gap-3 mb-8">
            {activeQuestions.map((_, i) => {
              const isCurrent = i === currentIndex;
              const isAnswered = !!answers[i];
              const isMarked = markedForReview.has(i);
              const isCorrect = answers[i] === activeQuestions[i].correctAnswer;

              let boxStyle =
                "flex items-center justify-center w-10 h-10 text-sm font-bold relative cursor-pointer ";

              if (isReviewMode) {
                if (isCurrent)
                  boxStyle += "ring-2 ring-offset-2 ring-blue-500 ";

                if (!isAnswered) {
                  boxStyle +=
                    "border-2 border-dashed border-gray-300 text-gray-400 rounded-sm";
                } else if (isCorrect) {
                  boxStyle += "bg-green-600 text-white rounded-sm";
                } else {
                  boxStyle += "bg-red-500 text-white rounded-sm";
                }
              } else {
                if (isCurrent) {
                  boxStyle += "bg-blue-600 text-white shadow-sm rounded-sm";
                } else if (isAnswered) {
                  boxStyle +=
                    "border-2 border-blue-600 text-blue-700 rounded-sm hover:bg-blue-50";
                } else {
                  boxStyle +=
                    "border-2 border-dashed border-gray-400 text-gray-600 rounded-sm hover:bg-gray-50 hover:border-solid hover:border-gray-500";
                }
              }

              return (
                <div key={i} className="flex justify-center">
                  <button
                    onClick={() => jumpToQuestion(i)}
                    className={boxStyle}
                  >
                    {isCurrent && !isReviewMode && (
                      <div className="absolute -top-3 -left-2 bg-white rounded-full p-0.5">
                        <MapPin
                          size={14}
                          className="text-gray-600 fill-gray-200"
                        />
                      </div>
                    )}
                    {isMarked && (
                      <Bookmark
                        size={12}
                        className={`absolute -top-2 -right-1.5 drop-shadow-sm ${
                          isReviewMode &&
                          (isCorrect || (!isCorrect && isAnswered))
                            ? "text-white fill-white"
                            : "fill-red-600 text-red-600"
                        }`}
                      />
                    )}
                    {i + 1}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center border-t border-gray-200 pt-5 mt-2">
            <div className="text-sm text-gray-500 font-medium">
              {Object.keys(answers).length} of {activeQuestions.length} answered
            </div>
            {isReviewMode ? (
              <button
                onClick={() => {
                  setIsNavModalOpen(false);
                  setAppState("FINISH");
                }}
                className="flex items-center space-x-2 px-6 py-2 bg-gray-800 text-white font-bold rounded-full hover:bg-gray-900 transition-colors shadow-sm"
              >
                <span>Back to Results</span>
              </button>
            ) : (
              <button
                onClick={handleSubmitTest}
                className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white font-bold rounded-full hover:bg-green-700 transition-colors shadow-sm"
              >
                <Send size={16} />
                <span>Submit Test</span>
              </button>
            )}
          </div>
        </div>
      )}

      {isNavModalOpen && (
        <div
          className="absolute inset-0 z-40 bg-transparent"
          onClick={() => setIsNavModalOpen(false)}
        ></div>
      )}
    </div>
  );
}
