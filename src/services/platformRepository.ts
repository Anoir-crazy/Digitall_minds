import { supabase, isSupabaseConfigured } from '../lib/supabase';

export interface PlatformServiceInput {
  hubId?: string;
  titleAr: string;
  titleEn: string;
  descriptionAr?: string;
  descriptionEn?: string;
  imageUrl?: string;
  priceDzd?: number;
}

export interface MarketplaceProductInput {
  sellerId?: string;
  titleAr: string;
  titleEn: string;
  category: string;
  images: string[];
  rentPriceDay?: number;
  buyPrice?: number;
  deposit?: number;
  wilaya?: string;
}

export interface AiLogInput {
  userId?: string;
  prompt: string;
  intent?: string;
  recommendedHub?: string;
  confidenceScore?: number;
}

const localKey = 'digital_mind_hub_local_db';

const readLocal = <T>(table: string): T[] => {
  const all = JSON.parse(localStorage.getItem(localKey) || '{}');
  return all[table] || [];
};

const writeLocal = <T>(table: string, row: T) => {
  const all = JSON.parse(localStorage.getItem(localKey) || '{}');
  all[table] = [{ id: `local-${Date.now()}`, ...row }, ...(all[table] || [])];
  localStorage.setItem(localKey, JSON.stringify(all));
  return all[table][0];
};

export const platformRepository = {
  isConnected() {
    return isSupabaseConfigured;
  },

  async listServices() {
    if (!supabase) return readLocal('services');
    const { data, error } = await supabase
      .from('services')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  async createService(input: PlatformServiceInput) {
    const payload = {
      hub_id: input.hubId,
      title_ar: input.titleAr,
      title_en: input.titleEn,
      description_ar: input.descriptionAr,
      description_en: input.descriptionEn,
      image_url: input.imageUrl,
      price_dzd: input.priceDzd || 0,
      status: 'published'
    };

    if (!supabase) return writeLocal('services', payload);
    const { data, error } = await supabase.from('services').insert(payload).select().single();
    if (error) throw error;
    return data;
  },

  async createMarketplaceProduct(input: MarketplaceProductInput) {
    const payload = {
      seller_id: input.sellerId,
      title_ar: input.titleAr,
      title_en: input.titleEn,
      category: input.category,
      images: input.images,
      rent_price_day: input.rentPriceDay,
      buy_price: input.buyPrice,
      deposit: input.deposit || 0,
      wilaya: input.wilaya,
      status: 'published'
    };

    if (!supabase) return writeLocal('marketplace_products', payload);
    const { data, error } = await supabase.from('marketplace_products').insert(payload).select().single();
    if (error) throw error;
    return data;
  },

  async logAiRequest(input: AiLogInput) {
    const payload = {
      user_id: input.userId,
      prompt: input.prompt,
      intent: input.intent,
      recommended_hub: input.recommendedHub,
      confidence_score: input.confidenceScore
    };

    if (!supabase) return writeLocal('ai_logs', payload);
    const { data, error } = await supabase.from('ai_logs').insert(payload).select().single();
    if (error) throw error;
    return data;
  }
};
