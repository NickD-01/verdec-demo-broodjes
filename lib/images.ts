const u = (id: string) =>
  `https://images.unsplash.com/${id}?w=800&q=80&auto=format&fit=crop`;

export const PLACEHOLDER_IMAGE = "/images/placeholder-food.svg";

export const FOOD_IMAGES = {
  // Koude broodjes
  americain:      u("photo-1619096252214-ef06c45683e3"),
  hespkaas:       u("photo-1553909489-cd47e0907980"),
  zalm:           u("photo-1519708227418-c8fd9a32b7a2"),
  clubsandwich:   u("photo-1528735602780-2552fd46c7af"),

  // Warme broodjes
  croque:         u("photo-1528736235302-52922df5c122"),
  veggiewrap:     u("photo-1565557623262-b51c2513a641"),
  pitaGyros:      u("photo-1527515637462-cff94aca08fb"),

  // Salades
  gemengdSalade:  u("photo-1512621776951-a57141f2eefd"),
  grieksSalade:   u("photo-1540189549336-e6e99ef71240"),

  // Sauzen
  sauceMayo:      "/images/sauces/mayo.svg",
  sauceTomato:    "/images/sauces/tomato.svg",
  sauceCurry:     "/images/sauces/curry.svg",
  sauceSpicy:     "/images/sauces/spicy.svg",
  sauceGarlic:    "/images/sauces/garlic.svg",
  sauceMustard:   "/images/sauces/mustard.svg",
  saucePickle:    "/images/sauces/pickle.svg",
  sauceCocktail:  "/images/sauces/cocktail.svg",

  // Dranken
  cola:           u("photo-1554866585-cd94860890b7"),
  fanta:          u("photo-1625772299848-391b6a87d7b3"),
  water:          u("photo-1616118132534-381148898bb4"),
  koffie:         u("photo-1509042239860-f550ce710b93"),

  // Hero
  hero: u("photo-1553909489-cd47e0907980"),
} as const;
