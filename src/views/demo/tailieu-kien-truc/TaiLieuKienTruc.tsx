'use client'

// VI: Trang tài liệu kiến trúc hệ thống (/architecture-documentation), lấy khung của trang tài liệu người dùng
//     (/user-documentation): panel trái (350px) là mục lục các mục lớn đánh số, bấm mục nào thì cột
//     content chỉ hiển thị mục lớn đó; panel phải (350px, từ xl) là các mục con trong mục lớn đang xem,
//     cuộn content thì mục con đang hiển thị nổi bật, bấm mục con thì content cuộn đến đúng mục đó.
//     Toàn bộ nội dung (chữ + hình) trích nguyên văn theo thứ tự từ file Word cv-vovantung-03_2026.docx
//     nằm ở kienTrucData.ts cùng thư mục này (11 mục lớn, mục con tới 3 cấp, 22 hình ở
//     public/images/tailieu-kien-truc/). Trang nằm trong (blank-layout-pages) nên KHÔNG dùng layout
//     dashboard chung; header tài liệu không có nút In trang hay nút "Mở ứng dụng ERP".
// EN: System architecture documentation page (/architecture-documentation), built on the frame of the user
//     documentation page (/user-documentation): the left panel (350px) is the numbered top-level table of contents;
//     clicking one shows only that part in the content column; the right panel (350px, from xl) lists
//     the subsections of the part being viewed — scrolling highlights the one on display, clicking one
//     scrolls the content to it. All content (text + images) is extracted verbatim, in order, from the
//     Word file cv-vovantung-03_2026.docx into kienTrucData.ts in this folder (11 top-level parts,
//     subsections down to 3 levels, 22 images under public/images/tailieu-kien-truc/). Still in
//     (blank-layout-pages) with its own docs header, no Print / "Open ERP app" buttons.
// VI: Từ 2026-12-29, lề ngang/dọc khi chưa có panel trái (dưới lg: xs/sm/md) dùng đúng
//     themeConfig.layoutPadding (18px), khớp lề khối nội dung của các trang ứng dụng (bút toán, nhân sự...)
//     và không nhảy lề ở điểm gãy md = 900px (trước đây 8px/10px ở xs rồi vọt lên 24px ở md).
// EN: Since 2026-12-29, margins while the left panel is absent (below lg: xs/sm/md) use
//     themeConfig.layoutPadding (18px), matching the app pages' content margin (journal, employees...)
//     with no margin jump at the md = 900px breakpoint (previously 8px/10px at xs, then 24px at md).

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Component Imports
import LanguageDropdown from '@components/layout/shared/LanguageDropdown'
import ModeDropdown from '@components/layout/shared/ModeDropdown'

import { getDocumentTitleLabel } from '@/utils/userHistory'

import { ARCH_SECTIONS, type ArchBlock, type ArchSection, type ArchSubsection } from './kienTrucData'

// VI: Lề chuẩn của các trang ứng dụng (StyledMain / StyledHeader dùng themeConfig.layoutPadding), áp cho
//     hàng header, ô tìm kiếm và cột nội dung của trang tài liệu khi chưa có panel (dưới lg: xs/sm/md).
// EN: Standard margin of the app pages (StyledMain / StyledHeader use themeConfig.layoutPadding), applied to
//     the docs header, search box and content column while no panel is shown (below lg: xs/sm/md).
const MOBILE_MARGIN = `${themeConfig.layoutPadding}px`

// VI: Tiêu đề chính của tài liệu gốc (dòng đầu file Word), hiện làm H1 ở mục lớn đầu tiên.
// EN: The source document's own title (first line of the Word file), shown as the H1 of the first part.
const DOC_TITLE = 'TÀI LIỆU KIẾN TRÚC CLOUD NATIVE ON-PREMISE'

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// VI: Toàn bộ chữ của một khối nội dung (đoạn/lista/code/caption hình) để tìm kiếm + suy mục con.
// EN: All text of a content block (paragraph/list/code/image caption) for search + sub-item derivation.
const blockText = (block: ArchBlock): string => {
  switch (block.type) {
    case 'list':
      return block.items.join('\n')
    case 'image':
      return `${block.alt} ${block.caption ?? ''}`
    default:
      return block.text
  }
}

const subsectionHaystack = (sub: ArchSubsection) => [sub.heading, ...sub.blocks.map(blockText)].join('\n').toLowerCase()

const sectionHaystack = (section: ArchSection) =>
  [
    section.title,
    ...section.intro.map(blockText),
    ...section.subsections.map(subsectionHaystack)
  ]
    .join('\n')
    .toLowerCase()

// VI: Hộp ghi chú kiểu Note/Tip của Sphinx trong tài liệu Odoo (dùng cho thông báo kết quả tìm kiếm).
// EN: Sphinx-style Note/Tip admonition box from the Odoo documentation (used for the search-result notice).
const DocNote = ({ title, children }: { title: string; children: ReactNode }) => {
  const theme = useTheme()
  const color = theme.palette.info.main

  return (
    <Box
      sx={{
        borderLeft: `4px solid ${color}`,
        bgcolor: 'info.lighter',
        borderRadius: '0 8px 8px 0',
        px: 2.5,
        py: 2,
        my: 2.5
      }}
    >
      <Typography variant='body2' sx={{ fontWeight: 800, color, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: 0.6, mb: 0.75 }}>
        {title}
      </Typography>
      {children}
    </Box>
  )
}

// VI: Dấu ¶ permalink hiện khi rê chuột trên tiêu đề, kiểu Sphinx của Odoo (neo nằm trên thẻ này).
// EN: The ¶ permalink shown on heading hover, Sphinx style from Odoo docs (the anchor lives on this element).
const Permalink = ({ id }: { id: string }) => (
  <Box
    component='a'
    id={id}
    href={`#${id}`}
    onClick={e => {
      e.preventDefault()
      scrollToId(id)
    }}
    sx={{
      // VI: Mốc cuộn 78px = header 57px + viền 1px + khoảng thở; màn xs hàng header cao 48px và không còn hàng tìm kiếm riêng nên 81.5px.
      // EN: Scroll margin 78px = 57px header + 1px border + breathing room; on xs the header row is 48px tall with no separate search row, so 81.5px.
      scrollMarginTop: { xs: 81.5, sm: 78 },
      opacity: 0,
      ml: 1,
      fontSize: '0.7em',
      color: 'primary.main',
      textDecoration: 'none',
      transition: 'opacity .15s ease',
      '.doc-heading:hover &': { opacity: 1 }
    }}
  >
    ¶
  </Box>
)

