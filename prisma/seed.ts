import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { FOOD_IMAGES } from "../lib/images";

const prisma = new PrismaClient();

const categories = [
  { name: "Koude broodjes", slug: "koud",    sortOrder: 1 },
  { name: "Warme broodjes", slug: "warm",    sortOrder: 2 },
  { name: "Salades",        slug: "salades", sortOrder: 3 },
  { name: "Dranken",        slug: "drinks",  sortOrder: 4 },
];

const extras = [
  { name: "Extra kaas",  slug: "extra-kaas",  kind: "SAUCE", description: "Extra plak kaas",   extraPrice: 0.5,  imageUrl: FOOD_IMAGES.sauceMayo,    sortOrder: 1 },
  { name: "Extra ham",   slug: "extra-ham",   kind: "SAUCE", description: "Extra plak ham",    extraPrice: 0.75, imageUrl: FOOD_IMAGES.sauceGarlic,  sortOrder: 2 },
  { name: "Boter",       slug: "boter",       kind: "SAUCE", description: "Extra boter",       extraPrice: 0.3,  imageUrl: FOOD_IMAGES.sauceCocktail,sortOrder: 3 },
  { name: "Mayonaise",   slug: "mayo",        kind: "SAUCE", description: "Huismayonaise",     extraPrice: 0.3,  imageUrl: FOOD_IMAGES.sauceMustard, sortOrder: 4 },
  { name: "Mosterd",     slug: "mosterd",     kind: "SAUCE", description: "Scherpe mosterd",   extraPrice: 0.0,  imageUrl: FOOD_IMAGES.saucePickle,  sortOrder: 5 },
];

const products = [
  { name: "Americain",       description: "Vers gehakt met mayo, piccalilly en ui op krokant brood.",    price: 5.5, imageUrl: FOOD_IMAGES.americain,    popular: true,  allowsSauceCustomization: true,  categorySlug: "koud" },
  { name: "Hesp & Kaas",    description: "Verse hesp met Belgische kaas naar keuze.",                    price: 4.5, imageUrl: FOOD_IMAGES.hespkaas,     popular: false, allowsSauceCustomization: true,  categorySlug: "koud" },
  { name: "Zalm",            description: "Gerookte zalm met roomkaas en kappertjes.",                   price: 6.5, imageUrl: FOOD_IMAGES.zalm,          popular: true,  allowsSauceCustomization: false, categorySlug: "koud" },
  { name: "Club Sandwich",   description: "Drie lagen: kip, bacon, ei, sla en tomaat.",                 price: 7.0, imageUrl: FOOD_IMAGES.clubsandwich,  popular: true,  allowsSauceCustomization: false, categorySlug: "koud" },
  { name: "Croque Monsieur", description: "Gegrilde hesp en kaas op toastbrood.",                       price: 5.0, imageUrl: FOOD_IMAGES.croque,        popular: true,  allowsSauceCustomization: false, categorySlug: "warm" },
  { name: "Croque Madame",   description: "Croque monsieur met een gebakken eitje.",                    price: 5.5, imageUrl: FOOD_IMAGES.croque,        popular: false, allowsSauceCustomization: false, categorySlug: "warm" },
  { name: "Veggie Wrap",     description: "Wrap met gegrilde groenten, hummus en feta.",                price: 5.5, imageUrl: FOOD_IMAGES.veggiewrap,    popular: false, allowsSauceCustomization: false, categorySlug: "warm" },
  { name: "Gemengde salade", description: "Verse sla, tomaat, komkommer, wortel en croutons.",          price: 7.5, imageUrl: FOOD_IMAGES.gemengdSalade, popular: false, allowsSauceCustomization: false, categorySlug: "salades" },
  { name: "Griekse salade",  description: "Tomaat, komkommer, rode ui, olijven en feta.",              price: 8.0, imageUrl: FOOD_IMAGES.grieksSalade,  popular: false, allowsSauceCustomization: false, categorySlug: "salades" },
  { name: "Coca-Cola",       description: "Blik 33cl.",                                                 price: 2.5, imageUrl: FOOD_IMAGES.cola,           popular: false, allowsSauceCustomization: false, categorySlug: "drinks" },
  { name: "Fanta",           description: "Blik 33cl.",                                                 price: 2.5, imageUrl: FOOD_IMAGES.fanta,          popular: false, allowsSauceCustomization: false, categorySlug: "drinks" },
  { name: "Plat water",      description: "Flesje 50cl.",                                               price: 1.5, imageUrl: FOOD_IMAGES.water,          popular: false, allowsSauceCustomization: false, categorySlug: "drinks" },
  { name: "Koffie",          description: "Versgemalen espresso of lungo.",                             price: 2.0, imageUrl: FOOD_IMAGES.koffie,         popular: false, allowsSauceCustomization: false, categorySlug: "drinks" },
];

