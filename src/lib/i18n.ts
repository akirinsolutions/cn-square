// Single source of truth for all site copy.
// Two locales: English (en) and Cantonese / Traditional Hong Kong Chinese (zh-HK).

export type Locale = "en" | "zh-HK";

export const LOCALES: { code: Locale; label: string; sub: string }[] = [
  { code: "en", label: "English", sub: "EN" },
  { code: "zh-HK", label: "繁體中文", sub: "廣東話" },
];

export type Dict = {
  // Language selector
  langPrompt: string;
  langSub: string;
  langRemember: string;
  langEnter: string;

  // Header
  brandTagline: string;
  navHome: string;
  navProducts: string;
  navAbout: string;
  navContact: string;
  navCall: string;
  navDirections: string;
  navClose: string;
  navOpen: string;

  // Hero
  statusOpen: string;
  heroSubtitle: string;
  heroBody: string;
  heroAddressLabel: string;
  heroAddressValue: string;
  heroPhoneLabel: string;
  heroHoursLabel: string;
  heroHoursValue: string;
  heroBrowse: string;
  heroCall: string;
  heroBadgeTop: string;
  heroBadgeBottom: string;

  // Products
  productsEyebrow: string;
  productsTitle: string;
  productsBody: string;
  productsFootPrefix: string;
  productsFootLink: string;
  productsFootSuffix: string;

  // Reviews
  reviewsEyebrow: string;
  reviewsTitle: string;
  reviewsBody: string;
  reviewsBasedOn: string;
  reviewsOutOf: string;
  reviewsWrite: string;
  reviewsReadAll: string;
  reviewsVerified: string;
  reviewsLoading: string;
  reviewsError: string;
  reviewsRetry: string;
  reviewsSampleNote: string;
  reviewsLiveNote: string;
  reviewsGoogleReviews: string;
  reviewsStarsAria: (n: number) => string;

  // About
  aboutEyebrow: string;
  aboutTitle: string;
  aboutP1: string;
  aboutP2: string;
  aboutH1: string;
  aboutH1Body: string;
  aboutH2: string;
  aboutH2Body: string;
  aboutH3: string;
  aboutH3Body: string;

  // Hours
  hoursEyebrow: string;
  hoursTitle: string;
  hoursBody: string;
  hoursOpenNow: string;
  hoursFooterNote: string;
  hoursFooterLink: string;
  hoursColDay: string;
  hoursColOpen: string;
  hoursColClose: string;
  days: string[];
  openTime: string;
  closeTime: string;

  // Contact
  contactEyebrow: string;
  contactTitle: string;
  contactBody: string;
  contactAddressTitle: string;
  contactAddress: string;
  contactDirections: string;
  contactPhoneTitle: string;
  contactPhoneBody: string;
  contactGettingHereTitle: string;
  contactGettingHere: string[];
  contactMapTitle: string;

  // Footer
  footerAbout: string;
  footerVisit: string;
  footerQuickLinks: string;
  footerRights: string;
  footerHours: string;
  footerLinks: { label: string; href: string }[];
};

