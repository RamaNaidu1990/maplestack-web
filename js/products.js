/**
 * MapleStack Full Storefront Catalog (EN-CA + FR-CA)
 * -------------------------------------------------------------------
 * EDIT THIS ONE FILE to update prices or paste your live Payhip & Etsy URLs.
 * Every product supports instant Cart + Payhip direct checkout.
 */

const MAPLESTACK_CONFIG = {
  storeEmail: "hello@maplestack.ca",
  payhipStoreUrl: "https://payhip.com/", // Replace with your Payhip store URL e.g. https://payhip.com/MapleStack
  etsyShopUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
  promoCode: "STACK20",
  promoDiscount: 0.20,
  provinceTaxRates: {
    ON: { label: "Ontario (13% HST)", rate: 0.13 },
    BC: { label: "British Columbia (12% GST+PST)", rate: 0.12 },
    AB: { label: "Alberta (5% GST)", rate: 0.05 },
    QC: { label: "Québec (14.975% TPS+TVQ)", rate: 0.14975 },
    MB: { label: "Manitoba (12% GST+RST)", rate: 0.12 },
    SK: { label: "Saskatchewan (11% GST+PST)", rate: 0.11 },
    NS: { label: "Nova Scotia (15% HST)", rate: 0.15 },
    NB: { label: "New Brunswick (15% HST)", rate: 0.15 },
    NL: { label: "Newfoundland & Labrador (15% HST)", rate: 0.15 },
    PE: { label: "Prince Edward Island (15% HST)", rate: 0.15 },
    NT: { label: "Territories (5% GST)", rate: 0.05 }
  }
};

