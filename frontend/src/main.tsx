 import { testFetch } from './lib/supabase';

console.log('🚀 Приложение запускается...');


testFetch()
  .then((data) => {
    console.log('✅ Связь с Supabase установлена. Полученные посты:', data);
  })
  .catch((err) => {
    console.error('❌ Ошибка при проверке связи:', err);
  });
