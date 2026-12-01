import type { CatalogProduct, ProductGalleryImage } from "./catalog";

export const honeyGalleryPhotos = [
  {
    id: "rear-view",
    src: "/images/eshan-jar-back.webp",
    alt: {
      en: "Rear view of the ESHAN jar with its gold lid and bilingual label",
      ar: "عبوة ESHAN من الخلف بغطائها الذهبي وملصقها باللغتين التايلاندية والإنجليزية",
      th: "กระปุกน้ำผึ้งตราอิซานด้านหลัง ฝาสีทอง พร้อมฉลากภาษาไทยและอังกฤษ",
    },
    caption: { en: "Back of the jar", ar: "العبوة من الخلف", th: "ด้านหลังกระปุก" },
  },
  {
    id: "front",
    src: "/images/honey-front.jpg",
    alt: {
      en: "Photograph of the front label on a sample ESHAN coffee blossom honey jar",
      ar: "صورة للملصق الأمامي على عيّنة من عسل أزهار القهوة من ESHAN",
      th: "ภาพถ่ายฉลากด้านหน้าของกระปุกตัวอย่างน้ำผึ้งดอกกาแฟตราอิซาน",
    },
    caption: { en: "Front label", ar: "الملصق الأمامي", th: "ฉลากด้านหน้า" },
  },
  {
    id: "back",
    src: "/images/honey-back.jpg",
    alt: {
      en: "Photograph of the back label and stamped dates on a sample ESHAN coffee blossom honey jar",
      ar: "صورة للملصق الخلفي والتواريخ المطبوعة على عيّنة من عسل أزهار القهوة من ESHAN",
      th: "ภาพถ่ายฉลากด้านหลังและวันที่ประทับบนกระปุกตัวอย่างน้ำผึ้งดอกกาแฟตราอิซาน",
    },
    caption: { en: "Back label", ar: "الملصق الخلفي", th: "ฉลากด้านหลัง" },
  },
  {
    id: "lifestyle",
    src: "/images/eshan-fig-toast.webp",
    alt: {
      en: "Fig and ricotta toast drizzled with dark honey",
      ar: "خبز محمّص مع جبن الريكوتا والتين الطازج والعسل الداكن",
      th: "ขนมปังปิ้งหน้ารีคอตตาชีสและมะเดื่อสด ราดน้ำผึ้งสีน้ำตาลเข้ม",
    },
    caption: { en: "At the table", ar: "على المائدة", th: "บนโต๊ะอาหาร" },
  },
] as const satisfies readonly ProductGalleryImage[];

// An explicitly saved gallery, including an empty one, overrides these defaults.
export function defaultHoneyGallery(product: CatalogProduct): ProductGalleryImage[] {
  return [
    { id: "product", src: product.image, alt: { th: product.card.th.imageAlt, en: product.card.en.imageAlt, ar: product.card.ar.imageAlt }, caption: { th: "สินค้า", en: "Product", ar: "المنتج" } },
    ...structuredClone(honeyGalleryPhotos),
  ];
}