const MAPLESTACK_PRODUCTS = [
  {
    id: "stack-01",
    type: "bundle",
    category: "money",
    price: 34,
    compareAt: 45,
    formats: ["Excel", "Google Sheets", "PDF"],
    badge: "Stack 01 • Most Popular",
    badge_fr: "Stack 01 • Plus populaire",
    title: "Money & Tax Stack (2027 CAD)",
    title_fr: "Stack Finances & Impôts (2027 $ CAD)",
    description: "Built for 26 biweekly CAD paycheques, TFSA/RRSP/FHSA/RESP tracking, and 2027 CRA tax season prep.",
    description_fr: "Conçu pour 26 paies aux deux semaines ($ CAD), suivis CELI/REER/CELIAPP/REEE et saison fiscale 2027 de l'ARC.",
    items: [
      "2027 Canada Biweekly Paycheque Budget (120 live formulas)",
      "TFSA / RRSP / FHSA / RESP Room & Over-Limit Tracker",
      "2027 CRA Tax Season & Deduction Checklist (PDF)"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_01_Money_and_Tax_Stack.png",
      "assets/previews/01_Money_and_Tax/Slide2_Inside_Registered_Accounts.png",
      "assets/previews/01_Money_and_Tax/Slide3_Inside_CRA_Tax_Checklist_PDF.png",
      "assets/previews/01_Money_and_Tax/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "stack-02",
    type: "bundle",
    category: "career",
    price: 36,
    compareAt: 48,
    formats: ["Word", "Google Docs", "PDF"],
    badge: "Stack 02 • GTA & Canada",
    badge_fr: "Stack 02 • Carrière & Nouveaux arrivants",
    title: "Career & Newcomer Stack",
    title_fr: "Stack Carrière & Nouveaux arrivants",
    description: "Everything needed to land in Canada, pass ATS hiring screens, and rent smart under Ontario lease rules.",
    description_fr: "Tout pour réussir votre arrivée au Canada, passer les filtres ATS et louer un logement en toute confiance.",
    items: [
      "Canadian ATS Resume & Cover Letter Kit (.docx)",
      "Newcomer to Canada & PR 90-Day Checklist (.pdf)",
      "Canada & Ontario Tenant & Lease Red-Flag Kit (.pdf)"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_02_Career_and_Newcomer_Stack.png",
      "assets/previews/02_Career_and_Newcomer/Slide2_Inside_Newcomer_and_Tenant_PDFs.png",
      "assets/previews/02_Career_and_Newcomer/Slide3_Inside_Canadian_ATS_Resume.png",
      "assets/previews/02_Career_and_Newcomer/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "stack-03",
    type: "bundle",
    category: "business",
    price: 44,
    compareAt: 60,
    formats: ["Excel", "Google Sheets", "PDF"],
    badge: "Stack 03 • Freelancers & B2B",
    badge_fr: "Stack 03 • PME & Autonomes",
    title: "Small Business & GST/HST Stack",
    title_fr: "Stack PME & Facturation TPS/TVH/TVQ",
    description: "Auto-calculating provincial GST/HST/QST invoices, CRA T2125 bookkeeping, and client onboarding.",
    description_fr: "Factures TPS/TVH/TVQ automatiques (13 provinces), suivi T2125 de l'ARC et liste d'accueil client.",
    items: [
      "Auto GST/HST/QST Invoice Pack — All 13 Provinces (.xlsx)",
      "CRA T2125 Expense + $30K Small Supplier Monitor",
      "Canadian Freelancer Onboarding & Contract Checklist (.pdf)"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_03_Small_Business_Stack.png",
      "assets/previews/03_Small_Business/Slide2_Inside_Auto_GST_HST_Invoice.png",
      "assets/previews/03_Small_Business/Slide3_Inside_Freelancer_Onboarding_PDF.png",
      "assets/previews/03_Small_Business/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "stack-04",
    type: "bundle",
    category: "study",
    price: 34,
    compareAt: 52,
    formats: ["iPad GoodNotes", "Excel", "PDF"],
    badge: "Stack 04 • iPad & Students",
    badge_fr: "Stack 04 • iPad & Études",
    title: "Planners & Study Stack (2027)",
    title_fr: "Stack Agendas 2027 & Études",
    description: "194-link GoodNotes iPad planner with Canadian statutory holidays + 4.0 GPA Hub + AI Study Vault.",
    description_fr: "Agenda iPad GoodNotes 194 liens avec jours fériés canadiens + calculateur GPA 4.0 + Coffre Étudiant IA.",
    items: [
      "2027 Hyperlinked iPad/GoodNotes Planner (194 Links)",
      "Canadian University 4.0 Semester & GPA Hub (.xlsx)",
      "Bonus: 5-Tab Canadian Student AI Study & Exam Vault"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_04_Planners_and_Study_Stack.png",
      "assets/previews/04_Planners_and_Study/Slide2_Inside_Hyperlinked_Planner_Index_and_Jan.png",
      "assets/previews/04_Planners_and_Study/Slide3_Inside_Weekly_Spread_and_Student_CheatSheet.png",
      "assets/previews/04_Planners_and_Study/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "stack-05",
    type: "bundle",
    category: "creator",
    price: 39,
    compareAt: 54,
    formats: ["Excel", "Google Sheets", "PDF"],
    badge: "Stack 05 • Brands & Creators",
    badge_fr: "Stack 05 • Créateurs & Réseaux",
    title: "Creator & Social Media Stack",
    title_fr: "Stack Créateurs & Contenu Social",
    description: "Plan 90 days of TikTok, Reels & Pinterest content, price CAD brand deals with HST, and use 50 hooks.",
    description_fr: "Planifiez 90 jours de contenu TikTok/Reels/Pinterest, tarifez vos partenariats en $ CAD + 50 accroches.",
    items: [
      "90-Day Multi-Platform Content Calendar (.xlsx)",
      "Creator Brand Deals & 13% ON HST Invoice Tracker",
      "50 Scroll-Stopping Canadian Hooks & CTAs (.pdf)"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_05_Creator_and_Social_Stack.png",
      "assets/previews/05_Creator_and_Social/Slide2_Inside_Content_Calendar_and_Brand_Deals.png",
      "assets/previews/05_Creator_and_Social/Slide3_Inside_50_Canadian_Hooks_PDF.png",
      "assets/previews/05_Creator_and_Social/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "stack-06",
    type: "bundle",
    category: "home",
    price: 36,
    compareAt: 48,
    formats: ["Excel", "Google Sheets", "PDF"],
    badge: "Stack 06 • Home & Family",
    badge_fr: "Stack 06 • Maison & Premiers acheteurs",
    title: "Home & First-Time Homebuyer Stack",
    title_fr: "Stack Maison & Premier achat (CELIAPP)",
    description: "Authentic Canadian semi-annual mortgage + FHSA/HBP/CMHC calculator paired with a minimalist meal planner.",
    description_fr: "Calculateur hypothécaire canadien (capitalisation semestrielle), CELIAPP/RAP/SCHL + planificateur de repas.",
    items: [
      "First-Time Canadian Homebuyer FHSA & Mortgage Kit (.xlsx)",
      "CMHC Insurance Tiers & Closing Costs Calculator",
      "Weekly Meal Planner, CAD Grocery & Home Reset (.pdf)"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_06_Home_and_Printables_Stack.png",
      "assets/previews/06_Home_and_Printables/Slide2_Inside_Canada_Mortgage_FHSA_Calculator.png",
      "assets/previews/06_Home_and_Printables/Slide3_Inside_Weekly_Meal_Planner_PDF.png",
      "assets/previews/06_Home_and_Printables/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  // Standalone Hero Singles (shown in "Single Products" view + Featured sections)
  {
    id: "student-vault",
    type: "single",
    category: "study",
    price: 15,
    compareAt: 24,
    formats: ["Excel", "Google Sheets", "PDF"],
    badge: "Single • 5-Pillar AI Study",
    badge_fr: "Individuel • Études IA 5 piliers",
    title: "Canadian Student Study & Exam Vault",
    title_fr: "Coffre Études & Examens (Étudiants canadiens)",
    description: "5-tab ChatGPT + Gemini prompt & active-recall workbook covering Studying, Math, Writing, Exams & Coding.",
    description_fr: "Classeur 5 onglets ChatGPT + Gemini : Études, Maths, Rédaction (APA/MLA), Examens et Programmation.",
    items: [
      "5-Tab AI Study & Active Recall Workbook (.xlsx)",
      "20+ Integrity-Safe Copy-Paste Prompts",
      "1-Page Printable AI Study Cheat Sheet (.pdf)"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_04B_Canadian_Student_Study_Exam_Vault.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide2_Inside_5_Tab_Student_AI_Vault.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide3_Inside_Student_AI_Cheat_Sheet_PDF.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "single-budget",
    type: "single",
    category: "money",
    price: 15,
    compareAt: 22,
    formats: ["Excel", "Google Sheets"],
    badge: "Single • Bestseller",
    badge_fr: "Individuel • Meilleur vendeur",
    title: "2027 Canada Biweekly Budget & TFSA/FHSA Sheet",
    title_fr: "Budget canadien aux 2 semaines + CELI/CELIAPP",
    description: "5-tab CAD financial dashboard built for 26 biweekly paycheques and TFSA/RRSP/FHSA/RESP tracking.",
    description_fr: "Tableau de bord financier en $ CAD pour 26 paies aux deux semaines et comptes enregistrés canadiens.",
    items: [
      "Live KPI Dashboard + Annual Cashflow Chart",
      "26 Biweekly Paycheque Columns (2027)",
      "TFSA / RRSP / FHSA / RESP Limit Alerts"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_01_Money_and_Tax_Stack.png",
      "assets/previews/01_Money_and_Tax/Slide2_Inside_Registered_Accounts.png"
    ]
  },
  {
    id: "single-invoice",
    type: "single",
    category: "business",
    price: 18,
    compareAt: 26,
    formats: ["Excel", "Google Sheets"],
    badge: "Single • Freelancers",
    badge_fr: "Individuel • Travailleurs autonomes",
    title: "Canadian Auto GST/HST/QST Invoice & T2125 Tracker",
    title_fr: "Facture TPS/TVH/TVQ automatique & Suivi T2125",
    description: "Pick any of Canada's 13 provinces/territories for automatic sales tax + $30K Small Supplier monitor.",
    description_fr: "Sélectionnez la province pour calculer automatiquement TPS/TVH/TVQ + compteur de seuil de 30 000 $.",
    items: [
      "Print-Ready Canadian Invoice + Interac Footer",
      "13-Province Tax Lookup Table",
      "CRA T2125 Expense & $30K Threshold Tracker"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_03_Small_Business_Stack.png",
      "assets/previews/03_Small_Business/Slide2_Inside_Auto_GST_HST_Invoice.png"
    ]
  },
  {
    id: "single-resume",
    type: "single",
    category: "career",
    price: 16,
    compareAt: 24,
    formats: ["Word", "Google Docs"],
    badge: "Single • Job Seekers",
    badge_fr: "Individuel • Recherche d'emploi",
    title: "Canadian ATS Resume & Cover Letter Kit (.docx)",
    title_fr: "Kit CV canadien ATS & Lettre de présentation (.docx)",
    description: "Clean, ATS-safe Canadian resume format (no photo, quantified CAD results) + matching cover letter.",
    description_fr: "Format CV canadien optimisé ATS (sans photo, résultats chiffrés) + lettre de présentation assortie.",
    items: [
      "100% ATS-Compatible Microsoft Word / Google Docs",
      "Matching Page 2 Canadian Cover Letter Template",
      "Toronto / Canada Recruiter Layout Standards"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_02_Career_and_Newcomer_Stack.png",
      "assets/previews/02_Career_and_Newcomer/Slide3_Inside_Canadian_ATS_Resume.png"
    ]
  },
  {
    id: "single-planner",
    type: "single",
    category: "study",
    price: 16,
    compareAt: 24,
    formats: ["iPad GoodNotes", "PDF"],
    badge: "Single • iPad Ready",
    badge_fr: "Individuel • Prêt pour iPad",
    title: "2027 Canadian Hyperlinked Digital iPad Planner",
    title_fr: "Agenda numérique iPad 2027 hyperlié (Canada)",
    description: "14-page landscape GoodNotes/Notability PDF with 194 clickable links and all Canadian statutory holidays.",
    description_fr: "Agenda paysage 14 pages GoodNotes/Notability avec 194 liens cliquables et jours fériés canadiens.",
    items: [
      "194 Clickable Internal Navigation Links",
      "Canadian Statutory Holidays & CRA Dates Marked",
      "Duplicatable Weekly Spread Template"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_04_Planners_and_Study_Stack.png",
      "assets/previews/04_Planners_and_Study/Slide2_Inside_Hyperlinked_Planner_Index_and_Jan.png"
    ]
  },
  {
    id: "single-homebuyer",
    type: "single",
    category: "home",
    price: 19,
    compareAt: 28,
    formats: ["Excel", "Google Sheets"],
    badge: "Single • Real Estate CA",
    badge_fr: "Individuel • Immobilier Canada",
    title: "First-Time Canadian Homebuyer FHSA & Mortgage Kit",
    title_fr: "Calculateur Premier acheteur (CELIAPP, SCHL, Hypothèque)",
    description: "True Canadian semi-annual mortgage compounding, CMHC tiers, FHSA + $60K RRSP HBP & closing costs.",
    description_fr: "Vraie capitalisation semestrielle canadienne, assurance SCHL, CELIAPP + RAP 60 000 $ et frais de clôture.",
    items: [
      "Semi-Annual Canadian Mortgage Formula",
      "Automatic CMHC Default Insurance Tiers",
      "Down Payment Stacker (Cash + FHSA + RRSP HBP)"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_06_Home_and_Printables_Stack.png",
      "assets/previews/06_Home_and_Printables/Slide2_Inside_Canada_Mortgage_FHSA_Calculator.png"
    ]
  }
];

const ALL_ACCESS_PRODUCT = {
  id: "all-access",
  type: "vault",
  price: 99,
  compareAt: 223,
  badge: "All-Access Vault • Best Value",
  badge_fr: "Coffre Accès Complet • Meilleure valeur",
  title: "MapleStack All-Access Canada Vault (Annual)",
  title_fr: "Coffre Accès Complet MapleStack (Annuel)",
  description: "Unlock all 6 Canadian Stacks (16 flagship files + Free 2027 Tax Cheat Sheet) in one organized ZIP download, plus every future release.",
  description_fr: "Débloquez les 6 Stacks canadiens (16 fichiers phares + Aide-mémoire fiscal 2027) dans un seul ZIP, plus toutes les nouveautés.",
  payhipUrl: MAPLESTACK_CONFIG.payhipStoreUrl,
  etsyUrl: MAPLESTACK_CONFIG.etsyShopUrl,
  images: [
    "assets/covers/Cover_00_All_Access_Vault.png",
    "assets/covers/Cover_01_Money_and_Tax_Stack.png",
    "assets/covers/Cover_03_Small_Business_Stack.png",
    "assets/covers/Cover_04B_Canadian_Student_Study_Exam_Vault.png"
  ]
};
