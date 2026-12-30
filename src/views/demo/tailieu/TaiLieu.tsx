'use client'

// VI: Trang tài liệu hướng dẫn sử dụng chính thức (/demo/tailieu), từ 2026-12-28 là bản NHIỀU TRANG LỚN
//     riêng lẻ (thay bản một trang dài cũ, trước đó phát triển tại /demo/tailieumoi nay đã xoá): panel trái
//     (350px) là mục lục các trang lớn, bấm trang nào thì cột content chỉ hiển thị trang lớn đó; panel phải
//     (350px, từ xl) là các mục con trong trang lớn đang xem, cuộn content thì mục con đang hiển thị nổi
//     bật, bấm mục con thì content cuộn đến đúng mục đó. Nội dung nằm ở docsData.ts + docsTechData.ts cùng
//     thư mục này; các khối render bài viết (mục đích/bước thao tác/bảng trường/luồng/sơ đồ/khối kỹ thuật...)
//     giữ nguyên cơ chế render. Không còn hàng breadcrumb dính ở đầu content (panel trái đã thể hiện điều
//     hướng). Trang nằm trong (blank-layout-pages) nên KHÔNG dùng layout dashboard chung; header tài liệu
//     không có nút In trang hay nút "Mở ứng dụng ERP".
// EN: Official user-guide documentation page (/demo/tailieu), since 2026-12-28 the MULTIPLE-LARGE-PAGES
//     version (replacing the old one-long-page version, developed earlier at /demo/tailieumoi, now removed):
//     the left panel (350px) is the table of contents of the large pages; clicking one shows only that large
//     page in the content column; the right panel (350px, from xl) lists the sub-items inside the page being
//     viewed, scrolling highlights the one on display, clicking one scrolls the content to it. Content lives
//     in docsData.ts + docsTechData.ts in this folder; the article renderers (purpose/steps/field
//     tables/workflows/diagrams/technical block...) keep their rendering mechanism. No sticky breadcrumb row
//     at the top of the content (the left panel already shows navigation). Still in (blank-layout-pages) with
//     its own Odoo-docs header, no Print / "Open ERP app" buttons.
// VI: Từ 2026-12-29, lề ngang/dọc khi chưa có panel trái (dưới lg: xs/sm/md) dùng đúng
//     themeConfig.layoutPadding (18px), khớp lề khối nội dung của các trang ứng dụng (bút toán, nhân sự...)
//     và không nhảy lề ở điểm gãy md = 900px (trước đây 8px/10px ở xs rồi vọt lên 24px ở md).
// EN: Since 2026-12-29, margins while the left panel is absent (below lg: xs/sm/md) use
//     themeConfig.layoutPadding (18px), matching the app pages' content margin (journal, employees...)
//     with no margin jump at the md = 900px breakpoint (previously 8px/10px at xs, then 24px at md).

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { useParams } from 'next/navigation'

import Box from '@mui/material/Box'
import Chip from '@mui/material/Chip'
import Collapse from '@mui/material/Collapse'
import Divider from '@mui/material/Divider'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import Stack from '@mui/material/Stack'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import { useTheme } from '@mui/material/styles'

// Config Imports
import themeConfig from '@configs/themeConfig'

// Component Imports
import LanguageDropdown from '@components/layout/shared/LanguageDropdown'
import ModeDropdown from '@components/layout/shared/ModeDropdown'

import { getDocumentTitleLabel } from '@/utils/userHistory'

import {
  DOC_FUNCTIONS,
  DOC_WORKFLOWS,
  FAQS,
  GLOSSARY,
  MODULE_GROUPS,
  SETUP_STEPS,
  STATUS_CODE_GUIDE,
  SYSTEM_MAP,
  SYSTEM_MAP_NOTE,
  SYSTEM_SCOPE_GROUPS,
  TROUBLESHOOTING,
  type DocDiagramNode,
  type DocFunction
} from './docsData'
import { DOC_TECH } from './docsTechData'

// VI: Lề chuẩn của các trang ứng dụng (StyledMain / StyledHeader dùng themeConfig.layoutPadding), áp cho
//     hàng header, ô tìm kiếm và cột nội dung của trang tài liệu khi chưa có panel (dưới lg: xs/sm/md).
// EN: Standard margin of the app pages (StyledMain / StyledHeader use themeConfig.layoutPadding), applied to
//     the docs header, search box and content column while no panel is shown (below lg: xs/sm/md).
const MOBILE_MARGIN = `${themeConfig.layoutPadding}px`

const scrollToId = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const functionByCode = new Map(DOC_FUNCTIONS.map(fn => [fn.code, fn] as const))

// VI: Các mục con của một trang lớn để panel phải hiển thị: id là neo của đúng tiêu đề con trong cột
//     nội dung, depth 1 là mục con cấp dưới (các mục H4 trong khối Chi tiết kỹ thuật). Điều kiện hiện
//     từng mục con bám đúng điều kiện render của khối tương ứng trong renderFunctionArticle/
//     renderTechSection để panel phải không liệt kê mục không có trên trang.
// EN: Sub-items of a large page for the right panel: id anchors the exact sub-heading in the content
//     column; depth 1 marks a deeper sub-item (the H4s inside the Technical details block). Each item's
//     condition mirrors the corresponding renderer's condition so the panel never lists absent sections.
type DocSubItem = { id: string; label: string; depth?: number }

const getSubItems = (sectionId: string): DocSubItem[] => {
  if (sectionId === 'tong-quan') {
    return [
      { id: 'tong-quan-he-thong', label: 'Tổng quan hệ thống' },
      { id: 'he-thong-xu-ly-nhung-nghiep-vu-gi', label: 'Hệ thống xử lý những nghiệp vụ gì' },
      { id: 'ban-do-luong-chinh', label: 'Bản đồ luồng chính' },
      { id: 'ket-luan-tong-quan', label: 'Hệ thống mang lại gì' },
      { id: 'cac-phan-he-tren-menu', label: 'Các phân hệ chính' }
    ]
  }

  if (sectionId === 'quy-uoc-chung') {
    return [
      { id: 'doc-danh-sach', label: 'Đọc danh sách chuẩn' },
      { id: 'cach-he-thong-tinh-so', label: 'Cách hệ thống tính số, ai tính, trang nào cho ra kết quả' },
      { id: 'doc-ma-trang-thai', label: 'Đọc mã trạng thái ở danh sách' },
      { id: 'y-nghia-nut', label: 'Ý nghĩa các nút' }
    ]
  }

  const workflow = DOC_WORKFLOWS.find(w => w.anchor === sectionId)

  if (workflow) {
    return workflow.diagram && workflow.diagram.length > 0 ? [{ id: `${workflow.anchor}-so-do-nghiep-vu`, label: 'Sơ đồ nghiệp vụ' }] : []
  }

  const fn = DOC_FUNCTIONS.find(f => f.anchor === sectionId)

  if (fn) {
    const items: DocSubItem[] = []

    if (fn.prerequisites && fn.prerequisites.length > 0) items.push({ id: `${fn.anchor}-chuan-bi-truoc`, label: 'Cần chuẩn bị trước' })
    if (fn.actions && fn.actions.length > 0) items.push({ id: `${fn.anchor}-nut-theo-trang-thai`, label: 'Nút bấm theo trạng thái' })
    items.push({ id: `${fn.anchor}-cach-thao-tac`, label: 'Cách thao tác' })
    if (fn.fields && fn.fields.length > 0) items.push({ id: `${fn.anchor}-cac-truong-quan-trong`, label: 'Các trường quan trọng, sửa được hay chỉ xem' })
    items.push({ id: `${fn.anchor}-khi-nao-dung`, label: 'Khi nào dùng' })
    if (fn.outcome) items.push({ id: `${fn.anchor}-lam-xong-se-thay-gi`, label: 'Làm xong sẽ thấy gì' })
    if (fn.impacts && fn.impacts.length > 0) items.push({ id: `${fn.anchor}-anh-huong-toi-dau`, label: 'Chức năng này ảnh hưởng tới đâu' })
    if (fn.scenario) items.push({ id: `${fn.anchor}-vi-du-minh-hoa`, label: 'Ví dụ minh họa' })
    if (fn.examples && fn.examples.length > 0) items.push({ id: `${fn.anchor}-tinh-huong-thuong-gap`, label: 'Tình huống thường gặp' })
    items.push({ id: `${fn.anchor}-luu-y-quy-tac`, label: 'Lưu ý, quy tắc cần nhớ' })
    if (fn.limits.length > 0) items.push({ id: `${fn.anchor}-gioi-han`, label: 'Giới hạn hiện tại' })

    const tech = DOC_TECH[fn.code]

    if (tech) {
      items.push({ id: `${fn.anchor}-chi-tiet-ky-thuat`, label: 'Chi tiết kỹ thuật' })
      if (tech.screens.length > 0) items.push({ id: `${fn.anchor}-dieu-huong`, label: 'Điều hướng & màn hình', depth: 1 })
      if (tech.wireframe) items.push({ id: `${fn.anchor}-giao-dien`, label: 'Giao diện', depth: 1 })
      if (tech.processDiagrams.length > 0) items.push({ id: `${fn.anchor}-so-do-xu-ly`, label: 'Sơ đồ xử lý', depth: 1 })
      if (tech.api.length > 0) items.push({ id: `${fn.anchor}-api-su-dung`, label: 'API sử dụng', depth: 1 })
      if (tech.files.length > 0) items.push({ id: `${fn.anchor}-thanh-phan-file`, label: 'Thành phần & file chính', depth: 1 })
      if (tech.quickCheck) items.push({ id: `${fn.anchor}-kiem-chung-nhanh`, label: 'Kiểm chứng nhanh', depth: 1 })
    }

    return items
  }

  if (sectionId === 'pham-vi-he-thong') {
    return SYSTEM_SCOPE_GROUPS.map((group, index) => ({ id: `pham-vi-${index + 1}`, label: group.title }))
  }

  if (sectionId === 'xu-ly-su-co') {
    return TROUBLESHOOTING.map((item, index) => ({ id: `su-co-${index + 1}`, label: item.question }))
  }

  if (sectionId === 'cau-hoi-thuong-gap') {
    return FAQS.map((item, index) => ({ id: `faq-${index + 1}`, label: item.question }))
  }

  return []
}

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

// VI: Dấu ¶ permalink hiện khi rê chuột trên tiêu đề, kiểu Sphinx của Odoo.
// EN: The ¶ permalink shown on heading hover, Sphinx-style from Odoo docs.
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
      // VI: Neo nằm trên thẻ permalink này (nằm trong tiêu đề) nên mốc cuộn phải đặt tại đây, đặt ở
      //     Typography tiêu đề không có tác dụng khi cuộn theo neo, tiêu đề sẽ dính sát mép trên và
      //     bị header dính che mất. Mốc 78px = header 57px + viền 1px + khoảng thở; màn xs hàng header cao
      //     48px và không còn hàng tìm kiếm riêng nên mốc 81.5px.
      // EN: The anchor lives on this permalink element (inside the heading), so the scroll margin must
      //     be here, setting it on the heading Typography has no effect when scrolling to the anchor,
      //     and the heading would stick to the top edge hidden under the sticky header. 78px = 57px
      //     header + 1px border + breathing room; on xs the header row is 48px tall with no separate search
      //     row, so 81.5px.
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