export const DICT: Record<Locale, Dict> = {
  en: {
    langPrompt: "Choose your language",
    langSub: "歡迎光臨 CN Square · Welcome to CN Square",
    langRemember: "Remember my choice on this device",
    langEnter: "Enter",

    brandTagline: "Stationery · Art Supplies",
    navHome: "Home",
    navProducts: "Products",
    navAbout: "About",
    navContact: "Contact",
    navCall: "Call us",
    navDirections: "Get directions",
    navClose: "Close menu",
    navOpen: "Open menu",

    statusOpen: "Open now · Until 10:00 PM",
    heroSubtitle: "Stationery & Art Supplies",
    heroBody:
      "A well-regarded neighbourhood stationery and art supply store on Nathan Road. From fine-art materials to everyday school and office essentials, CN Square brings together a deep, carefully curated inventory under one roof — trusted by students, artists, and professionals across Mong Kok.",
    heroAddressLabel: "Address:",
    heroAddressValue: "503 Nathan Road, Mong Kok, Kowloon, Hong Kong",
    heroPhoneLabel: "Phone:",
    heroHoursLabel: "Hours:",
    heroHoursValue: "Daily, 10:00 AM – 10:00 PM",
    heroBrowse: "Browse products",
    heroCall: "+852 2384 2430",
    heroBadgeTop: "Mong Kok",
    heroBadgeBottom: "Trusted by locals & students",

    productsEyebrow: "What we carry",
    productsTitle: "Product categories",
    productsBody:
      "Our shelves are stocked with a deep, carefully curated inventory across three core ranges. Whether you are restocking for a studio, a classroom, or an office, you will find dependable choices at every price point.",
    productsFootPrefix: "Looking for something specific?",
    productsFootLink: "Call us at +852 2384 2430",
    productsFootSuffix: "and our staff will help you check stock.",

    reviewsEyebrow: "What customers say",
    reviewsTitle: "Loved by the Mong Kok community",
    reviewsBody:
      "CN Square is rated by hundreds of customers on Google. The numbers below are pulled from our public Google Business profile — thank you to everyone who took the time to leave a review.",
    reviewsBasedOn: "Based on",
    reviewsOutOf: "reviews on Google",
    reviewsWrite: "Write a review",
    reviewsReadAll: "Read all reviews on Google",
    reviewsVerified: "Verified Google reviews",
    reviewsLoading: "Loading Google reviews…",
    reviewsError: "Couldn't load reviews right now.",
    reviewsRetry: "Try again",
    reviewsSampleNote: "",
    reviewsLiveNote: "Live from Google",
    reviewsGoogleReviews: "Google Reviews",
    reviewsStarsAria: (n) => `${n} out of 5 stars`,

    aboutEyebrow: "About the shop",
    aboutTitle: "A Mong Kok staple for stationery & art supplies",
    aboutP1:
      "CN Square has built its reputation on a simple promise: a well-organised shop, a genuinely useful selection, and staff who take the time to help. Tucked into the busy stretch of Nathan Road in Mong Kok, we serve a steady mix of students from nearby schools, working artists, office managers, and families stocking up for the term ahead.",
    aboutP2:
      "Inside, the layout is functional and easy to navigate. Fine-art materials line one wall, school stationery fills the central aisles, and office equipment sits neatly at the back — so a quick visit for a single pen can easily turn into a one-stop restock. We keep popular brands and refills consistently in stock, and we are happy to order in harder-to-find items when needed.",
    aboutH1: "Curated inventory",
    aboutH1Body:
      "We carry a focused, dependable range — not a sprawling, overwhelming one — so you can find what you need without the guesswork.",
    aboutH2: "Knowledgeable staff",
    aboutH2Body:
      "Our team knows art materials and stationery inside out, and can recommend the right product for your project, grade, or budget.",
    aboutH3: "Convenient hours",
    aboutH3Body:
      "Open daily from 10:00 AM to 10:00 PM, so you can drop in before work, between classes, or on the way home from the MTR.",

    hoursEyebrow: "Business hours",
    hoursTitle: "Open daily, late every night",
    hoursBody:
      "We keep the same hours seven days a week, including weekends and most public holidays, so you can always swing by after work or class. Last entry is a few minutes before closing — please give yourself enough time to browse.",
    hoursOpenNow: "Open now · Until 10:00 PM",
    hoursFooterNote: "Hours may differ on public holidays. Call",
    hoursFooterLink: "+852 2384 2430",
    hoursColDay: "Day",
    hoursColOpen: "Opening",
    hoursColClose: "Closing",
    days: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    openTime: "10:00 AM",
    closeTime: "10:00 PM",

    contactEyebrow: "Visit or get in touch",
    contactTitle: "Contact & location",
    contactBody:
      "We are easy to find on Nathan Road, a short walk from Mong Kok MTR station. Call ahead to check stock, ask about a specific brand, or confirm holiday hours.",
    contactAddressTitle: "Shop address",
    contactAddress: "503 Nathan Road, Mong Kok, Kowloon, Hong Kong",
    contactDirections: "Get directions",
    contactPhoneTitle: "Phone",
    contactPhoneBody:
      "Call during opening hours for stock enquiries and special orders. We accept orders over the phone for in-store pickup.",
    contactGettingHereTitle: "Getting here",
    contactGettingHere: [
      "MTR Mong Kok Station — a few minutes' walk via Exit E1",
      "Multiple bus routes along Nathan Road stop nearby",
      "Street-level shopfront — step-free entry from the pavement",
    ],
    contactMapTitle: "Map showing CN Square at 503 Nathan Road, Mong Kok",

    footerAbout:
      "A well-regarded stationery and art supply store on Nathan Road, Mong Kok. Fine art, school, and office essentials under one roof.",
    footerVisit: "Visit",
    footerQuickLinks: "Quick links",
    footerRights: "All rights reserved.",
    footerHours: "Daily · 10:00 AM – 10:00 PM",
    footerLinks: [
      { label: "Home", href: "#home" },
      { label: "Products", href: "#products" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
  },

  "zh-HK": {
    langPrompt: "請選擇語言",
    langSub: "歡迎光臨 CN Square · Welcome to CN Square",
    langRemember: "記住我喺呢部裝置嘅選擇",
    langEnter: "進入",

    brandTagline: "文具 · 美術用品",
    navHome: "主頁",
    navProducts: "產品",
    navAbout: "關於我們",
    navContact: "聯絡",
    navCall: "致電查詢",
    navDirections: "查看路線",
    navClose: "關閉選單",
    navOpen: "開啟選單",

    statusOpen: "營業中 · 至晚上 10:00",
    heroSubtitle: "文具及美術用品",
    heroBody:
      "位於彌敦道嘅街坊文具美術用品店。由專業美術材料到日常學校同辦公室用品，CN Square 將豐富而精選嘅貨品集合喺同一個舖頭——多年嚟深受旺角學生、畫家同上班一族信賴。",
    heroAddressLabel: "地址：",
    heroAddressValue: "香港九龍旺角彌敦道 503 號",
    heroPhoneLabel: "電話：",
    heroHoursLabel: "營業時間：",
    heroHoursValue: "每日 上午 10:00 – 晚上 10:00",
    heroBrowse: "瀏覽產品",
    heroCall: "+852 2384 2430",
    heroBadgeTop: "旺角",
    heroBadgeBottom: "街坊同學生信賴嘅小店",

    productsEyebrow: "我哋賣咩",
    productsTitle: "產品分類",
    productsBody:
      "貨架擺滿三大類精選貨品。無論你係為畫室、課室定辦公室入貨，都會搵到唔同價位嘅可靠選擇。",
    productsFootPrefix: "搵緊特定貨品？",
    productsFootLink: "致電 +852 2384 2430",
    productsFootSuffix: "我哋同事幫你查存貨。",

    reviewsEyebrow: "顧客評價",
    reviewsTitle: "旺角街坊推薦嘅小店",
    reviewsBody:
      "CN Square 喺 Google 累積咗幾百個顧客評分。以下數字取自我哋嘅 Google 商家檔案——多謝每一位花時間留評價嘅朋友。",
    reviewsBasedOn: "根據",
    reviewsOutOf: "個 Google 評價",
    reviewsWrite: "撰寫評論",
    reviewsReadAll: "喺 Google 查看全部評論",
    reviewsVerified: "已驗證 Google 評論",
    reviewsLoading: "正在載入 Google 評論……",
    reviewsError: "暫時無法載入評論。",
    reviewsRetry: "再試一次",
    reviewsSampleNote: "",
    reviewsLiveNote: "來自 Google 即時數據",
    reviewsGoogleReviews: "Google 評論",
    reviewsStarsAria: (n) => `5 星滿分中嘅 ${n} 星`,

    aboutEyebrow: "關於舖頭",
    aboutTitle: "旺角街坊嘅文具美術用品店",
    aboutP1:
      "CN Square 多年嚟靠一個簡單承諾建立口碑：舖頭企理、貨品實用、同事用心幫手。我哋位於旺角彌敦道一段熱鬧嘅路段，長期服務附近學校嘅學生、在職畫家、辦公室採購，同埋為新學期入貨嘅一家大細。",
    aboutP2:
      "舖頭格局實用易搵：一面牆係美術材料，中間通道係學校文具，後方係辦公室用品——原本只係想買支筆，好容易就順手入齊貨。熱門品牌同補充裝長期有貨，冷門貨品都可以幫你訂。",
    aboutH1: "精選貨品",
    aboutH1Body:
      "我哋寧願做精，唔做大而雜——畀你一眼搵到所需，唔使估估吓。",
    aboutH2: "同事熟悉貨品",
    aboutH2Body:
      "我哋團隊對美術材料同文具瞭如指掌，可以按你嘅計劃、年級或預算推介啱用嘅貨品。",
    aboutH3: "營業時間方便",
    aboutH3Body:
      "每日上午 10:00 至晚上 10:00，返工前、小息之間、或者搭完地鐵返屋企途中都可以順路嚟。",

    hoursEyebrow: "營業時間",
    hoursTitle: "每日營業，夜晚都開",
    hoursBody:
      "一星期七日同一時間，包括週末同大部分公眾假期，收工或放學後都可以嚟。入舖時間請預早少少，留時間慢慢揀。",
    hoursOpenNow: "營業中 · 至晚上 10:00",
    hoursFooterNote: "公眾假期營業時間可能不同。請致電",
    hoursFooterLink: "+852 2384 2430",
    hoursColDay: "星期",
    hoursColOpen: "開門",
    hoursColClose: "關門",
    days: ["星期一", "星期二", "星期三", "星期四", "星期五", "星期六", "星期日"],
    openTime: "上午 10:00",
    closeTime: "晚上 10:00",

    contactEyebrow: "到訪或聯絡",
    contactTitle: "聯絡及位置",
    contactBody:
      "我哋喺彌敦道好易搵，由旺角地鐵站行幾步就到。想查存貨、問某個品牌、或者確認假期營業時間，歡迎先致電。",
    contactAddressTitle: "舖頭地址",
    contactAddress: "香港九龍旺角彌敦道 503 號",
    contactDirections: "查看路線",
    contactPhoneTitle: "電話",
    contactPhoneBody:
      "營業時間內致電可查詢存貨或特別訂貨。接受電話落單，到舖取貨。",
    contactGettingHereTitle: "點樣嚟",
    contactGettingHere: [
      "港鐵旺角站 E1 出口，行幾分鐘即到",
      "彌敦道沿線多條巴士線停靠附近",
      "地舖位置，由行人路平地入舖",

    ],
    contactMapTitle: "CN Square 旺角彌敦道 503 號地圖",

    footerAbout:
      "位於旺角彌敦道嘅街坊文具美術用品店。美術、學校同辦公室必需品，一站式齊貨。",
    footerVisit: "到訪",
    footerQuickLinks: "快速連結",
    footerRights: "版權所有。",
    footerHours: "每日 · 上午 10:00 – 晚上 10:00",
    footerLinks: [
      { label: "主頁", href: "#home" },
      { label: "產品", href: "#products" },
      { label: "關於我們", href: "#about" },
      { label: "聯絡", href: "#contact" },
    ],
  },
};
