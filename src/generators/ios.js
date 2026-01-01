import fs from "fs/promises";
import path from "path";

/**
 * Creates files in Fastlane iOS metadata format
 * Structure: fastlane/metadata/{lang}/release_notes.txt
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
 * Creates Fastlane Deliverfile template
 */
export async function generateDeliverfile(outputDir) {
  const content = `# Fastlane Deliverfile
# This file provides configuration for fastlane deliver command

# Metadata directory
metadata_path "./fastlane/metadata"

# Skip binary upload (only update metadata)
skip_binary_upload true

# Skip screenshot upload
skip_screenshots true

# Don't auto submit, only update metadata
submit_for_review false

# Skip app version update
skip_app_version_update false
`;

  const filePath = path.join(outputDir, "fastlane", "Deliverfile");
  await fs.mkdir(path.join(outputDir, "fastlane"), { recursive: true });
  await fs.writeFile(filePath, content, "utf-8");
  return filePath;
}

export default { generateiOSFiles, generateDeliverfile };
