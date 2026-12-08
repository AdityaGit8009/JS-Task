import { copyFile, lstat, mkdir, realpath, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = await realpath(fileURLToPath(new URL(".", import.meta.url)));
const output = join(root, "dist");

// Keep the published file list explicit. Add new public assets here.
const publicFiles = [
  "Task7.html",
  "assets/site.css",
  "banner-2025-2.webp",
  "banner-2025-akshay-bg.webp",
  "banner-2025-sid-bg.webp",
  "banner-2025.webp",
  "bbuzz-honey-bg.webp",
  "index.html",
  "task1.html",
  "task10.html",
  "task11.html",
  "task12.html",
  "task13.html",
  "task14.html",
  "task15.html",
  "task16.html",
  "task17.html",
  "task18.html",
  "task19.html",
  "task2.html",
  "task20.html",
  "task3.html",
  "task4.html",
  "task5.html",
  "task6.html",
  "task8.html",
  "task9.html",
  "topHighlights-cm-yogi.webp",
  "topHighlights-cucet-toppers.webp",
  "topHighlights-indiaNavy.webp",
  "topHighlights-maka-trophy.webp"
];

const existingOutput = await lstat(output).catch((error) => {
  if (error.code === "ENOENT") return null;
  throw error;
});
if (existingOutput && (!existingOutput.isDirectory() || (await realpath(output)) !== output)) {
  throw new Error("Expected dist to be a regular build directory");
}
await rm(output, { recursive: true, force: true });
for (const file of publicFiles) {
  const source = join(root, file);
  if ((await realpath(source)) !== source || !(await lstat(source)).isFile()) {
    throw new Error(`Expected a regular file in the repository: ${file}`);
  }
  const target = join(output, file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
}
