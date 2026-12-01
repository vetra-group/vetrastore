import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { createHash, randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nativeRequire = createRequire(import.meta.url), cache = new Map();
function load(relative) {
  const filename = path.resolve(root, relative);
  if (cache.has(filename)) return cache.get(filename).exports;
  const record = { exports: {} }; cache.set(filename, record);
  const compiled = ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } }).outputText;
  const require = (name) => name === "next/cache" ? { revalidatePath() {} } : name.startsWith("@/") ? load(`src/${name.slice(2)}.ts`) : name.startsWith(".") ? load(path.relative(root, path.resolve(path.dirname(filename), `${name}.ts`))) : nativeRequire(name);
  new Function("require", "module", "exports", compiled)(require, record, record.exports);
  return record.exports;
}
function bilingual(value) {
  if (Array.isArray(value)) return value.map(bilingual);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(Object.entries(value).filter(([key]) => key !== "ar").map(([key, entry]) => [key, bilingual(entry)]));
}
const output = path.join(root, "output"); fs.mkdirSync(output, { recursive: true });
const directory = fs.mkdtempSync(path.join(output, "cms-localization-"));
const savedEnv = Object.fromEntries(["CMS_LOCAL_DATA_DIR", "NEXT_PUBLIC_DEMO_MODE", "VERCEL", "CMS_STORAGE"].map((key) => [key, process.env[key]]));
try {
  process.env.CMS_LOCAL_DATA_DIR = directory; process.env.NEXT_PUBLIC_DEMO_MODE = "true"; delete process.env.VERCEL; delete process.env.CMS_STORAGE;
  const { defaultState, defaultCopy } = load("src/lib/cms/defaults.ts");
  const { validateCmsState, validateCmsContent, CMS_TRASH_TTL_MS } = load("src/lib/cms/validation.ts");
  const { assertPublicationReady } = load("src/lib/cms/publishing.ts");
  const { productLocaleReady, articleLocaleReady, untranslatedCopyKeys } = load("src/lib/cms/localization.ts");
  const server = load("src/lib/cms/server.ts");
  const current = defaultState(), legacy = bilingual(current);
  const oldBlossomsAlt = {
    en: "ESHAN Coffee Blossom Honey jar among white coffee blossoms and misty hills",
    th: "น้ำผึ้งดอกกาแฟ ESHAN ท่ามกลางดอกกาแฟสีขาวและภูเขาในสายหมอก",
    ar: "عبوة عسل أزهار القهوة من ESHAN بين أزهار القهوة البيضاء وتلال يلفها الضباب",
  };
  for (const content of [legacy.draft, legacy.published]) {
    const product = content.products[0];
    product.description = {
      th: "น้ำผึ้งดอกกาแฟ 100% ตรา ESHAN จากภาคเหนือของไทย ขนาด 380 กรัม สำหรับอาหารและเครื่องดื่ม",
      en: "100% coffee blossom honey by ESHAN from northern Thailand. A 380 g jar for food and drinks.",
    };
    product.card.th.imageAlt = "น้ำผึ้งดอกกาแฟอิชาน ขนาด 380 กรัม";
    product.searchTerms = ["ESHAN", "อิชาน"];
    product.image = "/images/honey-product.png";
    const blossoms = content.slides.find((slide) => slide.key === "blossoms");
    blossoms.src = "/images/hero-eshan-1.webp";
    blossoms.alt = bilingual(oldBlossomsAlt);
  }
  const original = structuredClone(legacy);
  const upgraded = validateCmsState(legacy);
  assert.deepEqual(legacy, original, "Language upgrades must not mutate their input");
  assert.deepEqual(upgraded.draft.products[0].name.ar, current.draft.products[0].name.ar);
  assert.deepEqual(upgraded.draft.products[0].description, current.draft.products[0].description);
  assert.deepEqual(upgraded.draft.products[0].card, current.draft.products[0].card);
  assert.deepEqual(upgraded.draft.products[0].searchTerms, current.draft.products[0].searchTerms);
  assert.equal(upgraded.published.products[0].image, "/images/eshan-jar-front.webp");
  const oldTrilingual = structuredClone(legacy.draft);
  oldTrilingual.products[0].description.ar = "عسل أزهار القهوة 100% من ESHAN، من شمال تايلاند. عبوة بوزن 380 غرامًا للأطعمة والمشروبات.";
  oldTrilingual.products[0].searchTerms.push("إيشان", "عسل", "أزهار القهوة");
  assert.deepEqual(validateCmsContent(oldTrilingual).products[0], upgraded.draft.products[0]);
  assert.deepEqual(upgraded.published.articles[0].content.ar, current.published.articles[0].content.ar);
  assertPublicationReady(upgraded.published);
  const expectedBlossoms = current.draft.slides.find((slide) => slide.key === "blossoms");
  assert.equal(expectedBlossoms.src, "/images/eshan-slide-blossoms.webp");
  assert.deepEqual(upgraded.published.slides.find((slide) => slide.key === "blossoms"), expectedBlossoms);
  const editedSlides = structuredClone(legacy.draft);
  editedSlides.slides.reverse();
  const savedBlossoms = editedSlides.slides.find((slide) => slide.key === "blossoms");
  savedBlossoms.enabled = false;
  savedBlossoms.path = "/contact";
  savedBlossoms.alt = { ...oldBlossomsAlt, th: "คำบรรยายภาพที่บันทึกเอง" };
  const mappedSlides = validateCmsContent(editedSlides).slides;
  assert.deepEqual(mappedSlides.map((slide) => slide.key), editedSlides.slides.map((slide) => slide.key));
  assert.deepEqual(mappedSlides.find((slide) => slide.key === "blossoms"), {
    ...expectedBlossoms, enabled: false, path: "/contact", alt: { ...expectedBlossoms.alt, th: savedBlossoms.alt.th },
  });
  savedBlossoms.src = "/images/coffee-beans.webp";
  savedBlossoms.alt = bilingual(oldBlossomsAlt);
  const customPhoto = validateCmsContent(editedSlides).slides.find((slide) => slide.key === "blossoms");
  assert.equal(customPhoto.src, savedBlossoms.src);
  assert.deepEqual(customPhoto.alt, oldBlossomsAlt);
  savedBlossoms.src = "/images/hero-eshan-1.webp";
  savedBlossoms.alt.en = "Custom photo description waiting for translation.";
  assert.deepEqual(validateCmsContent(editedSlides).slides.find((slide) => slide.key === "blossoms").alt,
    { en: savedBlossoms.alt.en, th: expectedBlossoms.alt.th, ar: "" });
  console.log("PASS: original homepage photos and descriptions refresh in older snapshots while custom photos, translations, order, destinations and disabled slides survive");
  const historical = structuredClone(legacy.draft);
  const storySlide = historical.slides.find((slide) => slide.key === "coffeeLandscape");
  storySlide.linkLabel = { en: "Read the VETRA story", th: "อ่านเรื่องราวของ VETRA" };
  const historicalUpgrade = validateCmsContent(historical).slides.find((slide) => slide.key === storySlide.key);
  assert.deepEqual(historicalUpgrade.linkLabel, { ...storySlide.linkLabel, ar: "تعرّف على قصة VETRA" });
  storySlide.linkLabel.en += " with a custom edit";
  assert.equal(validateCmsContent(historical).slides.find((slide) => slide.key === storySlide.key).linkLabel.ar, "");
  console.log("PASS: older bilingual and trilingual honey defaults refresh in memory and receive the matching Arabic translation");

  const edited = structuredClone(legacy);
  edited.draft.products[0].description.en = "A custom product description awaiting translation.";
  edited.draft.products[0].card.th.imageAlt = "ภาพสินค้าที่แก้ไข";
  edited.draft.products[0].image = "/images/honey-front.jpg";
  const savedGallery = [{ id: "custom", src: "/images/honey-product.png", alt: { en: "Jar on display", ar: "العبوة المعروضة", th: "กระปุกสินค้าที่จัดแสดง" } }];
  edited.draft.products[0].gallery = savedGallery;
  edited.draft.products.push({ ...structuredClone(edited.draft.products[0]), id: "another-product", slug: "another-product", image: "/images/honey-product.png" });
  edited.draft.products[0].searchTerms.push("custom search term");
  edited.published.articles[0].content.en.title = "An independently edited title";
  edited.draft.copy["site.en.announcement"] = "An edited announcement";
  const custom = validateCmsState(edited);
  assert.equal(custom.draft.products[0].description.en, edited.draft.products[0].description.en);
  assert.equal(custom.draft.products[0].card.th.imageAlt, edited.draft.products[0].card.th.imageAlt);
  assert.equal(custom.draft.products[0].image, edited.draft.products[0].image);
  assert.deepEqual(custom.draft.products[0].gallery, savedGallery);
  assert.equal(custom.draft.products[1].image, "/images/honey-product.png");
  assert.deepEqual(custom.draft.products[0].searchTerms, edited.draft.products[0].searchTerms);
  assert.equal(custom.draft.products[0].description.ar, "");
  assert.equal(custom.published.articles[0].content.ar.title, "");
  assert.equal(productLocaleReady(custom.draft.products[0], "ar"), false);
  assert.equal(articleLocaleReady(custom.published.articles[0], "ar"), false);
  assert.equal(productLocaleReady(custom.draft.products[0], "en"), true);
  assert.equal(articleLocaleReady(custom.published.articles[0], "th"), true);
  assert.deepEqual(untranslatedCopyKeys(custom.draft, defaultCopy), ["site.ar.announcement"]);
  assert.equal(Object.hasOwn(custom.draft.copy, "site.ar.announcement"), false, "Normalization must not introduce blank Arabic website controls");
  const { applyCopy } = load("src/lib/cms/apply-copy.ts");
  const { siteCopy } = load("src/content/site.ts");
  assert.equal(applyCopy(siteCopy.ar, "site.ar", custom.draft.copy).announcement, siteCopy.ar.announcement, "Missing custom Arabic retains the translated base interface");
  assert.throws(() => assertPublicationReady(custom.draft), (error) => error.code === "TRANSLATION_REQUIRED");
  assert.throws(() => assertPublicationReady(custom.published), (error) => error.code === "TRANSLATION_REQUIRED");
  assert.deepEqual(validateCmsState(custom), custom, "Repeated normalization is idempotent");
  const translated = structuredClone(current.draft); translated.products[0].description.ar = "وصف عربي محفوظ بعناية";
  assert.equal(validateCmsContent(translated).products[0].description.ar, translated.products[0].description.ar);
  console.log("PASS: custom content stays editable, missing Arabic is explicit and publication is blocked; existing Arabic survives");

  const deletedAt = new Date().toISOString();
  legacy.trash.push({ id: randomUUID(), kind: "article", position: 0, deletedAt, expiresAt: new Date(Date.parse(deletedAt) + CMS_TRASH_TTL_MS).toISOString(), item: structuredClone(legacy.draft.articles[0]) });
  const stateBytes = JSON.stringify(legacy);
  fs.writeFileSync(path.join(directory, "state.json"), stateBytes);
  const read = await server.getCmsState();
  assert.ok(read.trash[0].item.content.ar.title);
  assert.equal(fs.readFileSync(path.join(directory, "state.json"), "utf8"), stateBytes);
  const history = { revision: 0, at: deletedAt, action: "Initial source content", draft: original.draft, published: original.published };
  history.id = `0-${createHash("sha256").update(JSON.stringify({ draft: history.draft, published: history.published })).digest("hex").slice(0, 16)}`;
  const backup = { format: "vetra-cms-backup", version: 1, createdAt: deletedAt, state: legacy, uploads: { version: 1, submissions: [], expiredFiles: [] }, history: [history] };
  const verified = server.validateCmsBackupMetadata(backup);
  assert.ok(verified.state.draft.articles[0].content.ar.title);
  assert.deepEqual(verified.history[0], history, "Legacy history retains its original hash-bound bytes in backups");
  assert.deepEqual(server.validateCmsBackupMetadata(JSON.parse(JSON.stringify(verified))), verified);
  const tampered = structuredClone(backup); tampered.history[0].draft.products[0].price += 1;
  assert.throws(() => server.validateCmsBackupMetadata(tampered), (error) => error.code === "HISTORY_INVALID");
  console.log("PASS: state and Trash upgrade without writing storage; bilingual backup history remains valid and tampering still fails");
} finally {
  for (const [key, value] of Object.entries(savedEnv)) { if (value === undefined) delete process.env[key]; else process.env[key] = value; }
  const resolved = path.resolve(directory);
  assert.ok(resolved.startsWith(`${path.resolve(output)}${path.sep}cms-localization-`));
  fs.rmSync(resolved, { recursive: true, force: true });
}
