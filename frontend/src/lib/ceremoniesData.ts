// TypeScript definition only.
// All Vedic ceremonies are fetched dynamically from the backend API.

export interface VedicCeremony {
  id: string;
  name: string;
  nameHi: string;
  category: 'festival' | 'griha-pravesh' | 'havan' | 'sanskar' | 'dosh-nivaran' | 'daily';
  categoryLabel: string;
  duration: string;
  priceWithoutSamagri: number;
  priceWithSamagri: number;
  description: string;
  image: string;
  samagriList: string[];
  deities: string[];
}
