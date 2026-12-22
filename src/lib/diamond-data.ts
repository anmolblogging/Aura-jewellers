/*
 * Ambar House Diamonds & Gemstones: the catalogue, from the "Ambar Daimond
 * Photos" shoot. Each piece keeps its photo code (1H2A…) so the descriptive
 * names here can be replaced with the house's own names or style numbers.
 * `colour` marks pieces set with coloured stones alongside the diamonds.
 */

export type DiamondCategory = "rings" | "earrings" | "necklaces";

export type DiamondPiece = {
  code: string;
  name: string;
  category: DiamondCategory;
  colour?: boolean;
};

export const DIAMOND_CATEGORIES: { id: DiamondCategory; label: string }[] = [
  { id: "rings", label: "Rings" },
  { id: "earrings", label: "Earrings" },
  { id: "necklaces", label: "Necklaces" },
];

const E = (code: string, name: string, colour?: boolean): DiamondPiece => ({ code, name, category: "earrings", colour });
const R = (code: string, name: string, colour?: boolean): DiamondPiece => ({ code, name, category: "rings", colour });
const N = (code: string, name: string, colour?: boolean): DiamondPiece => ({ code, name, category: "necklaces", colour });

export const DIAMOND_PIECES: DiamondPiece[] = [
  // Earrings
  E("1H2A0264", "Floral Cluster Studs"),
  E("1H2A0270", "Openwork Bloom Studs"),
  E("1H2A0275", "Geometric Drop Earrings"),
  E("1H2A0279", "Petal Cluster Studs"),
  E("1H2A0280", "Fan Studs"),
  E("1H2A0284", "Butterfly Studs"),
  E("1H2A0287", "Triangle Studs"),
  E("1H2A0294", "Leaf Vine Studs"),
  E("1H2A0296", "Twin Flower Studs"),
  E("1H2A0301", "Square Huggies"),
  E("1H2A0303", "Flower Drop Earrings"),
  E("1H2A0363", "Rose Petal Studs", true),
  E("1H2A0370", "Emerald-Cut Halo Studs", true),
  E("1H2A0374", "Square Cluster Studs"),
  E("1H2A0386", "Clover Studs", true),
  E("1H2A0401", "Spray Cluster Earrings"),
  E("1H2A0410", "Round Halo Studs"),
  E("1H2A0424", "Pear Drop Studs", true),
  E("1H2A0429", "Swirl Studs", true),
  E("1H2A0438", "Heart Studs", true),
  E("1H2A0466", "Pavé Huggie Hoops"),
  E("1H2A0471", "Sunray Studs", true),
  E("1H2A0477", "Rectangle Drop Earrings"),
  E("1H2A0719", "Leaf Climber Earrings"),
  E("1H2A0726", "Triangle Drop Earrings"),
  E("1H2A0730", "Scroll Drop Earrings"),

  // Necklaces and pendant sets
  N("1H2A0308", "Ribbon Pendant Set"),
  N("1H2A0310", "Heart Station Necklace"),
  N("1H2A0316", "Swan Pendant Set"),

  // Rings
  R("1H2A0324", "Halo Cocktail Ring", true),
  R("1H2A0342", "Marquise Leaf Ring"),
  R("1H2A0343", "Bow Cocktail Ring", true),
  R("1H2A0347", "Starburst Bar Ring", true),
  R("1H2A0354", "Sunburst Cocktail Ring", true),
  R("1H2A0461", "Blossom Cocktail Ring", true),
  R("1H2A0472", "Cage Ring"),
  R("1H2A0475", "Bouquet Ring", true),
  R("1H2A0492", "Open Petal Ring"),
  R("1H2A0501", "Crossover Pavé Ring"),
  R("1H2A0503", "Braided Band"),
  R("1H2A0507", "Twisted Band"),
  R("1H2A0510", "Leaf Crest Ring"),
  R("1H2A0516", "Petite Leaf Ring"),
  R("1H2A0520", "Wrap Ring"),
  R("1H2A0528", "Vine Ring", true),
  R("1H2A0530", "Fern Ring", true),
  R("1H2A0533", "Marquise Pavé Ring"),
  R("1H2A0551", "Arrow Ring"),
  R("1H2A0554", "Flower Swirl Ring"),
  R("1H2A0559", "Pear Halo Ring", true),
  R("1H2A0574", "Twin Pear Ring"),
  R("1H2A0585", "Open Cuff Ring", true),
  R("1H2A0587", "Leaf Accent Ring", true),
  R("1H2A0594", "Cluster Bloom Ring"),
  R("1H2A0600", "Star Wave Ring"),
  R("1H2A0609", "Pear Cluster Ring"),
  R("1H2A0616", "Baguette Bar Ring"),
  R("1H2A0618", "Pavé Chevron Ring"),
  R("1H2A0625", "Geometric Open Ring"),
  R("1H2A0637", "Bypass Ring"),
  R("1H2A0644", "Feather Ring"),
  R("1H2A0652", "Butterfly Ring"),
  R("1H2A0657", "Bubble Band"),
  R("1H2A0668", "Spiral Ring"),
  R("1H2A0669", "Twin Heart Ring", true),
  R("1H2A0678", "Petal Twist Ring", true),
  R("1H2A0681", "Knot Ring"),
  R("1H2A0687", "Bow Ring"),
  R("1H2A0689", "Chevron Halo Ring"),
  R("1H2A0696", "Double-Row Band"),
  R("1H2A0699", "Pavé Band"),
  R("1H2A0706", "Leaf Bypass Ring", true),
  R("1H2A0707", "Single Leaf Ring", true),
  R("1H2A0715", "Star Bypass Ring"),
  R("1H2A0782", "Oval Cluster Ring"),
  R("1H2A0784", "Oval Pavé Ring"),
  R("1H2A0790", "Starburst Ring"),
  R("1H2A0793", "Heart Knot Ring"),
  R("1H2A0799", "Oval Halo Ring", true),
  R("1H2A0801", "Three-Row Oval Ring", true),
  R("1H2A0805", "Swirl Bypass Ring"),
  R("1H2A0808", "Triple-Row Pavé Band"),
  R("1H2A0813", "Station Band"),
  R("1H2A0823", "Pear Bypass Ring", true),
  R("1H2A0829", "Rose Cluster Ring", true),
  R("1H2A0832", "Cushion Cocktail Ring", true),
  R("1H2A0838", "Forget-me-not Ring", true),
  R("1H2A0843", "Twin Flower Bypass Ring", true),
  R("1H2A0846", "Garden Cluster Ring", true),
  R("1H2A0852", "Garden Cocktail Ring", true),
  R("1H2A0853", "Blossom Spray Ring", true),
  R("1H2A0859", "Wild Garden Ring", true),
  R("1H2A0867", "Cascade Ring", true),
];

export const pieceImage = (p: DiamondPiece) => `/diamonds/catalogue/${p.code}.jpg`;

/** WhatsApp text naming the piece and its photo code, so the house knows which one */
export const pieceSubject = (p: DiamondPiece) => `${p.name} (${p.code})`;
