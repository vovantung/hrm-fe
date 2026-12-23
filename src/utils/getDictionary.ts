// Third-party Imports
import 'server-only'

// Type Imports
import type { Locale } from '@configs/i18n'

// VI: Mỗi ngôn ngữ tải file JSON tương ứng trong src/data/dictionaries (giá trị các khoá txu* đang để
//     tiếng Việt ở cả ba ngôn ngữ như các trang trước). Thêm khoá mới vào cả ba file khi thêm mục menu.
// EN: Each locale loads its JSON file in src/data/dictionaries (txu* values are Vietnamese in all three
//     locales like the earlier pages). Add new keys to all three files when adding menu items.
const dictionaries = {
  en: () => import('@/data/dictionaries/en.json').then(module => module.default),
  fr: () => import('@/data/dictionaries/fr.json').then(module => module.default),
  ar: () => import('@/data/dictionaries/ar.json').then(module => module.default)
}

export const getDictionary = async (locale: Locale) => dictionaries[locale]()
