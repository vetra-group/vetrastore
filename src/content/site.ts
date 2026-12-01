import type { Localized } from "@/lib/i18n";
import type {
  FooterLinkKey,
  HeroSlideKey,
  HomeCollectionKey,
  MainNavigationKey,
  TrustItemKey,
} from "./site-structure";
type SiteCopy = {
  homeTitle: string;
  homeDescription: string;
  mainNav: string;
  mobileNav: string;
  heroSlideAlts: Record<HeroSlideKey, string>;
  heroSlideLinks: Record<HeroSlideKey, string>;
  heroSlider: {
    carousel: string;
    previous: string;
    next: string;
    select: string;
    status: string;
    newTab: string;
  };
  naturalCollection: string;
  announcement: string;
  nav: Record<MainNavigationKey, string>;
  search: string;
  searchPlaceholder: string;
  searchHint: string;
  switchLanguage: string;
  close: string;
  menu: string;
  account: string;
  cart: string;
  skip: string;
  footerNavLabel: string;
  shop: string;
  links: Record<FooterLinkKey | "coffeeBlossomHoney", string>;
  copyright: string;
  bottom: string;
  heroEyebrow: string;
  heroTitle: string[];
  heroBody: string;
  shopNow: string;
  heroSecondary: string;
  honeyFeature: { title: string; body: string; photoAlt: string; linkLabel: string };
  trust: Record<TrustItemKey, { title: string; body: string }>;
  collectionEyebrow: string;
  collectionTitle: string;
  categories: Record<HomeCollectionKey, { title: string; sub: string; description: string; details: readonly string[]; tag: string; comingSoonLabel?: string }>;
};
export const siteCopy: Localized<SiteCopy> = {
  ar: {
    homeTitle: "منتجات وعلامات تجارية مختارة",
    homeDescription: "اكتشف مختارات VETRA STORE واطّلع على تفاصيل المنتجات والعلامات التجارية. استفسر عن التجزئة والجملة والتوافر والتوصيل.",
    mainNav: "التنقل الرئيسي",
    mobileNav: "قائمة التنقل على الهاتف",
    heroSlideAlts: {
      blossoms: "عبوة عسل ESHAN على حجر داكن بين أزهار البنّ البيضاء وأوراقه الخضراء",
      coffeeCup: "عبوة عسل ESHAN بجوار فنجان إسبرسو خزفي على سطح تضيئه الشمس",
      ceramicBowl: "عبوة عسل ESHAN ووعاء صغير من العسل الداكن على حجر فاتح أمام جدار نيلي",
      honeyDipper: "عسل داكن ينساب من ملعقة خشبية إلى طبق خزفي بجانب عبوة ESHAN",
      coffeeLandscape: "عبوة عسل ESHAN على لوح خشبي أمام أزهار البنّ وتلال يغطيها الضباب",
      morningRitual: "عبوة عسل ESHAN مع خبز محمّص بالتين والريكوتا على مائدة مغطّاة بالكتان",
    },
    heroSlideLinks: {
      blossoms: "اكتشف عسل أزهار القهوة من ESHAN، 380 غرامًا",
      coffeeCup: "اكتشف عسل أزهار القهوة من ESHAN، 380 غرامًا",
      ceramicBowl: "اكتشف عسل أزهار القهوة من ESHAN، 380 غرامًا",
      honeyDipper: "اكتشف عسل أزهار القهوة من ESHAN، 380 غرامًا",
      coffeeLandscape: "تعرّف على VETRA",
      morningRitual: "اقرأ أفكارًا بسيطة للاستمتاع بالعسل",
    },
    heroSlider: {
      carousel: "مختارات VETRA STORE",
      previous: "الصورة السابقة",
      next: "الصورة التالية",
      select: "عرض الصورة {number} من {total}",
      status: "الصورة {number} من {total}",
      newTab: "يفتح في علامة تبويب جديدة",
    },
    naturalCollection: "من خيرات الطبيعة",
    announcement: "أشياء تستحق الاقتناء، نختارها بعناية.",
    nav: { home: "الرئيسية", shop: "المنتجات", story: "من نحن", journal: "المقالات" },
    search: "بحث",
    searchPlaceholder: "عمّ تبحث؟",
    searchHint: "ابحث في منتجاتنا وأدلتنا العملية لاختيار ما يناسبك.",
    switchLanguage: "تغيير اللغة إلى",
    close: "إغلاق",
    menu: "فتح القائمة",
    account: "المنتجات المحفوظة",
    cart: "سلة التسوق",
    skip: "انتقل إلى المحتوى",
    footerNavLabel: "روابط أسفل الصفحة",
    shop: "تسوّق",
    links: {
      allProducts: "جميع المنتجات",
      coffeeBlossomHoney: "عسل أزهار القهوة",
      contact: "تواصل معنا",
      shippingReturns: "الشحن والإرجاع",
      ourStory: "من نحن",
      theJournal: "المقالات",
    },
    copyright: "© 2026 VETRA STORE. جميع الحقوق محفوظة.",
    bottom: "منتجات عالية الجودة. قيمة تستحقها.",
    heroEyebrow: "من اختيار VETRA",
    heroTitle: ["منتجات عالية الجودة", "وقيمة استثنائية."],
    heroBody: "تعرّف على أحدث مختارات VETRA STORE من المنتجات والعلامات التجارية، واختر الكمية المناسبة لمنزلك أو لنشاطك التجاري.",
    shopNow: "منتجاتنا",
    heroSecondary: "من نحن",
    honeyFeature: {
      title: "كيف يُجنى عسل أزهار القهوة من إيشان؟",
      body: "يختار النحّالون الأقراص التي نضج فيها العسل ويزيلون الأغطية الشمعية عن عيونها. ثم توضع الإطارات في فرّاز يستخرج العسل بالطرد المركزي، ويُصفّى العسل قبل تعبئته في المرطبانات.",
      photoAlt: "نحّالان يتفحّصان خلية مفتوحة بين صفوف من صناديق النحل البيضاء تحت الأشجار.",
      linkLabel: "شاهد مراحل جني العسل",
    },
    trust: {
      productKnowledge: { title: "نعرف منتجاتنا جيدًا", body: "ندرس تفاصيل كل منتج بعناية." },
      wholesaleRetail: { title: "للجملة والتجزئة", body: "استفسر عن الكميات المناسبة لك أو لنشاطك التجاري." },
      consultation: { title: "نسعد بمساعدتك", body: "اهتمام ومشورة قبل كل عملية شراء وبعدها." },
    },
    collectionEyebrow: "منتجات VETRA",
    collectionTitle: "منتجاتنا",
    categories: {
      honey: {
        title: "عسل أزهار القهوة من ESHAN",
        sub: "من أزهار البنّ في شمال تايلاند",
        description: "عسل داكن بحلاوة لطيفة ورائحة زهرية. يُستخلص من الأقراص بالطرد المركزي ويُصفّى قبل التعبئة.",
        details: ["عسل أزهار القهوة 100%", "مرطبان زجاجي بوزن صافٍ قدره 380 غرامًا", "يُحفظ في درجة حرارة الغرفة"],
        tag: "اكتشف العسل والباقات",
      },
      coffee: {
        title: "حبوب قهوة عالية الجودة",
        sub: "حبوب مختارة بعناية لكل فنجان.",
        description: "نختار حبوب القهوة وفقًا لمنشئها وجودتها وخصائص نكهتها، ليكون لكل فنجان طابعه الخاص.",
        details: ["حبوب قهوة مختارة", "من دوي واوي"],
        tag: "عرض التفاصيل",
        comingSoonLabel: "قريبًا",
      },
      instantCoffee: {
        title: "قهوة سريعة التحضير",
        sub: "قهوة طيبة المذاق، سهلة التحضير.",
        description: "سهولة التحضير مع الاهتمام بالجودة. نعمل على اختيار قهوة سريعة التحضير تجمع بين النكهة والعطر وسهولة الإعداد.",
        details: ["سهلة التحضير", "للاستمتاع بها كل يوم"],
        tag: "عرض التفاصيل",
        comingSoonLabel: "قريبًا",
      },
    },
  },
  en: {
    homeTitle: "Selected Products & Brands",
    homeDescription: "Discover VETRA STORE's selection. Browse product and brand details, and enquire about retail, wholesale, availability and delivery.",
    mainNav: "Main navigation",
    mobileNav: "Mobile navigation",
    heroSlideAlts: {
      blossoms: "An ESHAN honey jar on dark stone among white coffee blossoms and green leaves",
      coffeeCup: "An ESHAN honey jar beside a ceramic espresso cup on a sunlit counter",
      ceramicBowl: "An ESHAN honey jar and a small bowl of dark honey on pale limestone against an indigo wall",
      honeyDipper: "Dark honey dripping from a wooden dipper into a ceramic dish beside an ESHAN jar",
      coffeeLandscape: "An ESHAN honey jar on a wooden ledge with coffee blossoms and misty hills beyond",
      morningRitual: "An ESHAN honey jar with fig and ricotta toast on a sunlit linen table",
    },
    heroSlideLinks: {
      blossoms: "View ESHAN Coffee Blossom Honey, 380 g",
      coffeeCup: "View ESHAN Coffee Blossom Honey, 380 g",
      ceramicBowl: "View ESHAN Coffee Blossom Honey, 380 g",
      honeyDipper: "View ESHAN Coffee Blossom Honey, 380 g",
      coffeeLandscape: "About VETRA",
      morningRitual: "Read simple honey pairings",
    },
    heroSlider: {
      carousel: "VETRA STORE highlights",
      previous: "Previous image",
      next: "Next image",
      select: "Show image {number} of {total}",
      status: "Image {number} of {total}",
      newTab: "opens in a new tab",
    },
    naturalCollection: "THE NATURAL COLLECTION",
    announcement: "Good things, thoughtfully chosen.",
    nav: { home: "Home", shop: "Shop", story: "About us", journal: "Blog" },
    search: "Search",
    searchPlaceholder: "What are you looking for?",
    searchHint: "Search our products and practical selection guides.",
    switchLanguage: "Switch to",
    close: "Close",
    menu: "Open menu",
    account: "Saved items",
    cart: "Shopping bag",
    skip: "Skip to content",
    footerNavLabel: "Footer navigation",
    shop: "Shop",
    links: {
      allProducts: "All products",
      coffeeBlossomHoney: "Coffee Blossom Honey",
      contact: "Contact us",
      shippingReturns: "Shipping & returns",
      ourStory: "About us",
      theJournal: "Blog",
    },
    copyright: "© 2026 VETRA STORE. All rights reserved.",
    bottom: "Quality products. Great value.",
    heroEyebrow: "SELECTED BY VETRA",
    heroTitle: ["Quality Products", "Outstanding Value."],
    heroBody:
      "Explore the products and brands selected by VETRA STORE, with quantities for your home or business.",
    shopNow: "Our Products",
    heroSecondary: "About Us",
    honeyFeature: {
      title: "How ESHAN harvests coffee blossom honey",
      body: "Beekeepers select mature comb and remove the wax caps from its cells. They spin the frames in a centrifugal extractor to release the honey, then filter it before filling the jars.",
      photoAlt: "Two beekeepers inspect an open hive among white hive boxes under the trees.",
      linkLabel: "See the harvest in photographs",
    },
    trust: {
      productKnowledge: {
        title: "Know Every Product",
        body: "We study every product in detail.",
      },
      wholesaleRetail: {
        title: "Wholesale & Retail",
        body: "Ask about quantities for yourself or your business.",
      },
      consultation: {
        title: "Here to Advise",
        body: "Thoughtful support before and after every purchase.",
      },
    },
    collectionEyebrow: "PRODUCTS FROM VETRA",
    collectionTitle: "Our Products",
    categories: {
      honey: {
        title: "ESHAN Coffee Blossom Honey",
        sub: "From the coffee blossoms of northern Thailand",
        description:
          "Dark honey with a gentle sweetness and floral aroma. The honey is spun from the comb and filtered before packing.",
        details: ["100% coffee blossom honey", "380 g net weight per glass jar", "Store at room temperature"],
        tag: "Explore the honey & bundles",
      },
      coffee: {
        title: "Quality Coffee Beans",
        sub: "Carefully selected beans for every cup.",
        description:
          "Coffee beans selected for their origin, quality, and flavour profile, so each cup has a character of its own.",
        details: ["Selected coffee beans", "From Doi Wawi"],
        tag: "View details",
        comingSoonLabel: "Coming soon",
      },
      instantCoffee: {
        title: "Instant Coffee",
        sub: "Good coffee, easy to prepare.",
        description:
          "Convenience without compromising quality. We are selecting instant coffee for its flavour, aroma, and ease of preparation.",
        details: ["Easy to prepare", "Ready for every day"],
        tag: "View details",
        comingSoonLabel: "Coming soon",
      },
    },
  },
  th: {
    homeTitle: "สินค้าและแบรนด์ที่คัดสรร",
    homeDescription: "เลือกชมสินค้าที่ VETRA STORE คัดสรร พร้อมรายละเอียดสินค้าและแบรนด์ สอบถามปลีก ขายส่ง ความพร้อมของสินค้า และการจัดส่ง",
    mainNav: "เมนูหลัก",
    mobileNav: "เมนูมือถือ",
    heroSlideAlts: {
      blossoms: "กระปุกน้ำผึ้งอิซานบนหินสีเข้ม ท่ามกลางดอกกาแฟสีขาวและใบกาแฟสีเขียว",
      coffeeCup: "กระปุกน้ำผึ้งอิซานข้างถ้วยเอสเปรสโซเซรามิกบนเคาน์เตอร์ที่มีแสงแดดส่อง",
      ceramicBowl: "กระปุกน้ำผึ้งอิซานกับถ้วยน้ำผึ้งสีเข้มบนแท่นหินปูนสีอ่อน ฉากหลังเป็นผนังสีคราม",
      honeyDipper: "น้ำผึ้งสีน้ำตาลเข้มหยดจากไม้ตักลงในจานเซรามิกข้างกระปุกน้ำผึ้งอิซาน",
      coffeeLandscape: "กระปุกน้ำผึ้งอิซานบนแผ่นไม้ มีดอกกาแฟและแนวเขาในสายหมอกอยู่เบื้องหลัง",
      morningRitual: "กระปุกน้ำผึ้งอิซานคู่กับขนมปังปิ้งหน้ารีคอตตาชีสและมะเดื่อบนโต๊ะปูผ้าลินิน",
    },
    heroSlideLinks: {
      blossoms: "รู้จักน้ำผึ้งดอกกาแฟ ESHAN 380 กรัม",
      coffeeCup: "รู้จักน้ำผึ้งดอกกาแฟ ESHAN 380 กรัม",
      ceramicBowl: "รู้จักน้ำผึ้งดอกกาแฟ ESHAN 380 กรัม",
      honeyDipper: "รู้จักน้ำผึ้งดอกกาแฟ ESHAN 380 กรัม",
      coffeeLandscape: "เกี่ยวกับ VETRA",
      morningRitual: "อ่านวิธีเติมความหวานด้วยน้ำผึ้ง",
    },
    heroSlider: {
      carousel: "ภาพแนะนำ VETRA STORE",
      previous: "ภาพก่อนหน้า",
      next: "ภาพถัดไป",
      select: "แสดงภาพที่ {number} จาก {total}",
      status: "ภาพที่ {number} จาก {total}",
      newTab: "เปิดในแท็บใหม่",
    },
    naturalCollection: "คอลเลกชันจากธรรมชาติ",
    announcement: "คัดเลือกสินค้า ด้วยความเชี่ยวชาญ",
    nav: {
      home: "หน้าแรก",
      shop: "สินค้า",
      story: "เกี่ยวกับเรา",
      journal: "บทความ",
    },
    search: "ค้นหา",
    searchPlaceholder: "กำลังมองหาอะไรอยู่?",
    searchHint: "ค้นหาสินค้าและบทความที่ช่วยให้คุณเลือกได้ง่ายขึ้น",
    switchLanguage: "เปลี่ยนเป็นภาษา",
    close: "ปิด",
    menu: "เปิดเมนู",
    account: "สินค้าที่บันทึกไว้",
    cart: "ถุงช้อปปิ้ง",
    skip: "ข้ามไปยังเนื้อหา",
    footerNavLabel: "เมนูส่วนท้าย",
    shop: "เลือกซื้อสินค้า",
    links: {
      allProducts: "สินค้าทั้งหมด",
      coffeeBlossomHoney: "น้ำผึ้งดอกกาแฟ",
      contact: "ติดต่อเรา",
      shippingReturns: "การจัดส่งและคืนสินค้า",
      ourStory: "เกี่ยวกับเรา",
      theJournal: "บทความ",
    },
    copyright: "© 2026 VETRA STORE สงวนลิขสิทธิ์",
    bottom: "รวมสินค้าคุณภาพดี และคุ้มค่า",
    heroEyebrow: "VETRA คัดเลือก",
    heroTitle: ["สินค้าคุณภาพดี", "คุ้มค่ามากที่สุด"],
    heroBody:
      "เลือกชมสินค้าและแบรนด์ที่ VETRA STORE คัดสรร พร้อมเลือกจำนวนที่เหมาะสำหรับใช้ที่บ้านหรือซื้อเข้าร้าน",
    shopNow: "สินค้าของเรา",
    heroSecondary: "เกี่ยวกับเรา",
    honeyFeature: {
      title: "จากรวงผึ้งสู่น้ำผึ้งดอกกาแฟอิซาน",
      body: "คนเลี้ยงผึ้งคัดเลือกรวงที่น้ำผึ้งสุกได้ที่ แล้วเปิดฝาไขผึ้งที่ปิดหลอดรวง นำคอนผึ้งเข้าเครื่องปั่นเหวี่ยงเพื่อแยกน้ำผึ้งออกจากรวง จากนั้นจึงกรองน้ำผึ้งก่อนบรรจุกระปุก",
      photoAlt: "คนเลี้ยงผึ้งสองคนกำลังตรวจรังที่เปิดอยู่ ท่ามกลางกล่องรังผึ้งสีขาวใต้ร่มไม้",
      linkLabel: "ดูภาพขั้นตอนเก็บน้ำผึ้ง",
    },
    trust: {
      productKnowledge: {
        title: "รู้จักสินค้าจริง",
        body: "เราศึกษาสินค้าทุกชิ้น อย่างละเอียด",
      },
      wholesaleRetail: {
        title: "รองรับขายส่ง และปลีก",
        body: "สอบถามจำนวนสำหรับใช้เองหรือธุรกิจของคุณ",
      },
      consultation: {
        title: "ยินดีให้คำปรึกษา",
        body: "ใส่ใจดูแล ก่อนและหลังการขาย",
      },
    },
    collectionEyebrow: "สินค้าจาก VETRA",
    collectionTitle: "รายการสินค้า",
    categories: {
      honey: {
        title: "น้ำผึ้งดอกกาแฟอิซาน (ESHAN)",
        sub: "จากดอกกาแฟในภาคเหนือของไทย",
        description:
          "น้ำผึ้งสีน้ำตาลเข้ม รสหวานนุ่ม หอมกลิ่นดอกไม้อ่อน ๆ ผ่านการสลัดน้ำผึ้งออกจากรวงและกรองก่อนบรรจุ",
        details: ["น้ำผึ้งดอกกาแฟ 100%", "กระปุกแก้ว น้ำหนักสุทธิ 380 กรัม", "เก็บที่อุณหภูมิห้อง"],
        tag: "รู้จักน้ำผึ้งและเลือกชุดสินค้า",
      },
      coffee: {
        title: "เมล็ดกาแฟคุณภาพดี",
        sub: "เมล็ดกาแฟที่คัดสรรสำหรับทุกแก้ว",
        description:
          "เมล็ดกาแฟที่เราเลือกจากแหล่งที่มา คุณภาพ และลักษณะรสชาติ เพื่อให้แต่ละแก้วมีเอกลักษณ์ในแบบของตัวเอง",
        details: ["เมล็ดกาแฟคัดสรร", "จากดอยวาวี"],
        tag: "ดูเพิ่มเติม",
        comingSoonLabel: "พบกัน เร็วๆนี้",
      },
      instantCoffee: {
        title: "กาแฟสำเร็จรูป",
        sub: "กาแฟรสชาติดี ชงง่าย",
        description:
          "ความสะดวกที่ไม่ลดทอนคุณภาพ เรากำลังคัดเลือกกาแฟสำเร็จรูปที่โดดเด่นทั้งรสชาติ กลิ่น และความง่ายในการดื่ม",
        details: ["ชงง่าย", "พร้อมดื่มได้ทุกวัน"],
        tag: "ดูเพิ่มเติม",
        comingSoonLabel: "พบกัน เร็วๆนี้",
      },
    },
  },
};
