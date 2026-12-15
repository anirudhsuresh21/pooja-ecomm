'use client';

import React, { useState } from 'react';
import { X, Plus, Megaphone } from 'lucide-react';
import { ImageKitUploadWidget } from '@/components/admin/ImageKitUploadWidget';
import { getPublicBrands } from '@/lib/api';

export function AddProductModal({
  open,
  categories,
  brands = [],
  onClose,
  onCreate,
}: {
  open: boolean;
  categories: Array<{ _id?: string; id?: string; slug?: string; name: string }>;
  brands?: Array<{ _id?: string; id?: string; slug?: string; name: string }>;
  onClose: () => void;
  onCreate: (payload: {
    name: string;
    category: string;
    brand?: string;
    price: number;
    stock: number;
    imageUrl: string;
    description: string;
  }) => Promise<void>;
}) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]?._id || categories[0]?.slug || categories[0]?.id || 'pooja-samagri');
  const [brand, setBrand] = useState('');
  const [brandsList, setBrandsList] = useState<Array<{ _id?: string; id?: string; slug?: string; name: string }>>(brands);
  const [price, setPrice] = useState('499');
  const [stock, setStock] = useState('50');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1609766857041-ed402ea8069a?w=600&q=80');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    if (brands && brands.length > 0) {
      setBrandsList(brands);
      return;
    }
    if (!open) return;
    getPublicBrands()
      .then((res) => {
        if (res?.data && Array.isArray(res.data)) {
          setBrandsList(res.data);
        }
      })
      .catch(() => {});
  }, [open, brands]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setSubmitting(true);
    try {
      await onCreate({
        name: name.trim(),
        category,
        brand: brand || undefined,
        price: Number(price) || 299,
        stock: Number(stock) || 0,
        imageUrl,
        description: description.trim() || name.trim(),
      });
      setName('');
      setBrand('');
      setDescription('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg border border-[#E6CAA0] overflow-hidden">
        <div className="bg-[#F8E5C2] px-6 py-4 border-b border-[#E6CAA0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Plus size={18} className="text-[#B75A22]" />
            <h3 className="font-serif font-bold text-lg text-[#201B19]">Add New Product</h3>
          </div>
          <button type="button" onClick={onClose} className="text-[#7C6F66] hover:text-[#201B19] cursor-pointer">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#5C4E46] mb-1">Product Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Pure Brass Akhand Diya (Medium)"
              className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#934317]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block font-bold text-[#5C4E46] mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2] focus:bg-white focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c._id || c.id || c.slug} value={c._id || c.slug || c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#5C4E46] mb-1">Brand</label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2] focus:bg-white focus:outline-none"
              >
                <option value="">Pooja Bhandar (In-House)</option>
                {brandsList.map((b) => (
                  <option key={b._id || b.id || b.slug} value={b.name}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-[#5C4E46] mb-1">Price (₹)</label>
              <input
                type="number"
                min={1}
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#5C4E46] mb-1">Initial Stock Units</label>
              <input
                type="number"
                min={0}
                required
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block font-bold text-[#5C4E46] mb-1">Short Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Handcrafted temple grade..."
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#5C4E46] mb-1">Product Image</label>
            <ImageKitUploadWidget
              initialUrl={imageUrl}
              onUploadSuccess={(url) => setImageUrl(url)}
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-[#FFF9EF]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E6CAA0] text-[#5C4E46] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#B75A22] hover:bg-[#934317] text-white px-5 py-2 rounded-xl font-bold cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AddCampaignModal({
  open,
  onClose,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  onCreate: (payload: any) => Promise<void>;
}) {
  const [brandsList, setBrandsList] = useState<any[]>([]);
  const [brandId, setBrandId] = useState('');
  const [headline, setHeadline] = useState('');
  const [description, setDescription] = useState('');
  const [offerTag, setOfferTag] = useState('FESTIVAL10');
  const [badge, setBadge] = useState('FESTIVAL SPECIAL');
  const [bannerDesktop, setBannerDesktop] = useState('/assets/fresh-flowers-market.jpg');
  const [submitting, setSubmitting] = useState(false);

  React.useEffect(() => {
    if (!open) return;
    getPublicBrands()
      .then((res) => {
        if (res?.data && res.data.length > 0) {
          setBrandsList(res.data);
          setBrandId((prev) => prev || res.data[0].slug || res.data[0]._id);
        }
      })
      .catch(() => {});
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!headline.trim()) return;
    setSubmitting(true);
    try {
      const brand = brandsList.find((b) => (b.slug || b._id) === brandId) || brandsList[0];
      await onCreate({
        brandId: brand?.slug || brandId || 'pooja-bhandar',
        brandName: brand?.name || 'Pooja Bhandar',
        brandLogoText: brand?.logoText || 'PB',
        accentColor: brand?.logoBg || '#B75A22',
        headline: headline.trim(),
        description: description.trim() || headline.trim(),
        offerTag,
        badge,
        bannerDesktop,
        ctaText: 'Shop Sacred Collection',
        ctaUrl: '/products',
        startDate: new Date().toISOString().split('T')[0],
        endDate: '2027-12-31',
        isActive: true,
      });
      setHeadline('');
      setDescription('');
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg border border-[#E6CAA0] overflow-hidden">
        <div className="bg-[#F8E5C2] px-6 py-4 border-b border-[#E6CAA0] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Megaphone size={18} className="text-[#934317]" />
            <h3 className="font-serif font-bold text-lg text-[#201B19]">Create Brand Campaign</h3>
          </div>
          <button type="button" onClick={onClose} className="text-[#7C6F66] hover:text-[#201B19] cursor-pointer">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#5C4E46] mb-1">Partner Brand</label>
              <select
                value={brandId}
                onChange={(e) => setBrandId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2]"
              >
                {brandsList.map((b) => (
                  <option key={b.slug || b._id} value={b.slug || b._id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-[#5C4E46] mb-1">Badge Label</label>
              <input
                type="text"
                value={badge}
                onChange={(e) => setBadge(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2]"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#5C4E46] mb-1">Campaign Headline</label>
            <input
              type="text"
              required
              value={headline}
              onChange={(e) => setHeadline(e.target.value)}
              placeholder="e.g. Temple-Grade Natural Agarbatti Collection"
              className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2]"
            />
          </div>

          <div>
            <label className="block font-bold text-[#5C4E46] mb-1">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Promotional highlights..."
              className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2]"
            />
          </div>

          <div>
            <label className="block font-bold text-[#5C4E46] mb-1">Offer Tag / Promo Code</label>
            <input
              type="text"
              value={offerTag}
              onChange={(e) => setOfferTag(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-[#E6CAA0] bg-[#F8E5C2]"
            />
          </div>

          <div>
            <label className="block font-bold text-[#5C4E46] mb-1">Banner Image</label>
            <ImageKitUploadWidget
              initialUrl={bannerDesktop}
              onUploadSuccess={(url) => setBannerDesktop(url)}
            />
          </div>

          <div className="pt-3 flex justify-end gap-2 border-t border-[#FFF9EF]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-[#E6CAA0] text-[#5C4E46] font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#B75A22] hover:bg-[#934317] text-white px-5 py-2 rounded-xl font-bold cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Publishing...' : 'Publish Campaign'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
