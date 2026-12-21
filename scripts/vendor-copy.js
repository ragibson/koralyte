const { cp, mkdir, readFile } = require("node:fs/promises");
const { join, dirname } = require("node:path");

const root = join(__dirname, "..");

async function main() {
  const { vendor } = JSON.parse(await readFile(join(root, "package.json"), "utf-8"));

  for (const { from, to, excludeExtensions } of vendor) {
    const dest = join(root, to);
    await mkdir(dirname(dest), { recursive: true });
    // dereference is needed here since pnpm uses symlinks for dependencies
    await cp(join(root, from), dest, {
      recursive: true,
      dereference: true,
      filter: (src) => !excludeExtensions?.some((ext) => src.endsWith(ext)),
    });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
