'use client'

// Next Imports
import { useParams } from 'next/navigation'

// Util Imports
import { getUiText, isUiLocale } from '@/utils/uiText'
import type { UiLocale, UiTextType } from '@/utils/uiText'
import { pageText } from '@/utils/uiTextPages'
import type { PageTextType } from '@/utils/uiTextPages'

// VI: Gộp chuỗi dùng chung toàn app (uiText.ts) với chuỗi của các trang nghiệp vụ (uiTextPages.ts) —
//     component đọc cả t.save lẫn t.backToList… trên cùng một biến t.
// EN: Merges the app-wide shared strings (uiText.ts) with the functional-page strings (uiTextPages.ts) —
//     components read both t.save and t.backToList… from the same t variable.
export type AppUiTextType = UiTextType & PageTextType

// VI: Locale hiện tại từ segment [lang] trên URL (rơi về en khi thiếu/không hợp lệ — defaultLocale của app).
// EN: The current locale from the [lang] URL segment (falls back to en when missing/invalid — the app default).
export const useUiLocale = (): UiLocale => {
  const params = useParams()
  const lang = params?.lang
  const locale = typeof lang === 'string' ? lang : undefined

  return isUiLocale(locale) ? locale : 'en'
}

// VI: Chuỗi giao diện cố định theo ngôn ngữ từ segment [lang] trên URL — component client dùng làm
//     const t = useUiText() rồi đọc t.save, t.chooseColumns… (xem src/utils/uiText.ts).
// EN: Fixed UI strings for the locale from the [lang] URL segment — client components use
//     const t = useUiText() then read t.save, t.chooseColumns… (see src/utils/uiText.ts).
export const useUiText = (): AppUiTextType => {
  const locale = useUiLocale()

  return { ...getUiText(locale), ...pageText[locale] }
}
