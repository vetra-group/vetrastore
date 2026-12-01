import Image from "next/image";
import Link from "@/components/loading/NavigationLink";
import { Plus, ShoppingBag } from "lucide-react";
import { honeyStory } from "@/content/honey";
import { commerce } from "@/content/commerce";
import { publicPaymentCopy } from "@/content/payment-checkout";
import { HONEY_ID, honey as defaultHoney, honeyFoodSerialNumber } from "@/lib/catalog";
import { getLocalizedPublishedContent } from "@/lib/localized-content";
import type { CmsContent } from "@/lib/cms/types";
import { applyCopy } from "@/lib/cms/defaults";
import { localizedPath, type Locale } from "@/lib/i18n";
import HoneyPurchase from "./HoneyPurchase";
import HoneyGallery from "./HoneyGallery";
import HoneyPurchaseShortcut from "./HoneyPurchaseShortcut";
import { HoneyMarketPrice, HoneyMarketShipping } from "./HoneyMarketPrice";
import styles from "./HoneyExperience.module.css";

const productionPhotos = {
  comb: "/images/eshan-honeycomb.webp",
  extractor: "/images/eshan-extractor.webp",
} as const;

type HoneyExperienceProps = {
  locale: Locale;
  overrideContent?: CmsContent;
  preview?: boolean;
  paymentsEnabled?: boolean;
};