// VI: Chuỗi điều hướng menu kiểu Odoo: "Kế toán › Nghiệp vụ › Bút toán".
// EN: Odoo-style menu navigation path: "Accounting › Operations › Journal Entries".
const MenuPath = ({ path }: { path: string }) => (
  <Typography component='span' sx={{ fontWeight: 600 }}>
    {path.split('›').map((part, index, arr) => (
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

// VI: Sơ đồ nghiệp vụ dạng trục dọc đánh số theo thứ tự xử lý: mỗi bước một hàng trong một khung thống nhất,
//     vòng tròn số trên đường kẻ dọc nối các bước, nhánh phụ hiện dạng viên nhỏ dưới mô tả. Trình bày theo
//     chiều dọc để mô tả dài không bị ép trong hộp hẹp và thứ tự đọc không đổi theo bề rộng màn hình.
//     Thuần trình bày từ dữ liệu (docsData), không thêm thư viện vẽ sơ đồ.
// EN: Business diagram as a numbered vertical timeline in processing order: one row per step inside a single
//     frame, number badges on a vertical rail joining the steps, side branches as small pills under the caption.
//     The vertical layout keeps long captions readable at full width and the reading order independent of
//     screen width. Pure presentation from docsData, no diagram library added.
const BusinessDiagram = ({ nodes }: { nodes: DocDiagramNode[] }) => {
  const theme = useTheme()

  return (
    <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, bgcolor: 'background.paper', px: { xs: 1.75, sm: 2.25 }, py: 2.25, mt: 1.5 }}>
      {nodes.map((node, index) => {
        const isLast = index === nodes.length - 1

        return (
          <Box key={`${node.title}-${index}`} sx={{ display: 'flex', gap: 1.5 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <Box
                component='span'
                sx={{
                  width: 26,
                  height: 26,
                  borderRadius: '50%',
                  flexShrink: 0,
                  bgcolor: isLast ? 'success.main' : theme.palette.primary.main,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.8rem',
                  fontWeight: 800
                }}
              >
                {index + 1}
              </Box>
              {!isLast && <Box sx={{ width: 2, flex: 1, bgcolor: 'divider', my: 0.5 }} />}
            </Box>
            <Box sx={{ flex: 1, minWidth: 0, pb: isLast ? 0 : 2.75, pt: 0.25 }}>
              <Typography sx={{ fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.45, color: 'text.primary' }}>{node.title}</Typography>
              {node.caption && (
                <Typography sx={{ mt: 0.35, fontSize: '0.89rem', lineHeight: 1.6, color: 'text.secondary' }}>{node.caption}</Typography>
              )}
              {node.branch && (
                <Box
                  component='span'
                  sx={{
                    display: 'inline-block',
                    mt: 0.85,
                    px: 1.1,
                    py: 0.45,
                    border: '1px dashed',
                    borderColor: 'divider',
                    borderRadius: 999,
                    bgcolor: 'action.hover',
                    fontSize: '0.82rem',
                    lineHeight: 1.45,
                    color: 'text.secondary'
                  }}
                >
                  ↳ {node.branch}
                </Box>
              )}
            </Box>
          </Box>
        )
      })}
    </Box>
  )
}

// VI: Sơ đồ xử lý (khối kỹ thuật, Phần A mục 6) vẽ lại bằng MUI từ nguyên văn Mermaid trong docsTechData:
//     sơ đồ tuần tự thành luồng dọc người gửi → mũi tên (đi/về/tự) → nội dung (chip method GET/POST… khi có),
//     khối loop/alt/opt/else thành hàng nhãn thụt cấp; sơ đồ trạng thái thành chuỗi chuyển trạng thái.
//     Nguyên văn Mermaid vẫn xem được trong mục thu gọn bên dưới để đối chiếu nguyên bản của đặc tả.
// EN: Processing diagram (technical block, Part A item 6) re-rendered with MUI from the raw Mermaid text in
//     docsTechData: sequence diagrams become a vertical sender → arrow → content flow (method chips, loop/alt/opt
//     blocks as indented label rows); the state diagram becomes a transition chain. The raw Mermaid stays
//     available in a collapsed section below for reference.
type ProcessRow =
  | { kind: 'msg'; from: string; to: string; text: string; dashed: boolean; depth: number }
  | { kind: 'block'; text: string; depth: number }
  | { kind: 'transition'; from: string; to: string; text: string }

const parseProcessDiagram = (source: string): { rows: ProcessRow[]; participants: string[]; labels: Record<string, string> } | null => {
  const lines = source.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
  const participants: string[] = []
  const labels: Record<string, string> = {}

  const ensure = (alias: string, label?: string) => {
    if (!participants.includes(alias)) participants.push(alias)
    if (label && !labels[alias]) labels[alias] = label
  }

  if (lines[0]?.startsWith('stateDiagram')) {
    const rows: ProcessRow[] = []

    lines.slice(1).forEach(line => {
      const match = line.match(/^(\[\*\]|\S+)\s*-->\s*(\[\*\]|\S+)(?:\s*:\s*(.+))?$/)

      if (match) rows.push({ kind: 'transition', from: match[1], to: match[2], text: match[3] ?? '' })
    })

    return rows.length > 0 ? { rows, participants, labels } : null
  }

  if (!lines[0]?.startsWith('sequenceDiagram')) return null

  const rows: ProcessRow[] = []
  let depth = 0

  lines.slice(1).forEach(line => {
    const participant = line.match(/^participant\s+(\S+)(?:\s+as\s+(.+))?$/)

    if (participant) {
      ensure(participant[1], participant[2])

      return
    }

    const block = line.match(/^(loop|alt|opt)\s+(.+)$/)

    if (block) {
      const prefix = block[1] === 'loop' ? 'Lặp lại' : block[1] === 'alt' ? 'Trường hợp' : 'Tuỳ chọn'

      rows.push({ kind: 'block', text: `${prefix}: ${block[2]}`, depth })
      depth += 1

      return
    }

    const otherwise = line.match(/^else\b\s*(.*)$/)

    if (otherwise) {
      rows.push({ kind: 'block', text: `Hoặc: ${otherwise[1]}`, depth: Math.max(0, depth - 1) })

      return
    }

    if (line === 'end') {
      depth = Math.max(0, depth - 1)

      return
    }

    const message = line.match(/^([A-Za-z0-9_]+)\s*(-->>|->>)\s*([A-Za-z0-9_]+)\s*:\s*(.+)$/)

    if (message) {
      ensure(message[1])
      ensure(message[3])
      rows.push({ kind: 'msg', from: message[1], to: message[3], text: message[4], dashed: message[2] === '-->>', depth })
    }
  })

  return rows.some(row => row.kind === 'msg') ? { rows, participants, labels } : null
}

const METHOD_COLORS: Record<string, 'success' | 'primary' | 'warning' | 'error' | 'info'> = {
  GET: 'success',
  POST: 'primary',
  PUT: 'warning',
  DELETE: 'error',
  PATCH: 'info'
}

const ProcessDiagramFallbackView = ({ diagram }: { diagram: string }) => {
  const theme = useTheme()
  const parsed = useMemo(() => parseProcessDiagram(diagram), [diagram])

  const rawPreSx = {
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

  if (!parsed) {
    return (
      <Box component='pre' sx={rawPreSx}>
        {diagram}
      </Box>
    )
  }

  const colorOf = (alias: string) => {
    if (alias === 'FE') return theme.palette.primary.main
    if (alias === 'BE') return theme.palette.success.main
    if (alias === '[*]') return theme.palette.text.secondary

    return [theme.palette.warning.main, theme.palette.info.main, theme.palette.secondary.main][
      Math.max(0, parsed.participants.indexOf(alias)) % 3
    ]
  }

  const ParticipantChip = ({ alias, side }: { alias: string; side?: 'target' }) => (
    <Box
      title={parsed.labels[alias] ?? alias}
      sx={{
        flexShrink: 0,
        display: { xs: side === 'target' ? 'none' : 'flex', md: 'flex' },
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0.5,
        width: { xs: 72, sm: 104 },
        minWidth: 0,
        px: 0.75,
        py: 0.5,
        border: '1px solid',
        borderColor: colorOf(alias),
        borderRadius: 1.5,
        bgcolor: 'background.paper'
      }}
    >
      <Box component='span' sx={{ flexShrink: 0, width: 8, height: 8, borderRadius: '50%', bgcolor: colorOf(alias) }} />
      <Typography
        sx={{ fontSize: '0.78rem', fontWeight: 700, lineHeight: 1.3, color: 'text.primary', textAlign: 'center', overflowWrap: 'anywhere' }}
      >
        {alias === '[*]' ? (side === 'target' ? 'Kết thúc' : 'Bắt đầu') : alias}
      </Typography>
    </Box>
  )

  return (
    <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: { xs: 1.25, sm: 1.75 }, mt: 1.25, bgcolor: 'background.paper' }}>
      {parsed.participants.length > 0 && (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 1.25 }}>
          {parsed.participants.map(alias => (
            <ParticipantChip key={alias} alias={alias} />
          ))}
          <Typography sx={{ alignSelf: 'center', fontSize: '0.8rem', color: 'text.secondary' }}>
            mũi tên liền là lời gọi đi, mũi tên đứt/rẽ trái là kết quả trả về
          </Typography>
        </Box>
      )}
      <Stack spacing={0.25}>
        {parsed.rows.map((row, index) => {
          if (row.kind === 'block') {
            return (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.75,
                  ml: row.depth * 2,
                  mt: index > 0 ? 0.5 : 0,
                  px: 1,
                  py: 0.6,
                  borderLeft: '3px dashed',
                  borderColor: 'primary.main',
                  bgcolor: 'action.hover',
                  borderRadius: '0 6px 6px 0'
                }}
              >
                <i className='tabler-repeat' style={{ fontSize: 15, color: theme.palette.primary.main, flexShrink: 0 }} />
                <Typography sx={{ fontSize: '0.85rem', fontStyle: 'italic', color: 'text.secondary', overflowWrap: 'anywhere' }}>{row.text}</Typography>
              </Box>
            )
          }

          if (row.kind === 'transition') {
            return (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, py: 0.35 }}>
                <ParticipantChip alias={row.from} />
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexShrink: 0, color: 'primary.main' }}>
                  <i className='tabler-arrow-right' style={{ fontSize: 17 }} />
                </Box>
                <Typography sx={{ flex: 1, minWidth: 0, fontSize: '0.88rem', lineHeight: 1.55, overflowWrap: 'anywhere' }}>{row.text}</Typography>
                <ParticipantChip alias={row.to} side='target' />
              </Box>
            )
          }

          const fromIndex = parsed.participants.indexOf(row.from)
          const toIndex = parsed.participants.indexOf(row.to)
          const self = row.from === row.to
          const methodMatch = row.text.match(/^(GET|POST|PUT|DELETE|PATCH)\s+(.*)$/)

          return (
            <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, py: 0.35, ml: row.depth * 2 }}>
              <ParticipantChip alias={row.from} />
              <Box
                component='i'
                className={self ? 'tabler-refresh' : toIndex >= fromIndex ? 'tabler-arrow-right' : 'tabler-arrow-left'}
                style={{
                  fontSize: 17,
                  flexShrink: 0,
                  color: colorOf(row.from),
                  opacity: row.dashed ? 0.65 : 1
                }}
              />
              <Typography sx={{ flex: 1, minWidth: 0, fontSize: '0.88rem', lineHeight: 1.55, overflowWrap: 'anywhere' }}>
                {methodMatch ? (
                  <>
                    {/* VI: Nhãn method dùng span inline thay Chip (Chip render div, div trong Typography/p gây lỗi hydration).
                        EN: Method label is an inline span instead of Chip (Chip renders a div, div inside Typography/p breaks hydration). */}
                    <Box
                      component='span'
                      sx={{
                        display: 'inline-block',
                        px: 0.75,
                        py: 0.15,
                        mr: 0.75,
                        borderRadius: 1,
                        bgcolor: `${METHOD_COLORS[methodMatch[1]]}.main`,
                        color: `${METHOD_COLORS[methodMatch[1]]}.contrastText`,
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        lineHeight: 1.4,
                        verticalAlign: 'middle'
                      }}
                    >
                      {methodMatch[1]}
                    </Box>
                    {methodMatch[2]}
                  </>
                ) : (
                  row.text
                )}
              </Typography>
              <ParticipantChip alias={row.to} side='target' />
            </Box>
          )
        })}
      </Stack>
      <Box component='details' sx={{ mt: 1.25 }}>
        <Box component='summary' sx={{ cursor: 'pointer', fontSize: '0.85rem', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
          Xem nguyên văn Mermaid
        </Box>
        <Box component='pre' sx={rawPreSx}>
          {diagram}
        </Box>
      </Box>
    </Box>
  )
}

// VI: Sơ đồ xử lý vẽ thật bằng thư viện Mermaid (SVG: trục lifeline của từng participant, mũi tên, khung loop/alt),
//     nạp động khi gắn component; vẽ quá 10 giây hoặc lỗi (nội dung đặc biệt Mermaid không parse được) thì rơi về
//     ProcessDiagramFallbackView bên trên thay vì treo. Nguyên văn vẫn ở mục thu gọn dưới sơ đồ.
// EN: Processing diagram truly rendered with the Mermaid library (SVG lifelines, arrows, loop/alt frames), dynamically
//     imported on mount; renders slower than 10s or failures fall back to ProcessDiagramFallbackView above instead of
//     hanging. The raw text remains in the collapsed section below.
let mermaidReadyMode = ''

