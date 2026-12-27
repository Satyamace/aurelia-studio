import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage, type RGB } from 'pdf-lib'
import { photographyPackages } from '@/data/packages'
import { services } from '@/data/services'
import { studio } from '@/data/studio'

const colors = {
  ivory: rgb(0.969, 0.953, 0.925),
  charcoal: rgb(0.122, 0.114, 0.106),
  gold: rgb(0.604, 0.463, 0.275),
  muted: rgb(0.373, 0.345, 0.314),
  beige: rgb(0.922, 0.89, 0.835),
}

const PAGE_WIDTH = 595.28
const PAGE_HEIGHT = 841.89
const MARGIN = 56
const CONTENT_WIDTH = PAGE_WIDTH - MARGIN * 2

// Standard PDF fonts only support WinAnsi characters, so strip anything else.
function pdfSafe(text: string) {
  return text
    .normalize('NFKD')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[^\x20-\x7E]/g, '')
}

function wrapText(text: string, font: PDFFont, size: number, maxWidth: number) {
  const words = pdfSafe(text).split(/\s+/).filter(Boolean)
  const lines: string[] = []
  let current = ''
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word
    if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
      current = candidate
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

type Fonts = { serif: PDFFont; serifItalic: PDFFont; serifBold: PDFFont; sans: PDFFont; sansBold: PDFFont }

function drawParagraph(
  page: PDFPage,
  text: string,
  opts: { x: number; y: number; width: number; font: PDFFont; size: number; lineHeight: number; color: RGB },
) {
  const lines = wrapText(text, opts.font, opts.size, opts.width)
  lines.forEach((line, index) => {
    page.drawText(line, {
      x: opts.x,
      y: opts.y - index * opts.lineHeight,
      size: opts.size,
      font: opts.font,
      color: opts.color,
    })
  })
  return opts.y - lines.length * opts.lineHeight
}

function newPage(doc: PDFDocument) {
  const page = doc.addPage([PAGE_WIDTH, PAGE_HEIGHT])
  page.drawRectangle({ x: 0, y: 0, width: PAGE_WIDTH, height: PAGE_HEIGHT, color: colors.ivory })
  return page
}

function drawSectionHeading(page: PDFPage, fonts: Fonts, eyebrow: string, title: string, y: number) {
  page.drawText(eyebrow.toUpperCase(), { x: MARGIN, y, size: 8.5, font: fonts.sansBold, color: colors.gold })
  page.drawText(title, { x: MARGIN, y: y - 28, size: 24, font: fonts.serif, color: colors.charcoal })
  page.drawLine({
    start: { x: MARGIN, y: y - 42 },
    end: { x: MARGIN + 48, y: y - 42 },
    thickness: 1,
    color: colors.gold,
  })
  return y - 66
}

function drawFooter(page: PDFPage, fonts: Fonts, pageNumber: number) {
  page.drawLine({
    start: { x: MARGIN, y: 44 },
    end: { x: PAGE_WIDTH - MARGIN, y: 44 },
    thickness: 0.5,
    color: colors.beige,
  })
  page.drawText(pdfSafe(`${studio.name}  |  ${studio.email}  |  ${studio.phone}`), {
    x: MARGIN,
    y: 28,
    size: 8,
    font: fonts.sans,
    color: colors.muted,
  })
  const label = `${pageNumber}`
  page.drawText(label, {
    x: PAGE_WIDTH - MARGIN - fonts.sans.widthOfTextAtSize(label, 8),
    y: 28,
    size: 8,
    font: fonts.sans,
    color: colors.muted,
  })
}

export async function createPackagePdf(recipientName: string): Promise<Uint8Array> {
  const doc = await PDFDocument.create()
  doc.setTitle(`${studio.name} - Photography Packages`)
  doc.setAuthor(studio.name)
  doc.setSubject('Photography services and sample packages')
  doc.setCreator(studio.name)

  const fonts: Fonts = {
    serif: await doc.embedFont(StandardFonts.TimesRoman),
    serifItalic: await doc.embedFont(StandardFonts.TimesRomanItalic),
    serifBold: await doc.embedFont(StandardFonts.TimesRomanBold),
    sans: await doc.embedFont(StandardFonts.Helvetica),
    sansBold: await doc.embedFont(StandardFonts.HelveticaBold),
  }

  // Page 1: cover band, studio introduction and services
  const cover = newPage(doc)
  const bandHeight = 250
  cover.drawRectangle({ x: 0, y: PAGE_HEIGHT - bandHeight, width: PAGE_WIDTH, height: bandHeight, color: colors.charcoal })
  cover.drawText('PHOTOGRAPHY PACKAGES', {
    x: MARGIN,
    y: PAGE_HEIGHT - 84,
    size: 9,
    font: fonts.sansBold,
    color: colors.gold,
  })
  cover.drawText(studio.name, { x: MARGIN, y: PAGE_HEIGHT - 136, size: 44, font: fonts.serif, color: colors.ivory })
  cover.drawText('Stories told in light, kept for a lifetime.', {
    x: MARGIN,
    y: PAGE_HEIGHT - 170,
    size: 16,
    font: fonts.serifItalic,
    color: colors.beige,
  })
  const preparedDate = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  cover.drawText(pdfSafe(`Prepared for ${recipientName}  |  ${preparedDate}`), {
    x: MARGIN,
    y: PAGE_HEIGHT - 214,
    size: 9.5,
    font: fonts.sans,
    color: colors.beige,
  })

  let y = drawSectionHeading(cover, fonts, 'The Studio', 'An introduction', PAGE_HEIGHT - bandHeight - 48)
  y = drawParagraph(cover, studio.intro, {
    x: MARGIN,
    y,
    width: CONTENT_WIDTH,
    font: fonts.sans,
    size: 10.5,
    lineHeight: 16,
    color: colors.charcoal,
  })

  y = drawSectionHeading(cover, fonts, 'What we photograph', 'Our services', y - 30)

  const columnGap = 28
  const columnWidth = (CONTENT_WIDTH - columnGap) / 2
  for (let i = 0; i < services.length; i += 2) {
    let rowBottom = y
    for (let col = 0; col < 2; col++) {
      const service = services[i + col]
      if (!service) continue
      const x = MARGIN + col * (columnWidth + columnGap)
      cover.drawText(pdfSafe(service.title), { x, y, size: 13, font: fonts.serifBold, color: colors.charcoal })
      cover.drawText(pdfSafe(service.startingPrice), { x, y: y - 15, size: 8.5, font: fonts.sansBold, color: colors.gold })
      const bottom = drawParagraph(cover, service.description, {
        x,
        y: y - 30,
        width: columnWidth,
        font: fonts.sans,
        size: 9,
        lineHeight: 13,
        color: colors.muted,
      })
      rowBottom = Math.min(rowBottom, bottom)
    }
    y = rowBottom - 18
  }
  drawFooter(cover, fonts, 1)

  // Page 2+: sample packages and contact information
  let pageNumber = 2
  let page = newPage(doc)
  y = drawSectionHeading(page, fonts, 'Sample packages', 'Collections & pricing', PAGE_HEIGHT - MARGIN - 10)

  for (const pkg of photographyPackages) {
    const padding = 18
    const innerWidth = CONTENT_WIDTH - padding * 2
    const descriptionLines = wrapText(pkg.description, fonts.sans, 9.5, innerWidth)
    const inclusionLines = pkg.inclusions.map((item) => wrapText(item, fonts.sans, 9, innerWidth - 14))
    const inclusionsHeight = inclusionLines.reduce((sum, lines) => sum + lines.length * 13, 0)
    const boxHeight = padding + 22 + 16 + descriptionLines.length * 14 + 10 + inclusionsHeight + padding

    if (y - boxHeight < 80) {
      drawFooter(page, fonts, pageNumber)
      pageNumber += 1
      page = newPage(doc)
      y = PAGE_HEIGHT - MARGIN
    }

    const top = y
    page.drawRectangle({
      x: MARGIN,
      y: top - boxHeight,
      width: CONTENT_WIDTH,
      height: boxHeight,
      color: colors.beige,
    })
    page.drawRectangle({ x: MARGIN, y: top - boxHeight, width: 3, height: boxHeight, color: colors.gold })

    let cursor = top - padding - 16
    page.drawText(pdfSafe(pkg.name), { x: MARGIN + padding, y: cursor, size: 18, font: fonts.serif, color: colors.charcoal })
    const priceText = pdfSafe(pkg.price)
    page.drawText(priceText, {
      x: MARGIN + CONTENT_WIDTH - padding - fonts.sansBold.widthOfTextAtSize(priceText, 11),
      y: cursor + 2,
      size: 11,
      font: fonts.sansBold,
      color: colors.gold,
    })
    cursor -= 18
    page.drawText(pdfSafe(`Ideal for: ${pkg.idealFor}`), {
      x: MARGIN + padding,
      y: cursor,
      size: 8.5,
      font: fonts.serifItalic,
      color: colors.muted,
    })
    cursor -= 16
    cursor = drawParagraph(page, pkg.description, {
      x: MARGIN + padding,
      y: cursor,
      width: innerWidth,
      font: fonts.sans,
      size: 9.5,
      lineHeight: 14,
      color: colors.charcoal,
    })
    cursor -= 6
    inclusionLines.forEach((lines) => {
      page.drawCircle({ x: MARGIN + padding + 3, y: cursor + 3, size: 1.6, color: colors.gold })
      lines.forEach((line) => {
        page.drawText(line, { x: MARGIN + padding + 14, y: cursor, size: 9, font: fonts.sans, color: colors.muted })
        cursor -= 13
      })
    })

    y = top - boxHeight - 16
  }

  const contactHeight = 150
  if (y - contactHeight < 70) {
    drawFooter(page, fonts, pageNumber)
    pageNumber += 1
    page = newPage(doc)
    y = PAGE_HEIGHT - MARGIN
  }
  const contactTop = y - 8
  page.drawRectangle({
    x: MARGIN,
    y: contactTop - contactHeight,
    width: CONTENT_WIDTH,
    height: contactHeight,
    color: colors.charcoal,
  })
  page.drawText('GET IN TOUCH', { x: MARGIN + 22, y: contactTop - 30, size: 8.5, font: fonts.sansBold, color: colors.gold })
  page.drawText('Let us tell your story', {
    x: MARGIN + 22,
    y: contactTop - 58,
    size: 20,
    font: fonts.serif,
    color: colors.ivory,
  })
  const contactLines = [
    `Phone: ${studio.phone}`,
    `Email: ${studio.email}`,
    `Studio: ${studio.address}`,
    `Hours: ${studio.hours}`,
  ]
  contactLines.forEach((line, index) => {
    page.drawText(pdfSafe(line), {
      x: MARGIN + 22,
      y: contactTop - 84 - index * 14,
      size: 9.5,
      font: fonts.sans,
      color: colors.beige,
    })
  })
  drawFooter(page, fonts, pageNumber)

  return doc.save()
}