export default async function HoneyExperience({ locale, overrideContent, preview = false, paymentsEnabled = false }: HoneyExperienceProps) {
  const content = overrideContent ?? await getLocalizedPublishedContent(locale);
  const honey = content.products.find((product) => product.id === HONEY_ID && product.status === "published");
  if (!honey) return null;
  const c = applyCopy(honeyStory[locale], `honey.${locale}`, content.copy);
  const t = applyCopy(commerce[locale], `commerce.${locale}`, content.copy);
  const href = (path: string) => localizedPath(locale, path);
  const heroImage = honey.image === defaultHoney.image ? "/images/eshan-jar-angle.webp" : honey.image;
  const useDefaultName = honey.name[locale] === defaultHoney.name[locale];
  const titleFirst = content.copy[`honey.${locale}.title.0`] ?? (useDefaultName ? c.title[0] : honey.name[locale]);
  const titleLast = content.copy[`honey.${locale}.title.1`] ?? (useDefaultName ? c.title[1] : "");
  const shopTitle = content.copy[`honey.${locale}.shopTitle`] ?? (useDefaultName && honey.brand === defaultHoney.brand ? c.shopTitle : `${honey.brand} ${honey.name[locale]}`);
  const gallery = honey.gallery?.map((image) => ({
    key: image.id,
    src: image.src,
    alt: image.alt[locale],
    label: image.caption?.[locale] || image.alt[locale],
    kind: image.id === "product" || image.id === "lifestyle" ? image.id : "label",
  }));

  return (
    <div className={styles.experience} id="top">
      <main id="main-content">
        <nav className={styles.breadcrumbs} aria-label={t.breadcrumb}>
          <ol>
            <li><Link href={href("")}>{t.home}</Link></li>
            <li><Link href={href("/products")}>{t.products}</Link></li>
            <li><span aria-current="page">{honey.name[locale]}</span></li>
          </ol>
        </nav>

        <section className={styles.hero} aria-labelledby="honey-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}><bdi>{c.eyebrow}</bdi></p>
            <h1 id="honey-title">{titleFirst}{titleLast && <>{locale !== "th" && " "}<em>{titleLast}</em></>}</h1>
            <p className={styles.heroIntro}>{c.intro}</p>
            <div className={styles.heroOffer}>
              <p><strong><HoneyMarketPrice product={honey} locale={locale} /></strong><span>{honey.weight} {t.gram} · {t.oneJar}</span></p>
              <span><HoneyMarketShipping locale={locale} /></span>
            </div>
            <div className={styles.heroActions}>
              <a href="#honey-purchase" className="button"><ShoppingBag size="1.125rem" aria-hidden="true" />{c.discover}</a>
              <a href="#origin" className={styles.textLink}>{c.storyLink}</a>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <Image src={heroImage} alt={honey.card[locale].imageAlt} fill loading="eager" fetchPriority="high"
              sizes="(max-width: 48rem) 82vw, (max-width: 100rem) 42vw, 42rem" className={styles.heroJar} />
          </div>
        </section>

        <dl className={styles.factStrip} aria-label={t.details}>
          <div><dt>{c.ingredient}</dt><dd>100%</dd></div>
          <div><dt>{c.originLabel}</dt><dd>{c.origin}</dd></div>
          <div><dt>{c.netWeight}</dt><dd>{honey.weight} {t.gram}</dd></div>
        </dl>

        <section className={styles.shop} id="shop" aria-labelledby="shop-title">
          <div className={styles.shopCopy} id="honey-purchase" tabIndex={-1}>
            <p className={styles.eyebrow}><bdi>{c.shopEyebrow}</bdi></p>
            <h2 id="shop-title">{shopTitle}</h2>
            <p>{honey.description[locale]}</p>
            <p className={styles.productMeta}>{honey.weight} {t.gram} · {t.oneJar}</p>
            <p className={styles.price}><HoneyMarketPrice product={honey} locale={locale} /><span><HoneyMarketShipping locale={locale} /></span></p>
            <HoneyPurchase locale={locale} preview={preview} paymentsEnabled={paymentsEnabled} />
          </div>
          <div className={styles.shopGallery}>
            <HoneyGallery
              locale={locale}
              labels={c.gallery}
              productSrc={honey.image}
              productAlt={honey.card[locale].imageAlt}
              lifestyleAlt={c.ritualAlt}
              images={gallery}
            />
            <h3 className={styles.labelTitle}>{c.labelDetails.title}</h3>
            <dl className={styles.specs}>
              <div><dt>{c.labelDetails.storage}</dt><dd>{c.labelDetails.roomTemperature}</dd></div>
              <div><dt>{c.labelDetails.facility}</dt><dd>{c.labelDetails.facilityLocation}</dd></div>
              <div><dt>{c.labelDetails.foodNumber}</dt><dd><bdi dir="ltr">{honeyFoodSerialNumber}</bdi></dd></div>
            </dl>
            <p className={styles.labelNote}>{c.labelNote}</p>
          </div>
        </section>

        <section className={styles.origin} id="origin" aria-labelledby="origin-title">
          <div className={styles.originIntro}>
            <div><p className={styles.eyebrow}>{c.originEyebrow}</p><h2 id="origin-title">{c.originTitle}</h2></div>
            <div><p>{c.originBody}</p><Link href={href("/blog/a-taste-of-coffee-blossom")} className={styles.textLink}>{c.originLink}</Link></div>
          </div>
          <div className={styles.productionPhotos}>
            <figure className={styles.apiary}>
              <div className={styles.processPhoto}><Image src="/images/eshan-apiary.webp" alt={c.apiary.alt} fill sizes="(max-width: 60rem) 94vw, (max-width: 120rem) 41vw, 49rem" /></div>
              <figcaption>{c.apiary.caption}</figcaption>
            </figure>
            {(["comb", "extractor"] as const).map((key) => (
              <figure key={key}>
                <div className={styles.processPhoto}><Image src={productionPhotos[key]} alt={c.process[key].alt} fill sizes="(max-width: 36rem) 90vw, (max-width: 60rem) 46vw, (max-width: 120rem) 27vw, 32rem" /></div>
                <figcaption><h3>{c.process[key].title}</h3><p>{c.process[key].body}</p></figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className={styles.rituals} id="rituals" aria-labelledby="rituals-title">
          <div className={styles.ritualImage}><Image src="/images/eshan-fig-toast.webp" alt={c.ritualAlt} fill sizes="(max-width: 60rem) 94vw, (max-width: 120rem) 50vw, 60rem" /></div>
          <div className={styles.ritualCopy}>
            <p className={styles.eyebrow}>{c.ritualEyebrow}</p>
            <h2 id="rituals-title">{c.ritualTitle}</h2><p>{c.ritualIntro}</p>
            <dl className={styles.servingIdeas}>{Object.entries(c.rituals).map(([key, idea]) => (
              <div key={key}><dt>{idea.title}</dt><dd>{idea.body}</dd></div>
            ))}</dl>
          </div>
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <div><h2 id="faq-title">{c.faqTitle}</h2><p>{c.faqIntro}</p><Link className={styles.textLink} href={href("/contact")}>{t.contact}</Link></div>
          <div className={styles.questions}>{Object.entries(c.faqs).map(([key, faq]) => (
            <details key={key}>
              <summary>{faq.question}<Plus size="1.25rem" aria-hidden="true" /></summary>
              <p>{paymentsEnabled && !preview && key === "delivery" ? publicPaymentCopy[locale].honeyFaq : faq.answer}</p>
            </details>
          ))}</div>
        </section>
      </main>
      {!preview && <HoneyPurchaseShortcut locale={locale} label={c.chooseProduct} />}
    </div>
  );
}
