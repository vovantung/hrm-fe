// Third-party Imports
import 'server-only'

// Type Imports
import type { Locale } from '@configs/i18n'

// VI: Mỗi ngôn ngữ tải file JSON tương ứng trong src/data/dictionaries; các khoá txu* (menu ERP) đã dịch đủ
//     en/vi/fr/ar. Thêm khoá mới vào cả bốn file khi thêm mục menu.
// EN: Each locale loads its JSON file in src/data/dictionaries; the txu* keys (ERP menus) are translated in
//     en/vi/fr/ar. Add new keys to all four files when adding menu items.
const dictionaries = {
  en: () => import('@/data/dictionaries/en.json').then(module => module.default),
  vi: () => import('@/data/dictionaries/vi.json').then(module => module.default),
  fr: () => import('@/data/dictionaries/fr.json').then(module => module.default),
  ar: () => import('@/data/dictionaries/ar.json').then(module => module.default)
}

export const getDictionary = async (locale: Locale) => dictionaries[locale]()
