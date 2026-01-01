#!/usr/bin/env node

import { Command } from "commander";
import inquirer from "inquirer";
import ora from "ora";
import chalk from "chalk";
import dotenv from "dotenv";
import path from "path";
import fs from "fs/promises";
import { fileURLToPath } from "url";

import languages, { getIOSLanguages, getAndroidLanguages } from "./languages.js";
import { initOpenAI, translateToAllLanguages } from "./translate.js";
import { generateiOSFiles, generateDeliverfile } from "./generators/ios.js";
import { generateAndroidFastlaneFiles, generatePlayStoreFormat, generateAndroidMarkdown } from "./generators/android.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load .env file
dotenv.config();

const program = new Command();

program
  .name("release-notes")
  .description("Translate app release notes to multiple languages for App Store and Play Store")
  .version("1.0.0");

program
  .argument("[text]", "Release notes text to translate")
  .option("-o, --output <dir>", "Output directory", "./output")
  .option("-k, --api-key <key>", "OpenAI API key (or set OPENAI_API_KEY env)")
  .option("-v, --version-code <code>", "Android version code for changelog filename", "default")
  .option("-l, --langs <codes>", "Comma-separated language codes to translate (default: all)")
  .option("--ios-only", "Generate only iOS/Fastlane files")
  .option("--android-only", "Generate only Android files")
  .option("-i, --interactive", "Interactive mode - prompt for text input")
  .action(async (text, options) => {
    console.log(chalk.blue("\n🚀 Release Notes Translator\n"));

    // API Key check
    const apiKey = options.apiKey || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.log(chalk.red("❌ OpenAI API key required!"));
      console.log(chalk.gray("   Set OPENAI_API_KEY environment variable or use --api-key flag"));
      console.log(chalk.gray("   Example: export OPENAI_API_KEY=sk-..."));
      process.exit(1);
    }

    initOpenAI(apiKey);

    // Text input
    let releaseNotes = text;
    if (!releaseNotes || options.interactive) {
      const answers = await inquirer.prompt([
        {
          type: "editor",
          name: "text",
          message: "Enter your release notes (opens editor):",
          default: text || "Bug fixes and performance improvements.",
        },
      ]);
      releaseNotes = answers.text;
    }

    if (!releaseNotes || releaseNotes.trim() === "") {
      console.log(chalk.red("❌ Release notes text is required"));
      process.exit(1);
    }

    console.log(chalk.gray("📝 Release notes:"));
    console.log(chalk.white(`   "${releaseNotes.substring(0, 100)}${releaseNotes.length > 100 ? "..." : ""}"\n`));

    // Select languages based on platform
    let selectedLanguages;
    if (options.iosOnly) {
      selectedLanguages = getIOSLanguages();
    } else if (options.androidOnly) {
      selectedLanguages = getAndroidLanguages();
    } else {
      // All languages for both platforms (unique)
      selectedLanguages = languages;
    }

    // Filter if manual language selection is provided
    if (options.langs) {
      const codes = options.langs.split(",").map((c) => c.trim());
      selectedLanguages = selectedLanguages.filter(
        (l) => codes.includes(l.code) || codes.includes(l.ios) || codes.includes(l.android)
      );
      if (selectedLanguages.length === 0) {
        console.log(chalk.red("❌ No valid languages found for given codes"));
        process.exit(1);
      }
    }

    console.log(chalk.blue(`🌍 Translating to ${selectedLanguages.length} languages...\n`));

    // Translation progress
    const spinner = ora("Starting translations...").start();
    let completed = 0;

    const translations = await translateToAllLanguages(releaseNotes, selectedLanguages, (lang, success, error) => {
      completed++;
      if (success) {
        spinner.text = `Translated ${completed}/${selectedLanguages.length}: ${lang}`;
      } else {
        spinner.text = `Failed ${lang}: ${error}`;
      }
    });

    spinner.succeed(`Completed ${translations.filter((t) => t.translated).length}/${selectedLanguages.length} translations`);

    // Error check
    const failed = translations.filter((t) => t.error);
    if (failed.length > 0) {
      console.log(chalk.yellow(`\n⚠️  ${failed.length} translation(s) failed:`));
      failed.forEach((f) => console.log(chalk.gray(`   - ${f.name}: ${f.error}`)));
    }

    // File generation
    const outputDir = path.resolve(options.output);
    console.log(chalk.blue(`\n📁 Generating files in: ${outputDir}\n`));

    const generateSpinner = ora("Generating files...").start();

    try {
      if (!options.androidOnly) {
        // iOS files - only iOS supported languages
        const iosTranslations = translations.filter(t => t.ios !== null);
        await generateiOSFiles(iosTranslations, outputDir);
        await generateDeliverfile(outputDir);
      }

      if (!options.iosOnly) {
        // Android files - all languages
        await generateAndroidFastlaneFiles(translations, outputDir, options.versionCode);
        await generatePlayStoreFormat(translations, outputDir);
        await generateAndroidMarkdown(translations, outputDir);
      }

      generateSpinner.succeed("Files generated successfully!");

      // Summary
      console.log(chalk.green("\n✅ Done!\n"));
      console.log(chalk.blue("Generated files:"));

      if (!options.androidOnly) {
        const iosCount = translations.filter(t => t.ios !== null && t.translated).length;
        console.log(chalk.yellow(`\n  iOS (${iosCount} languages):`));
        console.log(chalk.gray(`    ${outputDir}/fastlane/metadata/{lang}/release_notes.txt`));
        console.log(chalk.gray(`    ${outputDir}/fastlane/Deliverfile`));
      }

      if (!options.iosOnly) {
        const androidCount = translations.filter(t => t.translated).length;
        console.log(chalk.yellow(`\n  Android (${androidCount} languages):`));
        console.log(chalk.gray(`    ${outputDir}/android/play-store-changelog.txt (copy-paste to Play Console)`));
        console.log(chalk.gray(`    ${outputDir}/android/changelogs.md`));
        console.log(chalk.gray(`    ${outputDir}/fastlane/metadata/android/{lang}/changelogs/`));
      }

      console.log(chalk.blue("\n📖 Next steps:"));
      if (!options.androidOnly) {
        console.log(chalk.gray("   iOS: cd output/fastlane && fastlane deliver --skip_binary_upload --skip_screenshots --force"));
      }
      if (!options.iosOnly) {
        console.log(chalk.gray("   Android: Copy content from android/play-store-changelog.txt to Play Console"));
      }
      console.log("");
    } catch (error) {
      generateSpinner.fail("Failed to generate files");
      console.error(chalk.red(error.message));
      process.exit(1);
    }
  });

// Language list command
program
  .command("langs")
  .description("List all supported languages")
  .option("--ios", "Show only iOS supported languages")
  .option("--android", "Show only Android supported languages")
  .action((options) => {
    let displayLangs = languages;
    let title = "All Supported Languages";

    if (options.ios) {
      displayLangs = getIOSLanguages();
      title = "iOS Supported Languages";
    } else if (options.android) {
      displayLangs = getAndroidLanguages();
      title = "Android Supported Languages";
    }

    console.log(chalk.blue(`\n🌍 ${title} (${displayLangs.length}):\n`));
    console.log(chalk.gray("Code\t\tiOS\t\tAndroid\t\tName"));
    console.log(chalk.gray("─".repeat(70)));
    displayLangs.forEach((l) => {
      const iosCode = l.ios || "-";
      console.log(`${l.code}\t\t${iosCode}\t\t${l.android}\t\t${l.name}`);
    });
    console.log(chalk.gray("\nUse --langs flag to select specific languages"));
    console.log(chalk.gray("Example: release-notes \"text\" --langs en,tr,de\n"));
  });

program.parse();
