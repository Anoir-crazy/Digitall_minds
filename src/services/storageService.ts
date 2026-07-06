import { supabase } from '../lib/supabase';

export const storageService = {
  async uploadFile(bucket: string, file: File, folder = 'uploads') {
    const path = `${folder}/${Date.now()}-${file.name}`;
    if (!supabase) {
      return {
        path,
        publicUrl: URL.createObjectURL(file),
        local: true
      };
    }

    const { error } = await supabase.storage.from(bucket).upload(path, file, {
      cacheControl: '3600',
      upsert: false
    });
    if (error) throw error;

    const { data } = supabase.storage.from(bucket).getPublicUrl(path);
    return { path, publicUrl: data.publicUrl, local: false };
  }
};