const ProcessDiagramView = ({ diagram }: { diagram: string }) => {
  const theme = useTheme()
  const reactId = useId().replace(/[^A-Za-z0-9]/g, '')
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)
  const mode = theme.palette.mode

  useEffect(() => {
    let cancelled = false

    ;(async () => {
      try {
        const mod = await import('mermaid')
        const mermaid = mod.default ?? mod

        if (mermaidReadyMode !== mode) {
          mermaid.initialize({
            startOnLoad: false,
            securityLevel: 'strict',
            theme: mode === 'dark' ? 'dark' : 'default',
            themeVariables: { fontFamily: theme.typography.fontFamily }
          })
          mermaidReadyMode = mode
        }

        const rendered = await Promise.race([
          mermaid.render(`mmd-${reactId}`, diagram),
          new Promise<never>((_, reject) => setTimeout(() => reject(new Error('mermaid render timeout')), 10000))
        ])

        if (!cancelled) setSvg(rendered.svg)
      } catch {
        if (!cancelled) setFailed(true)
      }
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode])

  if (failed) return <ProcessDiagramFallbackView diagram={diagram} />

  const rawPreSx = {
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

  return (
    <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, p: { xs: 1.25, sm: 1.75 }, mt: 1.25, bgcolor: 'background.paper' }}>
      {svg ? (
        <Box
          sx={{
            overflowX: 'auto',
            textAlign: 'center',
            '& svg': { maxWidth: 'none', minWidth: 560, height: 'auto' }
          }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <Box sx={{ minHeight: 120, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Typography sx={{ fontSize: '0.88rem', color: 'text.secondary' }}>Đang vẽ sơ đồ…</Typography>
        </Box>
      )}
      <Box component='details' sx={{ mt: 1.25 }}>
        <Box component='summary' sx={{ cursor: 'pointer', fontSize: '0.85rem', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
          Xem nguyên văn Mermaid
        </Box>
        <Box component='pre' sx={rawPreSx}>
          {diagram}
        </Box>
      </Box>
    </Box>
  )
}

const TaiLieu = () => {
  const theme = useTheme()
  const params = useParams()
  const locale = (params?.lang as string) || 'vi'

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
  const [activeId, setActiveId] = useState<string>('tong-quan')

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(MODULE_GROUPS.map(g => [g.title, true]))
  )

  // VI: Mở một trang lớn: đổi trang đang hiển thị ở content và đưa trang về đầu (không cuộn qua các
  //     trang lớn khác như bản một trang dài trước đây).
  // EN: Open a large page: swap the page shown in the content and return it to the top (no scrolling
  //     through the other large pages as in the previous one-long-page version).
  const selectSection = (id: string) => {
    setActiveId(id)
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }

  const normalizedQuery = query.trim().toLowerCase()

  const visibleFunctions = useMemo(() => {
    if (!normalizedQuery) return DOC_FUNCTIONS

    return DOC_FUNCTIONS.filter(fn => {
      const tech = DOC_TECH[fn.code]

      const haystack = [
        fn.code,
        fn.title,
        fn.purpose,
        fn.menuPath,
        ...(fn.prerequisites ?? []),
        fn.outcome ?? '',

        // VI: Liên kết xuống các chức năng khác + ví dụ minh họa đều nằm trong nội dung tìm kiếm.
        // EN: Downstream impacts on other functions and the illustrative scenario are part of the search text.
        ...(fn.impacts ?? []),
        fn.scenario ?? '',
        ...fn.when,
        ...fn.rules,
        ...(fn.examples ?? []),
        ...(fn.actions ?? []).flatMap(a => [a.status, a.actions]),
        ...(fn.fields ?? []).flatMap(f => [f.name, f.detail]),
        ...fn.steps.flatMap(s => [s.title, s.detail]),

        // VI: Khối chi tiết kỹ thuật (Phần A) cũng nằm trong từ khoá tìm kiếm, gõ tên endpoint/file là tìm thấy chức năng.
        // EN: The Part-A technical block is searchable too, typing an endpoint or file name finds the function.
        ...(tech?.screens ?? []),
        tech?.wireframe ?? '',
        ...(tech?.processDiagrams ?? []),
        ...(tech?.api ?? []).flatMap(r => [r.method, r.path, r.params, r.response]),
        ...(tech?.files ?? []),
        tech?.quickCheck ?? ''
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(normalizedQuery)
    })
  }, [normalizedQuery])

  const searching = normalizedQuery.length > 0
  const visibleCodes = useMemo(() => new Set(visibleFunctions.map(fn => fn.code)), [visibleFunctions])

  // VI: Trang tài liệu nằm ngoài dashboard layout nên HistoryPanelSplit (nơi gắn tiêu đề tab cho các trang
  //     chức năng) không mount, tự đặt document.title tại đây theo cùng chuẩn "Txuyen - <tên trang>".
  // EN: This page lives outside the dashboard layout, so HistoryPanelSplit (which sets tab titles for the
  //     functional pages) never mounts, set document.title here following the same "Txuyen - <page>" standard.
  useEffect(() => {
    const label = getDocumentTitleLabel(window.location.pathname)

    if (label) document.title = `Txuyen - ${label}`
  }, [])

  // VI: Giữ rãnh thanh cuộn cửa sổ ổn định trong phạm vi trang này: trang thấp hơn tầm nhìn (ví dụ
  //     "Bắt đầu nhanh" cao đúng bằng viewport) không có thanh cuộn cửa sổ nên toàn layout rộng hơn
  //     15px và xê dịch sang phải so với các trang dài, đo CDP cả 54 trang: cột content 935px ở 53
  //     trang nhưng 950px ở trang đó. scrollbar-gutter: stable giữ bề ngang không đổi theo từng trang.
  //     Dùng useLayoutEffect để set trước paint đầu tiên, tránh lúc load mà thanh cuộn xuất hiện
  //     (content load muộn) khiến chiều rộng layout đổi 1920 → 1905 và khối canh giữa "dịch" ~7,5px.
  // EN: Keep the window scrollbar gutter stable within this page: a page shorter than the viewport
  //     (e.g. "Bắt đầu nhanh", exactly one viewport tall) has no window scrollbar, so the whole layout
  //     widens by 15px and shifts right versus taller pages, CDP audit of all 54 pages: content column
  //     935px on 53 pages but 950px on that one. scrollbar-gutter: stable keeps the width constant.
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
            label: fn.title,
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

  // VI: Đang tìm kiếm mà trang chức năng đang xem bị lọc khỏi kết quả thì tự chuyển sang kết quả đầu tiên
  //     để content không treo ở trang đã ẩn khỏi cây mục lục.
  // EN: While searching, if the function page being viewed is filtered out of the results, switch to the
  //     first result so the content does not stay on a page hidden from the tree.
  useEffect(() => {
    if (!searching) return

    const fn = DOC_FUNCTIONS.find(f => f.anchor === activeId)

    if (fn && !visibleCodes.has(fn.code) && visibleFunctions[0]) setActiveId(visibleFunctions[0].anchor)
  }, [searching, visibleCodes, visibleFunctions, activeId])

  // VI: Panel phải, mục con đang hiển thị trong trang lớn hiện tại. Đổi trang lớn (activeId) thì các mục
  //     con trong panel phải đổi theo; cuộn nội dung qua từng mục con thì mục tương ứng nổi bật trong
  //     panel phải; bấm mục con trong panel phải thì nội dung cuộn đến đúng neo của mục đó.
  // EN: Right panel, the sub-item currently shown inside the current large page. Changing the page
  //     (activeId) swaps the right panel's sub-items; scrolling past each sub-item highlights it in the
  //     right panel; clicking a sub-item scrolls the content to its anchor.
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

  // VI: Trong lúc đang cuộn tự động tới mục con vừa bấm ở panel phải thì scrollspy tạm nhường cho mục
  //     đã bấm (tránh dấu nổi bật bị các mục đi qua giữa đường giành lại, nhất là ở cuối trang ngắn
  //     chưa cuộn được tiêu đề lên mốc dính).
  // EN: While auto-scrolling to a just-clicked right-panel sub-item, the scrollspy yields to the clicked
  //     item (so items passed along the way do not steal the highlight, especially at the bottom of
  //     short pages where the heading cannot reach the sticky line).
  const subClickSuppressUntilRef = useRef(0)

  const activeSubItems = useMemo(() => getSubItems(activeId), [activeId])

  // VI: Đánh dấu mục con đang xem theo đúng vị trí cuộn: mục con hiện tại là tiêu đề con cuối cùng
  //     đã vượt mốc dính dưới header (top <= mốc); chưa có mục nào vượt mốc thì lấy mục đầu; đã cuộn
  //     tới cuối trang thì mục con cuối cùng là mục đang xem.
  // EN: Highlight the current sub-item from the actual scroll position: it is the last sub-heading that
  //     has passed the sticky line under the header (top <= line); if none has, the first item; at the
  //     page bottom, the last sub-item.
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

  // VI: Panel phải KHÔNG tự cuộn theo mục nổi bật nữa (đo CDP 2026-12-28: tự cuộn khiến menu panel phải
  //     xê dịch mỗi lần cuộn content chạm đầu/cuối trang). Scrollspy ở trên chỉ đổi dấu nổi bật; panel
  //     phải đứng yên tại chỗ người dùng đã cuộn (nếu cần xem mục ngoài tầm nhìn thì tự cuộn panel).
  // EN: The right panel no longer auto-scrolls to the highlighted item (CDP-measured 2026-12-28: auto-scroll
  //     made the right-panel menu shift whenever content scrolling reached the top/bottom). The scrollspy
  //     above only moves the highlight; the panel stays where the user scrolled it (scroll it manually
  //     if the highlighted item is out of view).

  // VI: Lăn chuột trên panel thì cuộn CHÍNH panel đó: hai panel là vùng cuộn riêng (overflowY auto)
  //     nên rê chuột vào panel nào thì panel đó cuộn trước; panel trái đặt thêm overscrollBehavior
  //     'contain' (cây mục lục luôn dài hơn màn hình) nên chạm đầu/cuối panel trái không chuỗi sang
  //     trang, còn panel phải giữ mặc định trình duyệt — trang ít mục con có panel vừa màn hình thì
  //     cuộn trên đó chuỗi sang trang thay vì thành vùng chết. Muốn cuộn trang thì đưa chuột vào cột
  //     nội dung. Thay cơ chế 2026-12-28 chặn cuộn panel để cuộn trang theo yêu cầu người dùng
  //     2026-12-30 (rê chuột trên panel trái mà trang cuộn thay vì panel).
  // EN: Mouse wheel over a panel scrolls THAT panel: both panels are their own scroll regions
  //     (overflowY auto), so the hovered panel scrolls first; the left panel also sets
  //     overscrollBehavior 'contain' (its tree is always taller than the viewport) so hitting its
  //     top/bottom never chains into the page, while the right panel keeps the browser default —
  //     on pages with few sub-items it fits the viewport, and wheeling over it chains into the
  //     page instead of a dead zone. Hover the content column to scroll the page. Replaces the
  //     2026-12-28 mechanism that hijacked panel wheel into page scroll, per the user request of
  //     2026-12-30 (wheel over the left panel scrolled the page, not the panel).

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

  // VI: Thân bài của trang tài liệu dùng cỡ lớn hơn chuẩn toàn cục (0.85rem) và màu chữ đậm hơn
  //     (text.primary thay vì text.secondary) theo yêu cầu người dùng, chỉ áp trong trang này.
  // EN: Docs body text uses a larger size than the global standard (0.85rem) and a darker color
  //     (text.primary instead of text.secondary) per the user's request, scoped to this page only.
  const bodySx = { lineHeight: 1.8, fontSize: '0.94rem', color: 'text.primary' } as const

  // VI: Kiểu danh sách dùng chung cho trang tài liệu: numlet nằm trong dòng (như một phần của chữ), canh lề trái bằng văn bản thường.
  // EN: Shared list style for the docs page: bullet sits inside the line (part of text), aligned to the same left edge as normal text.
  // VI: Nếu một mục đã có icon ở đầu thì đặt sx={{ listStyleType: 'none' }} trên <li> đó để bỏ numlet.
  // EN: If an item already starts with an icon, set sx={{ listStyleType: 'none' }} on that <li> to suppress the bullet.
  const docUlSx = {
    m: 0,
    pl: 0,
    listStyleType: '"\u2043\u00A0"',
    listStylePosition: 'inside' as const,
    '& > li::marker': { color: 'text.primary' }
  } as const

  const docOlSx = {
    m: 0,
    paddingInlineStart: '1.25rem',
    listStylePosition: 'outside' as const,
    '& > li::marker': { color: 'primary.main', fontWeight: 700 }
  } as const

  // VI: Mục con hai panel không tô đậm khi đang xem (cuộn tới) hay khi rê chuột. Đổi màu chính + gạch chân
  //     text chỉ áp cho mục active; rê chuột chỉ đổi màu nền (không đổi màu chữ, không gạch chân). Khung màu
  //     nền quanh mục có bo góc 0px.
  // EN: Sub-items in both panels do not bold when active (scrolled to) or hovered. Primary color + underlined
  //     text apply only to the active item; hover changes only the background (no text color, no underline).
  //     The background frame around each item has a 0px radius.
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

  // VI: Khối "Chi tiết kỹ thuật" theo khung Phần A của FE_FUNCTIONAL_SPEC.md cho từng chức năng
  //     (mục 2 điều hướng/màn hình, mục 3 giao diện/wireframe, mục 6 sơ đồ xử lý Mermaid,
  //     mục 7 bảng API, mục 8 thành phần & file chính, mục 9 kiểm chứng nhanh). Các mục nghiệp vụ
  //     còn lại của Phần A (tổng quan/cách thao tác/quy tắc/giới hạn đã có ở các khối phía trên của
  //     bài viết). Sơ đồ Mermaid được vẽ lại bằng MUI (ProcessDiagramView) từ nguyên văn đặc tả,
  //     không thêm thư viện vẽ sơ đồ; nguyên văn vẫn xem được trong mục thu gọn dưới mỗi sơ đồ.
  // EN: The "Technical details" block following Phần A of FE_FUNCTIONAL_SPEC.md per function
  //     (section 2 navigation/screens, 3 wireframe, 6 Mermaid diagrams, 7 API table, 8 main files,
  //     9 quick check). The remaining Phần A business sections (overview/steps/rules/limits) already
  //     appear in the blocks above. Mermaid diagrams are re-rendered with MUI (ProcessDiagramView) from
  //     the spec text, no diagram library is added; the raw text stays in a collapsed section per diagram.
  const renderTechSection = (fn: DocFunction) => {
    const tech = DOC_TECH[fn.code]

    if (!tech) return null

    const subHeadSx = {
      display: 'flex',
      alignItems: 'baseline',
      fontWeight: 800,
      color: 'text.primary',
      fontSize: '1.04rem',
      mt: 3,
      mb: 0.75,
      scrollMarginTop: { xs: 81.5, sm: 78 }
    } as const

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

    const subHead = (label: string, suffix: string) => (
      <Typography component='h4' className='doc-heading' sx={subHeadSx}>
        {label}
        <Permalink id={`${fn.anchor}-${suffix}`} />
      </Typography>
    )

    return (
      <>
        <Typography component='h3' className='doc-heading' sx={h3Sx}>
          Chi tiết kỹ thuật
          <Permalink id={`${fn.anchor}-chi-tiet-ky-thuat`} />
        </Typography>
        <Typography sx={bodySx}>
          Phần dưới trình bày theo chuẩn tài liệu kỹ thuật (Phần A của đặc tả chức năng) để đối chiếu với màn hình
          thật khi cần: đường dẫn các màn hình, sơ đồ bố cục giao diện, sơ đồ luồng xử lý, các API hệ thống gọi tới,
          thành phần/file chính và cách kiểm chứng nhanh.
        </Typography>

        {tech.screens.length > 0 && (
          <>
            {subHead('Điều hướng & màn hình', 'dieu-huong')}
            <Typography sx={bodySx}>
              Vào <MenuPath path={fn.menuPath} /> Các màn hình của chức năng này (kèm tiền tố ngôn ngữ đang xem):
            </Typography>
            <Box component='ul' sx={{ ...docUlSx, mt: 0.75 }}>
              {tech.screens.map(screen => (
                <Box component='li' key={screen} sx={{ ...bodySx, mb: 0.5 }}>
                  <Box
                    component='code'
                    sx={{ fontFamily: 'monospace', fontSize: '0.92rem', bgcolor: 'action.hover', px: 0.75, py: 0.25, borderRadius: 1 }}
                  >
                    /{locale}
                    {screen}
                  </Box>
                </Box>
              ))}
            </Box>
          </>
        )}

        {tech.wireframe && (
          <>
            {subHead('Giao diện', 'giao-dien')}
            <Box component='pre' sx={codeBlockSx}>
              {tech.wireframe}
            </Box>
          </>
        )}

        {tech.processDiagrams.length > 0 && (
          <>
            {subHead('Sơ đồ xử lý', 'so-do-xu-ly')}
            <Typography sx={bodySx}>Sơ đồ luồng xử lý với hệ thống nền:</Typography>
            {tech.processDiagrams.map((diagram, index) => (
              <ProcessDiagramView key={index} diagram={diagram} />
            ))}
          </>
        )}

        {tech.api.length > 0 && (
          <>
            {subHead('API sử dụng', 'api-su-dung')}
            {/* VI: Bảng API dùng tableLayout cố định theo tỷ lệ cột 27%/33%/40% (Method+Đường dẫn gộp một cột,
                chip method nằm trên đường dẫn) để cột nào cũng có bề ngang tự nhiên theo nội dung, trước đây bốn
                cột tự co theo nội dung và đường dẫn bị break-all ép hẹp khiến mỗi dòng kéo dọc rất dài. overflowWrap
                anywhere chỉ bẻ các chuỗi dài không có khoảng trắng (DTO/path) khi thật sự cần, không bẻ từng ký tự
                ở bề ngang bình thường. minWidth 640 chỉ giữ cho màn hình hẹp cuộn ngang thay vì ép cột.
                EN: The API table uses a fixed layout at 27%/33%/40% (Method+Path merged into one column, method chip
                above the path) so every column gets a natural width, previously four auto columns squeezed the path
                with break-all, stretching each row very tall. overflowWrap anywhere only breaks long unspaced strings
                (DTOs/paths) when genuinely needed. minWidth 640 only keeps narrow screens scrolling sideways. */}
            <Box sx={{ overflowX: 'auto', mt: 1 }}>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', tableLayout: 'fixed', width: '100%', minWidth: 640 }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 700, color: 'text.primary', width: '27%', p: 1.25 }}>Method · Đường dẫn</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.primary', width: '33%', p: 1.25 }}>Tham số chính</TableCell>
                    <TableCell sx={{ fontWeight: 700, color: 'text.primary', width: '40%', p: 1.25 }}>Phản hồi / cách màn hình dùng</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tech.api.map((row, index) => (
                    <TableRow key={`${row.method}-${row.path}-${index}`}>
                      <TableCell sx={{ verticalAlign: 'top', p: 1.25 }}>
                        <Stack spacing={0.75} alignItems='flex-start'>
                          <Chip
                            label={row.method}
                            size='small'
                            variant='outlined'
                            sx={{ fontFamily: 'monospace', fontSize: '0.76rem', fontWeight: 700 }}
                          />
                          <Box
                            component='span'
                            sx={{
                              fontFamily: 'monospace',
                              fontSize: '0.86rem',
                              lineHeight: 1.55,
                              color: 'text.primary',
                              overflowWrap: 'anywhere'
                            }}
                          >
                            {row.path}
                          </Box>
                        </Stack>
                      </TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.9rem', lineHeight: 1.6, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>
                        {row.params}
                      </TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.9rem', lineHeight: 1.6, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>
                        {row.response}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </>
        )}

        {tech.files.length > 0 && (
          <>
            {subHead('Thành phần & file chính', 'thanh-phan-file')}
            <Stack direction='row' spacing={0.75} flexWrap='wrap' useFlexGap sx={{ mt: 0.5 }}>
              {tech.files.map(file => (
                <Chip key={file} label={file} size='small' variant='outlined' sx={{ fontFamily: 'monospace', fontSize: '0.8rem' }} />
              ))}
            </Stack>
          </>
        )}

        {tech.quickCheck && (
          <>
            {subHead('Kiểm chứng nhanh', 'kiem-chung-nhanh')}
            <Typography sx={bodySx}>{tech.quickCheck}</Typography>
          </>
        )}
      </>
    )
  }

  const renderFunctionArticle = (fn: DocFunction) => (
    <Box key={fn.code} id={fn.anchor} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
      <Typography component='h2' className='doc-heading' sx={h2Sx}>
        {fn.title}
        <Permalink id={fn.anchor} />
      </Typography>

      <Typography sx={bodySx}>{fn.purpose}</Typography>

      <Typography sx={{ ...bodySx, mt: 1.75 }}>
        Để mở chức năng, vào <MenuPath path={fn.menuPath} /> Hoặc bấm{' '}
        {/* VI: Liên kết tới màn hình chức năng thật luôn mở ở tab trình duyệt mới để người dùng đọc tài liệu
            liên tục mà không rời trang hướng dẫn (theo yêu cầu người dùng 2026-12-17).
            EN: Links to the real functional screens always open in a new browser tab so the guide stays open
            while the reader tries the function (user request, 2026-12-17). */}
        <Box
          component='a'
          href={`/${locale}${fn.route}`}
          target='_blank'
          rel='noopener noreferrer'
          sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
        >
          Mở {fn.title.toLowerCase()} ↗
        </Box>{' '}
        (mở ở tab mới).
      </Typography>

      {fn.prerequisites && fn.prerequisites.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Cần chuẩn bị trước
            <Permalink id={`${fn.anchor}-chuan-bi-truoc`} />
          </Typography>
          <Box component='ul' sx={{ ...docUlSx }}>
            {fn.prerequisites.map(item => (
              <Box component='li' key={item} sx={{ ...bodySx, mb: 0.6 }}>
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
            Nút chỉ xuất hiện khi chứng từ đang ở trạng thái cho phép thao tác đó, vì vậy nút “biến mất” là bình
            thường, không phải lỗi. Rê chuột lên nút để xem chữ đầy đủ; nút đang khoá vẫn đọc được lý do qua dòng
            chú thích hiện khi rê chuột.
          </Typography>
          <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1.5, tableLayout: 'fixed', width: '100%' }}>
            <TableBody>
              {fn.actions.map(row => (
                <TableRow key={row.status}>
                  <TableCell sx={{ width: '27%', verticalAlign: 'top', fontWeight: 700, color: 'primary.main', p: 1.25 }}>{row.status}</TableCell>
                  <TableCell sx={{ ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>{row.actions}</TableCell>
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
      <Box component='ol' sx={{ ...docOlSx }}>
        {fn.steps.map((step, index) => (
          <Box component='li' key={`${fn.code}-step-${index}`} sx={{ ...bodySx, mb: 1.1 }}>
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
            Các trường quan trọng, sửa được hay chỉ xem
            <Permalink id={`${fn.anchor}-cac-truong-quan-trong`} />
          </Typography>
          <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 0.5, tableLayout: 'fixed', width: '100%' }}>
            <TableBody>
              {fn.fields.map(field => (
                <TableRow key={field.name}>
                  <TableCell sx={{ width: '27%', verticalAlign: 'top', fontWeight: 700, color: 'primary.main', p: 1.25 }}>{field.name}</TableCell>
                  <TableCell sx={{ ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>{field.detail}</TableCell>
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
      <Box component='ul' sx={{ ...docUlSx }}>
        {fn.when.map(item => (
          <Box component='li' key={item} sx={{ ...bodySx, mb: 0.6 }}>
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

      {/* VI: Liên kết xuống, chức năng này là dữ liệu nền/đầu vào của những chức năng nào và đổi dữ liệu ở đây
          sẽ làm thay đổi gì ở các màn hình đó (thiếu mục này thì tài liệu chỉ mô tả từng chức năng đứng lẻ).
          EN: Downstream links, which other functions consume this one as background/input data, and what
          changes there when data here changes (without this section each function reads as standalone). */}
      {fn.impacts && fn.impacts.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Chức năng này ảnh hưởng tới đâu
            <Permalink id={`${fn.anchor}-anh-huong-toi-dau`} />
          </Typography>
          <Box component='ul' sx={{ ...docUlSx }}>
            {fn.impacts.map(item => (
              <Box component='li' key={item} sx={{ ...bodySx, mb: 0.6 }}>
                {item}
              </Box>
            ))}
          </Box>
        </>
      )}

      {/* VI: Ví dụ minh họa một tình huống nghiệp vụ cụ thể đi xuyên qua nhiều chức năng liên quan.
          EN: One concrete business scenario walking across the related functions. */}
      {fn.scenario && (
        <Box id={`${fn.anchor}-vi-du-minh-hoa`} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
          <DocNote title='Ví dụ minh họa'>
            <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.94rem', color: 'text.primary' }}>
              {fn.scenario}
            </Typography>
          </DocNote>
        </Box>
      )}

      {fn.examples && fn.examples.length > 0 && (
        <>
          <Typography component='h3' className='doc-heading' sx={h3Sx}>
            Tình huống thường gặp
            <Permalink id={`${fn.anchor}-tinh-huong-thuong-gap`} />
          </Typography>
          <Box component='ul' sx={{ ...docUlSx }}>
            {fn.examples.map(item => (
              <Box component='li' key={item} sx={{ ...bodySx, mb: 0.6 }}>
                {item}
              </Box>
            ))}
          </Box>
        </>
      )}

      <Box id={`${fn.anchor}-luu-y-quy-tac`} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
        <DocNote title='Lưu ý, quy tắc cần nhớ'>
          <Box component='ul' sx={{ ...docUlSx }}>
            {fn.rules.map(item => (
              <Typography component='li' key={item} variant='body2' sx={{ lineHeight: 1.7, mb: 0.5, fontSize: '0.92rem', color: 'text.primary' }}>
                {item}
              </Typography>
            ))}
          </Box>
        </DocNote>
      </Box>

      {fn.limits.length > 0 && (
        <Box id={`${fn.anchor}-gioi-han`} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
          <DocNote title='Giới hạn hiện tại' tone='warning'>
            <Box component='ul' sx={{ ...docUlSx }}>
              {fn.limits.map(item => (
                <Typography component='li' key={item} variant='body2' sx={{ lineHeight: 1.7, mb: 0.5, fontSize: '0.92rem', color: 'text.primary' }}>
                  {item}
                </Typography>
              ))}
            </Box>
          </DocNote>
        </Box>
      )}

      {/* VI: Khối chi tiết kỹ thuật theo chuẩn Phần A (điều hướng/giao diện/sơ đồ/API/file/kiểm chứng), xem renderTechSection.
          EN: Part-A technical block (navigation/wireframe/diagrams/API/files/quick check), see renderTechSection. */}
      {renderTechSection(fn)}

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
        <Box key={item.id} sx={sidebarLinkSx(activeId === item.id)} onClick={() => selectSection(item.id)}>
          {item.label}
        </Box>
      ))}

      <Box sx={{ px: 1.5, pt: 1.75, pb: 0.5, fontSize: '0.72rem', fontWeight: 800, letterSpacing: 0.8, color: 'text.disabled', textTransform: 'uppercase' }}>
        Luồng nghiệp vụ
      </Box>
      {DOC_WORKFLOWS.map(w => (
        <Box key={w.anchor} sx={sidebarLinkSx(activeId === w.anchor, 1)} onClick={() => selectSection(w.anchor)}>
          <i className={w.icon} style={{ fontSize: 16 }} />
          {w.title.replace(/^Luồng [A-Z], /, '')}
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
              sx={{
                ...sidebarLinkSx(false),
                fontWeight: 700,
                color: 'text.primary',
                textDecoration: 'none',
                '&:hover': { bgcolor: 'action.hover', color: 'text.primary', textDecoration: 'none' }
              }}
              onClick={() => setExpandedGroups(prev => ({ ...prev, [group.title]: !prev[group.title] }))}
            >
              <Box
                component='i'
                className='tabler-chevron-right'
                sx={{ fontSize: 15, transition: 'transform .15s ease', transform: expanded ? 'rotate(90deg)' : 'none' }}
              />
              <i className={group.icon} style={{ fontSize: 16, color: primary }} />
              <Box sx={{ flex: 1 }}>{group.title}</Box>
            </Stack>
            <Collapse in={expanded} timeout={180}>
              <Stack spacing={0.25} sx={{ mt: 0.25 }}>
                {groupFns.map(fn => (
                  <Box
                    key={fn!.code}
                    sx={sidebarLinkSx(activeId === fn!.anchor, 1)}
                    onClick={() => selectSection(fn!.anchor)}
                  >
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
        <Box key={item.id} sx={sidebarLinkSx(activeId === item.id)} onClick={() => selectSection(item.id)}>
          {item.label}
        </Box>
      ))}

      <Box sx={{ px: 1.5, pt: 2.25 }}>
        <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.88rem', color: 'text.primary' }}>
          Mẹo: bấm icon kính lúp trên thanh header rồi gõ từ khoá vào ô tìm kiếm trong dialog để lọc nhanh các mục
          chức năng, rồi bấm vào mục trong cây này để nhảy tới.
        </Typography>
      </Box>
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

            // VI: Nút chế độ (ngoài cùng bên phải) cách mép phải CỘT NỘI DUNG 4px ở mọi bề rộng cửa sổ theo yêu cầu người
            //     dùng: bề ngang khối header luôn trùng bề ngang khối chung bên dưới (1700px ở xl; 1310px ở lg; toàn bộ cửa
            //     sổ dưới lg) và đệm phải header = phần chừa panel phải (350px ở xl) + 4px, nên mép phải nút chế độ lùi vào
            //     4px so với mép phải cột nội dung.
            // EN: The mode button (outermost on the right) sits 4px in from the CONTENT column's right border at every window
            //     width per the user's request: the header block always matches the combined block below (1700px at xl; 1310px
            //     at lg; full window below lg) and header right padding = the right-panel reserve (350px at xl) + 4px, so the
            //     mode button's right edge sits 4px inside the content column's right border.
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
            <Chip label='Hướng dẫn sử dụng ERP' size='small' variant='outlined' sx={{ fontWeight: 600, display: { xs: 'none', md: 'flex' } }} />
          </Stack>

          {/* VI: Cụm nút phải ở cuối hàng header (justifyContent space-between trên hàng; không dùng ml auto vì margin
              trái 16px do spacing của Stack áp cho phần tử con đè mất auto margin): nút icon kính lúp là điểm vào tìm kiếm
              duy nhất ở mọi bề rộng cửa sổ, bấm vào mở dialog tìm kiếm nhỏ căn giữa cửa sổ ở khoảng 20% từ trên xuống (xem
              khối dialog ngay dưới header) thay cho ô tìm kiếm nằm thẳng trên hàng header trước đây. Ngay bên phải nút search
              là hai nút icon ngôn ngữ và chế độ dùng chung của thanh điều hướng ứng dụng (LanguageDropdown đổi locale en/vi/fr/ar
              theo URL hiện tại; ModeDropdown đổi sáng/tối/hệ thống qua settings toàn cục).
              EN: The right-hand button group at the end of the header row (justifyContent space-between on the row; ml auto is
              not used because the Stack's spacing margin-left on children overrides it): the magnifier icon button is the sole
              entry to search at every window width — clicking it opens the small search dialog centered in the window at about
              20% from the top (see the dialog block right below the header) instead of the search box sitting in the header row
              as before. Immediately to the right of the search button sit the app navbar's shared language and mode icon buttons
              (LanguageDropdown switches the en/vi/fr/ar locale following the current URL; ModeDropdown switches light/dark/system
              via the global settings). */}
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

          {/* VI: Header tài liệu không còn nút In trang và nút "Mở ứng dụng ERP" (bỏ theo yêu cầu người dùng
              2026-12-17), liên kết tới màn hình chức năng thật trong nội dung vẫn mở ở tab mới tại chỗ từng chức năng.
              EN: The docs header no longer carries a Print button or an "Open ERP app" button (removed at the user's
              request on 2026-12-17), links to the real functional screens inside the guide still open in a new tab
              at each function section. */}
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
              placeholder='Tìm trong tài liệu… (đối soát, nhập kho, trả lương…)'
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

      {/* VI: Panel trái (350px) + content (tối đa 980px) là MỘT khối chung bề ngang 1330px và được canh giữa
          trang như một khối duy nhất (mx auto ở container này), không phải chỉ content tự canh giữa trong cột
          của nó. Hàng header phía trên cũng dùng cùng bề ngang 1330px canh giữa để thẳng hàng với khối. (Số đo
          từ 2026-12-19: panel trái +20px thành 350px, cột nội dung −20px thành tối đa 980px theo yêu cầu người dùng,
          khối chung giữ nguyên 1330px.)
          EN: The left panel (350px) + content (max 980px) form ONE combined 1330px-wide block centered on the
          page as a single unit (mx auto on this container), not content centered alone inside its column. The
          header row above uses the same centered 1330px width to align with the block. (Sizes since 2026-12-19:
          left panel +20px to 350px, content column −20px to max 980px per user request, the combined block
          stays 1330px.) */}
      <Box
        ref={wrapRef}
        sx={{
          display: 'grid',

          // VI: Ba cột trên xl: panel trái 350px | nội dung linh hoạt | panel phải 350px (hai panel
          //     bằng nhau, mỗi bên +20px từ 330px theo yêu cầu người dùng, đợt đầu +15px, đợt sau
          //     thêm 5px; khối chung giữ 1700px nên cột nội dung giảm đúng 10px ở đợt sau).
          //     Dưới xl panel phải ẩn (giống panel trái ẩn dưới lg) nên content hưởng trọn bề ngang
          //     còn lại (tối đa 960px, giảm thêm 10px từ 970px) và khối chung thu đúng bằng panel trái +
          //     content (1310px) thay vì 1700px để mép phải content luôn thẳng hàng ô tìm kiếm trên header.
          //     Dưới lg không còn panel nào: khối chung và content rộng 100% toàn cửa sổ (không trần 960px
          //     khóa cứng như trước).
          // EN: Three columns on xl: 350px left panel | flexible content | 350px right panel (both
          //     panels equal, each widened 20px from 330px per user request, first +15px, then +5px
          //     more; the combined block stays 1700px so the content column shrinks by exactly 10px
          //     in the second step). Below xl the right panel is hidden (like the left panel below lg),
          //     so content gets the remaining width (max 960px, down another 10px from 970px) and the
          //     combined block narrows to exactly the left panel + content (1310px) instead of 1700px,
          //     keeping the content's right edge aligned with the header search box. Below lg no panel
          //     remains: the block and the content take 100% of the window (no hard 960px cap as before).
          // VI: Hai panel là fixed (ngoài luồng grid) nên khối chung chỉ còn một cột content; chỗ của hai
          //     panel được chừa bằng padding 350px bên trái từ lg và 350px bên phải từ xl — bề ngang content
          //     và mép phải content thẳng hàng ô tìm kiếm trên header giữ nguyên như layout 3 cột cũ.
          // EN: Both panels are fixed (out of the grid flow), so the block has a single content column;
          //     their space is reserved by 350px padding on the left from lg and on the right from xl —
          //     content width and its right-edge alignment with the header search box are unchanged.
          gridTemplateColumns: 'minmax(0, 1fr)',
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

            // VI: top 58px = ngay dưới header (hàng header cao 57px + viền dưới 1px; 57px khiến panel bị
            //     kéo lên 1px so với vị trí tự nhiên). left là giá trị dự phòng trước khi JS đo mép khối
            //     chung đặt lại chính xác (xem useLayoutEffect ở trên); 100vw gồm cả thanh cuộn cửa sổ nên
            //     giá trị dự phòng có thể lệch vài px trong thoáng chốc đầu trang.
            // EN: top 58px sits right under the header (57px header row + 1px bottom border; 57px pulled
            //     the panel up 1px from its natural spot). left is a pre-hydration fallback; JS then
            //     measures the block edge and sets it exactly (see the layout effect above). 100vw
            //     includes the window scrollbar, so the fallback may be a few px off briefly.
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
            //     thanh cuộn của panel xuất hiện/biến mất (lọc tìm kiếm làm cây ngắn lại dưới chiều cao panel).
            // EN: Reserve the scrollbar gutter like the right panel so in-panel text width does not shift
            //     when the panel's own scrollbar appears/disappears (search filtering shortens the tree).
            scrollbarGutter: 'stable',

            // VI: Ép panel thành lớp composite cố định theo cửa sổ để trình duyệt không phải raster lại
            //     panel theo vị trí cuộn (giữ chữ trong panel đứng yên tuyệt đối khi cuộn trang).
            // EN: Promote the panel to a window-fixed composited layer so the browser never re-rasterizes
            //     it for scrolling (panel text stays perfectly still while the page scrolls).
            willChange: 'transform',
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

            // VI: Trên desktop (từ lg, khi hiện panel trái 350px), text content cách mép phải của panel trái
            //     khoảng 15px (pl 15px + bỏ canh giữa mx auto ở lg để khoảng cách luôn đúng 15px ở mọi bề rộng);
            //     padding phải cũng giảm xuống 15px ở lg cho cân với phía trái (panel cách mép trái khối ~14px,
            //     text cách panel 15px) thay vì 48px như trước. Dưới lg không có panel nên mọi bề rộng
            //     (xs/sm/md) dùng lề chuẩn của trang ứng dụng (themeConfig.layoutPadding = 18px), không nhảy
            //     lên 24px ở md = 900px rồi tụt về 18px ở 899px.
            // EN: On desktop (lg and up, with the 350px left panel shown), content text sits about 15px from
            //     the panel's right edge (pl 15px + mx auto disabled at lg so the gap stays 15px at any width);
            //     right padding also drops to 15px at lg to balance the left side (panel text ~14px from the
            //     block's left edge, content text 15px from the panel) instead of the previous 48px. Below lg
            //     there is no panel, so every width (xs/sm/md) uses the app-standard 18px (layoutPadding)
            //     margin — no jump to 24px at md = 900px and back to 18px at 899px.
            pl: { xs: MOBILE_MARGIN, lg: '15px' },
            pr: { xs: MOBILE_MARGIN, lg: '15px' },

            // VI: Đệm trên dưới lg về 0 (đệm dưới giữ nguyên giá trị cũ) để hàng menu ngang nằm ngay dưới
            //     header phía trên với khoảng cách bằng 0 ngay từ đầu trang, không chỉ khi đã dính sticky.
            // EN: Top padding below lg goes to 0 (bottom padding keeps its old value) so the horizontal menu
            //     row sits right under the header above with a 0 gap from page load, not only once stuck.
            pt: { xs: 0, lg: 3.5 },
            pb: { xs: MOBILE_MARGIN, lg: 3.5 },

            // VI: Trần 960px chỉ còn ở lg (còn panel trái); dưới lg không còn panel nào nên content rộng
            //     100% toàn cửa sổ thay vì bị khóa cứng 960px canh giữa như trước.
            // EN: The 960px cap now applies only at lg (left panel present); below lg no panel remains, so
            //     the content takes 100% of the window instead of being hard-capped at 960px and centered.
            maxWidth: { xs: 'none', lg: 960, xl: 'none' },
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
          {searching && (
            <DocNote title={`Kết quả tìm kiếm “${query.trim()}”`}>
              <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                Tìm thấy {visibleFunctions.length}/{DOC_FUNCTIONS.length} chức năng. Các mục không khớp đã được ẩn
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
              top follows the measured real header height (sm: 57px + 1px border = 58px; xs the header row is only
              48px tall plus the 1px border = 49px, with no separate search row), so the gap to the header above is 0 (together with the 0 top padding of the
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
            {readingOrder.map(item => {
              const workflow = DOC_WORKFLOWS.find(w => w.anchor === item.id)
              const fn = DOC_FUNCTIONS.find(f => f.anchor === item.id)

              return (
                <Chip
                  key={item.id}
                  label={workflow ? item.label.replace(/^Luồng [A-Z], /, '') : fn ? fn.title : item.label}
                  size='small'
                  clickable
                  color={activeId === item.id ? 'primary' : 'default'}
                  variant={activeId === item.id ? 'filled' : 'outlined'}
                  onClick={() => selectSection(item.id)}
                  sx={{ fontWeight: 600, whiteSpace: 'nowrap', height: '34px' }}
                />
              )
            })}
          </Stack>

          <Stack spacing={0}>
            {/* ── Tổng quan ───────────────────────────────────────────────── */}
            {activeId === 'tong-quan' && (
              <Box id='tong-quan' sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
                <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
                  Tổng quan hệ thống
                  <Permalink id='tong-quan-he-thong' />
                </Typography>
                <Typography sx={bodySx}>
                  Hoạt động của một doanh nghiệp là một chuỗi nghiệp vụ liên kết chặt chẽ. Một đơn mua/bán gắn với
                  phiếu nhập/giao hàng, hoá đơn và công nợ phát sinh; ngày công đã xác nhận và ngày nghỉ đã duyệt
                  gắn với phiếu lương và khoản phải trả. Trên nền tảng ERP thống nhất, cách làm việc hiệu quả là
                  ghi nhận mỗi nghiệp vụ một lần tại nơi phát sinh, để hệ thống tự động nối tiếp các chứng từ liên
                  quan theo đúng trạng thái của chúng. Nhờ đó, người dùng bớt được việc nhập lại và đối chiếu số
                  giữa các màn hình, đồng thời tránh được sai sót do chép tay; doanh nghiệp luôn có số liệu về
                  hàng, công, nợ và tiền khớp nhau, tra cứu được ngay trong kỳ.
                </Typography>
                <Typography sx={{ ...bodySx, mt: 1.25 }}>
                  ERP Txuyen vận hành theo nguyên tắc đó, hợp nhất Mua hàng, Bán hàng, Kho, Kế toán, Nhân sự và
                  Bảng lương trên một nguồn dữ liệu. Người dùng tạo đơn mua/bán, ghi nhận chấm công, lập và duyệt
                  đơn nghỉ; từ các đầu việc này, hệ thống sinh phiếu kho khi đơn đã xác nhận, lập một chứng từ hoá
                  đơn ròng theo số dư của đơn mỗi lần bấm Tạo hoá đơn, tính phiếu lương từ ngày công đã xác nhận,
                  ngày nghỉ đã duyệt và quy tắc lương, rồi khoản thu/chi được ghi nhận qua chứng từ thanh toán và
                  đối soát để giảm nợ.
                </Typography>
                <Typography sx={{ ...bodySx, mt: 1.25 }}>
                  Từ toàn bộ kết quả đã được hạch toán trong các chuỗi nghiệp vụ, hệ thống tổng hợp thành sổ sách
                  và bộ báo cáo kế toán gồm bảng cân đối, bảng cân đối thử, sổ cái và báo cáo kết quả kinh doanh,
                  giúp doanh nghiệp nhìn rõ tình hình tài chính, công nợ và kết quả hoạt động tại kỳ báo cáo.
                  Đồng thời, trên chứng từ gốc doanh nghiệp nhìn thấy phần còn tồn, khoản nợ còn mở và sai lệch
                  cần xử lý, để tiếp tục xử lý theo từng đợt hoặc từng phần cho tới khi hoàn tất.
                </Typography>

                <Typography component='h3' className='doc-heading' sx={h3Sx}>
                  Hệ thống xử lý những nghiệp vụ gì
                  <Permalink id='he-thong-xu-ly-nhung-nghiep-vu-gi' />
                </Typography>
                <Typography sx={bodySx}>
                  Phần này khái quát hệ thống xử lý những nghiệp vụ nào và chúng nối với nhau ra sao, từ dữ liệu
                  nền tới sổ sách và báo cáo cuối kỳ: mỗi nghiệp vụ được ghi nhận ở đâu, chứng từ nào nối tiếp sau
                  đó, và số liệu được tính, kiểm soát như thế nào. Thao tác chi tiết của từng màn hình nằm ở bài
                  của từng chức năng.
                </Typography>

                <Typography sx={{ ...bodySx, mt: 2.5, fontWeight: 700, color: 'text.primary' }}>
                  Ba nguyên tắc vận hành
                </Typography>
                <Box component='ul' sx={{ ...docUlSx, mt: 1 }}>
                  {[
                    {
                      lead: 'Nhập một lần, hệ thống nối tiếp',
                      text: 'Bạn chỉ tạo đầu việc tại nơi nghiệp vụ phát sinh: tạo đơn mua/bán, ghi nhận chấm công, lập và duyệt đơn nghỉ. Từ đó, hệ thống sinh phiếu kho khi đơn đã xác nhận, lập một chứng từ hoá đơn ròng theo số dư của đơn mỗi lần bấm Tạo hoá đơn, và tính phiếu lương từ ngày công đã xác nhận, ngày nghỉ đã duyệt cùng quy tắc lương, để thông tin nhập một lần được dùng chung cho toàn bộ chuỗi phía sau.'
                    },
                    {
                      lead: 'Mỗi chứng từ làm đúng vai trò của nó',
                      text: 'Đơn ghi cam kết thương mại; phiếu kho ghi nhận hàng thực nhập, thực giao và đổi tồn kho; hoá đơn ghi doanh thu, chi phí và công nợ phát sinh từ đơn; chứng từ thanh toán chỉ làm giảm nợ khi đã ghi sổ và đối soát. Nhờ tách rõ vai trò từng chứng từ, giao hàng không tự thành hoá đơn, tiền đã ghi sổ nhưng chưa đối soát không tự hết nợ, và ngày công chưa xác nhận không vào phiếu lương.'
                    },
                    {
                      lead: 'Bạn nhập đầu vào, hệ thống tính con số',
                      text: 'Thuế, tổng tiền, số chưa lập hoá đơn, số còn nợ phải thu/phải trả, ngày công và các dòng lương đều do hệ thống tính khi lưu, ghi sổ hoặc đọc dữ liệu. Muốn thay đổi kết quả, hãy sửa ở đầu vào, hoặc xử lý chứng từ theo đúng vòng đời của nó, thay vì sửa tay con số đã chốt.'
                    }
                  ].map(item => (
                    <Box component='li' key={item.lead} sx={{ ...bodySx, mb: 0.75 }}>
                      <strong>{item.lead}:</strong> {item.text}
                    </Box>
                  ))}
                </Box>

                <Typography component='h3' className='doc-heading' sx={h3Sx}>
                  Bản đồ luồng chính
                  <Permalink id='ban-do-luong-chinh' />
                </Typography>
                <Typography sx={bodySx}>
                  Mọi nghiệp vụ, dù bắt đầu từ đơn mua/bán hay từ chấm công, đều nằm trên cùng một chuỗi giá trị
                  và kết thúc ở sổ sách, báo cáo, nơi toàn bộ kết quả đã xử lý được tổng hợp thành bức tranh tài
                  chính của doanh nghiệp. Bản đồ dưới đây thể hiện toàn bộ hệ thống theo chiều đó, đọc từ trên
                  xuống:
                </Typography>
                <BusinessDiagram nodes={SYSTEM_MAP} />
                <Typography sx={{ ...bodySx, mt: 1.25 }}>{SYSTEM_MAP_NOTE}</Typography>

                <Typography sx={{ ...bodySx, mt: 2.5, fontWeight: 700, color: 'text.primary' }}>
                  Ba chuỗi nghiệp vụ tiêu biểu
                </Typography>
                <Typography sx={bodySx}>
                  Ba chuỗi tiêu biểu dưới đây cho thấy mạch thống nhất trên vận hành trong thực tế. Chuỗi mua và
                  chuỗi bán là hai chiều ngược nhau của cùng một mạch hàng, chứng từ và tiền; chuỗi lương nối ngày
                  công đã xác nhận và ngày nghỉ đã duyệt thành khoản phải trả cho người lao động.
                </Typography>
                {[
                  {
                    title: 'Mua hàng → Nhập kho → Hoá đơn mua → Trả tiền',
                    anchor: 'luong-thanh-toan-thu-tien',
                    linkLabel: 'Xem Luồng A chi tiết',
                    nodes: [
                      { title: 'Yêu cầu báo giá', caption: 'Nhà cung cấp · dòng hàng · thuế mua' },
                      { title: 'Đơn mua đã xác nhận', caption: 'Sinh phiếu nhập chờ' },
                      { title: 'Phiếu nhập kho', caption: 'Thực nhận tăng tồn kho và số đã nhận', branch: 'Nhận thiếu → phiếu chờ phần còn lại' },
                      { title: 'BILL', caption: 'Một chứng từ ròng theo số dư của đơn khi bấm Tạo hoá đơn' },
                      { title: 'Trả tiền nhà cung cấp', caption: 'Đăng ký, ghi sổ và đối soát một bước', branch: 'Trả một phần nhiều lần; dư chảy sang hoá đơn sau' },
                      { title: 'Sổ sách cuối kỳ', caption: 'Bảng cân đối · Cân đối thử · Sổ cái · Kết quả kinh doanh' }
                    ]
                  },
                  {
                    title: 'Bán hàng → Giao hàng → Hoá đơn bán → Thu tiền',
                    anchor: 'luong-thanh-toan-thu-tien-ban',
                    linkLabel: 'Xem Luồng B chi tiết',
                    nodes: [
                      { title: 'Báo giá', caption: 'Khách hàng · dòng hàng · thuế bán' },
                      { title: 'Đơn bán đã xác nhận', caption: 'Sinh phiếu giao và giữ chỗ hàng' },
                      { title: 'Phiếu giao hàng', caption: 'Giao thực tế trừ tồn kho', branch: 'Thiếu hàng → giao phần có, chờ phần thiếu' },
                      { title: 'INV', caption: 'Một chứng từ ròng theo số dư của đơn khi bấm Tạo hoá đơn' },
                      { title: 'Thu tiền khách hàng', caption: 'Đăng ký, ghi sổ và đối soát một bước', branch: 'Thu một phần nhiều lần; dư chảy sang hoá đơn sau' },
                      { title: 'Sổ sách cuối kỳ', caption: 'Bảng cân đối · Cân đối thử · Sổ cái · Kết quả kinh doanh' }
                    ]
                  },
                  {
                    title: 'Nhân sự → Chấm công, nghỉ phép → Phiếu lương → Trả lương',
                    anchor: 'luong-luong',
                    linkLabel: 'Xem Luồng C chi tiết',
                    nodes: [
                      { title: 'Hồ sơ và bộ máy lương', caption: 'Cấu trúc · quy tắc theo thứ tự · sổ lương' },
                      { title: 'Lịch làm việc, loại thời gian', caption: 'Giờ chuẩn và cách tính ngày công' },
                      { title: 'Chấm công đã xác nhận', caption: 'Giờ thường, tăng ca đã phân loại sẵn' },
                      { title: 'Đơn nghỉ đã duyệt', caption: 'Vào phiếu thành dòng nghỉ' },
                      { title: 'Phiếu lương', caption: 'Ngày công · Tính lương · Nhập liệu', branch: 'Sửa ở nguồn rồi tính lại, không sửa tay dòng tiền' },
                      { title: 'Trả lương', caption: 'Hàng loạt, từng phần hoặc gắn tiền dư cũ', branch: 'Tiền thừa chảy sang phiếu sau cùng nhân viên' }
                    ]
                  }
                ].map(flow => (
                  <Box key={flow.title} sx={{ mt: 3 }}>
                    <Stack direction='row' spacing={1.5} alignItems='baseline' flexWrap='wrap' useFlexGap>
                      <Typography sx={{ fontWeight: 700, fontSize: '1.02rem', color: 'text.primary' }}>{flow.title}</Typography>
                      <Box
                        component='a'
                        onClick={() => selectSection(flow.anchor)}
                        sx={{ color: 'primary.main', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                      >
                        {flow.linkLabel} <i className='tabler-arrow-right' style={{ fontSize: 13, verticalAlign: -1 }} />
                      </Box>
                    </Stack>
                    <BusinessDiagram nodes={flow.nodes} />
                  </Box>
                ))}

                <Typography component='h3' className='doc-heading' sx={h3Sx}>
                  Kết luận: hệ thống mang lại gì cho người dùng và doanh nghiệp
                  <Permalink id='ket-luan-tong-quan' />
                </Typography>
                <Typography sx={bodySx}>
                  Hiệu quả của cách xử lý thống nhất này thấy rõ ở cả hai phía: người dùng xử lý đầu việc nhanh
                  hơn và ít phải nhập lặp; doanh nghiệp có số liệu nhất quán để kiểm soát và ra quyết định ngay
                  trong kỳ.
                </Typography>
                <Typography sx={{ ...bodySx, mt: 1.75, fontWeight: 700, color: 'text.primary' }}>
                  Với người dùng
                </Typography>
                <Box component='ul' sx={{ ...docUlSx, mt: 0.75 }}>
                  {[
                    'Chỉ nhập một lần tại đầu việc: thông tin được ghi nhận tại nơi nghiệp vụ phát sinh, các chứng từ phía sau tự sinh và tự cập nhật theo trạng thái — không nhập lặp, không chép số sang màn hình kế tiếp.',
                    'Nhìn thấy ngay tiến độ và các đầu việc còn tồn: trạng thái chứng từ, lượng đã giao/đã nhận, hoá đơn đã lập, số còn nợ hoặc còn phải trả, ngày công và số còn phải trả lương hiện ngay trên màn hình; dòng lệch giữa đơn và hoá đơn được tô cam đúng chỗ cần xử lý.',
                    'Sửa sai có đường rõ ràng: chứng từ nháp sửa trực tiếp; chứng từ đã ghi sổ đưa về nháp, huỷ, lập phiếu trả hoặc chứng từ hoàn theo vòng đời của nó — không sửa tay con số đã chốt.'
                  ].map(item => (
                    <Box component='li' key={item} sx={{ ...bodySx, mb: 0.75 }}>
                      {item}
                    </Box>
                  ))}
                </Box>

                <Typography sx={{ ...bodySx, mt: 1.75, fontWeight: 700, color: 'text.primary' }}>
                  Với doanh nghiệp
                </Typography>
                <Box component='ul' sx={{ ...docUlSx, mt: 0.75 }}>
                  {[
                    'Một nguồn số liệu, một hệ thống báo cáo nhất quán: kho, công nợ, lương và kế toán cùng chảy trên một dữ liệu; hệ thống tổng hợp kết quả đã hạch toán thành bảng cân đối, bảng cân đối thử, sổ cái và kết quả kinh doanh, đồng thời cho phép lần ngược từ số báo cáo về bút toán và chứng từ gốc.',
                    'Kiểm soát ngay trong kỳ, ít sai sót: rào theo trạng thái, giữ chỗ tồn kho, chặn trả vượt số còn nợ, dòng lệch được cảnh báo tại chỗ, và sổ sách luôn cân bằng Nợ bằng Có.',
                    'Linh hoạt theo mô hình doanh nghiệp: cấu hình thuế, tài khoản, sổ nhật ký, vị trí kho, lịch làm việc và bộ máy lương; nhập/giao và lập hoá đơn theo từng đợt, thu/trả một phần nhiều lần, đưa đơn về báo giá để sửa lượng rồi xác nhận lại, hệ thống sẽ tự tính lại phiếu nhập/xuất và lập chứng từ ròng cân bằng.'
                  ].map(item => (
                    <Box component='li' key={item} sx={{ ...bodySx, mb: 0.75 }}>
                      {item}
                    </Box>
                  ))}
                </Box>

                <Typography sx={{ ...bodySx, mt: 1.75 }}>
                  Nói gọn: nhập một lần ở đầu việc, phần nối tiếp chứng từ, tính toán và tổng hợp báo cáo để hệ
                  thống lo; doanh nghiệp luôn có bức tranh nhất quán về hàng, công, nợ, tiền và kết quả hoạt động
                  ngay trong kỳ.
                </Typography>

                <Typography component='h3' className='doc-heading' sx={h3Sx}>
                  Các phân hệ chính
                  <Permalink id='cac-phan-he-tren-menu' />
                </Typography>
                <Typography sx={bodySx}>
                  Dưới đây là danh sách đầy đủ các nhóm phân hệ nghiệp vụ của hệ thống, sắp xếp đúng theo menu ứng
                  dụng. Hệ thống hiện có <strong>{DOC_FUNCTIONS.length} chức năng</strong>. Bấm vào tên nhóm để mở chức
                  năng đầu tiên của nhóm; bài chi tiết của từng chức năng trình bày mục đích, cách thao tác, luồng
                  xử lý và sơ đồ đi kèm.
                </Typography>
                <Box component='ul' sx={{ ...docUlSx, mt: 1 }}>
                  {MODULE_GROUPS.map(group => (
                    <Box component='li' key={group.title} sx={{ ...bodySx, mb: 0.75 }}>
                      <Box
                        component='a'
                        onClick={() => {
                          const first = functionByCode.get(group.codes[0])

                          if (first) selectSection(first.anchor)
                        }}
                        sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                      >
                        {group.title}
                      </Box>
                      {': '}{group.note}
                    </Box>
                  ))}
                </Box>

                <Typography sx={{ ...bodySx, mt: 2.5 }}>
                  <strong>Mới dùng hệ thống? Hãy đọc theo thứ tự này:</strong> Đọc{' '}
                  <Box component='a' onClick={() => selectSection('bat-dau-nhanh')} sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Bắt đầu nhanh
                  </Box>{' '}
                  để thiết lập dữ liệu nền đúng thứ tự,{' '}
                  <Box component='a' onClick={() => selectSection('quy-uoc-chung')} sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Quy ước dùng chung
                  </Box>{' '}
                  để nắm cách đọc danh sách và trạng thái, rồi đi theo các luồng đầu-cuối:{' '}
                  <Box component='a' onClick={() => selectSection('luong-thanh-toan-thu-tien')} sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Luồng A · Mua hàng
                  </Box>
                  ,{' '}
                  <Box component='a' onClick={() => selectSection('luong-thanh-toan-thu-tien-ban')} sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Luồng B · Bán hàng
                  </Box>
                  ,{' '}
                  <Box component='a' onClick={() => selectSection('luong-luong')} sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Luồng C · Lương
                  </Box>{' '}
                  và{' '}
                  <Box component='a' onClick={() => selectSection('luong-cuoi-ky')} sx={{ color: 'primary.main', fontWeight: 700, cursor: 'pointer', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                    Luồng D · Cuối kỳ
                  </Box>
                  . Chi tiết từng màn hình nằm ở bài của từng chức năng trong các nhóm phân hệ phía trên.
                </Typography>
              </Box>
            )}

            {activeId === 'bat-dau-nhanh' && (
              <Box id='bat-dau-nhanh' sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
              <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
                Bắt đầu nhanh
                <Permalink id='bat-dau-nhanh' />
              </Typography>
              <Typography sx={bodySx}>
                Trước khi phát sinh chứng từ đầu tiên, hãy thiết lập dữ liệu nền theo đúng thứ tự dưới đây. Bỏ qua
                bước nền là nguyên nhân phổ biến nhất của lỗi &quot;không có dữ liệu để chọn&quot; trên các form sau này.
              </Typography>
              <Box component='ol' sx={{ ...docOlSx, mt: 1.5 }}>
                {SETUP_STEPS.map(step => (
                  <Box component='li' key={step.title} sx={{ ...bodySx, mb: 1.1 }}>
                    <Box component='span' sx={{ fontWeight: 700, color: 'text.primary' }}>
                      {step.title.replace(/^Bước \d+, /, '')}.
                    </Box>{' '}
                    {step.detail}
                  </Box>
                ))}
              </Box>
              </Box>
            )}

            {/* ── Quy ước dùng chung ────────────────────────────────────────── */}
            {activeId === 'quy-uoc-chung' && (
              <Box id='quy-uoc-chung' sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
              <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
                Quy ước dùng chung
                <Permalink id='quy-uoc-chung' />
              </Typography>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Đọc danh sách chuẩn
                <Permalink id='doc-danh-sach' />
              </Typography>
              <Box component='ul' sx={{ ...docUlSx }}>
                {[
                  'Thanh công cụ luôn theo thứ tự: nút Tải lại → nút Tạo mới (ở các trang có tạo mới) → ô tìm kiếm → bộ lọc phụ (trạng thái, ngày...). Gõ tìm kiếm, hệ thống chờ một nhịp ngắn rồi mới tìm theo từ khoá mới nhất và đưa về trang đầu.',
                  'Chuyển trang diễn ra mượt mà: dữ liệu cũ mờ đi kèm vạch tiến trình nhỏ trong lúc tải trang mới. STT đếm liên tục qua các trang (trang 2 bắt đầu từ số tiếp theo), không phải mã của bản ghi. Cỡ trang thường là 20 dòng; Nhân viên 3 dòng/trang; Phiếu lương 3 phiếu mỗi trang trên tối đa 100 phiếu mới nhất (ngoại lệ riêng của trang này); Đối soát không phân trang mà tải tối đa 200 dòng còn mở mỗi lần. Nếu xoá/lưu trữ hết dòng cuối của một trang, hệ thống tự lùi về trang hợp lệ cuối cùng thay vì để bảng trống.',
                  'Bấm vào một dòng của bảng để mở chi tiết; sửa xong bấm Lưu (icon đĩa mềm ở đầu trang chi tiết). Ở các trang danh mục có công tắc "Hiển thị đã lưu trữ": tắt là chỉ hiện bản ghi đang dùng, bật là hiện cả bản ghi đã ngừng dùng. Thao tác rác ở trang danh mục là lưu trữ (ngừng dùng, giữ lịch sử), không phải xoá hẳn.',
                  'Cột Trạng thái ở danh sách là một khối nhỏ ôm sát chữ canh giữa cột, hiện đúng chữ hệ thống cấp cho dòng đó nhưng đã ép về chữ thường (ví dụ draft, posted, purchase, done), ở trang danh mục nó hiện true (đang dùng) hoặc false (đã lưu trữ). Đây là mã ngắn gọn, không phải câu tiếng Việt; bảng dịch ở mục ngay dưới giúp đọc nhanh. Ở trang chi tiết, cùng trạng thái được trình bày bằng thanh nhiều đoạn tiếng Việt dễ đọc hơn (ví dụ Nháp → Đã ghi sổ → Đã huỷ). Riêng trang Hoá đơn có thêm cột Thanh toán đã dịch sẵn tiếng Việt, đừng nhầm hai cột này.',
                  'Ẩn/hiện cột trên bảng: nút "Chọn cột hiển thị" (icon cột bảng) ở ô cuối hàng tiêu đề của mỗi bảng danh sách/bảng dòng, bấm để tick/bỏ tick các cột muốn xem (cột khoá như STT luôn tick sẵn và không tắt được; lựa chọn chỉ có hiệu lực trong phiên trang hiện tại). Nút này canh phải sát mép phải của bảng, cách lề ngoài bằng với các nút ở header của trang. Ẩn cột chỉ ẩn hiển thị, dữ liệu cột ẩn vẫn được gửi đi khi lưu và vẫn tham gia tính toán (ví dụ cân bằng bút toán vẫn tính trên mọi cột đã ẩn).'
                ].map(item => (
                  <Box component='li' key={item} sx={{ ...bodySx, mb: 0.6 }}>
                    {item}
                  </Box>
                ))}
              </Box>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Cách hệ thống tính số, ai tính, trang nào cho ra kết quả?
                <Permalink id='cach-he-thong-tinh-so' />
              </Typography>
              <Box component='ul' sx={{ ...docUlSx }}>
                {[
                  'Giao diện chỉ trình bày và thu thập dữ liệu nhập; mọi phép tính giá trị (thuế, tổng tiền, số dư, ngày công, dòng lương...) đều do hệ thống nền tính khi lưu/ghi sổ/đọc dữ liệu. Vì vậy sửa một con số trên màn hình chi tiết (ví dụ tổng đơn hàng) thường không có tác dụng, hãy sửa dữ liệu đầu vào (số lượng, đơn giá, thuế, quy tắc...) rồi lưu lại để hệ thống tính lại.',
                  'Chấm công là ngoại lệ dễ hiểu nhầm: giờ thường/tăng ca trên lưới do hệ thống nền phân loại theo quy tắc thời gian ngay khi đọc dữ liệu (chạy thử để tính, không ghi lại ca), nên mở trang là thấy số đã phân loại theo từng loại công và đoạn của số giờ (ca đêm), không cần bấm nút "tính lại" nào. Lưới cố ý không hiện giờ thiếu của ngày; xem giải thích ở bài Chấm công.',
                  'Tiền không tự hết nợ và hàng không tự thành hoá đơn: phiếu kho xác nhận xong chỉ đổi tồn kho và cột đã nhận/đã giao trên đơn; hoá đơn phải lập riêng từ đơn (phần đã nhận/giao), và công nợ chỉ giảm khi chứng từ thanh toán đã đối soát thật với hoá đơn. Đây là nguyên tắc xuyên suốt các luồng A và B.',
                  'Không trang nào tự sửa chứng từ ở trạng thái đã khoá: sửa sai luôn đi theo vòng đời, đưa về nháp (hoặc đặt lại/huỷ) ở chính chứng từ đó, sửa dữ liệu nguồn ở trang nền, hoặc lập chứng từ bù (phiếu trả hàng/chứng từ hoàn trả) tuỳ loại. Phiếu lương đã lập là chỉ đọc; muốn đổi kỳ lương thì sửa ở nguồn (chấm công đã xác nhận, đơn nghỉ đã duyệt, quy tắc lương) rồi lập lại phiếu của kỳ chưa trả lương.',
                  'Khối "Chi tiết kỹ thuật" ở cuối mỗi bài dùng các từ kỹ thuật (API, envelope, payload, DTO, Mermaid, dryRun...). Đọc nhanh như sau: API là đường gọi dữ liệu giữa giao diện và hệ thống nền; envelope là cách hệ thống nền gói kết quả trả về (có khi bọc trong một lớp "data", có khi trả thẳng mảng/danh sách, trang kỹ thuật luôn ghi rõ từng endpoint); payload là gói dữ liệu giao diện gửi đi khi lưu; dryRun là chế độ chạy thử không ghi dữ liệu; Mermaid là cú pháp vẽ sơ đồ xử lý dạng văn bản. Người dùng cuối không cần thuộc các từ này để thao tác, chỉ cần đọc các mục thao tác/quy tắc phía trên khối kỹ thuật.'
                ].map(item => (
                  <Box component='li' key={item} sx={{ ...bodySx, mb: 0.6 }}>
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
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1.5, tableLayout: 'fixed', width: '100%' }}>
                <TableBody>
                  {STATUS_CODE_GUIDE.map(item => (
                    <TableRow key={item.code}>
                      <TableCell sx={{ width: '14%', verticalAlign: 'top', fontWeight: 700, color: 'primary.main', p: 1.25 }}>{item.code}</TableCell>
                      <TableCell sx={{ width: '48%', ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>{item.meaning}</TableCell>
                      <TableCell sx={{ width: '38%', ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', color: 'text.secondary', overflowWrap: 'anywhere', p: 1.25 }}>{item.where}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>

              <Typography component='h3' className='doc-heading' sx={h3Sx}>
                Ý nghĩa các nút
                <Permalink id='y-nghia-nut' />
              </Typography>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', tableLayout: 'fixed', width: '100%' }}>
                <TableBody>
                  {[
                    { icon: 'tabler-device-floppy', text: 'Lưu, ghi dữ liệu đang nhập (một số trang còn có Ghi sổ riêng bằng icon ổ khoá).' },
                    { icon: 'tabler-lock', text: 'Ghi sổ, khoá chứng từ thành sổ chính thức và cấp số chứng từ.' },
                    { icon: 'tabler-arrow-back-up', text: 'Đưa về nháp / Đặt lại, mở lại chứng từ để sửa, đối soát cũ vẫn giữ tại khi sửa số liệu nhạy cảm.' },
                    { icon: 'tabler-ban', text: 'Huỷ, chuyển chứng từ sang đã huỷ (thường có hộp thoại xác nhận).' },
                    { icon: 'tabler-trash', text: 'Xoá hẳn (chứng từ đã huỷ) hoặc Lưu trữ ngừng dùng (danh mục) tuỳ ngữ cảnh.' },
                    { icon: 'tabler-refresh', text: 'Tải lại, tải lại dữ liệu mới nhất của trang hiện tại.' },
                    { icon: 'tabler-send', text: 'Gửi, gửi yêu cầu báo giá/báo giá cho đối tác (chuyển sang trạng thái Đã gửi).' },
                    { icon: 'tabler-check', text: 'Xác nhận, xác nhận đơn hàng, xác nhận phiếu kho, phê duyệt, hoặc ghi sổ chứng từ thanh toán (tuỳ trang).' },
                    { icon: 'tabler-clock', text: 'Yêu cầu phê duyệt, chuyển đơn mua sang chờ cấp duyệt.' },
                    { icon: 'tabler-user-check', text: 'Phê duyệt, cấp duyệt đồng ý, đơn mua được xác nhận luôn.' },
                    { icon: 'tabler-file-invoice', text: 'Tạo hoá đơn, lập hoá đơn bán/mua từ đơn đã xác nhận.' },
                    { icon: 'tabler-plus', text: 'Tạo mới, mở form trống để lập chứng từ/hồ sơ mới.' },
                    { icon: 'tabler-arrow-left', text: 'Quay lại, về đúng danh sách đã mở chi tiết này.' }
                  ].map(item => (
                    <TableRow key={item.icon}>
                      <TableCell sx={{ width: 64, textAlign: 'center' }}>
                        <i className={item.icon} style={{ fontSize: 19 }} />
                      </TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, overflowWrap: 'anywhere', p: 1.25 }}>{item.text}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <DocNote title='Lưu ý'>
                <Typography variant='body2' sx={{ lineHeight: 1.7, fontSize: '0.92rem', color: 'text.primary' }}>
                  Mỗi nút icon đều có tooltip khi rê chuột và nhãn trợ năng tương minh. Panel &quot;Lịch sử trên trang&quot; ở
                  bên phải các màn hình chức năng ghi lại thao tác của bạn ngay trên trang đó trong phiên trình
                  duyệt, kéo viền dọc để chỉnh độ rộng (240-640px), đóng/mở bằng nút ở góc phải trên cùng hàng
                  tiêu đề. Nút này luôn đứng đúng một vị trí ở cả danh sách lẫn màn hình chi tiết/tạo mới khi
                  chuyển qua lại (ghim ở góc phải trên cùng, không nhảy theo cụm nút hành động). Riêng các
                  trang Báo cáo không có panel này.
                </Typography>
              </DocNote>
              </Box>
            )}

            {/* ── Luồng nghiệp vụ ───────────────────────────────────────────── */}
            {DOC_WORKFLOWS.filter(workflow => workflow.anchor === activeId).map(workflow => (
              <Box key={workflow.anchor} id={workflow.anchor} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
                <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
                  {workflow.title}
                  <Permalink id={workflow.anchor} />
                </Typography>
                <Typography sx={bodySx}>{workflow.summary}</Typography>
                {workflow.diagram && workflow.diagram.length > 0 && (
                  <>
                    <Typography component='h3' className='doc-heading' sx={h3Sx}>
                      Sơ đồ nghiệp vụ
                      <Permalink id={`${workflow.anchor}-so-do-nghiep-vu`} />
                    </Typography>
                    <Typography sx={bodySx}>
                      Nhìn nhanh toàn bộ chuỗi chứng từ/trạng thái của luồng theo thứ tự xử lý (số trong vòng tròn là thứ tự bước
                      các bước chi tiết ngay dưới sơ đồ; viên nhỏ bắt đầu bằng ↳ là nhánh phụ hay gặp như backorder,
                      thanh toán một phần):
                    </Typography>
                    <BusinessDiagram nodes={workflow.diagram} />
                    {workflow.diagramNote && <Typography sx={{ ...bodySx, mt: 1.25 }}>{workflow.diagramNote}</Typography>}
                  </>
                )}
                {workflow.image && (
                  <Box sx={{ mt: 2 }}>
                    <Box
                      component='img'
                      src={workflow.image.src}
                      alt={workflow.image.caption}
                      sx={{ display: 'block', maxWidth: '100%', height: 'auto', border: '1px solid', borderColor: 'divider', borderRadius: '2px' }}
                    />
                    <Typography sx={{ ...bodySx, mt: 0.75, color: 'text.secondary', fontStyle: 'italic' }}>
                      {workflow.image.caption}
                    </Typography>
                  </Box>
                )}
                <Box component='ol' sx={{ ...docOlSx, mt: 1.5 }}>
                  {workflow.steps.map(step => (
                    <Box component='li' key={step.title} sx={{ ...bodySx, mb: 1.1 }}>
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
                .filter(fn => visibleCodes.has(fn.code) && fn.anchor === activeId)

              if (fns.length === 0) return null

              return (
                <Box key={group.title} id={`nhom-${group.codes[0].toLowerCase()}`} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
                  <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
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
                  Không tìm thấy chức năng nào khớp &quot;{query.trim()}&quot;. Thử từ khoá khác (ví dụ: &quot;kho&quot;, &quot;lương&quot;, &quot;hoá
                  đơn&quot;) hoặc xoá bộ lọc để xem toàn bộ tài liệu.
                </Typography>
              </DocNote>
            )}

            {/* ── Phạm vi hệ thống ──────────────────────────────────────────── */}
            {activeId === 'pham-vi-he-thong' && (
              <Box id='pham-vi-he-thong' sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
              <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
                Phạm vi hệ thống, phần chưa có trên giao diện
                <Permalink id='pham-vi-he-thong' />
              </Typography>
              <Typography sx={bodySx}>
                Hệ thống đã có sẵn nhiều năng lực nghiệp vụ dưới đây ở tầng xử lý dữ liệu nền, nhưng giao diện
                hiện tại chưa mở màn hình/nút riêng cho chúng để bạn tự thao tác. Khi gặp các nghiệp vụ này, hãy
                hiểu là &quot;chưa thao tác được trên giao diện hiện tại&quot; chứ không phải &quot;hệ thống không có chức
                năng&quot;, và đừng cố thực hiện bằng các nút khác trên màn hình (ví dụ tự nhập bút toán thay cho
                phiếu phân bổ chi phí mua hàng) vì có thể làm lệch số liệu kho/sổ. Những việc này cần quản trị
                hệ thống xử lý hoặc chờ bổ sung màn hình.
              </Typography>
              {SYSTEM_SCOPE_GROUPS.map((group, groupIndex) => (
                <Box key={group.title}>
                  <Typography component='h3' className='doc-heading' sx={h3Sx}>
                    {group.title}
                    <Permalink id={`pham-vi-${groupIndex + 1}`} />
                  </Typography>
                  <Box component='ul' sx={{ ...docUlSx }}>
                    {group.items.map(item => (
                      <Box component='li' key={item} sx={{ ...bodySx, mb: 0.6 }}>
                        {item}
                      </Box>
                    ))}
                  </Box>
                </Box>
              ))}
              </Box>
            )}

            {/* ── Thuật ngữ ─────────────────────────────────────────────────── */}
            {activeId === 'thuat-ngu' && (
              <Box id='thuat-ngu' sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
              <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
                Thuật ngữ nghiệp vụ
                <Permalink id='thuat-ngu' />
              </Typography>
              <Table size='small' sx={{ border: '1px solid', borderColor: 'divider', mt: 1, tableLayout: 'fixed', width: '100%' }}>
                <TableBody>
                  {GLOSSARY.map(item => (
                    <TableRow key={item.term}>
                      <TableCell sx={{ width: '24%', verticalAlign: 'top', fontWeight: 700, color: 'primary.main', p: 1.25 }}>{item.term}</TableCell>
                      <TableCell sx={{ ...bodySx, fontSize: '0.94rem', lineHeight: 1.65, verticalAlign: 'top', overflowWrap: 'anywhere', p: 1.25 }}>{item.meaning}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              </Box>
            )}

            {/* ── Xử lý sự cố ───────────────────────────────────────────────── */}
            {activeId === 'xu-ly-su-co' && (
              <Box id='xu-ly-su-co' sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
              <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
                Xử lý sự cố thường gặp
                <Permalink id='xu-ly-su-co' />
              </Typography>
              {TROUBLESHOOTING.map((item, index) => (
                <Box key={item.question} id={`su-co-${index + 1}`} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
                  <Typography component='h3' className='doc-heading' sx={h3Sx}>
                    {item.question}
                    <Permalink id={`su-co-${index + 1}`} />
                  </Typography>
                  <Typography sx={bodySx}>{item.answer}</Typography>
                </Box>
              ))}
              </Box>
            )}

            {/* ── FAQ ───────────────────────────────────────────────────────── */}
            {activeId === 'cau-hoi-thuong-gap' && (
              <Box id='cau-hoi-thuong-gap' sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
              <Typography component='h2' className='doc-heading' sx={{ ...h2Sx, mt: 0.5 }}>
                Câu hỏi thường gặp
                <Permalink id='cau-hoi-thuong-gap' />
              </Typography>
              {FAQS.map((item, index) => (
                <Box key={item.question} id={`faq-${index + 1}`} sx={{ scrollMarginTop: { xs: 81.5, sm: 78 } }}>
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
                  liên hệ bộ phận hỗ trợ, các thông tin này giúp chẩn đoán chính xác và nhanh nhất.
                </Typography>
              </DocNote>
              </Box>
            )}

            {/* Footer kiểu Odoo: previous/next hai đầu, chuyển trang lân liền trước/sau */}
            <Divider sx={{ mt: 7, mb: 3 }} />
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent='space-between'>
              {prevItem ? (
                <Box
                  onClick={() => selectSection(prevItem.id)}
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
                  onClick={() => selectSection(nextItem.id)}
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
                  onClick={() => selectSection('tong-quan')}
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
          </Stack>
        </Box>

        {/* Panel phải: các mục con trong trang lớn đang xem (đổi theo mục chọn ở panel trái/search,
            tự nổi bật theo vị trí cuộn trong content, bấm vào thì content cuộn đến đúng mục con đó). */}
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

            // VI: Giữ sẵn rãnh thanh cuộn để bề ngang text trong panel không xê dịch khi thanh cuộn
            //     xuất hiện/biến mất theo số mục con của từng trang.
            // EN: Reserve the scrollbar gutter so in-panel text width does not shift when the scrollbar
            //     appears/disappears with each page's sub-item count.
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
                  sx={sidebarLinkSx(activeSubId === item.id, item.depth ?? 0)}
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
              Trang này chưa có mục con.
            </Typography>
          )}
        </Box>
      </Box>
    </Box>
  )
}

export default TaiLieu
