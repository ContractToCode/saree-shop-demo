import sharp from "sharp";
import fs from "node:fs";
let root = "design-reference/stitch_ordhani_luxury_saree_maison/ordhani_",
  items = [],
  list = [];
for (let name of [
  "homepage",
  "mobile_homepage",
  "collection",
  "product_detail",
  "shopping_bag",
  "checkout",
]) {
  let path = root + name + "/",
    k = name == "checkout" ? "x" : name[0],
    screen = sharp(path + "screen.png"),
    { width, height } = await screen.metadata();
  list.push("\n### " + name + " " + width + " × " + height + "\n");
  await screen
    .resize(k == "m" ? 155 : 320)
    .png()
    .toFile("qa/" + k + ".png");
  for (let i = 1; i <= fs.readdirSync(path + "images").length; i++) {
    let id = k + i,
      a = sharp(path + "images/image_" + i + ".png"),
      { width, height, format } = await a.metadata();
    list.push("- " + id + " " + width + " × " + height + " " + format);
    let n = items.length;
    items.push({
      input: await a
        .clone()
        .resize(145, 155, { fit: "contain" })
        .png()
        .toBuffer(),
      left: (n % 5) * 145,
      top: Math.floor(n / 5) * 155,
    });
    if (k == "h" || id == "p2")
      for (let w of [480, 1600])
        await a
          .clone()
          .resize({ width: w, withoutEnlargement: true })
          .webp({ quality: 87 })
          .toFile("public/" + id + (w == 480 ? "-sm" : "") + ".webp");
  }
}
fs.writeFileSync("qa/inventory.md", list.join("\n"));
await sharp({
  create: { width: 725, height: 930, channels: 3, background: "white" },
})
  .composite(items)
  .png()
  .toFile("qa/assets.png");
