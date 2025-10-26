import { Exercise, Language, Difficulty } from './types';

export const EXERCISES: { [key in Language]: Exercise[] } = {
    [Language.Latin]: [
        // Beginner
        {
            id: 'latin_beginner_1',
            level: Difficulty.Beginner,
            original: '<v>Canis</v> in via <v>latrat</v>.',
            translation: 'The dog barks in the street.',
            vocabulary: [
                { word: 'Canis', definition: 'dog (nominative singular)', lemma: 'canis, canis' },
                { word: 'latrat', definition: 'barks (3rd person singular present)', lemma: 'latro, latrare' },
            ],
            grammarNotes: [{ title: 'Basic Word Order', explanation: 'Latin word order is flexible, but Subject-Object-Verb (SOV) is common. Here, it is Subject-Verb.' }],
            context: 'A simple observation of daily life in Rome.'
        },
        {
            id: 'latin_beginner_2',
            level: Difficulty.Beginner,
            original: '<v>Servus</v> in <v>culina</v> laborat.',
            translation: 'The slave works in the kitchen.',
            vocabulary: [
                { word: 'Servus', definition: 'slave (nominative singular)', lemma: 'servus, servi' },
                { word: 'culina', definition: 'kitchen (ablative of place where)', lemma: 'culina, culinae' },
            ],
            grammarNotes: [{ title: 'Ablative Case', explanation: '"in culina" uses the ablative case to show location ("in the kitchen").' }],
        },
        {
            id: 'latin_beginner_3',
            level: Difficulty.Beginner,
            original: '<v>Puer</v> <v>puellam</v> <v>videt</v>.',
            translation: 'The boy sees the girl.',
            vocabulary: [
                { word: 'Puer', definition: 'boy (nominative singular)', lemma: 'puer, pueri' },
                { word: 'puellam', definition: 'girl (accusative singular)', lemma: 'puella, puellae' },
                { word: 'videt', definition: 'he/she sees (3rd person singular present)', lemma: 'video, videre' },
            ],
            grammarNotes: [{ title: 'Accusative Case', explanation: 'The accusative case is used for the direct object of a verb. Here, "puellam" is the direct object of "videt".' }],
        },
        {
            id: 'latin_beginner_4',
            level: Difficulty.Beginner,
            original: '<v>Agricolae</v> in <v>agris</v> <v>laborant</v>.',
            translation: 'The farmers work in the fields.',
            vocabulary: [
                { word: 'Agricolae', definition: 'farmers (nominative plural)', lemma: 'agricola, agricolae' },
                { word: 'agris', definition: 'fields (ablative of place where)', lemma: 'ager, agri' },
                { word: 'laborant', definition: 'they work (3rd person plural present)', lemma: 'laboro, laborare' },
            ],
            grammarNotes: [{ title: 'Plural Nouns & Verbs', explanation: 'The subject "Agricolae" (farmers) is plural, so the verb "laborant" (they work) must also be in the plural form.' }],
        },
        // Intermediate
        {
            id: 'latin_intermediate_1',
            level: Difficulty.Intermediate,
            original: '<v>Caesar</v> <v>milites</v> suos <v>laudavit</v> quod fortiter <v>pugnaverant</v>.',
            translation: 'Caesar praised his soldiers because they had fought bravely.',
            vocabulary: [
                { word: 'Caesar', definition: 'Caesar', lemma: 'Caesar, Caesaris' },
                { word: 'milites', definition: 'soldiers (accusative plural)', lemma: 'miles, militis' },
                { word: 'laudavit', definition: 'he/she praised (perfect tense)', lemma: 'laudo, laudare' },
                { word: 'pugnaverant', definition: 'they had fought (pluperfect tense)', lemma: 'pugno, pugnare' },
            ],
            grammarNotes: [
                { title: 'Perfect Tense', explanation: '`laudavit` is in the perfect tense, indicating a completed action in the past.' },
                { title: 'Pluperfect Tense', explanation: '`pugnaverant` is in the pluperfect tense, indicating an action completed before another past action.' }
            ],
            context: 'A sentence typical of Caesar\'s own writing style in "De Bello Gallico".'
        },
        {
            id: 'latin_intermediate_2',
            level: Difficulty.Intermediate,
            original: '<v>Dux</v> <v>civibus</v> <v>dixit</v> se urbem <v>defensurum esse</v>.',
            translation: 'The leader told the citizens that he would defend the city.',
            vocabulary: [
                { word: 'Dux', definition: 'leader (nominative singular)', lemma: 'dux, ducis' },
                { word: 'civibus', definition: 'citizens (dative plural)', lemma: 'civis, civis' },
                { word: 'dixit', definition: 'he/she said (perfect tense)', lemma: 'dico, dicere' },
                { word: 'defensurum esse', definition: 'would defend (future active infinitive)', lemma: 'defendo, defendere' },
            ],
            grammarNotes: [
                { title: 'Indirect Statement', explanation: 'This sentence contains an indirect statement. The main verb "dixit" introduces the reported speech. The subject of the indirect statement ("se") is in the accusative, and the verb ("defensurum esse") is an infinitive.' }
            ],
        },
        // Advanced
        {
            id: 'latin_advanced_1',
            level: Difficulty.Advanced,
            original: 'Arma virumque <v>cano</v>, Troiae qui primus ab <v>oris</v> Italiam, fato profugus, Laviniaque venit litora.',
            translation: 'I sing of arms and the man, who first from the shores of Troy, an exile by fate, came to Italy and the Lavinian shores.',
            vocabulary: [
                { word: 'cano', definition: 'I sing (1st person singular present)', lemma: 'cano, canere' },
                { word: 'oris', definition: 'shores (ablative of separation)', lemma: 'ora, orae' },
            ],
            grammarNotes: [{ title: 'Hyperbaton', explanation: 'The word order is intentionally altered for poetic effect, such as separating "Laviniaque" from "litora".' }],
            context: 'The famous opening lines of Vergil\'s Aeneid.'
        },
        {
            id: 'latin_advanced_2',
            level: Difficulty.Advanced,
            original: '<v>Odi</v> et <v>amo</v>. Quare id faciam, fortasse requiris. Nescio, sed fieri sentio et <v>excrucior</v>.',
            translation: 'I hate and I love. Why I do this, perhaps you ask. I do not know, but I feel it happening and I am tormented.',
            vocabulary: [
                { word: 'Odi', definition: 'I hate (defective verb, perfect form with present meaning)', lemma: 'odi, odisse' },
                { word: 'amo', definition: 'I love', lemma: 'amo, amare' },
                { word: 'excrucior', definition: 'I am tormented (1st person singular present passive)', lemma: 'excrucio, excruciare' },
            ],
            grammarNotes: [{ title: 'Defective Verbs', explanation: '`Odi` is a "defective" verb, meaning it only exists in the perfect tense forms, but these forms have a present tense meaning.' }],
            context: 'One of the most famous poems (Catullus 85) by the Roman poet Catullus, capturing the complex nature of love.'
        },
        // Expert
        {
            id: 'latin_expert_1',
            level: Difficulty.Expert,
            original: 'Quo usque tandem <v>abutere</v>, Catilina, patientia nostra? Quam diu etiam furor iste tuus nos <v>eludet</v>? Quem ad finem sese effrenata <v>iactabit</v> audacia?',
            translation: 'For how long, Catiline, will you abuse our patience? For how long will that madness of yours mock us? To what end will your unbridled audacity flaunt itself?',
            vocabulary: [
                { word: 'abutere', definition: 'will you abuse (2nd person singular future deponent)', lemma: 'abutor, abuti' },
                { word: 'eludet', definition: 'will it mock (3rd person singular future)', lemma: 'eludo, eludere' },
                { word: 'iactabit', definition: 'will it flaunt (3rd person singular future)', lemma: 'iacto, iactare' },
            ],
            grammarNotes: [{ title: 'Rhetorical Questions', explanation: 'Cicero uses a series of forceful rhetorical questions to begin his attack on Catiline.' }],
            context: 'The opening of Cicero\'s First Oration Against Catiline, a masterpiece of Roman rhetoric.'
        },
        // Master
        {
            id: 'latin_master_1',
            level: Difficulty.Master,
            original: 'O <v>fortunatam</v> natam me consule Romam! Habemus senatus consultum in te, Catilina, <v>vehemens</v> et <v>grave</v>; non deest rei publicae consilium neque auctoritas huius ordinis; nos, nos, dico aperte, consules desumus.',
            translation: 'O fortunate Rome, born in my consulship! We have a decree of the senate against you, Catiline, vehement and grave; the counsel of the republic is not lacking, nor the authority of this order; we, we, I say openly, the consuls, are failing.',
            vocabulary: [
                { word: 'fortunatam', definition: 'fortunate (accusative feminine singular)', lemma: 'fortunatus, -a, -um' },
                { word: 'vehemens', definition: 'vehement, violent (accusative neuter singular)', lemma: 'vehemens, vehementis' },
                { word: 'grave', definition: 'serious, grave (accusative neuter singular)', lemma: 'gravis, grave' },
            ],
            grammarNotes: [{ title: 'Ablative Absolute', explanation: '"me consule" is an ablative absolute phrase, meaning "with me as consul" or "during my consulship".' },
                           { title: 'Irony', explanation: 'Cicero is being ironic when he calls the consuls lacking. He is trying to spur the Senate to action against Catiline.' }],
            context: 'A further excerpt from Cicero\'s fiery oration, showcasing his political and rhetorical skill.'
        }
    ],
    [Language.Greek]: [
        // Beginner
        {
            id: 'greek_beginner_1',
            level: Difficulty.Beginner,
            original: 'ὁ <v>ἄνθρωπος</v> τὸν <v>οἶκον</v> <v>βλέπει</v>.',
            translation: 'The man sees the house.',
            vocabulary: [
                { word: 'ἄνθρωπος', definition: 'man (nominative singular)', lemma: 'ἄνθρωπος, -ου, ὁ' },
                { word: 'οἶκον', definition: 'house (accusative singular)', lemma: 'οἶκος, -ου, ὁ' },
                { word: 'βλέπει', definition: 'he/she sees (3rd person singular present)', lemma: 'βλέπω' },
            ],
            grammarNotes: [{ title: 'Articles', explanation: 'Ancient Greek uses definite articles (ὁ, ἡ, τό) much like "the" in English. ὁ is the masculine nominative singular article.' }],
            context: 'A foundational sentence for learning Greek nouns and verbs.'
        },
        {
            id: 'greek_beginner_2',
            level: Difficulty.Beginner,
            original: 'ἡ <v>θεὰ</v> ἐν τῷ <v>ἱερῷ</v> <v>ἐστίν</v>.',
            translation: 'The goddess is in the temple.',
            vocabulary: [
                 { word: 'θεὰ', definition: 'goddess (nominative singular)', lemma: 'θεά, -ᾶς, ἡ' },
                 { word: 'ἱερῷ', definition: 'temple (dative singular)', lemma: 'ἱερόν, -οῦ, τό' },
                 { word: 'ἐστίν', definition: 'he/she/it is (3rd person singular present)', lemma: 'εἰμί' },
            ],
            grammarNotes: [{ title: 'Dative Case', explanation: 'The preposition ἐν ("in") is followed by the dative case (τῷ ἱερῷ) to indicate location.' }],
        },
        {
            id: 'greek_beginner_3',
            level: Difficulty.Beginner,
            original: 'οἱ <v>στρατιῶται</v> <v>μάχονται</v>.',
            translation: 'The soldiers are fighting.',
            vocabulary: [
                { word: 'στρατιῶται', definition: 'soldiers (nominative plural)', lemma: 'στρατιώτης, -ου, ὁ' },
                { word: 'μάχονται', definition: 'they fight (3rd person plural, middle/passive)', lemma: 'μάχομαι' },
            ],
            grammarNotes: [{ title: 'Deponent Verbs', explanation: 'μάχομαι is a deponent verb, which means it has a passive or middle form but an active meaning.' }],
        },
        {
            id: 'greek_beginner_4',
            level: Difficulty.Beginner,
            original: 'ὁ <v>δοῦλος</v> <v>φέρει</v> τὸν <v>οἶνον</v>.',
            translation: 'The slave carries the wine.',
            vocabulary: [
                { word: 'δοῦλος', definition: 'slave (nominative singular)', lemma: 'δοῦλος, -ου, ὁ' },
                { word: 'φέρει', definition: 'he/she carries (3rd person singular present)', lemma: 'φέρω' },
                { word: 'οἶνον', definition: 'wine (accusative singular)', lemma: 'οἶνος, -ου, ὁ' },
            ],
            grammarNotes: [{ title: 'Subject-Verb-Object', explanation: 'Like English, Greek can follow a Subject-Verb-Object word order, as seen here.' }],
        },
        // Intermediate
        {
            id: 'greek_intermediate_1',
            level: Difficulty.Intermediate,
            original: '<v>Σωκράτης</v> <v>ἔλεγεν</v> ὅτι ὁ <v>ἀνεξέταστος</v> βίος οὐ βιωτὸς ἀνθρώπῳ.',
            translation: 'Socrates used to say that the unexamined life is not worth living for a human.',
            vocabulary: [
                { word: 'Σωκράτης', definition: 'Socrates', lemma: 'Σωκράτης, -ους, ὁ' },
                { word: 'ἔλεγεν', definition: 'he was saying (imperfect tense)', lemma: 'λέγω' },
                { word: 'ἀνεξέταστος', definition: 'unexamined', lemma: 'ἀνεξέταστος, -ον' },
            ],
            grammarNotes: [{ title: 'Indirect Statement', explanation: 'ὅτι ("that") introduces an indirect statement, reporting what Socrates said.' },
                           { title: 'Imperfect Tense', explanation: 'ἔλεγεν is in the imperfect, suggesting a repeated or customary action in the past ("he used to say").' }],
            context: 'One of the most famous quotes attributed to Socrates, from Plato\'s "Apology".'
        },
        {
            id: 'greek_intermediate_2',
            level: Difficulty.Intermediate,
            original: 'οἱ <v>Ἀθηναῖοι</v> ἐν τῇ <v>ναυμαχίᾳ</v> τοὺς <v>Πέρσας</v> <v>ἐνίκησαν</v>.',
            translation: 'The Athenians defeated the Persians in the sea battle.',
            vocabulary: [
                { word: 'Ἀθηναῖοι', definition: 'Athenians (nominative plural)', lemma: 'Ἀθηναῖος, -α, -ον' },
                { word: 'ναυμαχίᾳ', definition: 'sea battle (dative singular)', lemma: 'ναυμαχία, -ας, ἡ' },
                { word: 'Πέρσας', definition: 'Persians (accusative plural)', lemma: 'Πέρσης, -ου, ὁ' },
                { word: 'ἐνίκησαν', definition: 'they defeated (3rd person plural aorist)', lemma: 'νικάω' },
            ],
            grammarNotes: [{ title: 'Aorist Tense', explanation: 'The aorist tense (ἐνίκησαν) is used here to describe a simple, completed action in the past, without regard for its duration. It is the standard tense for historical narrative.' }],
            context: 'A sentence describing a historical event, likely the Battle of Salamis in 480 BC.'
        },
        // Advanced
        {
            id: 'greek_advanced_1',
            level: Difficulty.Advanced,
            original: '<v>Μῆνιν</v> ἄειδε, θεά, Πηληϊάδεω Ἀχιλῆος <v>οὐλομένην</v>, ἣ μυρί᾽ Ἀχαιοῖς ἄλγε᾽ <v>ἔθηκε</v>.',
            translation: 'Sing, goddess, the wrath of Peleus\' son Achilles, the destructive wrath, which brought countless woes upon the Achaeans.',
            vocabulary: [
                { word: 'Μῆνιν', definition: 'wrath, anger (accusative singular)', lemma: 'μῆνις, -ιος, ἡ' },
                { word: 'οὐλομένην', definition: 'destructive, accursed (participle)', lemma: 'ὄλλυμι' },
                { word: 'ἔθηκε', definition: 'it placed, it put (aorist tense)', lemma: 'τίθημι' },
            ],
            grammarNotes: [{ title: 'Apostrophe', explanation: 'The poet directly addresses the goddess (θεά), a common epic convention.' },
                           { title: 'Patronymic', explanation: 'Πηληϊάδεω ("son of Peleus") is a patronymic, a common way to identify heroes in epic poetry.' }],
            context: 'The opening lines of Homer\'s Iliad, setting the theme for the entire epic.'
        },
        {
            id: 'greek_advanced_2',
            level: Difficulty.Advanced,
            original: 'τὸ <v>γνῶθι σεαυτόν</v> ἐστι τὸ <v>χαλεπώτατον</v> πάντων.',
            translation: 'To "know thyself" is the most difficult of all things.',
            vocabulary: [
                { word: 'γνῶθι σεαυτόν', definition: 'know thyself (aorist imperative phrase)', lemma: 'γιγνώσκω' },
                { word: 'χαλεπώτατον', definition: 'most difficult (superlative adjective)', lemma: 'χαλεπός, -ή, -όν' },
            ],
            grammarNotes: [{ title: 'Articular Infinitive', explanation: 'The phrase "τὸ γνῶθι σεαυτόν" acts as a noun phrase because the article "τὸ" nominalizes the imperative phrase that follows it.'}, { title: 'Superlative', explanation: 'χαλεπώτατον is the superlative form of the adjective "difficult", meaning "most difficult" or "very difficult".'}],
            context: 'This sentence reflects on the famous aphorism inscribed at the Temple of Apollo at Delphi.'
        },
        // Expert
        {
            id: 'greek_expert_1',
            level: Difficulty.Expert,
            original: 'ἄνδρα μοι <v>ἔννεπε</v>, Μοῦσα, <v>πολύτροπον</v>, ὃς μάλα πολλὰ <v>πλάγχθη</v>, ἐπεὶ Τροίης ἱερὸν πτολίεθρον ἔπερσεν.',
            translation: 'Tell me, Muse, of the man of many ways, who was driven far astray, after he had sacked the sacred citadel of Troy.',
            vocabulary: [
                { word: 'ἔννεπε', definition: 'tell, speak (aorist imperative)', lemma: 'ἐνέπω' },
                { word: 'πολύτροπον', definition: 'of many ways, versatile (epithet for Odysseus)', lemma: 'πολύτροπος, -ον' },
                { word: 'πλάγχθη', definition: 'he was driven astray (aorist passive)', lemma: 'πλάζω' },
            ],
            grammarNotes: [{ title: 'Epic Vocabulary', explanation: 'Words like ἔννεπε are characteristic of epic poetry.' },
                           { title: 'Relative Clause', explanation: 'ὃς ("who") introduces a relative clause describing the man.' }],
            context: 'The opening of Homer\'s Odyssey, introducing its hero, Odysseus.'
        },
        // Master
        {
            id: 'greek_master_1',
            level: Difficulty.Master,
            original: 'Ἐν ἀρχῇ <v>ἦν</v> ὁ Λόγος, καὶ ὁ Λόγος ἦν πρὸς τὸν Θεόν, καὶ Θεὸς ἦν ὁ Λόγος. Οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν Θεόν. πάντα δι’ αὐτοῦ <v>ἐγένετο</v>, καὶ χωρὶς αὐτοῦ ἐγένετο οὐδὲ ἕν ὃ <v>γέγονεν</v>.',
            translation: 'In the beginning was the Word, and the Word was with God, and the Word was God. He was in the beginning with God. All things were made through him, and without him was not anything made that has been made.',
            vocabulary: [
                { word: 'ἦν', definition: 'was (imperfect of εἰμί)', lemma: 'εἰμί' },
                { word: 'ἐγένετο', definition: 'became, came into being (aorist middle)', lemma: 'γίγνομαι' },
                { word: 'γέγονεν', definition: 'has become (perfect active)', lemma: 'γίγνομαι' },
            ],
            grammarNotes: [
                { title: 'Predicate Nominative', explanation: 'In "Θεὸς ἦν ὁ Λόγος", Θεὸς is a predicate nominative, describing the subject ὁ Λόγος. The lack of an article on Θεὸς is a point of significant theological debate (Colwell\'s Rule).' },
                { title: 'Tense Nuances', explanation: 'The use of imperfect (ἦν), aorist (ἐγένετο), and perfect (γέγονεν) tenses conveys subtle differences in the state of being and the act of creation.' },
            ],
            context: 'The prologue to the Gospel of John, a foundational text in Christian theology written in Koine Greek, demonstrating profound philosophical concepts.'
        }
    ],
};