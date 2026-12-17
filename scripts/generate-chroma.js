const { execFileSync } = require("node:child_process");
const { mkdir, writeFile } = require("node:fs/promises");
const { join } = require("node:path");

const root = join(__dirname, "..");

function generate(style, wrapper) {
  const raw = execFileSync("hugo", ["gen", "chromastyles", `--style=${style}`], {
    cwd: root,
    encoding: "utf-8",
  });

  let css = raw
    // Use white instead of GitHub's off-white (light code blocks).
    .replace(/background-color:#f7f7f7/g, "background-color:#fff")
    // Lighten line highlights to match theme better.
    .replace(/background-color:#dedede/g, "background-color:#e5e5e5")
    // Use gray instead of GitHub's blue gray (dark code blocks).
    .replace(/background-color:#6e7681/g, "background-color:#333")
    // Use Tailwind/page text-size-adjust rather than GitHub's.
    .replace(/;-webkit-text-size-adjust:none/g, "");

  css = css
    .split("\n")
    .filter((line) => line.trim())
    .map((line) => `  ${line}`)
    .join("\n");

  return `${wrapper} {\n${css}\n}`;
}

async function main() {
  const dest = join(root, "assets/lib/chroma/chroma.css");
  await mkdir(join(root, "assets/lib/chroma"), { recursive: true });

  const light = generate("github", "html:not(.dark)");
  const dark = generate("github-dark", "html.dark");

  await writeFile(dest, `${light}\n\n${dark}\n`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
