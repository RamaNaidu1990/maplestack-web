/**
 * MapleStack Full Storefront Catalog — 18 Canadian Digital Products (EN-CA + FR-CA)
 * ---------------------------------------------------------------------------------
 * 6 Complete Stack Bundles + 12 Individual Flagship Products (2 per Stack)
 * EDIT THIS ONE FILE to update CAD prices or paste live Payhip & Etsy URLs.
 */

const MAPLESTACK_CONFIG = {
  storeEmail: "hello@maplestack.ca",
  payhipStoreUrl: "https://payhip.com/",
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
  // ===================== 6 STACK BUNDLES =====================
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
      "assets/covers/studio_01_money_tax.png",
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
      "assets/covers/studio_02_career_newcomer.png",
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
      "assets/covers/studio_03_small_business.png",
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
      "assets/covers/studio_04_ipad_planner.png",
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
      "assets/covers/studio_05_creator_social.png",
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
      "assets/covers/studio_06_home_buyer.png",
      "assets/previews/06_Home_and_Printables/Slide2_Inside_Canada_Mortgage_FHSA_Calculator.png",
      "assets/previews/06_Home_and_Printables/Slide3_Inside_Weekly_Meal_Planner_PDF.png",
      "assets/previews/06_Home_and_Printables/Slide4_How_It_Works_and_Perk.png"
    ]
  },

  // ===================== 12 INDIVIDUAL SAMPLE PRODUCTS (2 PER STACK) =====================
  {
    id: "single-budget",
    type: "single",
    category: "money",
    price: 15,
    compareAt: 22,
    formats: ["Excel", "Google Sheets"],
    badge: "Money & Tax • Bestseller",
    badge_fr: "Finances • Meilleur vendeur",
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
      "assets/covers/studio_01_money_tax.png",
      "assets/previews/01_Money_and_Tax/Slide2_Inside_Registered_Accounts.png"
    ]
  },
  {
    id: "single-cra-checklist",
    type: "single",
    category: "money",
    price: 11,
    compareAt: 16,
    formats: ["Printable PDF", "Letter 8.5×11"],
    badge: "Money & Tax • Tax Season",
    badge_fr: "Impôts • Saison ARC 2027",
    title: "2027 CRA Tax Season Slips & Deduction Checklist",
    title_fr: "Liste de contrôle impôts ARC 2027 (T4/T5/REER)",
    description: "2-page printable organizer covering every Canadian tax slip (T4, T4A, T5, T3, T2202) and high-value credits.",
    description_fr: "Organisateur imprimable 2 pages couvrant tous les feuillets fiscaux canadiens et crédits d'impôt clés.",
    items: [
      "Key 2027 CRA & RRSP Deadlines Table",
      "Complete Income & Deduction Checkboxes",
      "6-Year CRA Audit-Proof Archive Checklist"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/previews/01_Money_and_Tax/Slide3_Inside_CRA_Tax_Checklist_PDF.png",
      "assets/covers/studio_01_money_tax.png"
    ]
  },
  {
    id: "single-resume",
    type: "single",
    category: "career",
    price: 16,
    compareAt: 24,
    formats: ["Word", "Google Docs"],
    badge: "Career • Job Seekers",
    badge_fr: "Carrière • Recherche d'emploi",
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
      "assets/covers/studio_02_career_newcomer.png",
      "assets/previews/02_Career_and_Newcomer/Slide3_Inside_Canadian_ATS_Resume.png"
    ]
  },
  {
    id: "single-newcomer",
    type: "single",
    category: "career",
    price: 12,
    compareAt: 18,
    formats: ["Printable PDF", "Letter 8.5×11"],
    badge: "Newcomer • Days 1–90",
    badge_fr: "Nouveaux arrivants • 90 jours",
    title: "Newcomer to Canada & PR Landing Master Checklist",
    title_fr: "Guide d'arrivée au Canada & RP (90 premiers jours)",
    description: "Step-by-step settlement roadmap: CBSA arrival, SIN, newcomer banking/credit, OHIP/MSP & Ontario lease rules.",
    description_fr: "Feuille de route complète : NAS, compte bancaire, carte santé provinciale, bail et crédit canadien.",
    items: [
      "Week 1 Airport, SIN, SIM & Credit Setup",
      "Provincial Health Card & Driver's Licence Exchange",
      "Bonus Ontario Tenant Red-Flag Scorecard"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/previews/02_Career_and_Newcomer/Slide2_Inside_Newcomer_and_Tenant_PDFs.png",
      "assets/covers/studio_02_career_newcomer.png"
    ]
  },
  {
    id: "single-invoice",
    type: "single",
    category: "business",
    price: 18,
    compareAt: 26,
    formats: ["Excel", "Google Sheets"],
    badge: "Business • Freelancers",
    badge_fr: "PME • Travailleurs autonomes",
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
      "assets/covers/studio_03_small_business.png",
      "assets/previews/03_Small_Business/Slide2_Inside_Auto_GST_HST_Invoice.png"
    ]
  },
  {
    id: "single-freelancer-pdf",
    type: "single",
    category: "business",
    price: 12,
    compareAt: 18,
    formats: ["Printable PDF", "Letter 8.5×11"],
    badge: "Business • B2B SOP",
    badge_fr: "PME • Contrats & Clients",
    title: "Canadian Freelancer Onboarding & Contract Checklist",
    title_fr: "Liste d'accueil client & clauses de contrat (Canada)",
    description: "Protect scope, 50% Interac deposits, IP ownership, provincial governing law & 6-year CRA receipts.",
    description_fr: "Protégez vos mandats, dépôts Interac de 50 %, propriété intellectuelle et dossiers fiscaux ARC.",
    items: [
      "Pre-Start Canadian Contract Essentials",
      "First 48-Hour Client Onboarding Workflow",
      "CRA Audit-Proof Tax Savings Habits"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/previews/03_Small_Business/Slide3_Inside_Freelancer_Onboarding_PDF.png",
      "assets/covers/studio_03_small_business.png"
    ]
  },
  {
    id: "student-vault",
    type: "single",
    category: "study",
    price: 15,
    compareAt: 24,
    formats: ["Excel", "Google Sheets", "PDF"],
    badge: "Study • 5-Pillar AI Vault",
    badge_fr: "Études • Coffre IA 5 piliers",
    title: "Canadian Student Study & Exam Vault (ChatGPT + Gemini)",
    title_fr: "Coffre Études & Examens (ChatGPT + Gemini)",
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
      "assets/covers/studio_04b_student_vault.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide2_Inside_5_Tab_Student_AI_Vault.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide3_Inside_Student_AI_Cheat_Sheet_PDF.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "single-planner",
    type: "single",
    category: "study",
    price: 16,
    compareAt: 24,
    formats: ["iPad GoodNotes", "PDF"],
    badge: "Study • 194 Hyperlinks",
    badge_fr: "Agenda • 194 liens iPad",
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
      "assets/covers/studio_04_ipad_planner.png",
      "assets/previews/04_Planners_and_Study/Slide2_Inside_Hyperlinked_Planner_Index_and_Jan.png"
    ]
  },
  {
    id: "single-creator-cal",
    type: "single",
    category: "creator",
    price: 15,
    compareAt: 22,
    formats: ["Excel", "Google Sheets"],
    badge: "Creator • 90-Day OS",
    badge_fr: "Créateurs • Calendrier 90 j",
    title: "90-Day Social Content Calendar & CAD Brand Deals",
    title_fr: "Calendrier social 90 jours & Partenariats ($ CAD)",
    description: "Organize TikTok, Reels, Pinterest & LinkedIn posts and track sponsorships with automatic 13% ON HST.",
    description_fr: "Planifiez TikTok, Reels, Pinterest et LinkedIn et suivez vos contrats de marque avec TVH 13 %.",
    items: [
      "90-Day Multi-Platform Publishing Schedule",
      "Brand Sponsorship & CAD Rate Calculator",
      "Canadian Seasonal Campaign Milestones"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/studio_05_creator_social.png",
      "assets/previews/05_Creator_and_Social/Slide2_Inside_Content_Calendar_and_Brand_Deals.png"
    ]
  },
  {
    id: "single-hooks-pdf",
    type: "single",
    category: "creator",
    price: 11,
    compareAt: 16,
    formats: ["Printable PDF", "Letter 8.5×11"],
    badge: "Creator • Copywriting",
    badge_fr: "Créateurs • 50 Accroches",
    title: "50 Scroll-Stopping Canadian Hooks & Caption Prompts",
    title_fr: "50 accroches virales & modèles de légendes (Canada)",
    description: "Curated library of problem hooks, tutorial openers, caption frameworks & soft CTAs for Canadian brands.",
    description_fr: "Bibliothèque d'accroches, structures de légendes et appels à l'action pour créateurs canadiens.",
    items: [
      "30 Problem, Curiosity & Proof Video Hooks",
      "10 High-Converting Caption Frameworks",
      "10 Non-Salesy Conversion CTAs"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/previews/05_Creator_and_Social/Slide3_Inside_50_Canadian_Hooks_PDF.png",
      "assets/covers/studio_05_creator_social.png"
    ]
  },
  {
    id: "single-homebuyer",
    type: "single",
    category: "home",
    price: 19,
    compareAt: 28,
    formats: ["Excel", "Google Sheets"],
    badge: "Home • Real Estate CA",
    badge_fr: "Maison • Immobilier Canada",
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
      "assets/covers/studio_06_home_buyer.png",
      "assets/previews/06_Home_and_Printables/Slide2_Inside_Canada_Mortgage_FHSA_Calculator.png"
    ]
  },
  {
    id: "single-meal-pdf",
    type: "single",
    category: "home",
    price: 11,
    compareAt: 16,
    formats: ["Printable PDF", "Letter 8.5×11"],
    badge: "Home • Print at Home",
    badge_fr: "Maison • Imprimable",
    title: "Minimalist Weekly Meal Planner & CAD Grocery List",
    title_fr: "Planificateur de repas & Liste d'épicerie ($ CAD)",
    description: "Clean US Letter printable combining weekly meals, categorized CAD grocery budget & Sunday home reset.",
    description_fr: "Feuille imprimable lettre US combinant menu de la semaine, budget épicerie en $ CAD et routine du dimanche.",
    items: [
      "7-Day Breakfast, Lunch & Dinner Grid",
      "Categorized Grocery List with CAD Budget",
      "Sunday Home Reset Checklist"
    ],
    payhipUrl: "https://payhip.com/",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/previews/06_Home_and_Printables/Slide3_Inside_Weekly_Meal_Planner_PDF.png",
      "assets/covers/studio_06_home_buyer.png"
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
    "assets/covers/studio_00_all_access_vault.png",
    "assets/covers/studio_01_money_tax.png",
    "assets/covers/studio_03_small_business.png",
    "assets/covers/studio_04b_student_vault.png"
  ]
};