const TaiLieuKienTruc = () => {
  const theme = useTheme()

  const [query, setQuery] = useState('')

  // VI: Dialog tìm kiếm: nút icon kính lúp ở cuối thanh header mở một dialog nhỏ chỉ bao quanh ô tìm kiếm
  //     (kèm nút đóng nhỏ) trên nền đen trong suốt phủ toàn cửa sổ, căn giữa ngang và hướng lên phía trên
  //     màn hình khoảng 20% (top 20vh); bấm nền, nút đóng hoặc Escape để đóng. Ô trong dialog dùng chung
  //     state query nên gõ là lọc ngay.
  // EN: Search dialog: the magnifier icon button at the header row's right end opens a small dialog that only
  //     wraps the search box (with a small close button) over a transparent black layer covering the whole
  //     window, centered horizontally and shifted toward the top of the screen by about 20% (top 20vh);
  //     clicking the backdrop, the close button or pressing Escape closes it. The dialog box shares the query
  //     state, so typing filters immediately.
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    if (!searchOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSearchOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)

    return () => window.removeEventListener('keydown', onKeyDown)
  }, [searchOpen])
  const [activeId, setActiveId] = useState<string>(ARCH_SECTIONS[0].id)

  // VI: Mở một mục lớn: đổi mục đang hiển thị ở content và đưa trang về đầu (giống trang Hướng dẫn sử dụng).
  // EN: Open a top-level part: swap the part shown in the content and return to the top (like the user guide).
  const selectSection = (id: string) => {
    setActiveId(id)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  const normalizedQuery = query.trim().toLowerCase()
  const searching = normalizedQuery.length > 0

  // VI: Lọc theo tìm kiếm ở mức mục lớn + mục con: mục lớn hiện khi tiêu đề/nội dung khớp; trong mục lớn
  //     đang tìm, mục con chỉ hiện khi khớp (khớp luôn tiêu đề mục lớn thì hiện toàn bộ mục con).
  // EN: Search filters at part + subsection level: a part shows when its title/content matches; inside a
  //     searched part, subsections show only when they match (a title match shows all subsections).
  const visibleSections = useMemo(
    () => (searching ? ARCH_SECTIONS.filter(s => sectionHaystack(s).includes(normalizedQuery)) : ARCH_SECTIONS),
    [searching, normalizedQuery]
  )

  const visibleSectionIds = useMemo(() => new Set(visibleSections.map(s => s.id)), [visibleSections])

  const getVisibleSubsections = (section: ArchSection): ArchSubsection[] => {
    if (!searching) return section.subsections
    if (section.title.toLowerCase().includes(normalizedQuery)) return section.subsections

    return section.subsections.filter(sub => subsectionHaystack(sub).includes(normalizedQuery))
  }

  const introVisible = (section: ArchSection) =>
    !searching ||
    section.title.toLowerCase().includes(normalizedQuery) ||
    section.intro.map(blockText).join('\n').toLowerCase().includes(normalizedQuery)

  // VI: Trang tài liệu nằm ngoài dashboard layout nên tự đặt document.title theo chuẩn "Txuyen - <tên trang>".
  // EN: This page lives outside the dashboard layout, so set document.title here following "Txuyen - <page>".
  useEffect(() => {
    const label = getDocumentTitleLabel(window.location.pathname)

    if (label) document.title = `Txuyen - ${label}`
  }, [])

  // VI: Giữ rãnh thanh cuộn cửa sổ ổn định trong phạm vi trang này (giống trang Hướng dẫn sử dụng) để bề
  //     ngang layout không xê dịch khi chuyển qua lại giữa mục dài và mục ngắn vừa một màn hình.
  //     Dùng useLayoutEffect để set trước paint đầu tiên, tránh lúc load mà thanh cuộn xuất hiện
  //     (content load muộn) khiến chiều rộng layout đổi 1920 → 1905 và khối canh giữa "dịch" ~7,5px.
  // EN: Keep the window scrollbar gutter stable within this page (like the user guide) so the layout width
  //     does not shift when switching between a long part and a one-viewport-tall part.
  //     Use useLayoutEffect to set before the first paint, so that when the scrollbar appears
  //     (late content load) the layout width does not change 1920 → 1905 and the centered block
  //     shifts ~7.5px.
  useLayoutEffect(() => {
    const root = document.documentElement

    root.style.setProperty('scrollbar-gutter', 'stable')

    return () => {
      root.style.removeProperty('scrollbar-gutter')
    }
  }, [])

  // VI: Thứ tự đọc = thứ tự 11 mục lớn trong tài liệu gốc (dùng cho footer Trước/Tiếp kiểu Odoo).
  // EN: Reading order = the order of the 11 top-level parts in the source document (drives prev/next).
  const readingOrder = useMemo(() => ARCH_SECTIONS.map(s => ({ id: s.id, label: s.title })), [])

  const activeIndex = Math.max(
    0,
    readingOrder.findIndex(item => item.id === activeId)
  )

  const prevItem = activeIndex > 0 ? readingOrder[activeIndex - 1] : undefined
  const nextItem = activeIndex < readingOrder.length - 1 ? readingOrder[activeIndex + 1] : undefined
  const activeSection = ARCH_SECTIONS[activeIndex]
  const activeItem = readingOrder[activeIndex]

  // VI: Đang tìm kiếm mà mục lớn đang xem bị lọc khỏi kết quả thì tự chuyển sang kết quả đầu tiên.
  // EN: While searching, if the part being viewed is filtered out, switch to the first result.
  useEffect(() => {
    if (!searching) return
    if (!visibleSectionIds.has(activeId) && visibleSections[0]) setActiveId(visibleSections[0].id)
  }, [searching, visibleSectionIds, visibleSections, activeId])

  // VI: Panel phải (mục con của mục lớn đang xem) + scrollspy theo vị trí cuộn — cùng cơ chế trang Hướng dẫn.
  // EN: Right panel (subsections of the part being viewed) + scrollspy by scroll position — same logic as the guide.
  const [activeSubId, setActiveSubId] = useState<string | null>(null)
  const leftPanelRef = useRef<HTMLDivElement | null>(null)
  const rightPanelRef = useRef<HTMLDivElement | null>(null)
  const wrapRef = useRef<HTMLDivElement | null>(null)

  // VI: Đánh dấu panel đã được đặt đúng vị trí (set true trong useLayoutEffect đo khối chung
  //     bên dưới, khi vị trí đo của khối đã ổn định — hai lần đo ra cùng một giá trị —
  //     tránh khi load trang panel trái/phải hiển thị ở vị trí dự phòng (dựa trên
  //     100vw) lệch vài px rồi "dịch" sang vị trí đo chính xác).
  // EN: Marks whether the panels have been placed at their exact position (set true in the
  //     layout effect that measures the combined block below, once the block position has
  //     stabilized — two consecutive measurements agree). Used to hide the panels until
  //     then, because the sx fallback position (based on 100vw, which includes the window
  //     scrollbar) can be off by a few px — avoids the one-time panel shift (fallback →
  //     measured position) seen when loading the page.
  const [panelsPlaced, setPanelsPlaced] = useState(false)
  const subClickSuppressUntilRef = useRef(0)

  const activeSubItems = useMemo(() => {
    const subs = getVisibleSubsections(activeSection)

    return subs.map(sub => ({ id: sub.id, label: sub.heading, depth: sub.depth ?? 0 }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection, searching, normalizedQuery])

  useEffect(() => {
    if (activeSubItems.length === 0) {
      setActiveSubId(null)

      return
    }

    let raf = 0

    const update = () => {
      if (Date.now() < subClickSuppressUntilRef.current) return

      const line = window.innerWidth < 600 ? 91.5 : 93
      let current = activeSubItems[0].id

      const doc = document.scrollingElement ?? document.documentElement
      const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= doc.scrollHeight - 2

      if (atBottom) {
        current = activeSubItems[activeSubItems.length - 1].id
      } else {
        for (const item of activeSubItems) {
          const el = document.getElementById(item.id)

          if (!el) continue
          if (el.getBoundingClientRect().top <= line) current = item.id
          else break
        }
      }

      setActiveSubId(prev => (prev === current ? prev : current))
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [activeSubItems])

  // VI: Panel phải KHÔNG tự cuộn theo mục nổi bật (đo CDP 2026-12-28 trên trang Hướng dẫn: tự cuộn khiến
  //     menu panel phải xê dịch mỗi lần cuộn content chạm đầu/cuối trang). Scrollspy ở trên chỉ đổi dấu
  //     nổi bật; panel đứng yên tại chỗ người dùng đã cuộn. Đồng bộ với trang Hướng dẫn cùng lượt này.
  // EN: The right panel does not auto-scroll to the highlighted item (CDP-measured 2026-12-28 on the user
  //     guide: auto-scroll made the right-panel menu shift whenever content scrolling reached the top/
  //     bottom). The scrollspy above only moves the highlight; the panel stays where the user scrolled it.
  //     Kept in sync with the user guide in the same change.

  // VI: Lăn chuột trên panel thì cuộn CHÍNH panel đó: hai panel là vùng cuộn riêng (overflowY auto)
  //     nên rê chuột vào panel nào thì panel đó cuộn trước; panel trái đặt thêm overscrollBehavior
  //     'contain' (cây mục lục luôn dài hơn màn hình) nên chạm đầu/cuối panel trái không chuỗi sang
  //     trang, còn panel phải giữ mặc định trình duyệt — trang ít mục con có panel vừa màn hình thì
  //     cuộn trên đó chuỗi sang trang thay vì thành vùng chết. Muốn cuộn trang thì đưa chuột vào cột
  //     nội dung. Thay cơ chế 2026-12-28 chặn cuộn panel để cuộn trang theo yêu cầu người dùng
  //     2026-12-30 (rê chuột trên panel trái mà trang cuộn thay vì panel). Đồng bộ với trang Hướng dẫn.
  // EN: Mouse wheel over a panel scrolls THAT panel: both panels are their own scroll regions
  //     (overflowY auto), so the hovered panel scrolls first; the left panel also sets
  //     overscrollBehavior 'contain' (its tree is always taller than the viewport) so hitting its
  //     top/bottom never chains into the page, while the right panel keeps the browser default —
  //     on pages with few sub-items it fits the viewport, and wheeling over it chains into the
  //     page instead of a dead zone. Hover the content column to scroll the page. Replaces the
  //     2026-12-28 mechanism that hijacked panel wheel into page scroll, per the user request of
  //     2026-12-30 (wheel over the left panel scrolled the page, not the panel).
  //     Kept in sync with the user guide page.

  // VI: Hai panel dùng position:fixed (trước đây sticky): lớp panel đứng yên theo cửa sổ nên không bị
  //     trình duyệt raster lại theo vị trí cuộn phân số — đó là nguyên nhân chữ trong panel sticky bị
  //     lệch 1px từng dòng khi animation cuộn mượt dừng ở cuối trang (phân tích video người dùng
  //     2026-12-28 + đo CDP Chrome thật: sticky lệch ở một số mốc cuộn phân số, fixed không lệch mốc nào).
  //     Đặt mép trái panel theo đúng mép khối chung (đo trực tiếp bằng getBoundingClientRect, cập nhật
  //     khi đổi kích thước cửa sổ) để panel thẳng hàng khối chung ở mọi bề rộng như layout sticky cũ.
  // EN: Both panels use position:fixed (previously sticky): the panel layer stays put relative to the
  //     window, so the browser never re-rasterizes it at fractional scroll offsets — that re-raster was
  //     making individual panel text lines jump 1px when a smooth-scroll animation settled at the page
  //     bottom (video analysis 2026-12-28 + real-Chrome CDP: sticky flipped at some fractional scroll
  //     positions, fixed at none). Panels are placed at the combined block's measured edges (updated on
  //     resize) so they stay aligned with the block at every width, as with the old sticky layout.
  useLayoutEffect(() => {
    const place = () => {
      const wrap = wrapRef.current

      if (!wrap) return

      const r = wrap.getBoundingClientRect()

      if (leftPanelRef.current) leftPanelRef.current.style.left = `${r.left}px`
      if (rightPanelRef.current) rightPanelRef.current.style.left = `${r.right - 350}px`
    }

    place()
    window.addEventListener('resize', place)

    // VI: Chỉ reveal panel khi vị trí đo của khối đã ổn định (hai frame liên tiếp
    //     giữ nguyên left) — tránh panel hiển thị ở vị trí dự phòng (dựa trên
    //     100vw, lệch vài px) rồi "dịch" sang vị trí đo chính xác.
    // EN: Only reveal the panels once the block position has stabilized (two
    //     consecutive frames hold the same left) — avoids the panel being shown
    //     at the wrong fallback position (based on 100vw, off by a few px) and
    //     then shifting to the measured position.
    let lastLeft: number | null = null
    let stableFrames = 0
    let settleRaf = 0

    const settle = () => {
      let revealed = false
      const wrap = wrapRef.current

      if (wrap) {
        const left = wrap.getBoundingClientRect().left

        if (lastLeft === null || Math.abs(left - lastLeft) > 0.5) {
          lastLeft = left
          stableFrames = 0
        } else {
          stableFrames += 1

          if (stableFrames >= 2) {
            setPanelsPlaced(true)
            revealed = true
          }
        }
      }

      if (!revealed) {
        settleRaf = requestAnimationFrame(settle)
      }
    }

    settleRaf = requestAnimationFrame(settle)

    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(place) : null

    if (ro) ro.observe(document.documentElement)

    return () => {
      cancelAnimationFrame(settleRaf)
      window.removeEventListener('resize', place)
      ro?.disconnect()
    }
  }, [])

  const primary = theme.palette.primary.main

  const h2Sx = {
    display: 'flex',
    alignItems: 'baseline',
    fontWeight: 800,
    color: 'text.primary',
    fontSize: '1.55rem',
    mt: 6,
    mb: 1.75,
    scrollMarginTop: { xs: 81.5, sm: 78 },
    pb: 1,
    borderBottom: '1px solid',
    borderColor: 'divider'
  } as const

  const h3Sx = {
    display: 'flex',
    alignItems: 'baseline',
    fontWeight: 800,
    color: 'text.primary',
    fontSize: '1.22rem',
    mt: 4,
    mb: 1.25,
    scrollMarginTop: { xs: 81.5, sm: 78 }
  } as const

  const h4Sx = {
    display: 'flex',
    alignItems: 'baseline',
    fontWeight: 800,
    color: 'text.primary',
    fontSize: '1.04rem',
    mt: 3,
    mb: 0.75,
    scrollMarginTop: { xs: 81.5, sm: 78 }
  } as const

  // VI: Thân bài dùng cỡ lớn hơn chuẩn toàn cục và màu chữ đậm hơn, chỉ áp trong trang này (như trang Hướng dẫn).
  // EN: Body text uses a larger size than the global standard and a darker color, scoped to this page (like the guide).
  const bodySx = { lineHeight: 1.8, fontSize: '0.94rem', color: 'text.primary' } as const

  const codeBlockSx = {
    m: 0,
    mt: 1,
    p: 2,
    bgcolor: 'action.hover',
    border: '1px solid',
    borderColor: 'divider',
    borderRadius: 2,
    fontFamily: 'monospace',
    fontSize: '0.82rem',
    lineHeight: 1.65,
    overflowX: 'auto',
    whiteSpace: 'pre',
    color: 'text.primary',
    textAlign: 'left'
  } as const

  // VI: Mục con hai panel không tô đậm khi đang xem hay rê chuột; mục active dùng màu chính + gạch chân (như trang Hướng dẫn).
  // EN: Panel items do not bold when active or hovered; the active item uses primary color + underline (like the guide).
  const sidebarLinkSx = (isActive: boolean, depth = 0) =>
    ({
      display: 'flex',
      alignItems: 'center',
      gap: 0.75,
      px: 1.5,
      py: '5px',
      pl: 1.5 + depth * 1.75,
      borderRadius: 0,
      cursor: 'pointer',
      fontSize: '0.9rem',
      lineHeight: 1.5,
      fontWeight: 500,
      color: isActive ? primary : 'text.primary',
      bgcolor: isActive ? `${primary}14` : 'transparent',
      textDecoration: isActive ? 'underline' : 'none',
      textUnderlineOffset: '3px',
      '&:hover': { bgcolor: isActive ? `${primary}14` : 'action.hover' }
    }) as const

  // VI: Render một khối nội dung theo type trích từ file Word (đoạn/lista/tiêu đề phụ/hình/code).
  // EN: Render one content block by its type extracted from the Word file (paragraph/list/sub-heading/image/code).
  const renderBlock = (block: ArchBlock, key: string) => {
    switch (block.type) {
      case 'list':
        return (
          <Box component='ul' key={key} sx={{ m: 0, mt: 0.75, pl: 3 }}>
            {block.items.map((item, index) => (
              <Box component='li' key={`${key}-${index}`} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                {item}
              </Box>
            ))}
          </Box>
        )
      case 'heading':
        return (
          <Typography key={key} component='h4' className='doc-heading' sx={h4Sx}>
            {block.text}
          </Typography>
        )
      case 'code':
        return (
          <Box key={key} component='pre' sx={codeBlockSx}>
            {block.text}
          </Box>
        )
      case 'image':
        return (
          <Box key={key} sx={{ mt: 2 }}>
            <Box
              component='img'
              src={block.src}
              alt={block.alt}
              sx={{ display: 'block', maxWidth: '100%', height: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: '2px' }}
            />
            {block.caption && (
              <Typography sx={{ ...bodySx, mt: 0.75, color: 'text.secondary', fontStyle: 'italic' }}>{block.caption}</Typography>
            )}
          </Box>
        )
      default:
        return (
          <Typography key={key} sx={bodySx}>
            {block.text}
          </Typography>
        )
    }
  }

  // VI: Neo nằm trên Permalink trong tiêu đề (không đặt id ở Box bao ngoài để tránh trùng id).
  // EN: The anchor lives on the Permalink inside the heading (no id on the wrapper Box, avoiding duplicates).
  const renderSubsection = (sub: ArchSubsection) => (
    <Box key={sub.id}>
      {sub.depth ? (
        <Typography component='h4' className='doc-heading' sx={h4Sx}>
          {sub.heading}
          <Permalink id={sub.id} />
        </Typography>
      ) : (
        <Typography component='h3' className='doc-heading' sx={h3Sx}>
          {sub.heading}
          <Permalink id={sub.id} />
        </Typography>
      )}
      {sub.blocks.map((block, index) => renderBlock(block, `${sub.id}-block-${index}`))}
    </Box>
  )

  // VI: Panel trái CHỈ giữ đúng các mục lớn đánh số (11 mục); mục con của mục đang xem nằm ở panel phải
  //     (từ xl) nên không liệt kê lại ở đây nữa để tránh trùng lặp như yêu cầu người dùng 2026-12-28.
  // EN: The left panel keeps ONLY the numbered top-level parts (11); subsections of the part being viewed
  //     live in the right panel (from xl), so they are no longer repeated here per the user's 2026-12-28 request.
  const renderSidebarTree = () => (
    <Stack spacing={0.25}>
      {visibleSections.map(section => (
        <Box
          key={section.id}
          sx={{ ...sidebarLinkSx(activeId === section.id), fontWeight: 700 }}
          onClick={() => selectSection(section.id)}
        >
          {section.number}. {section.title}
        </Box>
      ))}

      <Box sx={{ px: 1.5, pt: 2.25 }}>
        <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.88rem', color: 'text.primary' }}>
          Mẹo: bấm icon kính lúp trên thanh header rồi gõ từ khoá vào ô tìm kiếm trong dialog để lọc nhanh các mục, rồi
          bấm vào mục trong cây này để nhảy tới.
        </Typography>
      </Box>
    </Stack>
  )

  return (
    <Box sx={{ bgcolor: 'background.paper', color: 'text.primary', minHeight: '100vh' }}>
      {/* Header riêng của trang tài liệu (kiểu header Odoo docs, giống trang Hướng dẫn sử dụng) */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: 1100,
          bgcolor: 'background.paper',
          borderBottom: '1px solid',
          borderColor: 'divider'
        }}
      >
        <Stack
          direction='row'
          spacing={2}
          alignItems='center'
          justifyContent='space-between'
          sx={{
            // VI: Hàng header cao 48px ở xs (chế độ di động <600px, giảm thêm 16px từ 64px theo yêu cầu
            //     người dùng) và 57px từ sm trở lên (giảm 10px rồi tăng lại 3px theo yêu cầu người dùng); ở xs không còn hàng tìm kiếm riêng dưới hàng header
            //     (đã thu gọn thành nút icon kính lúp mở lớp phủ tìm kiếm) nên tổng header xs chỉ còn hàng
            //     header + viền dưới (xem mốc top của hàng menu ngang và scrollMarginTop xs).
            // EN: The header row is 48px tall at xs (mobile mode <600px, a further 16px lower than 64px
            //     per the user's request) and 57px from sm up (10px lower, then 3px back up per the user's request); at xs there is no separate search row under the
            //     header row anymore (collapsed into a magnifier icon button opening the search overlay), so
            //     the total xs header is just the row plus its bottom border (see the horizontal menu row's
            //     sticky top and the xs scrollMarginTop).
            height: { xs: 48, sm: 57 },
            pl: { xs: MOBILE_MARGIN, lg: 3.5 },

            // VI: Nút chế độ (ngoài cùng bên phải) cách mép phải CỘT NỘI DUNG 4px ở mọi bề rộng cửa sổ theo yêu cầu người dùng, như trang
            //     Hướng dẫn: khối header trùng bề ngang khối chung bên dưới (1700px ở xl; 1310px ở lg; toàn cửa sổ dưới lg) và đệm phải
            //     header = phần chừa panel phải (350px ở xl) + 4px, nên mép phải nút chế độ lùi vào 4px so với mép phải cột nội dung.
            // EN: The mode button (outermost on the right) sits 4px in from the CONTENT column's right border at every window width per the
            //     user's request, like the user guide: the header block matches the combined block below (1700px at xl; 1310px at lg; full
            //     window below lg) and header right padding = the right-panel reserve (350px at xl) + 4px, so the mode button's right edge
            //     sits 4px inside the content column's right border.
            pr: { xs: '4px', lg: '4px', xl: '354px' },
            maxWidth: { xs: 'none', lg: 1310, xl: 1700 },
            mx: 'auto'
          }}
        >
          <Stack direction='row' spacing={1.25} alignItems='center' sx={{ flexShrink: 0 }}>
            <Box
              component='img'
              src='/images/icons/erp.png'
              alt='Txuyen'
              sx={{ width: 30, height: 30, borderRadius: 1, objectFit: 'contain' }}
            />
            <Typography sx={{ fontWeight: 800, fontSize: '1.08rem' }}>
              Txuyen <Box component='span' sx={{ color: 'text.secondary', fontWeight: 500 }}>docs</Box>
            </Typography>
            <Chip label='Tài liệu kiến trúc hệ thống' size='small' variant='outlined' sx={{ fontWeight: 600, display: { xs: 'none', md: 'flex' } }} />
          </Stack>

          {/* VI: Cụm nút phải ở cuối hàng header (space-between trên hàng): nút icon kính lúp là điểm vào tìm kiếm duy nhất ở
              mọi bề rộng cửa sổ, bấm vào mở dialog tìm kiếm nhỏ căn giữa cửa sổ ở khoảng 20% từ trên xuống (xem khối dialog ngay
              dưới header) thay cho ô tìm kiếm nằm thẳng trên hàng header trước đây, như trang Hướng dẫn. Ngay bên phải nút search là
              hai nút icon ngôn ngữ và chế độ dùng chung của thanh điều hướng ứng dụng (LanguageDropdown đổi locale en/vi/fr/ar theo URL
              hiện tại; ModeDropdown đổi sáng/tối/hệ thống qua settings toàn cục), như trang Hướng dẫn.
              EN: The right-hand button group at the end of the header row (space-between on the row): the magnifier icon button is the
              sole entry to search at every window width — clicking it opens the small search dialog centered in the window at about 20%
              from the top (see the dialog block right below the header) instead of the search box sitting in the header row as before, like
              the guide page. Immediately to the right of the search button sit the app navbar's shared language and mode icon buttons
              (LanguageDropdown switches the en/vi/fr/ar locale following the current URL; ModeDropdown switches light/dark/system via the
              global settings), like the guide page. */}
          <Stack direction='row' alignItems='center' sx={{ flexShrink: 0 }}>
            <IconButton
              size='small'
              onClick={() => setSearchOpen(true)}
              aria-label='Tìm trong tài liệu'
              sx={{ flexShrink: 0 }}
            >
              <i className='tabler-search' />
            </IconButton>
            <LanguageDropdown />
            <ModeDropdown />
          </Stack>
        </Stack>
      </Box>

      {/* VI: Dialog tìm kiếm (mở từ nút icon kính lúp trên header ở mọi bề rộng): nền đen trong suốt phủ toàn cửa
          sổ chính, dialog nhỏ căn giữa ngang và hướng lên phía trên màn hình khoảng 20% (pt 20vh) chỉ vừa bao quanh
          ô tìm kiếm kèm nút đóng nhỏ ngay bên phải ô; ô tìm kiếm dùng chung state query nên gõ là truy vấn/lọc kết quả
          ngay; bấm nền đen, nút đóng hoặc Escape đóng dialog và quay lại cửa sổ chính.
          EN: Search dialog (opened from the magnifier icon button on the header at every width): a transparent black
          layer covering the whole main window, with a small dialog centered horizontally and shifted toward the top of
          the screen by about 20% (pt 20vh) that tightly wraps just the search box plus a small close button right beside
          it; the search box shares the query state so typing queries/filters immediately; clicking the black backdrop,
          the close button or pressing Escape closes the dialog and returns to the main window. */}
      {searchOpen && (
        <Box
          onClick={() => setSearchOpen(false)}
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 1300,
            bgcolor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-start',
            px: MOBILE_MARGIN,
            pt: '20vh'
          }}
        >
          <Box
            onClick={e => e.stopPropagation()}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              width: '100%',
              maxWidth: 500,
              bgcolor: 'background.paper',
              borderRadius: 2,

              // VI: Đệm 11px ở mọi phía: trên/dưới 11px (tăng 7px so với đệm 4px trước) làm hộp thoại cao hơn đúng 14px,
              //     và lề trái của textbox cũng 11px bằng lề trên/dưới theo yêu cầu người dùng.
              // EN: 11px padding on every side: top/bottom 11px (7px more than the previous 4px) makes the dialog exactly 14px
              //     taller, and the textbox's left margin is also 11px, equal to the top/bottom margins per the user's request.
              p: '11px'
            }}
          >
            <TextField
              autoFocus
              size='small'
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder='Tìm trong tài liệu… (Keycloak, Saga, Jenkins… bất kỳ từ khoá nào)'
              sx={{ flex: 1, minWidth: 0 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position='start'>
                    <i className='tabler-search' />
                  </InputAdornment>
                ),
                endAdornment: query ? (
                  <InputAdornment position='end'>
                    <IconButton size='small' onClick={() => setQuery('')} aria-label='Xoá tìm kiếm'>
                      <i className='tabler-x' style={{ fontSize: 16 }} />
                    </IconButton>
                  </InputAdornment>
                ) : undefined
              }}
            />
            <IconButton size='small' onClick={() => setSearchOpen(false)} aria-label='Đóng tìm kiếm' sx={{ flexShrink: 0 }}>
              <i className='tabler-x' />
            </IconButton>
          </Box>
        </Box>
      )}

      {/* VI: Panel trái (350px) + content + panel phải (350px, từ xl) là MỘT khối chung canh giữa trang (như trang Hướng dẫn). */}
      {/* EN: Left panel (350px) + content + right panel (350px, from xl) form ONE combined block centered on the page (like the guide). */}
      <Box
        ref={wrapRef}
        sx={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr)',

          // VI: Hai panel là fixed (ngoài luồng) nên cột content chừa chỗ bằng padding của khối chung:
          //     350px bên trái từ lg (panel trái hiện), 350px bên phải từ xl (panel phải hiện) — bề ngang
          //     content giữ nguyên như layout grid 3 cột cũ.
          // EN: Both panels are fixed (out of flow), so the content column reserves their space via this
          //     padding: 350px on the left from lg (left panel shown), 350px on the right from xl (right
          //     panel shown) — the content width is unchanged from the old 3-column grid.
          paddingLeft: { lg: '350px' },
          paddingRight: { xl: '350px' },
          maxWidth: { xs: 'none', lg: 1310, xl: 1700 },
          mx: 'auto',
          alignItems: 'start'
        }}
      >
        {/* Sidebar cây mục lục */}
        <Box
          ref={leftPanelRef}
          sx={{
            display: { xs: 'none', lg: 'block' },
            position: 'fixed',
            width: 350,
            zIndex: 900,
            bgcolor: 'background.paper',

            // VI: Ẩn panel cho đến khi vị trí đo của khối đã ổn định (bằng setPanelsPlaced)
            //     — tránh panel hiển thị ở vị trí dự phòng (dựa trên 100vw, lệch vài px
            //     khi paint trước khi JS/hydration đặt vị trí chính xác) — sau đó
            //     hiện đúng vị trí, không "dịch chuyển một lần" khi load trang.
            // EN: Hide the panel until the block position has stabilized (via setPanelsPlaced)
            //     — avoids the panel being shown at the wrong fallback position (based on
            //     100vw, off by a few px at the pre-hydration paint) — then show it at the
            //     correct position, without the one-time shift on load.
            visibility: panelsPlaced ? 'visible' : 'hidden',

            // VI: top 58px = ngay dưới header (57px + viền 1px). left là giá trị dự phòng trước khi JS đo
            //     mép khối chung đặt lại chính xác (xem useLayoutEffect ở trên); 100vw gồm cả thanh cuộn
            //     cửa sổ nên giá trị dự phòng có thể lệch vài px trong thoáng chốc đầu trang.
            // EN: top 58px sits right under the header (57px + 1px border). left is a pre-hydration
            //     fallback; JS then measures the block edge and sets it exactly (see the layout effect
            //     above). 100vw includes the window scrollbar, so the fallback may be a few px off briefly.
            top: 58,
            left: { lg: 'max(0px, calc((100vw - 1310px) / 2))', xl: 'max(0px, calc((100vw - 1700px) / 2))' },
            height: 'calc(100vh - 58px)',
            overflowY: 'auto',

            // VI: Vùng cuộn độc lập: cuộn trên panel chỉ cuộn panel, chạm đầu/cuối panel không chuỗi
            //     sang cuộn trang (xem ghi chú cơ chế cuộn ở trên, cạnh effect đặt panel).
            // EN: Independent scroll region: wheel over the panel scrolls only the panel and does not
            //     chain into page scroll at its top/bottom (see the scroll-mechanism note above).
            overscrollBehavior: 'contain',

            // VI: Giữ sẵn rãnh thanh cuộn như panel phải để bề ngang text trong panel không xê dịch khi
            //     thanh cuộn của panel xuất hiện/biến mất.
            // EN: Reserve the scrollbar gutter like the right panel so in-panel text width does not shift
            //     when the panel's own scrollbar appears/disappears.
            scrollbarGutter: 'stable',

            // VI: Ép panel thành lớp composite cố định theo cửa sổ để trình duyệt không phải raster lại
            //     panel theo vị trí cuộn (giữ chữ trong panel đứng yên tuyệt đối khi cuộn trang).
            // EN: Promote the panel to a window-fixed composited layer so the browser never re-rasterizes
            //     it for scrolling (panel text stays perfectly still while the page scrolls).
            willChange: 'transform',
            borderRight: '1px solid',
            borderColor: 'divider',
            pl: '19px',
            pr: 1.75,
            py: 3
          }}
        >
          <Typography variant='overline' sx={{ px: 1.5, fontWeight: 800, color: 'text.secondary', letterSpacing: 0.8 }}>
            Tài liệu kiến trúc
          </Typography>
          <Box sx={{ mt: 1.25 }}>{renderSidebarTree()}</Box>
        </Box>

        {/* Cột nội dung */}
        <Box
          sx={{
            minWidth: 0,
            pl: { xs: MOBILE_MARGIN, lg: '15px' },
            pr: { xs: MOBILE_MARGIN, lg: '15px' },

            // VI: Đệm trên dưới lg về 0 (đệm dưới giữ nguyên giá trị cũ) để hàng menu ngang nằm ngay dưới
            //     header phía trên với khoảng cách bằng 0 ngay từ đầu trang, không chỉ khi đã dính sticky.
            // EN: Top padding below lg goes to 0 (bottom padding keeps its old value) so the horizontal menu
            //     row sits right under the header above with a 0 gap from page load, not only once stuck.
            pt: { xs: 0, lg: 3.5 },
            pb: { xs: MOBILE_MARGIN, lg: 3.5 },
            maxWidth: { xs: 'none', lg: 960, xl: 'none' },
            width: '100%',
            mx: { xs: 'auto', lg: 0 },

            // VI: Canh đều hai bên (justify) cho thân bài (như trang Hướng dẫn); tiêu đề/bảng/code giữ nguyên canh trái.
            // EN: Justify body text (like the guide); headings/tables/code stay left-aligned.
            '& p, & li': { textAlign: 'justify' }
          }}
        >
          {searching && (
            <DocNote title={`Kết quả tìm kiếm “${query.trim()}”`}>
              <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                Tìm thấy {visibleSections.length}/{ARCH_SECTIONS.length} mục lớn. Các mục không khớp đã được ẩn
                khỏi nội dung và cây mục lục,{' '}
                <Box
                  component='a'
                  onClick={() => setQuery('')}
                  sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                >
                  xoá bộ lọc
                </Box>{' '}
                để xem toàn bộ tài liệu.
              </Typography>
            </DocNote>
          )}

          {/* Mục lục dạng cuộn ngang cho màn hình hẹp / tablet */}
          {/* VI: Hàng menu ngang này (thay panel dọc khi dưới lg) ghim sticky ngay dưới header dính nên đứng yên
              khi cuộn nội dung thay vì cuốn theo content như trước; top theo chiều cao header thật đo được (sm: 57px +
              viền 1px = 58px; xs hàng header cao 48px + viền 1px = 49px, không còn hàng tìm kiếm riêng)
              nên khoảng cách tới header phía trên
              bằng 0 (kèm đệm trên cột nội dung dưới lg = 0 ở trên). Khung mỗi chip cao 34px (24px gốc + 20px
              theo yêu cầu trước, rồi giảm 6px, nay giảm thêm 4px theo yêu cầu người dùng — tăng ròng 10px);
              nền hàng cao 52px (giảm thêm 10px từ 62px) để chip canh giữa với khoảng thở 9px mỗi phía. */}
          {/* EN: This horizontal menu row (replacing the vertical panel below lg) sticks right under the sticky
              header, so it stays put while the content scrolls instead of scrolling away with it as before;
              top follows the real header height (sm: 57px + 1px border = 58px; xs adds the separate search
              row on the shorter 48px header row, 49px total with no separate search row), so the gap to the header above is 0 (together with the 0 top padding of the
              content column below lg above). Each chip frame is 34px tall (original 24px + 20px per the
              earlier request, then reduced by 6px, now reduced by 4px more per the user's request — a net
              +10px); the row background is 52px tall (10px lower than the previous 62px) so chips stay
              centered with 9px of slack per side. */}
          <Stack
            direction='row'
            spacing={1}
            sx={{
              display: { xs: 'flex', lg: 'none' },
              overflowX: 'auto',
              position: 'sticky',
              top: { xs: 49, sm: 58 },
              zIndex: 900,
              bgcolor: 'background.paper',
              height: 52,
              alignItems: 'center',
              mb: 1,
              maxWidth: '100%'
            }}
            useFlexGap
          >
            {visibleSections.map(section => (
              <Chip
                key={section.id}
                label={`${section.number}. ${section.title}`}
                size='small'
                clickable
                color={activeId === section.id ? 'primary' : 'default'}
                variant={activeId === section.id ? 'filled' : 'outlined'}
                onClick={() => selectSection(section.id)}
                sx={{ fontWeight: 600, whiteSpace: 'nowrap', height: '34px' }}
              />
            ))}
          </Stack>

          <Stack spacing={0}>
            {/* ── Mục lớn đang xem ─────────────────────────────────────────────── */}
            <Box id={activeSection.id} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
              {activeSection.number === ARCH_SECTIONS[0].number && (
                <Typography component='h1' className='doc-heading' sx={{ fontWeight: 800, color: 'text.primary', fontSize: '2.15rem', lineHeight: 1.25, mt: 0.5 }}>
                  {DOC_TITLE}
                  <Permalink id={activeSection.id} />
                </Typography>
              )}
              <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: activeSection.number === ARCH_SECTIONS[0].number ? 6 : 0.5 }}>
                {activeSection.title}
                <Permalink id={`${activeSection.id}-tieu-de`} />
              </Typography>

              {introVisible(activeSection) &&
                activeSection.intro.map((block, index) => renderBlock(block, `${activeSection.id}-intro-${index}`))}

              {getVisibleSubsections(activeSection).map(renderSubsection)}

              {searching && visibleSections.length === 0 && (
                <DocNote title='Không có kết quả phù hợp'>
                  <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                    Không tìm thấy mục nào khớp “{query.trim()}”. Thử từ khoá khác (ví dụ: “Keycloak”, “Saga”,
                    “Jenkins”) hoặc xoá bộ lọc để xem toàn bộ tài liệu.
                  </Typography>
                </DocNote>
              )}
            </Box>

            {/* Footer kiểu Odoo: previous/next hai đầu, chuyển mục lớn liền trước/sau */}
            <Divider sx={{ mt: 7, mb: 3 }} />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent='space-between'>
              {prevItem ? (
                <Box
                  onClick={() => selectSection(prevItem.id)}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '4px',
                    p: 2,
                    flex: 1,
                    '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
                  }}
                >
                  <Typography variant='overline' sx={{ color: 'text.secondary', fontWeight: 700 }}>
                    ← Trước
                  </Typography>
                  <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>{prevItem.label}</Typography>
                </Box>
              ) : (
                <Box sx={{ flex: 1 }} />
              )}
              {nextItem ? (
                <Box
                  onClick={() => selectSection(nextItem.id)}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '4px',
                    p: 2,
                    flex: 1,
                    textAlign: 'right',
                    '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
                  }}
                >
                  <Typography variant='overline' sx={{ color: 'text.secondary', fontWeight: 700 }}>
                    Tiếp →
                  </Typography>
                  <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>{nextItem.label}</Typography>
                </Box>
              ) : (
                <Box
                  onClick={() => selectSection(ARCH_SECTIONS[0].id)}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '4px',
                    p: 2,
                    flex: 1,
                    textAlign: 'right',
                    '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
                  }}
                >
                  <Typography variant='overline' sx={{ color: 'text.secondary', fontWeight: 700 }}>
                    Về đầu trang
                  </Typography>
                  <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>{ARCH_SECTIONS[0].title} ↑</Typography>
                </Box>
              )}
            </Stack>
          </Stack>
        </Box>

        {/* Panel phải: các mục con trong mục lớn đang xem (đổi theo mục chọn ở panel trái/search, tự nổi bật theo vị trí cuộn). */}
        <Box
          ref={rightPanelRef}
          sx={{
            display: { xs: 'none', xl: 'block' },
            position: 'fixed',
            width: 350,
            zIndex: 900,
            bgcolor: 'background.paper',

            // VI: Ẩn panel cho đến khi vị trí đo của khối đã ổn định (như panel trái) — tránh
            //     fallback dựa trên 100vw bị lệch vài px khi paint trước khi vị trí đã đặt.
            // EN: Hide the panel until the block position has stabilized (like the left
            //     panel) — avoids the 100vw-based fallback being off by a few px at the
            //     pre-stabilization paint.
            visibility: panelsPlaced ? 'visible' : 'hidden',
            top: 58,

            // VI: right dự phòng trước khi JS đo mép phải khối chung đặt lại bằng left chính xác (như panel trái).
            // EN: right is a pre-hydration fallback; JS then sets an exact left from the measured block
            //     edge (like the left panel).
            right: { xl: 'max(0px, calc((100vw - 1700px) / 2))' },
            height: 'calc(100vh - 58px)',
            overflowY: 'auto',

            // VI: Panel phải không đặt overscrollBehavior 'contain' như panel trái: nhiều trang ít mục
            //     con nên panel vừa màn hình — giữ mặc định trình duyệt để cuộn trên đó chuỗi sang trang
            //     thay vì thành vùng chết (xem ghi chú cơ chế cuộn ở trên).
            // EN: The right panel does not set overscrollBehavior 'contain' like the left panel: on
            //     pages with few sub-items it fits the viewport, so the browser default lets wheel
            //     over it chain into the page instead of a dead zone (see the scroll-mechanism note).

            // VI: Giữ sẵn rãnh thanh cuộn để bề ngang text trong panel không xê dịch (như trang Hướng dẫn).
            // EN: Reserve the scrollbar gutter so in-panel text width does not shift (like the guide).
            scrollbarGutter: 'stable',

            // VI: Ép panel thành lớp composite như panel trái (xem ghi chú ở panel trái).
            // EN: Promote the panel to a composited layer like the left panel (see the left panel comment).
            willChange: 'transform',
            flexShrink: 0,
            borderLeft: '1px solid',
            borderColor: 'divider',
            pl: 1.75,
            pr: '19px',
            py: 3
          }}
        >
          <Typography sx={{ px: 1.5, mt: 0.5, fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.5, color: 'text.primary' }}>
            {activeItem?.label}
          </Typography>
          <Divider sx={{ my: 1.75 }} />
          {activeSubItems.length > 0 ? (
            <Stack spacing={0.25}>
              {activeSubItems.map(item => (
                <Box
                  key={item.id}
                  sx={sidebarLinkSx(activeSubId === item.id, item.depth)}
                  onClick={() => {
                    subClickSuppressUntilRef.current = Date.now() + 1200
                    setActiveSubId(item.id)
                    scrollToId(item.id)
                  }}
                >
                  {item.label}
                </Box>
              ))}
            </Stack>
          ) : (
            <Typography variant='body2' sx={{ px: 1.5, lineHeight: 1.7, fontSize: '0.9rem', color: 'text.secondary' }}>
              Mục này chưa có mục con.
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  )
}

export default TaiLieuKienTruc
