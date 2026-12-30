export const FLASHCARD_CATEGORIES = [
  'All',
  'Definitions',
  'Drug Classifications',
  'Medicinal Plants',
  'Pharmacological Terms',
  'Chemical Formulas',
  'Drug Names & Uses',
];

export const INITIAL_FLASHCARDS = [
  // 1. Definitions (5)
  {
    id: 'def-1',
    category: 'Definitions',
    front: 'What is Pharmacology?',
    back: 'The branch of science dealing with the study of drugs, their sources, properties, and interactions with living biological systems.',
    hint: 'Greek: pharmakon (drug) + logos (study)',
  },
  {
    id: 'def-2',
    category: 'Definitions',
    front: 'Define Pharmaceutics.',
    back: 'The discipline of pharmacy that converts a new chemical entity or API into a safe, stable, and effective dosage form (tablet, capsule, syrup, injection).',
    hint: 'From API to patient-ready medicine',
  },
  {
    id: 'def-3',
    category: 'Definitions',
    front: 'What is Pharmacognosy?',
    back: 'The study of medicinal drugs obtained from natural sources such as plants, animals, microbes, and minerals — including their identification and phytochemistry.',
    hint: 'Natural origin crude drugs',
  },
  {
    id: 'def-4',
    category: 'Definitions',
    front: 'What is a Posology?',
    back: 'The branch of pharmacology that deals with the study of drug dosage and the factors influencing dose determination (age, weight, route, renal function).',
    hint: 'Greek: posos (how much)',
  },
  {
    id: 'def-5',
    category: 'Definitions',
    front: 'What is an Excipient?',
    back: 'An inactive substance formulated alongside the Active Pharmaceutical Ingredient (API) to provide bulk, stability, release control, or taste.',
    hint: 'Binders, fillers, disintegrants',
  },

  // 2. Drug Classifications (5)
  {
    id: 'cls-1',
    category: 'Drug Classifications',
    front: 'Name the 2 main classes of Beta-Blockers by selectivity.',
    back: 'Non-selective (β1 & β2: e.g., Propranolol) and Cardioselective (β1: e.g., Atenolol, Metoprolol).',
    hint: 'Think A–M are mostly β1 selective',
  },
  {
    id: 'cls-2',
    category: 'Drug Classifications',
    front: 'Which enzyme do Statins inhibit?',
    back: 'HMG-CoA reductase — the rate-limiting enzyme of hepatic cholesterol biosynthesis.',
    hint: 'e.g., Atorvastatin, Rosuvastatin',
  },
  {
    id: 'cls-3',
    category: 'Drug Classifications',
    front: 'How do Aminoglycosides & Macrolides differ in ribosomal target?',
    back: 'Aminoglycosides bind the 30S ribosomal subunit (bactericidal); Macrolides bind the 50S subunit (mostly bacteriostatic).',
    hint: 'Mnemonic: Buy AT 30, CCEL at 50',
  },
  {
    id: 'cls-4',
    category: 'Drug Classifications',
    front: 'Classify Proton Pump Inhibitors (PPIs) with two examples.',
    back: 'Substituted benzimidazoles that irreversibly block H+/K+-ATPase. Examples: Omeprazole, Pantoprazole, Rabeprazole.',
    hint: 'Suffix: -prazole',
  },
  {
    id: 'cls-5',
    category: 'Drug Classifications',
    front: 'What is the difference between First- and Second-Generation H1 Antihistamines?',
    back: 'First-gen (e.g., Chlorpheniramine) cross the BBB and cause sedation. Second-gen (e.g., Cetirizine, Loratadine) have poor BBB penetration and minimal sedation.',
    hint: 'BBB crossing = drowsiness',
  },

  // 3. Medicinal Plants (5)
  {
    id: 'plt-1',
    category: 'Medicinal Plants',
    front: 'Give the biological source & chemical test for Digitalis.',
    back: 'Dried leaves of Digitalis purpurea (Scrophulariaceae). Gives positive Keller–Killiani test for digitoxose sugar.',
    hint: 'Cardiotonic foxglove leaves',
  },
  {
    id: 'plt-2',
    category: 'Medicinal Plants',
    front: 'Which alkaloid is responsible for the antimalarial effect of Cinchona bark?',
    back: 'Quinine (while its optical isomer Quinidine is used as a Class IA antiarrhythmic). Family: Rubiaceae.',
    hint: 'Thalleioquin test gives emerald green',
  },
  {
    id: 'plt-3',
    category: 'Medicinal Plants',
    front: 'Name the major constituent and family of Clove.',
    back: 'Eugenol (70–90% of volatile oil). Family: Myrtaceae. Botanical name: Syzygium aromaticum.',
    hint: 'Used as dental analgesic',
  },
  {
    id: 'plt-4',
    category: 'Medicinal Plants',
    front: 'Which anticancer drugs come from Catharanthus roseus (Vinca)?',
    back: 'Vincristine and Vinblastine (indole alkaloids that inhibit mitotic spindle / microtubule assembly). Family: Apocynaceae.',
    hint: 'Periwinkle / Sadabahar',
  },
  {
    id: 'plt-5',
    category: 'Medicinal Plants',
    front: 'What are the active constituents & test for Senna leaves?',
    back: 'Sennosides A, B, C, and D (anthraquinone glycosides). Positive Borntrager’s test gives pink/red color in ammonia layer.',
    hint: 'Stimulant laxative — Fabaceae',
  },

  // 4. Pharmacological Terms (5)
  {
    id: 'phm-1',
    category: 'Pharmacological Terms',
    front: 'Agonist vs. Antagonist — key difference?',
    back: 'Agonist = Affinity + Intrinsic Activity (activates receptor). Antagonist = Affinity only, NO intrinsic activity (blocks receptor).',
    hint: 'Key that opens vs. key stuck in lock',
  },
  {
    id: 'phm-2',
    category: 'Pharmacological Terms',
    front: 'What does First-Pass Metabolism mean?',
    back: 'Loss of active drug due to metabolism in the liver or gut wall before reaching systemic circulation after oral administration.',
    hint: 'Reduces oral bioavailability (F)',
  },
  {
    id: 'phm-3',
    category: 'Pharmacological Terms',
    front: 'How many half-lives (t½) to reach steady-state plasma concentration?',
    back: 'Approximately 4 to 5 elimination half-lives (reaching ~94% to 97% of steady state).',
    hint: '1 t½ = 50%, 2 = 75%, 3 = 87.5%, 4 = 93.75%',
  },
  {
    id: 'phm-4',
    category: 'Pharmacological Terms',
    front: 'Define Therapeutic Index (TI).',
    back: 'TI = TD50 / ED50 (or LD50 / ED50 in animals). A larger TI indicates a wider safety margin between effective and toxic doses.',
    hint: 'Safety window of a drug',
  },
  {
    id: 'phm-5',
    category: 'Pharmacological Terms',
    front: 'What is Tachyphylaxis?',
    back: 'Rapid reduction in pharmacological response to a drug after repeated administration over a very short interval.',
    hint: 'Acute tolerance (e.g., ephedrine)',
  },

  // 5. Chemical Formulas (5)
  {
    id: 'chm-1',
    category: 'Chemical Formulas',
    front: 'Molecular formula of Aspirin (Acetylsalicylic acid)?',
    back: 'C9H8O4 — Prepared by acetylating salicylic acid with acetic anhydride in the presence of acid catalyst.',
    hint: '9 carbons, 8 hydrogens, 4 oxygens',
  },
  {
    id: 'chm-2',
    category: 'Chemical Formulas',
    front: 'Molecular formula of Paracetamol (Acetaminophen)?',
    back: 'C8H9NO2 — Chemical name: N-(4-hydroxyphenyl)acetamide (para-aminophenol derivative).',
    hint: 'Contains 1 nitrogen & 2 oxygens',
  },
  {
    id: 'chm-3',
    category: 'Chemical Formulas',
    front: 'Molecular formula of Caffeine?',
    back: 'C8H10N4O2 — A naturally occurring methylxanthine CNS stimulant and adenosine receptor antagonist.',
    hint: 'Purine/xanthine alkaloid (4 nitrogens)',
  },
  {
    id: 'chm-4',
    category: 'Chemical Formulas',
    front: 'Molecular formula of Sodium Bicarbonate (Antacid)?',
    back: 'NaHCO3 — Fast-acting systemic antacid that neutralizes HCl to form NaCl, H2O, and CO2.',
    hint: 'Baking soda',
  },
  {
    id: 'chm-5',
    category: 'Chemical Formulas',
    front: 'Molecular formula of Glucose (Dextrose)?',
    back: 'C6H12O6 — Monosaccharide used in IV fluids and ORS to drive sodium–glucose cotransport (SGLT1).',
    hint: 'Classic aldohexose sugar',
  },

  // 6. Drug Names & Uses (5)
  {
    id: 'dru-1',
    category: 'Drug Names & Uses',
    front: 'Metformin — Class & key metabolic advantage?',
    back: 'Biguanide oral antidiabetic. Decreases hepatic gluconeogenesis & improves insulin sensitivity without causing hypoglycemia alone.',
    hint: 'First-line in Type 2 diabetes',
  },
  {
    id: 'dru-2',
    category: 'Drug Names & Uses',
    front: 'Why must alcohol be strictly avoided with Metronidazole?',
    back: 'Causes a disulfiram-like reaction (severe nausea, flushing, vomiting, headache, and tachycardia) due to acetaldehyde buildup.',
    hint: 'Nitroimidazole antibiotic pearl',
  },
  {
    id: 'dru-3',
    category: 'Drug Names & Uses',
    front: 'Salbutamol — Class & primary respiratory use?',
    back: 'Short-acting beta-2 agonist (SABA). Produces rapid bronchodilation to relieve acute asthma bronchospasm.',
    hint: 'Reliever inhaler',
  },
  {
    id: 'dru-4',
    category: 'Drug Names & Uses',
    front: 'Amlodipine — Mechanism & hallmark side effect?',
    back: 'Dihydropyridine L-type calcium channel blocker causing arterial vasodilation. Classic side effect: peripheral ankle edema.',
    hint: 'Antihypertensive CCB',
  },
  {
    id: 'dru-5',
    category: 'Drug Names & Uses',
    front: 'Why do ARBs like Losartan cause less dry cough than ACE inhibitors?',
    back: 'ARBs selectively block AT1 receptors without inhibiting bradykinin breakdown (ACE inhibitors raise bradykinin levels).',
    hint: 'Bradykinin = cough culprit',
  },
];
