import fs from "fs/promises";
import path from "path";

/**
 * Fastlane iOS metadata formatında dosya oluşturur
 * Yapı: fastlane/metadata/{lang}/release_notes.txt
 */
export async function generateiOSFiles(translations, outputDir) {
  const metadataDir = path.join(outputDir, "fastlane", "metadata");
  const created = [];

  for (const item of translations) {
    if (!item.translated) continue;

    const langDir = path.join(metadataDir, item.ios);
    await fs.mkdir(langDir, { recursive: true });

    const filePath = path.join(langDir, "release_notes.txt");
    await fs.writeFile(filePath, item.translated, "utf-8");
    created.push({ lang: item.name, path: filePath });
  }

  return created;
}

/**
 * Fastlane Deliverfile template oluşturur
 */
export async function generateDeliverfile(outputDir) {
  const content = `# Fastlane Deliverfile
# Bu dosya fastlane deliver komutu için konfigürasyon sağlar

# Metadata klasörü
metadata_path "./fastlane/metadata"

# Binary upload'ı atla (sadece metadata güncelle)
skip_binary_upload true

# Screenshot upload'ı atla
skip_screenshots true

# Otomatik submit etme, sadece metadata güncelle
submit_for_review false

# Fiyat değişikliklerini atla
skip_app_version_update false
`;

  const filePath = path.join(outputDir, "fastlane", "Deliverfile");
  await fs.mkdir(path.join(outputDir, "fastlane"), { recursive: true });
  await fs.writeFile(filePath, content, "utf-8");
  return filePath;
}

export default { generateiOSFiles, generateDeliverfile };