async function seedDemoOrders(productMap: Record<string, { id: string; price: number; name: string }>) {
  const p1 = productMap["Americain"];
  const p2 = productMap["Club Sandwich"];
  const p3 = productMap["Koffie"];
  if (!p1 || !p2 || !p3) return;
  const demoOrders = [
    { daysAgo: 0, status: "PENDING",   name: "Jan Peeters",    phone: "+32 470 11 22 33", paymentMethod: "ONLINE", paymentStatus: "PAID" },
    { daysAgo: 0, status: "PREPARING", name: "Marie Dubois",   phone: "+32 471 44 55 66", paymentMethod: "CASH",   paymentStatus: "UNPAID" },
    { daysAgo: 1, status: "COMPLETED", name: "Tom Janssens",   phone: "+32 472 77 88 99", paymentMethod: "ONLINE", paymentStatus: "PAID" },
    { daysAgo: 2, status: "COMPLETED", name: "Lisa Vermeulen", phone: "+32 473 00 11 22", paymentMethod: "CASH",   paymentStatus: "PAID" },
    { daysAgo: 3, status: "COMPLETED", name: "Pieter De Smet", phone: "+32 474 33 44 55", paymentMethod: "ONLINE", paymentStatus: "PAID" },
    { daysAgo: 4, status: "COMPLETED", name: "Emma Claes",     phone: "+32 475 66 77 88", paymentMethod: "CASH",   paymentStatus: "PAID" },
  ];
  for (let i = 0; i < demoOrders.length; i++) {
    const demo = demoOrders[i];
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - demo.daysAgo);
    createdAt.setHours(10 + (i % 4), 30, 0, 0);
    const total = p1.price + p2.price + p3.price;
    const orderNumber = `BB-DEMO-${String(1000 + i)}`;
    const existing = await prisma.order.findUnique({ where: { orderNumber } });
    if (existing) continue;
    const slotDate = new Date(createdAt);
    slotDate.setMinutes(Math.ceil(slotDate.getMinutes() / 15) * 15, 0, 0);
    await prisma.order.create({
      data: {
        orderNumber, customerName: demo.name, customerPhone: demo.phone,
        pickupTime: slotDate.toLocaleString("nl-BE", { weekday: "short", hour: "2-digit", minute: "2-digit" }),
        pickupSlot: slotDate.toISOString(), status: demo.status, total,
        paymentMethod: demo.paymentMethod, paymentStatus: demo.paymentStatus, createdAt,
        items: { create: [
          { productId: p1.id, quantity: 1, price: p1.price, name: p1.name },
          { productId: p2.id, quantity: 1, price: p2.price, name: p2.name },
          { productId: p3.id, quantity: 1, price: p3.price, name: p3.name },
        ]},
      },
    });
  }
}

async function main() {
  console.log("Seeding Broodjesbar Demo database...");
  const adminEmail = process.env.ADMIN_EMAIL || "owner@verdec.be";
  const adminPassword = process.env.ADMIN_PASSWORD || "VerdecDemo2026!";
  const hashedPassword = await bcrypt.hash(adminPassword, 12);
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { password: hashedPassword },
    create: { email: adminEmail, password: hashedPassword, name: "Zaakvoerder", role: "OWNER" },
  });
  await prisma.settings.upsert({
    where: { id: "default" },
    update:  { restaurantName: "Broodjesbar Demo", phone: "0499 00 00 00", address: "Voorbeeldstraat 1, 1000 Brussel", openingHours: "Ma-vr: 08:00 - 15:00", tagline: "Verse broodjes, snel klaar", minLeadTimeMinutes: 15, slotIntervalMinutes: 15, maxOrdersPerSlot: 10, openTime: "08:00", closeTime: "15:00" },
    create: { id: "default", restaurantName: "Broodjesbar Demo", phone: "0499 00 00 00", address: "Voorbeeldstraat 1, 1000 Brussel", openingHours: "Ma-vr: 08:00 - 15:00", tagline: "Verse broodjes, snel klaar", minLeadTimeMinutes: 15, slotIntervalMinutes: 15, maxOrdersPerSlot: 10, openTime: "08:00", closeTime: "15:00" },
  });
  for (const cat of categories) {
    await prisma.category.upsert({ where: { slug: cat.slug }, update: { name: cat.name, sortOrder: cat.sortOrder }, create: cat });
  }
  for (const item of extras) {
    await prisma.sauce.upsert({ where: { slug: item.slug }, update: item, create: item });
  }
  const categoryMap = await prisma.category.findMany();
  const slugToId = Object.fromEntries(categoryMap.map((c) => [c.slug, c.id]));
  const productMap: Record<string, { id: string; price: number; name: string }> = {};
  for (const product of products) {
    const categoryId = slugToId[product.categorySlug];
    if (!categoryId) continue;
    const data = { name: product.name, description: product.description, price: product.price, imageUrl: product.imageUrl, popular: product.popular, available: true, allowsSauceCustomization: product.allowsSauceCustomization, categoryId };
    const existing = await prisma.product.findFirst({ where: { name: product.name, categoryId } });
    const record = existing ? await prisma.product.update({ where: { id: existing.id }, data }) : await prisma.product.create({ data });
    productMap[product.name] = { id: record.id, price: record.price, name: record.name };
  }
  const allExtras = await prisma.sauce.findMany();
  const allExtraIds = allExtras.map((s) => s.id);
  for (const product of products.filter((p) => p.allowsSauceCustomization)) {
    const p = productMap[product.name];
    if (!p) continue;
    await prisma.productSauce.deleteMany({ where: { productId: p.id } });
    if (allExtraIds.length > 0) {
      await prisma.productSauce.createMany({ data: allExtraIds.map((sauceId) => ({ productId: p.id, sauceId })) });
    }
  }
  await seedDemoOrders(productMap);
  console.log("Seed completed!");
  console.log(`Admin login: ${adminEmail} / ${adminPassword}`);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
