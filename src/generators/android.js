import fs from "fs/promises";
import path from "path";

/**
 * Android Play Store için changelog dosyaları oluşturur
 */

/**
 * Fastlane Supply formatında dosya oluşturur
 * Yapı: fastlane/metadata/android/{lang}/changelogs/{versionCode}.txt
 */
export async function generateAndroidFastlaneFiles(translations, outputDir, versionCode = "default") {
  const metadataDir = path.join(outputDir, "fastlane", "metadata", "android");
  const created = [];

  for (const item of translations) {
    if (!item.translated) continue;

    const langDir = path.join(metadataDir, item.android, "changelogs");
    await fs.mkdir(langDir, { recursive: true });

    const filePath = path.join(langDir, `${versionCode}.txt`);
    await fs.writeFile(filePath, item.translated, "utf-8");
    created.push({ lang: item.name, path: filePath });
  }

  return created;
}

/**
 * Google Play Console'a direkt copy-paste için format
 * Kullanıcının gösterdiği format:
 * <en-US>
 * Release notes here
 * </en-US>
 */
export async function generatePlayStoreFormat(translations, outputDir) {
  const lines = [];

  for (const item of translations) {
    if (!item.translated) continue;

    lines.push(`<${item.android}>`);
    lines.push(item.translated);
    lines.push(`</${item.android}>`);
  }

  const androidDir = path.join(outputDir, "android");
  await fs.mkdir(androidDir, { recursive: true });

  const filePath = path.join(androidDir, "play-store-changelog.txt");
  await fs.writeFile(filePath, lines.join("\n"), "utf-8");
  return filePath;
}

/**
 * Kolay copy-paste için markdown formatında tüm çevirileri listeler
 */
export async function generateAndroidMarkdown(translations, outputDir) {
  const lines = ["# Android Release Notes - All Languages", "", "Copy-paste each section to Play Console", ""];

  for (const item of translations) {
    if (!item.translated) continue;

    lines.push(`## ${item.name} (${item.android})`);
    lines.push("```");
    lines.push(item.translated);
    lines.push("```");
    lines.push("");
  }

  const androidDir = path.join(outputDir, "android");
  await fs.mkdir(androidDir, { recursive: true });

  const filePath = path.join(androidDir, "changelogs.md");
  await fs.writeFile(filePath, lines.join("\n"), "utf-8");
  return filePath;
}

// Legacy XML format (deprecated, use generatePlayStoreFormat instead)
export async function generateAndroidXML(translations, outputDir) {
  return generatePlayStoreFormat(translations, outputDir);
}

export default { generateAndroidFastlaneFiles, generatePlayStoreFormat, generateAndroidMarkdown, generateAndroidXML };
