import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/database';

// Вставляем данные напрямую для проверки
const supabaseUrl = 'https://supabase.co';
const supabaseKey = 'sb_publishable_a_qsM4K-0TzdIrR2AtiF5w_nDajsJij';

export const supabase = createClient<Database>(supabaseUrl, supabaseKey);

export const testFetch = async () => {
  try {
    const { data, error } = await supabase.from('posts').select('*');
    if (error) throw error;
    console.log('✅ Данные успешно получены:', data);
    return data;
  } catch (err) {
    console.error('❌ Ошибка при запросе:', err);
  }
};
