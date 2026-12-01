import type { Localized } from "@/lib/i18n";

type HoneyStory = {
  eyebrow: string;
  title: readonly [string, string];
  intro: string;
  discover: string;
  chooseProduct: string;
  storyLink: string;
  pure: string;
  ingredient: string;
  netWeight: string;
  origin: string;
  originLabel: string;
  originEyebrow: string;
  originTitle: string;
  originBody: string;
  originNote: string;
  originLink: string;
  landscapeAlt: string;
  landscapeCaption: string;
  apiary: { alt: string; caption: string };
  process: Record<"comb" | "extractor", { title: string; body: string; alt: string }>;
  labelDetails: {
    title: string;
    storage: string;
    roomTemperature: string;
    facility: string;
    facilityLocation: string;
    foodNumber: string;
  };
  ritualEyebrow: string;
  ritualTitle: string;
  ritualIntro: string;
  ritualAlt: string;
  rituals: Record<"toast" | "yogurt" | "coffee", { title: string; body: string }>;
  shopEyebrow: string;
  shopTitle: string;
  shippingNote: string;
  orderNote: string;
  labelNote: string;
  gallery: {
    gallery: string;
    zoom: string;
    zoomIn: string;
    zoomOut: string;
    close: string;
    previous: string;
    next: string;
    product: string;
    front: string;
    back: string;
    lifestyle: string;
    loading: string;
    unavailable: string;
    retry: string;
  };
  faqEyebrow: string;
  faqTitle: string;
  faqIntro: string;
  faqs: Record<"meaning" | "ingredients" | "storage" | "batch" | "international" | "delivery", { question: string; answer: string }>;
  footerLine: string;
  backToStore: string;
  backToTop: string;
};

