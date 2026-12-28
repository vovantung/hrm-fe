'use client'

import { useEffect, useRef, useState } from 'react'

import { useParams } from 'next/navigation'

import { useTheme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'

import AskQuestion from '@/views/post/AskQuestion'
import RelatedPost from '@/views/post/RelatedPost'
import { useSettings } from '@/@core/hooks/useSettings'

export default function PostLayout({ children }: { children: React.ReactNode }) {
  const { settings } = useSettings()

  const left =
    settings.contentWidth === 'compact'
      ? 'calc(100% - 450px - max(0px, (100% - 1440px) / 2))'
      : 'calc(100% - 450px  - max(0px, (-100%) / 2))'

  // const isCompact = settings.contentWidth === 'compact'

  const { id } = useParams()

  const [isVisible, setIsVisible] = useState(true)
  const lastScrollYRef = useRef(0)

  const theme = useTheme()
  const lgAbove = useMediaQuery(theme.breakpoints.up('lg'))

  useEffect(() => {
    if (!id) return

    const handleScroll = () => {
      if (window.scrollY > lastScrollYRef.current && window.scrollY) {
        setIsVisible(false)
      } else {
        setIsVisible(true)
      }

      lastScrollYRef.current = window.scrollY
    }

    window.addEventListener('scroll', handleScroll)

    return () => window.removeEventListener('scroll', handleScroll)
  }, [id])

  if (!id) return <p>Loading...</p>

  return lgAbove ? (
    <div>
      <div
        style={{
          position: 'fixed',
          top: '116px',
          width: '450px',
          maxHeight: 'calc(100vh - 50px)',
          overflowY: 'auto',
          left: left,
          zIndex: 999,
          transition: 'transform 0.2s ease-in-out, opacity 0.2s ease-in-out',
          transform: isVisible ? 'translateY(0)' : 'translateY(-56px)'
        }}
      >
        <aside>
          <AskQuestion></AskQuestion>
          <RelatedPost></RelatedPost>
        </aside>
      </div>
      <div
        style={{
          paddingRight: '426px'
        }}
      >
        <main>{children}</main>
      </div>
    </div>
  ) : (
    <>
      <main>{children}</main>
    </>
  )
}
