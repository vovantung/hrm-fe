'use client'

// VI: Trang tài liệu hướng dẫn sử dụng ERP (/demo/tailieu) theo cấu trúc trang tài liệu của Odoo
//     (ví dụ trang Taxes): thanh header riêng của trang tài liệu, sidebar cây mục lục thu/mở được,
//     breadcrumb + điều hướng previous/next, tiêu đề cấp 1/2/3 có dấu ¶ permalink, quy trình thao tác
//     đánh số kiểu "Vào <Menu> ‣ <Mục> …", hộp ghi chú Note/Tip cho quy tắc và giới hạn, mục
//     "Xem thêm" (See also) liên kết chéo. Trang nằm trong (blank-layout-pages) nên KHÔNG dùng
//     layout dashboard chung (không sidebar/topbar của ứng dụng, không AuthGuard của khu vực private);
//     nút "Mở ứng dụng ERP" trên header đưa người dùng trở lại các màn hình nghiệp vụ.
//     Nội dung thuần dữ liệu từ docsData.ts; component này lo trình bày + tìm/lọc + điều hướng neo.
// EN: ERP user-guide documentation page (/demo/tailieu) following the structure of Odoo documentation
//     pages (e.g. Taxes): its own docs header bar, a collapsible tree sidebar, breadcrumb + previous/next
//     navigation, H1/H2/H3 headings with ¶ permalinks, numbered procedures ("Go to <Menu> ‣ <Item> …"),
//     Note/Tip admonitions for rules and limits, and cross-linked "See also" references. The page lives in
//     (blank-layout-pages), so it does NOT use the shared dashboard layout (no app sidebar/topbar, no
//     private-area AuthGuard); the "Open ERP app" header button returns users to the business screens.
//     Content is pure data from docsData.ts; this component handles presentation + search/filter + anchors.

import { useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { useParams } from 'next/navigation'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Chip from '@mui/material/Chip'
import Collapse from '@mui/material/Collapse'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'

import { getDocumentTitleLabel } from '@/utils/userHistory'

import {
  DOC_FUNCTIONS,
  DOC_WORKFLOWS,
  FAQS,
  GLOSSARY,
  MODULE_GROUPS,
  SETUP_STEPS,
  STATUS_CODE_GUIDE,
  SYSTEM_SCOPE_GROUPS,
  TROUBLESHOOTING,
  type DocFunction
} from './docsData'

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const functionByCode = new Map(DOC_FUNCTIONS.map(fn => [fn.code, fn] as const))

const groupTitleByFunctionCode = new Map<string, string>()
const groupAnchorByFunctionCode = new Map<string, string>()

MODULE_GROUPS.forEach(group => {
  group.codes.forEach(code => {
    groupTitleByFunctionCode.set(code, group.title)
    groupAnchorByFunctionCode.set(code, `nhom-${group.codes[0].toLowerCase()}`)
  })
})

// VI: Hộp ghi chú kiểu Note/Tip của Sphinx trong tài liệu Odoo.
// EN: Sphinx-style Note/Tip admonition box from the Odoo documentation.
const DocNote = ({ title, tone = 'info', children }: { title: string; tone?: 'info' | 'warning'; children: ReactNode }) => {
  const theme = useTheme()
  const color = tone === 'warning' ? theme.palette.warning.main : theme.palette.info.main

  return (
    <Box
      sx={{
        borderLeft: `4px solid ${color}`,
        bgcolor: tone === 'warning' ? 'warning.lighter' : 'info.lighter',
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

// VI: Dấu ¶ permalink hiện khi rê chuột trên tiêu đề — kiểu Sphinx của Odoo.
// EN: The ¶ permalink shown on heading hover — Sphinx style from Odoo docs.
const Permalink = ({ id }: { id: string }) => (
  <Box
    component='a'
    href={`#${id}`}
    onClick={e => {
      e.preventDefault()
      scrollToId(id)
    }}
    sx={{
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

// VI: Chuỗi điều hướng menu kiểu Odoo: "Kế toán ‣ Nghiệp vụ ‣ Bút toán".
// EN: Odoo-style menu navigation path: "Accounting ‣ Operations ‣ Journal Entries".
const MenuPath = ({ path }: { path: string }) => (
  <Typography component='span' sx={{ fontWeight: 600 }}>
    {path.split('→').map((part, index, arr) => (
      <Box component='span' key={index}>
        {index > 0 && (
          <Box component='span' sx={{ color: 'text.secondary', mx: 0.5 }}>
            ‣
          </Box>
        )}
        {part.trim()}
        {index === arr.length - 1 && '.'}
      </Box>
    ))}
  </Typography>
)

const TaiLieu = () => {
  const theme = useTheme()
  const params = useParams()
  const locale = (params?.lang as string) || 'vi'

  const [query, setQuery] = useState('')
  const [activeId, setActiveId] = useState<string>('tong-quan')

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(MODULE_GROUPS.map(g => [g.title, true]))
  )

  const normalizedQuery = query.trim().toLowerCase()

  const visibleFunctions = useMemo(() => {
    if (!normalizedQuery) return DOC_FUNCTIONS

    return DOC_FUNCTIONS.filter(fn => {
      const haystack = [
        fn.code,
        fn.title,
        fn.purpose,
        fn.menuPath,
        ...(fn.prerequisites ?? []),
        fn.outcome ?? '',
        ...fn.when,
        ...fn.rules,
        ...(fn.examples ?? []),
        ...(fn.actions ?? []).flatMap(a => [a.status, a.actions]),
        ...(fn.fields ?? []).flatMap(f => [f.name, f.detail]),
        ...fn.steps.flatMap(s => [s.title, s.detail])
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(normalizedQuery)
    })
  }, [normalizedQuery])

  const searching = normalizedQuery.length > 0
  const visibleCodes = useMemo(() => new Set(visibleFunctions.map(fn => fn.code)), [visibleFunctions])

  // VI: Trang tài liệu nằm ngoài dashboard layout nên HistoryPanelSplit (nơi gắn tiêu đề tab cho các trang
  //     chức năng) không mount — tự đặt document.title tại đây theo cùng chuẩn "Txuq - <tên trang>".
  // EN: This page lives outside the dashboard layout, so HistoryPanelSplit (which sets tab titles for the
  //     functional pages) never mounts — set document.title here following the same "Txuq - <page>" standard.
  useEffect(() => {
    const label = getDocumentTitleLabel(window.location.pathname)

    if (label) document.title = `Txuq - ${label}`
  }, [])

  // VI: Thứ tự đọc phẳng của toàn bộ trang (dùng cho breadcrumb + previous/next kiểu Odoo).
  // EN: The flat reading order of the whole page (drives the breadcrumb + Odoo-style previous/next).
  const readingOrder = useMemo(() => {
    const items: { id: string; label: string; parent?: string; parentId?: string }[] = [
      { id: 'tong-quan', label: 'Tổng quan hệ thống' },
      { id: 'bat-dau-nhanh', label: 'Bắt đầu nhanh' },
      { id: 'quy-uoc-chung', label: 'Quy ước dùng chung' },
      ...DOC_WORKFLOWS.map(w => ({ id: w.anchor, label: w.title, parent: 'Luồng nghiệp vụ' })),
      ...MODULE_GROUPS.flatMap(g =>
        g.codes.map(code => {
          const fn = functionByCode.get(code)!

          return {
            id: fn.anchor,
            label: `${fn.code} — ${fn.title}`,
            parent: g.title,
            parentId: `nhom-${g.codes[0].toLowerCase()}`
          }
        })
      ),
      { id: 'pham-vi-he-thong', label: 'Phạm vi: chưa có trên giao diện' },
      { id: 'thuat-ngu', label: 'Thuật ngữ nghiệp vụ' },
      { id: 'xu-ly-su-co', label: 'Xử lý sự cố thường gặp' },
      { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' }
    ]

    return items
  }, [])

  const activeIndex = Math.max(
    0,
    readingOrder.findIndex(item => item.id === activeId)
  )

  const prevItem = activeIndex > 0 ? readingOrder[activeIndex - 1] : undefined
  const nextItem = activeIndex < readingOrder.length - 1 ? readingOrder[activeIndex + 1] : undefined
  const activeItem = readingOrder[activeIndex]

  // VI: Đánh dấu mục đang đọc trong sidebar bằng IntersectionObserver trên mọi section + từng chức năng.
  // EN: Highlight the section being read in the sidebar via IntersectionObserver over sections + functions.
  useEffect(() => {
    const ids = [
      'tong-quan',
      'bat-dau-nhanh',
      'quy-uoc-chung',
      ...DOC_WORKFLOWS.map(w => w.anchor),
      ...DOC_FUNCTIONS.map(fn => fn.anchor),
      'pham-vi-he-thong',
      'thuat-ngu',
      'xu-ly-su-co',
      'cau-hoi-thuong-gap'
    ]

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-20% 0px -70% 0px' }
    )

    ids.forEach(id => {
      const el = document.getElementById(id)

      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [visibleFunctions.length])

  const primary = theme.palette.primary.main

  const h2Sx = {
    display: 'flex',
    alignItems: 'baseline',
    fontWeight: 800,
    color: 'text.primary',
    fontSize: '1.55rem',
    mt: 6,
    mb: 1.75,
    scrollMarginTop: 88,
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
    scrollMarginTop: 88
  } as const

  // VI: Thân bài của trang tài liệu dùng cỡ lớn hơn chuẩn toàn cục (0.85rem) và màu chữ đậm hơn
  //     (text.primary thay vì text.secondary) theo yêu cầu người dùng — chỉ áp trong trang này.
  // EN: Docs body text uses a larger size than the global standard (0.85rem) and a darker color
  //     (text.primary instead of text.secondary) per the user's request — scoped to this page only.
  const bodySx = { lineHeight: 1.8, fontSize: '0.94rem', color: 'text.primary' } as const

  const sidebarLinkSx = (isActive: boolean, depth = 0) =>
    ({
      display: 'flex',
      alignItems: 'center',
      gap: 0.75,
      px: 1.5,
      py: '5px',
      pl: 1.5 + depth * 1.75,
      borderRadius: 1.25,
      cursor: 'pointer',
      fontSize: '0.9rem',
      lineHeight: 1.5,
      fontWeight: isActive ? 700 : 500,
      color: isActive ? primary : 'text.primary',
      bgcolor: isActive ? `${primary}14` : 'transparent',
      '&:hover': { bgcolor: 'action.hover', color: 'text.primary' }
    }) as const

  const renderFunctionArticle = (fn: DocFunction) => (
    <Box key={fn.code} id={fn.anchor} sx={{ scrollMarginTop: 88 }}>
      <Typography component='h2' className='doc-heading' sx={h2Sx}>
        <Box component='span' sx={{ color: 'text.secondary', fontWeight: 700 }}>
          {fn.code}
        </Box>{' '}
        — {fn.title}
        <Permalink id={fn.anchor} />
      </Typography>

      <Typography sx={bodySx}>{fn.purpose}</Typography>

      <Typography sx={{ ...bodySx, mt: 1.75 }}>
        Để mở chức năng, vào <MenuPath path={fn.menuPath} /> Hoặc bấm{' '}
        <Box
          component='a'
          href={`/${locale}${fn.route}`}
          sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
        >
          Mở {fn.title.toLowerCase()} ↗
        </Box>
        .
      </Typography>

      {fn.prerequisites && fn.prerequisites.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Cần chuẩn bị trước
            <Permalink id={`${fn.anchor}-chuan-bi-truoc`} />
          </Typography>
          <Box component='ul' sx={{ m: 0, pl: 3 }}>
            {fn.prerequisites.map(item => (
              <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                {item}
              </Box>
            ))}
          </Box>
        </>
      )}

      {fn.lifecycle && fn.lifecycle.length > 0 && (
        <Stack direction='row' spacing={0.75} alignItems='center' flexWrap='wrap' useFlexGap sx={{ mt: 2 }}>
          <Typography variant='body2' sx={{ fontWeight: 700, fontSize: '0.92rem', color: 'text.primary' }}>
            Vòng đời:
          </Typography>
          {fn.lifecycle.map((state, index) => (
            <Stack key={state} direction='row' spacing={0.75} alignItems='center'>
              {index > 0 && <i className='tabler-arrow-right text-textSecondary' style={{ fontSize: 15 }} />}
              <Chip
                label={state}
                size='small'
                color={index === fn.lifecycle!.length - 1 ? 'primary' : 'default'}
                variant={index === fn.lifecycle!.length - 1 ? 'filled' : 'outlined'}
                sx={{ fontWeight: 600 }}
              />
            </Stack>
          ))}
        </Stack>
      )}

      {fn.actions && fn.actions.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Nút bấm theo trạng thái
            <Permalink id={`${fn.anchor}-nut-theo-trang-thai`} />
          </Typography>
          <Typography sx={bodySx}>
            Nút chỉ xuất hiện khi chứng từ đang ở trạng thái cho phép thao tác đó — vì vậy nút “biến mất” là bình
            thường, không phải lỗi. Rê chuột lên nút để xem chữ đầy đủ; nút đang khoá vẫn đọc được lý do qua dòng
            chú thích hiện khi rê chuột.
          </Typography>
          <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1.5 }}>
            <TableBody>
              {fn.actions.map(row => (
                <TableRow key={row.status}>
                  <TableCell sx={{ width: 230, verticalAlign: 'top', fontWeight: 700, color: 'primary.main' }}>{row.status}</TableCell>
                  <TableCell sx={{ ...bodySx, fontSize: '0.94rem', verticalAlign: 'top' }}>{row.actions}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}

      <Typography component='h3' className='doc-heading' sx={h3Sx}>
        Cách thao tác
        <Permalink id={`${fn.anchor}-cach-thao-tac`} />
      </Typography>
      <Box component='ol' sx={{ m: 0, pl: 3.25 }}>
        {fn.steps.map((step, index) => (
          <Box component='li' key={`${fn.code}-step-${index}`} sx={{ ...bodySx, pl: 0.75, mb: 1.1, '&::marker': { fontWeight: 700, color: 'text.primary' } }}>
            <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
              {step.title}.
            </Box>{' '}
            {step.detail}
          </Box>
        ))}
      </Box>

      {fn.fields && fn.fields.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Các trường quan trọng — sửa được hay chỉ xem
            <Permalink id={`${fn.anchor}-cac-truong-quan-trong`} />
          </Typography>
          <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 0.5 }}>
            <TableBody>
              {fn.fields.map(field => (
                <TableRow key={field.name}>
                  <TableCell sx={{ width: 230, verticalAlign: 'top', fontWeight: 700, color: 'primary.main' }}>{field.name}</TableCell>
                  <TableCell sx={{ ...bodySx, fontSize: '0.94rem', verticalAlign: 'top' }}>{field.detail}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      )}

      <Typography component='h3' className='doc-heading' sx={h3Sx}>
        Khi nào dùng
        <Permalink id={`${fn.anchor}-khi-nao-dung`} />
      </Typography>
      <Box component='ul' sx={{ m: 0, pl: 3 }}>
        {fn.when.map(item => (
          <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
            {item}
          </Box>
        ))}
      </Box>

      {fn.outcome && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Làm xong sẽ thấy gì
            <Permalink id={`${fn.anchor}-lam-xong-se-thay-gi`} />
          </Typography>
          <Typography sx={bodySx}>{fn.outcome}</Typography>
        </>
      )}

      {fn.examples && fn.examples.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Tình huống thường gặp
            <Permalink id={`${fn.anchor}-tinh-huong-thuong-gap`} />
          </Typography>
          <Box component='ul' sx={{ m: 0, pl: 3 }}>
            {fn.examples.map(item => (
              <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                {item}
              </Box>
            ))}
          </Box>
        </>
      )}

      <DocNote title='Lưu ý — quy tắc cần nhớ'>
        <Box component='ul' sx={{ m: 0, pl: 2.25 }}>
          {fn.rules.map(item => (
            <Typography component='li' key={item} variant='body2' sx={{ lineHeight: 1.7, mb: 0.5, fontSize: '0.92rem', color: 'text.primary' }}>
              {item}
            </Typography>
          ))}
        </Box>
      </DocNote>

      {fn.limits.length > 0 && (
        <DocNote title='Giới hạn hiện tại' tone='warning'>
          <Box component='ul' sx={{ m: 0, pl: 2.25 }}>
            {fn.limits.map(item => (
              <Typography component='li' key={item} variant='body2' sx={{ lineHeight: 1.7, mb: 0.5, fontSize: '0.92rem', color: 'text.primary' }}>
                {item}
              </Typography>
            ))}
          </Box>
        </DocNote>
      )}

      {fn.related && fn.related.length > 0 && (
        <Typography variant='body2' sx={{ mt: 2, color: 'text.primary', fontSize: '0.92rem', lineHeight: 1.7 }}>
          <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
            Xem thêm:
          </Box>{' '}
          {fn.related.map((code, index) => {
            const target = functionByCode.get(code)

            return target ? (
              <Box component='span' key={code}>
                {index > 0 && ', '}
                <Box
                  component='a'
                  href={`#${target.anchor}`}
                  onClick={e => {
                    e.preventDefault()
                    scrollToId(target.anchor)
                  }}
                  sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}
                >
                  {target.title}
                </Box>
              </Box>
            ) : null
          })}
          .
        </Typography>
      )}
    </Box>
  )

  const renderSidebarTree = () => (
    <Stack spacing={0.25}>
      {[
        { id: 'tong-quan', label: 'Tổng quan hệ thống' },
        { id: 'bat-dau-nhanh', label: 'Bắt đầu nhanh' },
        { id: 'quy-uoc-chung', label: 'Quy ước dùng chung' }
      ].map(item => (
        <Box key={item.id} sx={sidebarLinkSx(activeId === item.id)} onClick={() => scrollToId(item.id)}>
          {item.label}
        </Box>
      ))}

      <Box sx={{ px: 1.5, pt: 1.75, pb: 0.5, fontSize: '0.72rem', fontWeight: 800, letterSpacing: 0.8, color: 'text.disabled', textTransform: 'uppercase' }}>
        Luồng nghiệp vụ
      </Box>
      {DOC_WORKFLOWS.map(w => (
        <Box key={w.anchor} sx={sidebarLinkSx(activeId === w.anchor, 1)} onClick={() => scrollToId(w.anchor)}>
          <i className={w.icon} style={{ fontSize: 16 }} />
          {w.title.replace(/^Luồng [A-E] — /, '')}
        </Box>
      ))}

      {MODULE_GROUPS.map(group => {
        const expanded = expandedGroups[group.title] ?? true

        const groupFns = group.codes
          .map(code => functionByCode.get(code))
          .filter(Boolean)
          .filter(fn => visibleCodes.has(fn!.code))

        if (searching && groupFns.length === 0) return null

        return (
          <Box key={group.title} sx={{ mt: 0.75 }}>
            <Stack
              direction='row'
              alignItems='center'
              spacing={0.5}
              sx={{ ...sidebarLinkSx(false), fontWeight: 700, color: 'text.primary' }}
              onClick={() => setExpandedGroups(prev => ({ ...prev, [group.title]: !prev[group.title] }))}
            >
              <Box
                component='i'
                className='tabler-chevron-right'
                sx={{ fontSize: 15, transition: 'transform .15s ease', transform: expanded ? 'rotate(90deg)' : 'none' }}
              />
              <i className={group.icon} style={{ fontSize: 16, color: primary }} />
              <Box sx={{ flex: 1 }}>{group.title}</Box>
              <Box
                component='a'
                onClick={e => {
                  e.stopPropagation()
                  scrollToId(`nhom-${group.codes[0].toLowerCase()}`)
                }}
                sx={{ color: 'primary.main', fontSize: '0.78rem', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
              >
                Mở mục
              </Box>
            </Stack>
            <Collapse in={expanded} timeout={180}>
              <Stack spacing={0.25} sx={{ mt: 0.25 }}>
                {groupFns.map(fn => (
                  <Box
                    key={fn!.code}
                    sx={sidebarLinkSx(activeId === fn!.anchor, 1)}
                    onClick={() => scrollToId(fn!.anchor)}
                  >
                    <Box component='span' sx={{ fontWeight: activeId === fn!.anchor ? 700 : 600 }}>
                      {fn!.code}
                    </Box>{' '}
                    {fn!.title}
                  </Box>
                ))}
              </Stack>
            </Collapse>
          </Box>
        )
      })}

      <Divider sx={{ my: 1.75 }} />
      {[
        { id: 'pham-vi-he-thong', label: 'Phạm vi: chưa có trên giao diện' },
        { id: 'thuat-ngu', label: 'Thuật ngữ nghiệp vụ' },
        { id: 'xu-ly-su-co', label: 'Xử lý sự cố thường gặp' },
        { id: 'cau-hoi-thuong-gap', label: 'Câu hỏi thường gặp' }
      ].map(item => (
        <Box key={item.id} sx={sidebarLinkSx(activeId === item.id)} onClick={() => scrollToId(item.id)}>
          {item.label}
        </Box>
      ))}

      <Box sx={{ px: 1.5, pt: 2.25 }}>
        <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.88rem', color: 'text.primary' }}>
          Mẹo: gõ từ khoá vào ô tìm kiếm trên thanh header để lọc nhanh các mục chức năng, rồi bấm vào mục trong
          cây này để nhảy tới.
        </Typography>
      </Box>
    </Stack>
  )

  const prevNextHeader = (
    <Stack direction='row' spacing={1} alignItems='center' sx={{ fontSize: '0.88rem', fontWeight: 600, color: 'text.primary' }}>
      {prevItem && (
        <>
          <Box
            component='a'
            onClick={() => scrollToId(prevItem.id)}
            sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
          >
            ← {prevItem.label}
          </Box>
          <Box component='span'>|</Box>
        </>
      )}
      {nextItem && (
        <Box
          component='a'
          onClick={() => scrollToId(nextItem.id)}
          sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
        >
          {nextItem.label} →
        </Box>
      )}
    </Stack>
  )

  return (
    <Box sx={{ bgcolor: 'background.paper', color: 'text.primary', minHeight: '100vh' }}>
      {/* Header riêng của trang tài liệu (kiểu header Odoo docs) */}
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
          sx={{ height: 64, px: { xs: 2, md: 3.5 }, maxWidth: 1280, mx: 'auto' }}
        >
          <Stack direction='row' spacing={1.25} alignItems='center' sx={{ flexShrink: 0 }}>
            <Box
              component='img'
              src='/images/icons/erp.png'
              alt='Txuq'
              sx={{ width: 30, height: 30, borderRadius: 1, objectFit: 'contain' }}
            />
            <Typography sx={{ fontWeight: 800, fontSize: '1.08rem' }}>
              Txuq <Box component='span' sx={{ color: 'text.secondary', fontWeight: 500 }}>docs</Box>
            </Typography>
            <Chip label='Hướng dẫn sử dụng ERP' size='small' variant='outlined' sx={{ fontWeight: 600, display: { xs: 'none', md: 'flex' } }} />
          </Stack>

          <TextField
            size='small'
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder='Tìm trong tài liệu… (đối soát, nhập kho, trả lương…)'
            sx={{ flex: 1, maxWidth: 460, mx: 'auto', display: { xs: 'none', sm: 'flex' } }}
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

          <Stack direction='row' spacing={1} alignItems='center' sx={{ ml: 'auto', flexShrink: 0 }}>
            <IconButton
              size='small'
              onClick={() => window.print()}
              aria-label='In trang tài liệu'
              title='In trang này'
              sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 1.5 }}
            >
              <i className='tabler-printer' style={{ fontSize: 17 }} />
            </IconButton>
            <Button
              variant='contained'
              href={`/${locale}/accounting/entries`}
              endIcon={<i className='tabler-arrow-up-right' />}
              sx={{ textTransform: 'none', fontWeight: 600, borderRadius: 2, whiteSpace: 'nowrap' }}
            >
              Mở ứng dụng ERP
            </Button>
          </Stack>
        </Stack>
        {/* Ô tìm kiếm riêng cho màn hình hẹp */}
        <Box sx={{ display: { xs: 'block', sm: 'none' }, px: 2, pb: 1.5 }}>
          <TextField
            size='small'
            fullWidth
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder='Tìm trong tài liệu…'
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <i className='tabler-search' />
                </InputAdornment>
              )
            }}
          />
        </Box>
      </Box>

      {/* VI: Panel trái (300px) + content (tối đa 980px) là MỘT khối chung bề ngang 1280px và được canh giữa
          trang như một khối duy nhất (mx auto ở container này), không phải chỉ content tự canh giữa trong cột
          của nó. Hàng header phía trên cũng dùng cùng bề ngang 1280px canh giữa để thẳng hàng với khối.
          EN: The left panel (300px) + content (max 980px) form ONE combined 1280px-wide block centered on the
          page as a single unit (mx auto on this container), not content centered alone inside its column. The
          header row above uses the same centered 1280px width to align with the block. */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '300px minmax(0, 1fr)' },
          maxWidth: 1280,
          mx: 'auto',
          alignItems: 'start'
        }}
      >
        {/* Sidebar cây mục lục */}
        <Box
          sx={{
            display: { xs: 'none', lg: 'block' },
            position: 'sticky',
            top: 64,
            height: 'calc(100vh - 64px)',
            overflowY: 'auto',
            borderRight: '1px solid',
            borderColor: 'divider',

            // VI: Padding trái của panel tăng thêm 5px (14px -> 19px) so với padding phải giữ nguyên 14px,
            //     để text trong panel cách mép trái khối cân hơn với lề phải của content (15px).
            // EN: Panel left padding grows by 5px (14px -> 19px) while right padding stays 14px, so panel text
            //     sits relative to the block's left edge in better balance with content's 15px right edge.
            pl: '19px',
            pr: 1.75,
            py: 3
          }}
        >
          <Typography variant='overline' sx={{ px: 1.5, fontWeight: 800, color: 'text.secondary', letterSpacing: 0.8 }}>
            Tài liệu người dùng
          </Typography>
          <Box sx={{ mt: 1.25 }}>{renderSidebarTree()}</Box>
        </Box>

        {/* Cột nội dung */}
        <Box
          sx={{
            minWidth: 0,

            // VI: Trên desktop (từ lg, khi hiện panel trái 300px), text content cách mép phải của panel trái
            //     khoảng 15px (pl 15px + bỏ canh giữa mx auto ở lg để khoảng cách luôn đúng 15px ở mọi bề rộng);
            //     padding phải cũng giảm xuống 15px ở lg cho cân với phía trái (panel cách mép trái khối ~14px,
            //     text cách panel 15px) thay vì 48px như trước. Dưới lg không có panel nên giữ padding ngang
            //     20px (xs) / 48px (md) như cũ.
            // EN: On desktop (lg and up, with the 300px left panel shown), content text sits about 15px from
            //     the panel's right edge (pl 15px + mx auto disabled at lg so the gap stays 15px at any width);
            //     right padding also drops to 15px at lg to balance the left side (panel text ~14px from the
            //     block's left edge, content text 15px from the panel) instead of the previous 48px. Below lg
            //     there is no panel, so the previous 20px (xs) / 48px (md) side padding is kept.
            pl: { xs: 2.5, md: 6, lg: '15px' },
            pr: { xs: 2.5, md: 6, lg: '15px' },
            py: 3.5,
            maxWidth: 980,
            width: '100%',
            mx: { xs: 'auto', lg: 0 },

            // VI: Canh đều hai bên (justify) cho thân bài trong cột nội dung: mọi đoạn văn (<p>) và dòng
            //     danh sách/bước thao tác (<li>) dàn đều sát mép trái lẫn mép phải cột chữ. Tiêu đề (h1–h3),
            //     sidebar, breadcrumb và các ô bảng không nằm trong selector này nên giữ nguyên canh trái.
            // EN: Justify body text in the content column: every paragraph (<p>) and list/step item (<li>)
            //     spreads flush to both the left and right text edges. Headings (h1–h3), the sidebar,
            //     breadcrumb and table cells are outside this selector and stay left-aligned.
            '& p, & li': { textAlign: 'justify' }
          }}
        >
          {/* Breadcrumb + previous/next */}
          <Stack direction='row' justifyContent='space-between' alignItems='flex-start' flexWrap='wrap' gap={1.5} sx={{ mb: 1 }}>
            <Typography variant='body2' sx={{ fontSize: '0.88rem', color: 'text.primary' }}>
              <Box
                component='a'
                onClick={() => scrollToId('tong-quan')}
                sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
              >
                Txuq docs
              </Box>{' '}
              » Tài liệu người dùng
              {activeItem?.parent && (
                <>
                  {' '}
                  »{' '}
                  <Box
                    component='a'
                    onClick={() => {
                      if (activeId.startsWith('nhom-')) return
                      const code = DOC_FUNCTIONS.find(fn => fn.anchor === activeId)?.code
                      const gid = code ? groupAnchorByFunctionCode.get(code) : undefined

                      if (gid) scrollToId(gid)
                    }}
                    sx={{ color: 'primary.main', cursor: 'pointer', fontWeight: 600, '&:hover': { textDecoration: 'underline' } }}
                  >
                    {activeItem.parent}
                  </Box>
                </>
              )}{' '}
              » <Box component='span' sx={{ color: 'text.primary', fontWeight: 600 }}>{activeItem?.label}</Box>
            </Typography>
            {prevNextHeader}
          </Stack>

          {searching && (
            <DocNote title={`Kết quả tìm kiếm “${query.trim()}”`}>
              <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                Tìm thấy {visibleFunctions.length}/{DOC_FUNCTIONS.length} chức năng. Các mục không khớp đã được ẩn
                khỏi nội dung và cây mục lục —{' '}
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
          <Stack
            direction='row'
            spacing={1}
            sx={{ display: { xs: 'flex', lg: 'none' }, overflowX: 'auto', pb: 1.25, mb: 1, maxWidth: '100%' }}
            useFlexGap
          >
            {[
              { id: 'tong-quan', label: 'Tổng quan' },
              { id: 'bat-dau-nhanh', label: 'Bắt đầu nhanh' },
              { id: 'quy-uoc-chung', label: 'Quy ước chung' },
              ...DOC_WORKFLOWS.map(w => ({ id: w.anchor, label: w.title.replace(/^Luồng [A-E] — /, '') })),
              ...MODULE_GROUPS.map(g => ({ id: `nhom-${g.codes[0].toLowerCase()}`, label: g.title })),
              { id: 'pham-vi-he-thong', label: 'Phạm vi' },
              { id: 'thuat-ngu', label: 'Thuật ngữ' },
              { id: 'xu-ly-su-co', label: 'Xử lý sự cố' },
              { id: 'cau-hoi-thuong-gap', label: 'FAQ' }
            ].map(item => (
              <Chip
                key={item.id}
                label={item.label}
                size='small'
                clickable
                color={activeId === item.id ? 'primary' : 'default'}
                variant={activeId === item.id ? 'filled' : 'outlined'}
                onClick={() => scrollToId(item.id)}
                sx={{ fontWeight: 600, whiteSpace: 'nowrap' }}
              />
            ))}
          </Stack>

          <Stack spacing={0}>
            {/* ── Tổng quan ─────────────────────────────────────────────────── */}
            <Box id='tong-quan' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h1' className='doc-heading' sx={{ fontWeight: 800, color: 'text.primary', fontSize: '2.15rem', lineHeight: 1.25, mt: 0.5 }}>
                Hướng dẫn sử dụng hệ thống ERP Txuq
                <Permalink id='tong-quan' />
              </Typography>
              <Typography sx={{ ...bodySx, fontSize: '1.06rem', mt: 1.5 }}>
                Hệ thống hoạch định nguồn lực doanh nghiệp (ERP) gồm các phân hệ kế toán, mua hàng, bán hàng,
                kho bãi, nhân sự — lương và bộ báo cáo kế toán trên một nền tảng thống nhất. Tài liệu này giới
                thiệu từng chức năng và hướng dẫn thao tác cụ thể trên giao diện: tổng quan hệ thống, thiết lập
                nền ban đầu, quy ước dùng chung, quy trình thao tác từng bước, các luồng nghiệp vụ đầu-cuối và
                cách xử lý sự cố thường gặp.
              </Typography>

              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Tổng quan hệ thống
                <Permalink id='tong-quan-he-thong' />
              </Typography>
              <Typography sx={bodySx}>
                Toàn bộ dữ liệu của doanh nghiệp nằm trên một hệ thống chung: hồ sơ nhân viên, đơn hàng, phiếu
                kho, hoá đơn, chứng từ thanh toán và sổ sách kế toán đều nhìn thấy nhau. Vì vậy một nghiệp vụ chỉ
                ghi nhận đúng một lần ở nơi phát sinh, rồi các phân hệ khác dùng lại chứng từ đó cho việc tiếp
                theo — đơn mua sinh phiếu nhập kho và hoá đơn mua, đơn bán sinh phiếu giao và hoá đơn bán, phiếu
                lương trả tiền qua sổ nhật ký, chứng từ thanh toán mới gắn được vào hoá đơn đã ghi sổ. Mọi thao
                tác đều được kiểm tra quy tắc trước khi ghi (bút toán có cân bằng không, còn tồn kho không, chứng
                từ đang ở trạng thái nào, ngày có thuộc kỳ đã khoá không…) nên khi bị chặn, hệ thống luôn hiện lý
                do cụ thể ngay dưới tiêu đề trang để sửa đúng điểm.
              </Typography>
              <Typography sx={{ ...bodySx, mt: 1.25 }}>
                Ba nguyên tắc xuyên suốt giúp đọc cả hệ thống:
              </Typography>
              <Box component='ul' sx={{ m: 0, mt: 1, pl: 3 }}>
                {[
                  'Chứng từ tự sinh, người dùng không tạo tay: xác nhận/phê duyệt một đơn mua sẽ tự sinh phiếu nhập nháp, xác nhận một đơn bán tự sinh phiếu giao nháp, lập hoá đơn chỉ lấy phần hàng đã nhận/đã giao và chưa lập hoá đơn, trả lương tự sinh chứng từ thanh toán cho từng dòng phải trả. Đừng tự nhập bút toán thay cho các bước này vì sẽ làm lệch liên kết giữa đơn, kho và sổ.',
                  'Tiền và hàng tách bạch: giao/nhập hàng xong là tồn kho đổi, nhưng hoá đơn phải lập riêng từ đơn; tiền thu/chi xong phải đối soát với hoá đơn thì hoá đơn mới hết nợ. Có hàng về kho chưa chắc đã có hoá đơn, có tiền về ngân hàng chưa chắc hoá đơn đã hết nợ — hai việc này không tự thay nhau.',
                  'Sửa sai có đường riêng theo trạng thái: chứng từ nháp sửa trực tiếp; chứng từ đã ghi sổ phải đưa về nháp trước (đối soát cũ vẫn giữ cho tới khi sửa số liệu nhạy cảm); phiếu kho đã hoàn thành sửa bằng phiếu trả ngược; hoá đơn đã chốt không sửa dòng trên giao diện hiện tại. Mỗi trang chức năng đều có bảng “Nút bấm theo trạng thái” cho biết lúc nào làm được việc gì.'
                ].map(item => (
                  <Box component='li' key={item} sx={{ ...bodySx, mb: 0.75, pl: 0.5 }}>
                    {item}
                  </Box>
                ))}
              </Box>
              <Typography sx={{ ...bodySx, mt: 1.25 }}>
                Tài liệu này đi theo đúng thứ tự menu trên ứng dụng. Mỗi chức năng gồm: cần chuẩn bị gì, mở ở
                đâu, nút bấm theo từng trạng thái, cách thao tác từng bước, các trường sửa được hay chỉ xem, làm
                xong sẽ thấy gì kèm chứng từ nào tự sinh ra, và các tình huống thường gặp.
              </Typography>
              <Typography sx={{ ...bodySx, mt: 1.25 }}>
                Hệ thống hiện có <strong>{DOC_FUNCTIONS.length} chức năng</strong> trên giao diện, chia thành{' '}
                {MODULE_GROUPS.length} phân hệ:
              </Typography>
              <Box component='ul' sx={{ m: 0, mt: 1, pl: 3 }}>
                {MODULE_GROUPS.map(group => (
                  <Box component='li' key={group.title} sx={{ ...bodySx, mb: 0.75, pl: 0.5 }}>
                    <Box
                      component='a'
                      onClick={() => scrollToId(`nhom-${group.codes[0].toLowerCase()}`)}
                      sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                    >
                      {group.title}
                    </Box>{' '}
                    — {group.note} ({group.codes.join(', ')}).
                  </Box>
                ))}
              </Box>
            </Box>

            {/* ── Bắt đầu nhanh ─────────────────────────────────────────────── */}
            <Box id='bat-dau-nhanh' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Bắt đầu nhanh
                <Permalink id='bat-dau-nhanh' />
              </Typography>
              <Typography sx={bodySx}>
                Trước khi phát sinh chứng từ đầu tiên, hãy thiết lập dữ liệu nền theo đúng thứ tự dưới đây. Bỏ qua
                bước nền là nguyên nhân phổ biến nhất của lỗi “không có dữ liệu để chọn” trên các form sau này.
              </Typography>
              <Box component='ol' sx={{ m: 0, mt: 1.5, pl: 3.25 }}>
                {SETUP_STEPS.map(step => (
                  <Box component='li' key={step.title} sx={{ ...bodySx, pl: 0.75, mb: 1.1, '&::marker': { fontWeight: 700, color: 'text.primary' } }}>
                    <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {step.title.replace(/^Bước \d+ — /, '')}.
                    </Box>{' '}
                    {step.detail}
                  </Box>
                ))}
              </Box>
            </Box>

            {/* ── Quy ước dùng chung ────────────────────────────────────────── */}
            <Box id='quy-uoc-chung' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Quy ước dùng chung
                <Permalink id='quy-uoc-chung' />
              </Typography>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Đọc danh sách chuẩn
                <Permalink id='doc-danh-sach' />
              </Typography>
              <Box component='ul' sx={{ m: 0, pl: 3 }}>
                {[
                  'Thanh công cụ luôn theo thứ tự: nút Tải lại → nút Tạo mới (ở các trang có tạo mới) → ô tìm kiếm → bộ lọc phụ (trạng thái, ngày…). Gõ tìm kiếm, hệ thống chờ một nhịp ngắn rồi mới tìm theo từ khoá mới nhất và đưa về trang đầu.',
                  'Chuyển trang diễn ra mượt mà: dữ liệu cũ mờ đi kèm vạch tiến trình nhỏ trong lúc tải trang mới. STT đếm liên tục qua các trang (trang 2 bắt đầu từ số tiếp theo), không phải mã của bản ghi. Cỡ trang thường là 20 dòng; Nhân viên 3 dòng/trang; Phiếu lương 3 phiếu mỗi trang trên tối đa 100 phiếu mới nhất (ngoại lệ riêng của trang này); Đối soát không phân trang mà tải tối đa 200 dòng còn mở mỗi lần. Nếu xoá/lưu trữ hết dòng cuối của một trang, hệ thống tự lùi về trang hợp lệ cuối cùng thay vì để bảng trống.',
                  'Bấm vào một dòng của bảng để mở chi tiết; sửa xong bấm Lưu (icon đĩa mềm ở đầu trang chi tiết). Ở các trang danh mục có công tắc “Hiển thị đã lưu trữ”: tắt là chỉ hiện bản ghi đang dùng, bật là hiện cả bản ghi đã ngừng dùng. Thùng rác ở trang danh mục là lưu trữ (ngưng dùng, giữ lịch sử), không phải xoá hẳn.',
                  'Cột Trạng thái ở danh sách là một khối nhỏ ôm sát chữ, hiện đúng chữ hệ thống cấp cho dòng đó nhưng đã ép về chữ thường (ví dụ draft, posted, purchase, done) — ở trang danh mục nó hiện true (đang dùng) hoặc false (đã lưu trữ). Đây là mã ngắn gọn, không phải câu tiếng Việt; bảng dịch ở mục ngay dưới giúp đọc nhanh. Ở trang chi tiết, cùng trạng thái được trình bày bằng thanh nhiều đoạn tiếng Việt dễ đọc hơn (ví dụ Nháp → Đã ghi sổ → Đã huỷ). Riêng trang Hoá đơn có thêm cột Thanh toán đã dịch sẵn tiếng Việt — đừng nhầm hai cột này.'
                ].map(item => (
                  <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                    {item}
                  </Box>
                ))}
              </Box>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Đọc mã trạng thái ở danh sách
                <Permalink id='doc-ma-trang-thai' />
              </Typography>
              <Typography sx={bodySx}>
                Cột Trạng thái ở danh sách hiện mã ngắn gọn bằng chữ thường. Bảng dưới đây dịch các mã thường gặp;
                ở trang chi tiết bạn sẽ thấy các trạng thái này được viết đầy đủ bằng tiếng Việt trên thanh trạng thái.
              </Typography>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1.5 }}>
                <TableBody>
                  {STATUS_CODE_GUIDE.map(item => (
                    <TableRow key={item.code}>
                      <TableCell sx={{ width: 120, verticalAlign: 'top', fontWeight: 700, color: 'primary.main' }}>{item.code}</TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.94rem', verticalAlign: 'top' }}>{item.meaning}</TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.94rem', verticalAlign: 'top', color: 'text.secondary' }}>{item.where}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Ý nghĩa các nút
                <Permalink id='y-nghia-nut' />
              </Typography>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider' }}>
                <TableBody>
                  {[
                    { icon: 'tabler-device-floppy', text: 'Lưu — ghi dữ liệu đang nhập (một số trang còn có Ghi sổ riêng bằng icon ổ khoá).' },
                    { icon: 'tabler-lock', text: 'Ghi sổ — khoá chứng từ thành sổ chính thức và cấp số chứng từ.' },
                    { icon: 'tabler-arrow-back-up', text: 'Đưa về nháp / Đặt lại — mở lại chứng từ để sửa, đối soát cũ vẫn giữ tới khi sửa số liệu nhạy cảm.' },
                    { icon: 'tabler-ban', text: 'Huỷ — chuyển chứng từ sang đã huỷ (thường có hộp thoại xác nhận).' },
                    { icon: 'tabler-trash', text: 'Xoá hẳn (chứng từ đã huỷ) hoặc Lưu trữ ngừng dùng (danh mục) tuỳ ngữ cảnh.' },
                    { icon: 'tabler-refresh', text: 'Tải lại — tải lại dữ liệu mới nhất của trang hiện tại.' },
                    { icon: 'tabler-send', text: 'Gửi — gửi yêu cầu báo giá/báo giá cho đối tác (chuyển sang trạng thái Đã gửi).' },
                    { icon: 'tabler-check', text: 'Xác nhận — xác nhận đơn hàng, xác nhận phiếu kho, phê duyệt, hoặc ghi sổ chứng từ thanh toán (tuỳ trang).' },
                    { icon: 'tabler-clock', text: 'Yêu cầu phê duyệt — chuyển đơn mua sang chờ cấp duyệt.' },
                    { icon: 'tabler-user-check', text: 'Phê duyệt — cấp duyệt đồng ý, đơn mua được xác nhận luôn.' },
                    { icon: 'tabler-file-invoice', text: 'Tạo hoá đơn — lập hoá đơn bán/mua từ đơn đã xác nhận.' },
                    { icon: 'tabler-plus', text: 'Tạo mới — mở form trống để lập chứng từ/hồ sơ mới.' },
                    { icon: 'tabler-arrow-left', text: 'Quay lại — về đúng danh sách đã mở chi tiết này.' }
                  ].map(item => (
                    <TableRow key={item.icon}>
                      <TableCell sx={{ width: 64, textAlign: 'center' }}>
                        <i className={item.icon} style={{ fontSize: 19 }} />
                      </TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.94rem' }}>{item.text}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <DocNote title='Lưu ý'>
                <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                  Mọi nút icon đều có tooltip khi rê chuột và nhãn trợ năng tường minh. Panel “Lịch sử trên trang” ở
                  bên phải các màn hình chức năng ghi lại thao tác của bạn ngay trên trang đó trong phiên trình
                  duyệt — kéo viền dọc để chỉnh độ rộng (240–640px), đóng/mở bằng nút ở góc phải hàng tiêu đề.
                  Riêng bốn trang Báo cáo kế toán không có panel này.
                </Typography>
              </DocNote>
            </Box>

            {/* ── Luồng nghiệp vụ ───────────────────────────────────────────── */}
            {DOC_WORKFLOWS.map(workflow => (
              <Box key={workflow.anchor} id={workflow.anchor} sx={{ scrollMarginTop: 88 }}>
                <Typography component='h2' className='doc-heading' sx={h2Sx}>
                  {workflow.title}
                  <Permalink id={workflow.anchor} />
                </Typography>
                <Typography sx={bodySx}>{workflow.summary}</Typography>
                <Box component='ol' sx={{ m: 0, mt: 1.5, pl: 3.25 }}>
                  {workflow.steps.map(step => (
                    <Box component='li' key={step.title} sx={{ ...bodySx, pl: 0.75, mb: 1.1, '&::marker': { fontWeight: 700, color: 'text.primary' } }}>
                      <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {step.title.replace(/^\d+\.\s*/, '')}.
                      </Box>{' '}
                      {step.detail}
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}

            {/* ── Từng chức năng theo nhóm ──────────────────────────────────── */}
            {MODULE_GROUPS.map(group => {
              const fns = group.codes
                .map(code => functionByCode.get(code))
                .filter((fn): fn is DocFunction => Boolean(fn))
                .filter(fn => visibleCodes.has(fn.code))

              if (searching && fns.length === 0) return null

              return (
                <Box key={group.title} id={`nhom-${group.codes[0].toLowerCase()}`} sx={{ scrollMarginTop: 88 }}>
                  <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 7 }}>
                    {group.title}
                    <Permalink id={`nhom-${group.codes[0].toLowerCase()}`} />
                  </Typography>
                  <Typography sx={bodySx}>{group.note}</Typography>
                  <Stack spacing={0}>{fns.map(renderFunctionArticle)}</Stack>
                </Box>
              )
            })}

            {searching && visibleFunctions.length === 0 && (
              <DocNote title='Không có kết quả phù hợp' tone='warning'>
                <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                  Không tìm thấy chức năng nào khớp “{query.trim()}”. Thử từ khoá khác (ví dụ: “kho”, “lương”, “hoá
                  đơn”) hoặc xoá bộ lọc để xem toàn bộ tài liệu.
                </Typography>
              </DocNote>
            )}

            {/* ── Phạm vi hệ thống ──────────────────────────────────────────── */}
            <Box id='pham-vi-he-thong' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Phạm vi hệ thống — phần chưa có trên giao diện
                <Permalink id='pham-vi-he-thong' />
              </Typography>
              <Typography sx={bodySx}>
                Hệ thống đã có sẵn nhiều năng lực nghiệp vụ dưới đây ở tầng xử lý dữ liệu nền, nhưng giao diện
                hiện tại chưa mở màn hình/nút riêng cho chúng để bạn tự thao tác. Khi gặp các nghiệp vụ này, hãy
                hiểu là “chưa thao tác được trên giao diện hiện tại” chứ không phải “hệ thống không có chức
                năng” — và đừng cố thực hiện bằng các nút khác trên màn hình (ví dụ tự nhập bút toán thay cho
                phiếu phân bổ chi phí mua hàng) vì có thể làm lệch số liệu kho/sổ. Những việc này cần quản trị
                hệ thống xử lý hoặc chờ bổ sung màn hình.
              </Typography>
              {SYSTEM_SCOPE_GROUPS.map((group, groupIndex) => (
                <Box key={group.title}>
                  <Typography component='h3' className='doc-heading' sx={h3Sx}>
                    {group.title}
                    <Permalink id={`pham-vi-${groupIndex + 1}`} />
                  </Typography>
                  <Box component='ul' sx={{ m: 0, pl: 3 }}>
                    {group.items.map(item => (
                      <Box component='li' key={item} sx={{ ...bodySx, pl: 0.5, mb: 0.6 }}>
                        {item}
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
            </Box>

            {/* ── Thuật ngữ ─────────────────────────────────────────────────── */}
            <Box id='thuat-ngu' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Thuật ngữ nghiệp vụ
                <Permalink id='thuat-ngu' />
              </Typography>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1 }}>
                <TableBody>
                  {GLOSSARY.map(item => (
                    <TableRow key={item.term}>
                      <TableCell sx={{ width: 210, verticalAlign: 'top', fontWeight: 700, color: 'primary.main' }}>{item.term}</TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.94rem', verticalAlign: 'top' }}>{item.meaning}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>

            {/* ── Xử lý sự cố ───────────────────────────────────────────────── */}
            <Box id='xu-ly-su-co' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Xử lý sự cố thường gặp
                <Permalink id='xu-ly-su-co' />
              </Typography>
              {TROUBLESHOOTING.map((item, index) => (
                <Box key={item.question} id={`su-co-${index + 1}`} sx={{ scrollMarginTop: 88 }}>
                  <Typography component='h3' className='doc-heading' sx={h3Sx}>
                    {item.question}
                    <Permalink id={`su-co-${index + 1}`} />
                  </Typography>
                  <Typography sx={bodySx}>{item.answer}</Typography>
                </Box>
              ))}
            </Box>

            {/* ── FAQ ───────────────────────────────────────────────────────── */}
            <Box id='cau-hoi-thuong-gap' sx={{ scrollMarginTop: 88 }}>
              <Typography component='h2' className='doc-heading' sx={h2Sx}>
                Câu hỏi thường gặp
                <Permalink id='cau-hoi-thuong-gap' />
              </Typography>
              {FAQS.map((item, index) => (
                <Box key={item.question} id={`faq-${index + 1}`} sx={{ scrollMarginTop: 88 }}>
                  <Typography component='h3' className='doc-heading' sx={h3Sx}>
                    {item.question}
                    <Permalink id={`faq-${index + 1}`} />
                  </Typography>
                  <Typography sx={bodySx}>{item.answer}</Typography>
                </Box>
              ))}
              <DocNote title='Cần hỗ trợ thêm?'>
                <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                  Chưa tìm thấy câu trả lời? Hãy ghi rõ màn hình, thao tác đã làm và dòng thông báo lỗi (nếu có) khi
                  liên hệ bộ phận hỗ trợ — các thông tin này giúp chẩn đoán chính xác và nhanh nhất.
                </Typography>
              </DocNote>
            </Box>

            {/* Footer kiểu Odoo: previous/next hai đầu */}
            <Divider sx={{ mt: 7, mb: 3 }} />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent='space-between'>
              {prevItem ? (
                <Box
                  onClick={() => scrollToId(prevItem.id)}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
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
                  onClick={() => scrollToId(nextItem.id)}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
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
                  onClick={() => scrollToId('tong-quan')}
                  sx={{
                    cursor: 'pointer',
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: 2,
                    p: 2,
                    flex: 1,
                    textAlign: 'right',
                    '&:hover': { borderColor: 'primary.main', bgcolor: 'action.hover' }
                  }}
                >
                  <Typography variant='overline' sx={{ color: 'text.secondary', fontWeight: 700 }}>
                    Về đầu trang
                  </Typography>
                  <Typography sx={{ fontWeight: 700, color: 'primary.main' }}>Tổng quan hệ thống ↑</Typography>
                </Box>
              )}
            </Stack>
            <Typography variant='body2' sx={{ mt: 3.5, textAlign: 'center', fontSize: '0.88rem', color: 'text.primary' }}>
              Txuq ERP — Tài liệu hướng dẫn sử dụng · Nội dung bám theo các màn hình và nghiệp vụ hiện đang vận hành trên hệ thống.
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}

export default TaiLieu
