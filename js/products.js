/**
 * MapleStack Product Catalog Configuration
 * -------------------------------------------------------------------
 * EDIT THIS ONE FILE to update prices, titles, or paste your live
 * Payhip & Etsy checkout URLs after uploading your ZIP bundles!
 */

const MAPLESTACK_CONFIG = {
  payhipAllAccessUrl: "https://payhip.com/b/YOUR_ALL_ACCESS_VAULT_LINK",
  payhipStudentVaultUrl: "https://payhip.com/b/YOUR_STUDENT_VAULT_LINK",
  payhipFreeCheatSheetUrl: "https://payhip.com/b/YOUR_FREE_CHEAT_SHEET_LINK",
  etsyShopUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
};

const MAPLESTACK_PRODUCTS = [
  {
    id: "stack-01",
    category: "money",
    badge: "Stack 01 • Most Popular",
    title: "Money & Tax Stack (2027 CAD)",
    priceLabel: "Bundle $34 CAD (Singles from $11)",
    description: "Built for 26 biweekly CAD paycheques, TFSA/RRSP/FHSA/RESP tracking, and 2027 CRA tax season prep.",
    items: [
      "2027 Canada Biweekly Paycheque Budget (.xlsx)",
      "TFSA / RRSP / FHSA / RESP Room Tracker",
      "2027 CRA Tax Season & Deduction Checklist (.pdf)"
    ],
    payhipUrl: "https://payhip.com/b/YOUR_STACK_01_LINK",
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
    category: "career",
    badge: "Stack 02 • GTA & Canada",
    title: "Career & Newcomer Stack",
    priceLabel: "Bundle $36 CAD (Singles from $12)",
    description: "Everything needed to land in Canada, pass ATS hiring screens, and rent smart under Ontario lease rules.",
    items: [
      "Canadian ATS Resume & Cover Letter Kit (.docx)",
      "Newcomer to Canada & PR 90-Day Checklist (.pdf)",
      "Canada & Ontario Tenant & Lease Kit (.pdf)"
    ],
    payhipUrl: "https://payhip.com/b/YOUR_STACK_02_LINK",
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
    category: "business",
    badge: "Stack 03 • Freelancers & B2B",
    title: "Small Business & GST/HST Stack",
    priceLabel: "Bundle $44 CAD (Singles from $18)",
    description: "Auto-calculating provincial GST/HST/QST invoices, CRA T2125 bookkeeping, and client onboarding.",
    items: [
      "Auto GST/HST/QST Invoice Pack — 13 Provinces (.xlsx)",
      "CRA T2125 Expense + $30K Threshold Tracker",
      "Canadian Freelancer Onboarding & Contract Checklist (.pdf)"
    ],
    payhipUrl: "https://payhip.com/b/YOUR_STACK_03_LINK",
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
    category: "study",
    badge: "Stack 04 • iPad & Students",
    title: "Planners & Study Stack (2027)",
    priceLabel: "Bundle $34 CAD (Singles from $14)",
    description: "194-link GoodNotes iPad planner with Canadian statutory holidays + 4.0 GPA Hub + AI Study Vault.",
    items: [
      "2027 Hyperlinked iPad/GoodNotes Planner (194 Links)",
      "Canadian University 4.0 Semester & GPA Hub (.xlsx)",
      "Includes Canadian Student Study & Exam Vault!"
    ],
    payhipUrl: "https://payhip.com/b/YOUR_STACK_04_LINK",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_04_Planners_and_Study_Stack.png",
      "assets/previews/04_Planners_and_Study/Slide2_Inside_Hyperlinked_Planner_Index_and_Jan.png",
      "assets/previews/04_Planners_and_Study/Slide3_Inside_Weekly_Spread_and_Student_CheatSheet.png",
      "assets/previews/04_Planners_and_Study/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "student-vault",
    category: "study",
    badge: "Featured • 5-Pillar AI Study",
    title: "Canadian Student Study & Exam Vault",
    priceLabel: "$15 CAD (ChatGPT + Gemini Ready)",
    description: "5-tab interactive workbook + printable cheat sheet covering Studying, Math, Writing, Exam Prep & Coding.",
    items: [
      "5-Tab AI Study & Active Recall Workbook (.xlsx)",
      "20+ Integrity-Safe Copy-Paste Prompts",
      "1-Page Printable AI Study Cheat Sheet (.pdf)"
    ],
    payhipUrl: "https://payhip.com/b/YOUR_STUDENT_VAULT_LINK",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_04B_Canadian_Student_Study_Exam_Vault.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide2_Inside_5_Tab_Student_AI_Vault.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide3_Inside_Student_AI_Cheat_Sheet_PDF.png",
      "assets/previews/04B_Student_Study_Exam_Vault/Slide4_How_It_Works_and_Perk.png"
    ]
  },
  {
    id: "stack-05",
    category: "creator",
    badge: "Stack 05 • Brands & Creators",
    title: "Creator & Social Media Stack",
    priceLabel: "Bundle $39 CAD (Singles from $15)",
    description: "Plan 90 days of TikTok, Reels & Pinterest content, price CAD brand deals with HST, and use 50 hooks.",
    items: [
      "90-Day Multi-Platform Content Calendar (.xlsx)",
      "Creator Brand Deals & 13% ON HST Tracker",
      "50 Scroll-Stopping Canadian Hooks & CTAs (.pdf)"
    ],
    payhipUrl: "https://payhip.com/b/YOUR_STACK_05_LINK",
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
    category: "home",
    badge: "Stack 06 • Home & Family",
    title: "Home & First-Time Homebuyer Stack",
    priceLabel: "Bundle $36 CAD (Singles from $11)",
    description: "Authentic Canadian semi-annual mortgage + FHSA/HBP/CMHC calculator paired with a minimalist meal planner.",
    items: [
      "First-Time Canadian Homebuyer FHSA & Mortgage Kit (.xlsx)",
      "CMHC Insurance Tiers & Closing Costs Calculator",
      "Weekly Meal Planner, CAD Grocery & Home Reset (.pdf)"
    ],
    payhipUrl: "https://payhip.com/b/YOUR_STACK_06_LINK",
    etsyUrl: "https://www.etsy.com/ca/shop/MapleStackCA",
    images: [
      "assets/covers/Cover_06_Home_and_Printables_Stack.png",
      "assets/previews/06_Home_and_Printables/Slide2_Inside_Canada_Mortgage_FHSA_Calculator.png",
      "assets/previews/06_Home_and_Printables/Slide3_Inside_Weekly_Meal_Planner_PDF.png",
      "assets/previews/06_Home_and_Printables/Slide4_How_It_Works_and_Perk.png"
    ]
  }
];

const ALL_ACCESS_PREVIEW = {
  id: "all-access",
  badge: "All-Access Vault • Best Value",
  title: "The MapleStack All-Access Canada Vault",
  priceLabel: "$99 CAD/yr or $149 Lifetime",
  description: "Includes all 6 Canadian Stacks (16 flagship products + Free 2027 Tax Cheat Sheet) in one organized ZIP download, plus every future release.",
  payhipUrl: MAPLESTACK_CONFIG.payhipAllAccessUrl,
  etsyUrl: MAPLESTACK_CONFIG.etsyShopUrl,
  images: [
    "assets/covers/Cover_00_All_Access_Vault.png",
    "assets/covers/Cover_01_Money_and_Tax_Stack.png",
    "assets/covers/Cover_03_Small_Business_Stack.png",
    "assets/covers/Cover_04B_Canadian_Student_Study_Exam_Vault.png"
  ]
};