export const honeyStory: Localized<HoneyStory> = {
  ar: {
    eyebrow: "ESHAN",
    title: ["عسل", "أزهار القهوة"],
    intro: "يجمع النحل الرحيق من أزهار البنّ في شمال تايلاند. ولعسلها الداكن حلاوة لطيفة ورائحة زهرية رقيقة.",
    discover: "اختر الباقة",
    chooseProduct: "اختر العسل",
    storyLink: "من الخلية إلى العبوة",
    pure: "أزهار القهوة",
    ingredient: "عسل أزهار القهوة",
    netWeight: "الوزن الصافي",
    origin: "شمال تايلاند",
    originLabel: "المنشأ",
    originEyebrow: "المنشأ والإنتاج",
    originTitle: "من الخلية إلى العبوة",
    originBody: "حين تتفتح أزهار البنّ في شمال تايلاند، يجمع النحل رحيقها ويحمله إلى الخلية. ومن هذه الأزهار يستمدّ عسل ESHAN اسمه.",
    originNote: "لون داكن ورائحة زهرية رقيقة.",
    originLink: "اقرأ عن أزهار البنّ ومكوّنات العسل",
    landscapeAlt: "صورة توضيحية لجبال وأزهار قهوة في ضوء الصباح",
    landscapeCaption: "صورة توضيحية لطبيعة شمال تايلاند",
    apiary: { alt: "نحّالان يرتديان قناعَي حماية ويعتنيان بصفّ من خلايا النحل البيضاء بين الأشجار", caption: "النحّالون يتفقّدون الخلايا." },
    process: {
      comb: { title: "اختيار الأقراص", body: "يختار النحّالون الأقراص الناضجة ويزيلون الطبقة الشمعية الرقيقة التي تغطّي خلايا العسل.", alt: "نحّال يرفع إطارًا خشبيًا مغطّى بالنحل من خلية مفتوحة" },
      extractor: { title: "استخلاص العسل وتصفيته", body: "تدور الإطارات داخل الفرّاز لفصل العسل عن الشمع. وقبل التعبئة، يُصفّى العسل وتُضبط الحرارة والضغط لتقليل الرطوبة الزائدة.", alt: "إطارات الأقراص داخل فرّاز من الفولاذ المقاوم للصدأ وبجانبه أحد العاملين" },
    },
    labelDetails: {
      title: "بيانات العبوة",
      storage: "الحفظ",
      roomTemperature: "في درجة حرارة الغرفة",
      facility: "موقع الإنتاج المسجّل",
      facilityLocation: "منطقة سارافي، محافظة تشيانغ ماي",
      foodNumber: "رقم التسجيل الغذائي التايلاندي",
    },
    ritualEyebrow: "طرق الاستمتاع به",
    ritualTitle: "عسل أزهار القهوة على مائدة الإفطار",
    ritualIntro: "تذوّق ملعقة صغيرة منه لتستمتع بعطر الأزهار، أو جرّبه مع أحد هذه الأطباق والمشروبات.",
    ritualAlt: "خبز محمّص مع جبن الريكوتا والتين الطازج والعسل الداكن",
    rituals: {
      toast: { title: "الخبز المحمّص", body: "وزّع جبن الريكوتا على الخبز المحمّص، ثم أضف شرائح التين وقليلًا من العسل." },
      yogurt: { title: "الزبادي", body: "أضفه إلى الزبادي الطبيعي مع الفاكهة أو الغرانولا." },
      coffee: { title: "الشاي والقهوة", body: "أضف قليلًا منه وحرّك جيدًا، ثم اضبط الحلاوة حسب ذوقك." },
    },
    shopEyebrow: "ESHAN",
    shopTitle: "عسل أزهار القهوة",
    shippingNote: "الشحن مشمول في سعر الباقة",
    orderNote: "الشحن مشمول في سعر الباقة المختارة. سيؤكد فريقنا توافر المنتج وموعد التوصيل والدفع. إضافة المنتج إلى السلة لا تُعدّ طلب شراء.",
    labelNote: "تحقّق من تاريخ «يُفضّل استهلاكه قبل» وتفاصيل التشغيلة على العبوة التي تستلمها.",
    gallery: {
      gallery: "صور المنتج والملصقات",
      zoom: "تكبير الصورة",
      zoomIn: "تقريب",
      zoomOut: "إبعاد",
      close: "إغلاق الصورة",
      previous: "الصورة السابقة",
      next: "الصورة التالية",
      product: "المنتج",
      front: "الملصق الأمامي",
      back: "الملصق الخلفي",
      lifestyle: "على المائدة",
      loading: "جارٍ تحميل الصورة…",
      unavailable: "تعذّر تحميل هذه الصورة.",
      retry: "حاول مجددًا",
    },
    faqEyebrow: "معلومات إضافية",
    faqTitle: "الأسئلة الشائعة",
    faqIntro: "المكوّنات والمنشأ والحفظ وما ينبغي تأكيده قبل الطلب.",
    faqs: {
      meaning: { question: "ما المقصود بعسل أزهار القهوة؟", answer: "يصنع النحل هذا العسل من رحيق أزهار البنّ في شمال تايلاند. ومن هذه الأزهار جاءت تسميته." },
      ingredients: { question: "ما المكوّنات والوزن المذكوران على الملصق؟", answer: "تذكر العبوة مكوّنًا واحدًا هو عسل أزهار القهوة بنسبة 100%. ويبلغ الوزن الصافي لكل مرطبان زجاجي 380 غرامًا." },
      storage: { question: "كيف أحفظ العسل؟", answer: "احفظه في درجة حرارة الغرفة، وتحقّق من تاريخ «يُفضّل استهلاكه قبل» على العبوة التي تستلمها." },
      batch: { question: "كيف أتحقّق من تشغيلة العسل وشهادة الحلال؟", answer: "تحمل العبوة المصوّرة علامة حلال. لمعرفة تاريخ الصلاحية ورقم التشغيلة المتاحة والاطلاع على شهادة الحلال السارية، تواصل مع VETRA STORE قبل الطلب." },
      international: { question: "كيف أستفسر عن التوصيل خارج تايلاند؟", answer: "اختر التوصيل خارج تايلاند لعرض أسعار الباقات بالبات التايلاندي مع الشحن مشمولًا. أرسل بلد الوجهة والمدينة والرمز البريدي إن وجد ليؤكد فريقنا توافر المنتج وموعد التوصيل." },
      delivery: { question: "كيف أطلب أو أستفسر عن الشراء بالجملة؟", answer: "أضف العسل إلى سلتك أو تواصل مع VETRA STORE. سيؤكد فريقنا توافر المنتج وتفاصيل الشحن والدفع قبل متابعة الطلب. إضافة المنتج إلى السلة لا تُعدّ طلب شراء أو عملية دفع." },
    },
    footerLine: "عسل أزهار القهوة من شمال تايلاند.",
    backToStore: "العودة إلى VETRA STORE",
    backToTop: "العودة إلى أعلى الصفحة",
  },
  th: {
    eyebrow: "ESHAN",
    title: ["น้ำผึ้ง", "ดอกกาแฟ"],
    intro: "ผึ้งเก็บน้ำหวานจากดอกกาแฟที่บานในภาคเหนือของไทย จนได้น้ำผึ้งสีน้ำตาลเข้ม รสหวานนุ่ม หอมกลิ่นดอกไม้อ่อน ๆ",
    discover: "เลือกชุดสินค้า",
    chooseProduct: "เลือกสินค้า",
    storyLink: "จากรังผึ้งสู่กระปุก",
    pure: "ดอกกาแฟ",
    ingredient: "น้ำผึ้งดอกกาแฟ",
    netWeight: "น้ำหนักสุทธิ",
    origin: "ภาคเหนือของไทย",
    originLabel: "แหล่งที่มาของน้ำผึ้ง",
    originEyebrow: "แหล่งที่มาและการผลิต",
    originTitle: "จากรังผึ้งสู่กระปุก",
    originBody: "เมื่อดอกกาแฟบานในภาคเหนือของไทย ผึ้งจะเก็บน้ำหวานจากดอกกลับไปที่รัง ดอกกาแฟจึงเป็นที่มาของชื่อน้ำผึ้งดอกกาแฟอิซาน",
    originNote: "น้ำผึ้งสีเข้ม หอมกลิ่นดอกไม้อ่อน ๆ",
    originLink: "อ่านเรื่องดอกกาแฟและส่วนประกอบบนฉลาก",
    landscapeAlt: "ภาพประกอบบรรยากาศภูเขาและดอกกาแฟในแสงเช้า",
    landscapeCaption: "ภาพประกอบธรรมชาติทางภาคเหนือของไทย",
    apiary: { alt: "คนเลี้ยงผึ้งสองคนสวมหมวกตาข่ายกำลังดูแลกล่องรังผึ้งสีขาวใต้ร่มไม้", caption: "คนเลี้ยงผึ้งกำลังตรวจดูรัง" },
    process: {
      comb: { title: "คัดเลือกรวงผึ้ง", body: "คนเลี้ยงผึ้งเลือกรวงที่น้ำผึ้งสุกได้ที่ แล้วเปิดฝาไขผึ้งบาง ๆ ที่ปิดหลอดรวงไว้เพื่อเตรียมสกัดน้ำผึ้ง", alt: "คนเลี้ยงผึ้งยกกรอบรวงไม้ที่มีผึ้งเกาะขึ้นจากกล่องรัง" },
      extractor: { title: "สลัดและกรองน้ำผึ้ง", body: "นำกรอบรวงเข้าเครื่องสลัดเพื่อแยกน้ำผึ้งออกจากไขผึ้ง ก่อนบรรจุจะกรองน้ำผึ้งและควบคุมอุณหภูมิกับความดันเพื่อลดความชื้นส่วนเกิน", alt: "คนงานยืนข้างถังสลัดน้ำผึ้งสเตนเลสที่มีกรอบรวงอยู่ภายใน" },
    },
    labelDetails: {
      title: "ข้อมูลบนกระปุก",
      storage: "วิธีเก็บรักษา",
      roomTemperature: "เก็บที่อุณหภูมิห้อง",
      facility: "สถานที่ผลิตตามทะเบียน",
      facilityLocation: "อำเภอสารภี จังหวัดเชียงใหม่",
      foodNumber: "เลขสารบบอาหาร",
    },
    ritualEyebrow: "วิธีรับประทาน",
    ritualTitle: "น้ำผึ้งดอกกาแฟกับมื้อเช้า",
    ritualIntro: "ลองชิมน้ำผึ้งสักช้อนเล็ก ๆ เพื่อสัมผัสกลิ่นดอกไม้ หรือจับคู่กับเมนูมื้อเช้าที่คุณชอบ",
    ritualAlt: "ขนมปังปิ้งหน้ารีคอตตาชีสและมะเดื่อสด ราดน้ำผึ้งสีน้ำตาลเข้ม",
    rituals: {
      toast: { title: "ขนมปัง", body: "ทารีคอตตาชีสบนขนมปังปิ้ง วางมะเดื่อสดแล้วราดน้ำผึ้งเล็กน้อย" },
      yogurt: { title: "โยเกิร์ต", body: "เติมในโยเกิร์ตรสธรรมชาติ คู่กับผลไม้หรือกราโนลา" },
      coffee: { title: "ชาและกาแฟ", body: "เติมทีละน้อย คนให้เข้ากัน แล้วปรับความหวานตามชอบ" },
    },
    shopEyebrow: "ESHAN",
    shopTitle: "น้ำผึ้งดอกกาแฟ",
    shippingNote: "รวมค่าจัดส่งตามพื้นที่ที่เลือก",
    orderNote: "ราคาชุดสินค้ารวมค่าจัดส่งตามพื้นที่ที่เลือก ทีมงานจะยืนยันสินค้า ระยะเวลาจัดส่ง และการชำระเงิน การเพิ่มลงตะกร้ายังไม่ถือเป็นการสั่งซื้อ",
    labelNote: "ตรวจสอบวันควรบริโภคก่อนและข้อมูลล็อตบนกระปุกที่ได้รับ",
    gallery: {
      gallery: "ภาพสินค้าและฉลาก",
      zoom: "ขยายภาพ",
      zoomIn: "ซูมเข้า",
      zoomOut: "ซูมออก",
      close: "ปิดภาพ",
      previous: "ภาพก่อนหน้า",
      next: "ภาพถัดไป",
      product: "สินค้า",
      front: "ฉลากด้านหน้า",
      back: "ฉลากด้านหลัง",
      lifestyle: "บนโต๊ะอาหาร",
      loading: "กำลังโหลดภาพ…",
      unavailable: "โหลดภาพนี้ไม่สำเร็จ",
      retry: "ลองอีกครั้ง",
    },
    faqEyebrow: "ข้อมูลเพิ่มเติม",
    faqTitle: "คำถามที่พบบ่อย",
    faqIntro: "ส่วนประกอบ แหล่งที่มา การเก็บรักษา และข้อมูลที่ควรยืนยันก่อนสั่งซื้อ",
    faqs: {
      meaning: { question: "น้ำผึ้งดอกกาแฟคืออะไร?", answer: "ผึ้งทำน้ำผึ้งจากน้ำหวานของดอกกาแฟในภาคเหนือของไทย จึงเรียกตามแหล่งดอกไม้ว่า “น้ำผึ้งดอกกาแฟ”" },
      ingredients: { question: "ฉลากระบุส่วนประกอบและน้ำหนักอย่างไร?", answer: "ฉลากระบุส่วนประกอบอย่างเดียวคือน้ำผึ้งดอกกาแฟ 100% บรรจุในกระปุกแก้ว น้ำหนักสุทธิ 380 กรัม" },
      storage: { question: "ควรเก็บรักษาอย่างไร?", answer: "เก็บที่อุณหภูมิห้อง และตรวจสอบวันควรบริโภคก่อนบนกระปุกที่ได้รับ" },
      batch: { question: "ตรวจสอบล็อตสินค้าและใบรับรองฮาลาลได้อย่างไร?", answer: "กระปุกตัวอย่างในภาพมีเครื่องหมายฮาลาล หากต้องการทราบเลขล็อต วันหมดอายุของสินค้าที่จะได้รับ หรือขอดูใบรับรองฮาลาลฉบับปัจจุบัน กรุณาติดต่อ VETRA STORE ก่อนสั่งซื้อ" },
      international: { question: "สอบถามการจัดส่งนอกประเทศไทยได้อย่างไร?", answer: "เลือกจัดส่งไปต่างประเทศเพื่อดูราคาชุดสินค้าเป็นบาทซึ่งรวมค่าจัดส่งแล้ว แจ้งประเทศปลายทาง เมือง และรหัสไปรษณีย์หากมี เพื่อให้ทีมงานยืนยันสินค้าและระยะเวลาจัดส่ง" },
      delivery: { question: "สั่งซื้อหรือสอบถามขายส่งอย่างไร?", answer: "เพิ่มสินค้าลงตะกร้า หรือติดต่อ VETRA STORE จัดส่งฟรีในประเทศไทย ทีมงานจะยืนยันสินค้า พื้นที่จัดส่ง และการชำระเงินก่อนดำเนินการ การเพิ่มลงตะกร้ายังไม่ใช่การสั่งซื้อหรือชำระเงิน" },
    },
    footerLine: "น้ำผึ้งดอกกาแฟ จากภาคเหนือของไทย",
    backToStore: "กลับสู่ VETRA STORE",
    backToTop: "กลับด้านบน",
  },
  en: {
    eyebrow: "ESHAN",
    title: ["Coffee Blossom", "Honey"],
    intro: "Bees gather nectar from coffee blossoms in northern Thailand. Their dark honey has a gentle sweetness and a delicate floral aroma.",
    discover: "Choose a bundle",
    chooseProduct: "Choose honey",
    storyLink: "From hive to jar",
    pure: "Coffee blossom",
    ingredient: "Coffee blossom honey",
    netWeight: "Net weight",
    origin: "Northern Thailand",
    originLabel: "Origin",
    originEyebrow: "Origin & production",
    originTitle: "From hive to jar",
    originBody: "When coffee trees flower in northern Thailand, bees carry the nectar back to their hives. Those blossoms give ESHAN coffee blossom honey its name.",
    originNote: "Dark honey with a delicate floral aroma.",
    originLink: "Read about the blossoms and the label",
    landscapeAlt: "An illustrative mountain landscape with coffee blossoms in the morning light",
    landscapeCaption: "An illustration of northern Thailand’s landscape",
    apiary: { alt: "Two veiled beekeepers tending a row of white hives among trees", caption: "Beekeepers checking the hives." },
    process: {
      comb: { title: "Selecting the comb", body: "Beekeepers select mature honeycomb and open the thin wax caps that seal the honey in each cell.", alt: "A beekeeper lifting a wooden frame covered with bees from an open hive" },
      extractor: { title: "Spinning and filtering", body: "Spinning the frames releases the honey from the wax. Before packing, the producer filters the honey and uses controlled temperature and pressure to remove excess moisture.", alt: "A worker beside a stainless steel honey extractor with comb frames inside the drum" },
    },
    labelDetails: {
      title: "Jar details",
      storage: "Storage",
      roomTemperature: "Keep at room temperature",
      facility: "Registered production site",
      facilityLocation: "Saraphi District, Chiang Mai",
      foodNumber: "Thai food serial number",
    },
    ritualEyebrow: "Ways to enjoy",
    ritualTitle: "Coffee blossom honey at breakfast",
    ritualIntro: "Taste a small spoonful on its own for the floral aroma, or try it with one of these breakfast pairings.",
    ritualAlt: "Fig and ricotta toast drizzled with dark honey",
    rituals: {
      toast: { title: "Toast", body: "Spread ricotta on warm toast, add sliced figs, then finish with a drizzle of honey." },
      yogurt: { title: "Yogurt", body: "Add to plain yogurt with fruit or granola." },
      coffee: { title: "Tea & coffee", body: "Stir in a little at a time and adjust to taste." },
    },
    shopEyebrow: "ESHAN",
    shopTitle: "Coffee Blossom Honey",
    shippingNote: "Worldwide shipping included",
    orderNote: "Shipping is included in the selected bundle. Our team will confirm availability, delivery timing and payment. Adding to your bag does not place an order.",
    labelNote: "Check your jar for its best-before date and batch details.",
    gallery: {
      gallery: "Product photos & labels",
      zoom: "Enlarge image",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      close: "Close image",
      previous: "Previous image",
      next: "Next image",
      product: "Product",
      front: "Front label",
      back: "Back label",
      lifestyle: "At the table",
      loading: "Loading image…",
      unavailable: "This image could not be loaded.",
      retry: "Try again",
    },
    faqEyebrow: "More information",
    faqTitle: "Frequently asked questions",
    faqIntro: "Ingredients, origin, storage and what to confirm before ordering.",
    faqs: {
      meaning: { question: "What is coffee blossom honey?", answer: "Bees make this honey from the nectar of coffee flowers in northern Thailand. The name comes from those flowers." },
      ingredients: { question: "What ingredients and weight does the label list?", answer: "The label lists one ingredient, 100% coffee blossom honey. Each glass jar holds 380 g." },
      storage: { question: "How should I store it?", answer: "Store at room temperature and check the best-before date on your jar." },
      batch: { question: "How can I check my batch or the halal certificate?", answer: "The jar pictured carries a halal mark. Contact VETRA STORE before ordering for the available batch number, its expiry date and current halal documentation." },
      international: { question: "How do I enquire about delivery outside Thailand?", answer: "Choose Outside Thailand to see international THB bundle prices with shipping included. Share the destination country and city, with a postal code if your address has one. Our team will confirm availability and delivery timing before an order proceeds." },
      delivery: { question: "How do I order or enquire about wholesale?", answer: "Add honey to your bag or contact VETRA STORE. Our team will confirm availability, shipping and payment before proceeding. Adding to the bag does not place or pay for an order." },
    },
    footerLine: "Coffee blossom honey from northern Thailand.",
    backToStore: "Back to VETRA STORE",
    backToTop: "Back to top",
  },
};
