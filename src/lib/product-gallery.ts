import type { CatalogProduct, ProductGalleryImage } from "./catalog";

// Shared by the storefront and the CMS until an editor saves a gallery.
export function defaultHoneyGallery(product: CatalogProduct): ProductGalleryImage[] {
  return [
    {
      id: "product",
      src: product.image,
      alt: { en: product.card.en.imageAlt, ar: product.card.ar.imageAlt, th: product.card.th.imageAlt },
      caption: { en: "Front view", ar: "من الأمام", th: "ด้านหน้า" },
    },
    {
      id: "rear-view",
      src: "/images/eshan-jar-back.webp",
      alt: {
        en: "Back of the ESHAN honey jar showing the yellow Thai and English label",
        ar: "عبوة عسل ESHAN من الخلف مع الملصق الأصفر باللغتين التايلاندية والإنجليزية",
        th: "ด้านหลังกระปุกน้ำผึ้งอิซานพร้อมฉลากสีเหลืองภาษาไทยและภาษาอังกฤษ",
      },
      caption: { en: "Back view", ar: "من الخلف", th: "ด้านหลัง" },
    },
    {
      id: "side-left",
      src: "/images/eshan-jar-side-left.webp",
      alt: {
        en: "Dark coffee blossom honey visible through the left side of the gold-lidded ESHAN jar",
        ar: "عسل أزهار القهوة الداكن ظاهر من الجانب الأيسر لعبوة ESHAN ذات الغطاء الذهبي",
        th: "น้ำผึ้งดอกกาแฟสีเข้มที่มองเห็นผ่านด้านซ้ายของกระปุกอิซานฝาสีทอง",
      },
      caption: { en: "Left side", ar: "الجانب الأيسر", th: "ด้านซ้าย" },
    },
    {
      id: "angle-left",
      src: "/images/eshan-jar-angle-left.webp",
      alt: {
        en: "ESHAN honey jar seen from the front left, with the yellow label and curved glass side visible",
        ar: "عبوة عسل ESHAN من الأمام بزاوية يسارية تُظهر الملصق الأصفر والجانب الزجاجي المنحني",
        th: "กระปุกน้ำผึ้งอิซานมุมเฉียงหน้าซ้าย เห็นฉลากสีเหลืองและส่วนโค้งของกระปุกแก้ว",
      },
      caption: { en: "Three-quarter left", ar: "زاوية أمامية يسرى", th: "มุมเฉียงหน้าซ้าย" },
    },
    {
      id: "angle-right",
      src: "/images/eshan-jar-angle.webp",
      alt: {
        en: "ESHAN honey jar seen from the front right, with dark honey visible beside the yellow label",
        ar: "عبوة عسل ESHAN من الأمام بزاوية يمينية يظهر منها العسل الداكن بجوار الملصق الأصفر",
        th: "กระปุกน้ำผึ้งอิซานมุมเฉียงหน้าขวา เห็นน้ำผึ้งสีเข้มข้างฉลากสีเหลือง",
      },
      caption: { en: "Three-quarter right", ar: "زاوية أمامية يمنى", th: "มุมเฉียงหน้าขวา" },
    },
  ];
}
