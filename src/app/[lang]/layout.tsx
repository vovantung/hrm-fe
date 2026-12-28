// Next Imports
import { headers } from 'next/headers'

import type { Metadata } from 'next'

// MUI Imports
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript'

// Third-party Imports
import 'react-perfect-scrollbar/dist/css/styles.css'

// Type Imports
import type { ChildrenType } from '@core/types'
import type { Locale } from '@configs/i18n'

// Component Imports

// HOC Imports
import TranslationWrapper from '@/hocs/TranslationWrapper'

// Config Imports
import { i18n } from '@configs/i18n'

// Util Imports
import { getSystemMode } from '@core/utils/serverHelpers'

// Style Imports
import '@/app/globals.css'

// Custom Style
// Author: Vo Van Tung
// To use styles.scss must install sass by using follow:
// 'yarn add sass'
import '@/app/styles.scss'

// Generated Icon CSS Imports
import '@assets/iconify-icons/generated-icons.css'

export const metadata: Metadata = {
  title: 'Txuyen',
  description: 'Txuyen',

  // VI: Icon của ứng dụng trên tab trình duyệt là erp.png trong public/images/icons (thay favicon.ico mặc định
  //     của template ở src/app/favicon.ico — file đó đã gỡ để tránh hai link icon cạnh tranh).
  // EN: The app icon on the browser tab is erp.png from public/images/icons (replacing the template's default
  //     favicon.ico in src/app — that file was removed so two icon links don't compete).
  icons: {
    icon: '/images/icons/erp.png',
    shortcut: '/images/icons/erp.png',
    apple: '/images/icons/erp.png'
  }
}

const RootLayout = async (props: ChildrenType & { params: Promise<{ lang: Locale }> }) => {
  const params = await props.params

  const { children } = props

  // Vars
  const headersList = await headers()
  const systemMode = await getSystemMode()
  const direction = i18n.langDirection[params.lang]

  return (
    <TranslationWrapper headersList={headersList} lang={params.lang}>
      <html id='__next' lang={params.lang} dir={direction} suppressHydrationWarning>
        <body className='flex is-full min-bs-full flex-auto flex-col'>
          <InitColorSchemeScript attribute='data' defaultMode={systemMode} />
          {children}
        </body>
      </html>
    </TranslationWrapper>
  )
}

export default RootLayout
