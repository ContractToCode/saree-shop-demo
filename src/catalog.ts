export const edits = [
  "The Silk Edit",
  "Bridal Heirlooms",
  "Banarasi Collection",
  "Handwoven Stories",
  "Festive Elegance",
];
export const themes = [
  "Mulberry & Organza",
  "Ceremonial Couture",
  "Varanasi",
  "Artisanal Looms",
  "Seasonal Zari",
];
export const money = (v: number) => "₹" + v.toLocaleString("en-IN");
function saree(
  id: string,
  name: string,
  price: number,
  color: string,
  fabric: string,
  image: string,
  groups: number[],
  description: string,
  original = 0,
) {
  return {
    id,
    name,
    price,
    color,
    fabric,
    image,
    groups,
    description,
    original,
    stock: 3,
    photos: id === "royal" ? [image, "p2", "h12"] : [image, image],
  };
}
export const products = [
  saree(
    "royal",
    "Royal Banarasi Silk Saree",
    12999,
    "Deep Burgundy",
    "Katan Banarasi Silk",
    "h7",
    [2, 0, 1],
    "Woven in deep heirloom burgundy on pure mulberry Katan silk, this Banarasi saree features delicate kadhua floral butis and a richly figured antique gold pallu.",
  ),
  saree(
    "midnight",
    "Midnight Zari Silk Saree",
    18499,
    "Black",
    "Organza Silk",
    "h8",
    [0, 3],
    "Fine golden vines trace the edge of translucent black organza. A light, fluid drape for evening occasions.",
    21000,
  ),
  saree(
    "heritage",
    "Heritage Kanjivaram Saree",
    24999,
    "Deep Burgundy",
    "Kanjivaram Silk",
    "h9",
    [3, 1, 4],
    "A broad temple border frames a lustrous mulberry silk body. The contrasting pallu folds into sculptural pleats.",
  ),
  saree(
    "emerald",
    "Emerald Bridal Silk Saree",
    32999,
    "Emerald",
    "Kanjivaram Silk",
    "h10",
    [1, 4],
    "A ceremonial drape in jewel green, patterned with gold medallions and finished with a wide woven border.",
  ),
  saree(
    "ivory",
    "Ivory Atelier Silk Saree",
    15999,
    "Ivory",
    "Mulberry Silk",
    "h2",
    [0, 3],
    "Fine ivory silk catches the light in soft folds, edged with a narrow gold selvedge.",
  ),
  saree(
    "panna",
    "Panna Zari Festive Saree",
    21999,
    "Emerald",
    "Katan Banarasi Silk",
    "h6",
    [4, 2],
    "Scattered gold motifs give this deep green silk its quiet shimmer. The ornate zari border takes centre stage.",
  ),
];
export type Product = (typeof products)[number];
export const findProduct = (id: string) => products.find((p) => p.id === id);
export const collection = (i: number) => "/collection?edit=" + i;
export const search = (query: string) =>
  products.filter((p) =>
    query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .every((word) =>
        [p.name, p.color, p.fabric, ...p.groups.map((i) => edits[i])]
          .join(" ")
          .toLowerCase()
          .includes(word),
      ),
  );
