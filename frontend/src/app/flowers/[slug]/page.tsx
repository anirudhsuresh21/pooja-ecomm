import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { flowerProducts, getFlowerBySlug, getRelatedFlowers } from '@/lib/flowersData';
import { FlowerDetailClient } from './FlowerDetailClient';

interface FlowerPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return flowerProducts.map((flower) => ({
    slug: flower.slug,
  }));
}

export async function generateMetadata({ params }: FlowerPageProps): Promise<Metadata> {
  const { slug } = await params;
  const flower = getFlowerBySlug(slug);

  if (!flower) {
    return {
      title: 'Flower Not Found | Pooja Bhandar',
    };
  }

  return {
    title: `${flower.name} (${flower.nameHi}) | Fresh Pooja Flowers | Pooja Bhandar`,
    description: flower.shortDescription,
    openGraph: {
      title: `${flower.name} | Pooja Bhandar`,
      description: flower.shortDescription,
      images: [flower.images[0]?.url || '/assets/fresh-flowers-market.jpg'],
    },
  };
}

export default async function FlowerDetailPage({ params }: FlowerPageProps) {
  const { slug } = await params;
  const flower = getFlowerBySlug(slug);

  if (!flower) {
    notFound();
  }

  const related = getRelatedFlowers(flower, 4);

  return <FlowerDetailClient flower={flower} relatedFlowers={related} />;
}
