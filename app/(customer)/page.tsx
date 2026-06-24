export const dynamic = 'force-dynamic'

import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Phone, Leaf, Zap, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/product-card";
import { prisma } from "@/lib/prisma";
import { getSettings } from "@/lib/settings";
import { FOOD_IMAGES } from "@/lib/images";

export default async function HomePage() {
  const [settings, popularProducts] = await Promise.all([
    getSettings(),
    prisma.product.findMany({
      where: { popular: true, available: true },
      include: { category: true },
      take: 4,
    }),
  ]);

  const perks = [
    { icon: Zap, title: "Snel klaar", description: "Bestel vooraf en pik je lunch op zonder wachten." },
    { icon: Leaf, title: "Dagvers", description: "Elke ochtend vers belegd met kwaliteitsproducten." },
    { icon: Sun, title: "Voor elk moment", description: "Ontbijt, lunch of een snelle hap tussendoor." },
  ];

  return (
    <>
      {/* Hero — licht & luchtig, tekst links, beeld rechts in ronde vorm */}
      <section className="bg-background">
        <div className="container mx-auto grid items-center gap-10 px-4 py-14 md:grid-cols-2 md:py-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-verdec-yellow">
              <Leaf className="h-4 w-4" />
              {settings.restaurantName}
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">
              {settings.tagline}
            </h1>
            <p className="mt-5 max-w-md text-lg text-muted-foreground">
              Verse broodjes, salades en dranken — online besteld en in een
              handomdraai klaar om af te halen.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/menu">
                <Button size="lg" className="rounded-full px-8 text-base font-semibold">
                  Bestel je lunch
                </Button>
              </Link>
              <Link href="/menu">
                <Button size="lg" variant="outline" className="rounded-full px-8 text-base font-semibold">
                  Bekijk het menu
                </Button>
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl md:aspect-square">
            <Image
              src={FOOD_IMAGES.hero}
              alt="Verse broodjes"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      {/* Perks — vrolijke ronde blobs */}
      <section className="container mx-auto px-4 pb-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {perks.map((perk) => (
            <div key={perk.title} className="flex items-center gap-4 rounded-3xl bg-secondary/60 p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-verdec-yellow text-white">
                <perk.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display font-bold">{perk.title}</h3>
                <p className="text-sm text-muted-foreground">{perk.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {popularProducts.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="mb-8 text-center">
            <h2 className="font-display text-3xl font-extrabold md:text-4xl">Vers vandaag</h2>
            <p className="mt-2 text-muted-foreground">De populairste broodjes van het moment</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-3 xl:grid-cols-4">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/menu">
              <Button variant="outline" size="lg" className="rounded-full font-semibold">
                Volledig menu bekijken
              </Button>
            </Link>
          </div>
        </section>
      )}

      {/* Contact — ronde info-kaarten */}
      <section className="container mx-auto px-4 pb-20">
        <div className="grid gap-4 rounded-[2rem] bg-secondary/50 p-6 sm:grid-cols-3 md:p-10">
          {[
            { icon: MapPin, title: "Adres", value: settings.address },
            { icon: Phone, title: "Telefoon", value: settings.phone },
            { icon: Clock, title: "Openingsuren", value: settings.openingHours },
          ].map((item) => (
            <div key={item.title} className="flex flex-col items-center gap-2 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-verdec-yellow/15">
                <item.icon className="h-6 w-6 text-verdec-yellow" />
              </div>
              <h3 className="font-display font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.value}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
