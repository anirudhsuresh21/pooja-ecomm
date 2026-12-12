import React from 'react';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getFlowerBySlugApi, getPublicFlowers } from '@/lib/api';
import { FlowerDetailClient } from './FlowerDetailClient';

export const dynamic = 'force-dynamic';

interface FlowerPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: FlowerPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await getFlowerBySlugApi(slug);
    const flower = res?.data;
    if (!flower) return { title: 'Flower Not Found | Pooja Bhandar' };
    return {
      title: `${flower.name} (${flower.nameHi}) | Fresh Pooja Flowers | Pooja Bhandar`,
      description: flower.shortDescription,
      openGraph: {
        title: `${flower.name} | Pooja Bhandar`,
        description: flower.shortDescription,
        images: [flower.images?.[0]?.url || '/assets/fresh-flowers-market.jpg'],
      },
    };
  } catch {
    return { title: 'Fresh Pooja Flowers | Pooja Bhandar' };
  }
}

export default async function FlowerDetailPage({ params }: FlowerPageProps) {
  const { slug } = await params;
  const [flowerRes, allRes] = await Promise.all([
    getFlowerBySlugApi(slug).catch(() => null),
    getPublicFlowers().catch(() => ({ data: [] })),
  ]);

  const flower = flowerRes?.data;
  if (!flower) {
    notFound();
  }

  const related = (allRes?.data || [])
    .filter((f: any) => f.slug !== flower.slug && f.categoryId === flower.categoryId)
    .slice(0, 4);

  return <FlowerDetailClient flower={flower} relatedFlowers={related} />;
}
