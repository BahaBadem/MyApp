// macOS PDF export for the English submission report. No third-party packages required.
// Usage: swift -module-cache-path /tmp/gezgin-swift-cache scripts/build-submission.swift REPORT_JSON OUTPUT_PDF
import AppKit
import PDFKit

let args = CommandLine.arguments
guard args.count == 3 else { fatalError("Usage: build-submission.swift REPORT_JSON OUTPUT_PDF") }
let dataURL = URL(fileURLWithPath: args[1]).standardizedFileURL
let outputURL = URL(fileURLWithPath: args[2]).standardizedFileURL
let root = try JSONSerialization.jsonObject(with: Data(contentsOf: dataURL)) as! [String: Any]
let pages = root["pages"] as! [[String: Any]]
let width: CGFloat = 595.28, height: CGFloat = 841.89, margin: CGFloat = 43
let ink = NSColor(srgbRed: 0.18, green: 0.19, blue: 0.16, alpha: 1)
let muted = NSColor(srgbRed: 0.40, green: 0.43, blue: 0.39, alpha: 1)
let accent = NSColor(srgbRed: 0.66, green: 0.34, blue: 0.24, alpha: 1)
let sage = NSColor(srgbRed: 0.35, green: 0.43, blue: 0.32, alpha: 1)
let paper = NSColor(srgbRed: 0.98, green: 0.97, blue: 0.95, alpha: 1)
let tint = NSColor(srgbRed: 0.94, green: 0.95, blue: 0.92, alpha: 1)
let border = NSColor(srgbRed: 0.86, green: 0.87, blue: 0.83, alpha: 1)
var box = CGRect(x: 0, y: 0, width: width, height: height)
try FileManager.default.createDirectory(at: outputURL.deletingLastPathComponent(), withIntermediateDirectories: true)
let metadata: [String: Any] = [kCGPDFContextTitle as String: "Gezgin - Final Project Documentation", kCGPDFContextAuthor as String: "Ahmet Baha Büyükadem", kCGPDFContextSubject as String: "Mobile Application Development, version 1.0.0, 14 December 2026"]
guard let context = CGContext(outputURL as CFURL, mediaBox: &box, metadata as CFDictionary) else { fatalError("Cannot create PDF") }

func font(_ size: CGFloat, _ kind: String = "body") -> NSFont {
    let name = kind == "title" ? "Georgia-Bold" : kind == "serif" ? "Georgia" : kind == "bold" ? "Arial-BoldMT" : kind == "mono" ? "Menlo-Regular" : "ArialMT"
    return NSFont(name: name, size: size) ?? NSFont.systemFont(ofSize: size)
}
func attributed(_ value: String, _ size: CGFloat, _ kind: String = "body", _ color: NSColor = ink) -> NSAttributedString {
    let p = NSMutableParagraphStyle()
    p.lineSpacing = size * 0.30
    p.lineBreakMode = .byWordWrapping
    return NSAttributedString(string: value, attributes: [.font: font(size, kind), .foregroundColor: color, .paragraphStyle: p, .ligature: 0])
}
func measure(_ value: String, _ w: CGFloat, _ size: CGFloat = 10.5, _ kind: String = "body") -> CGFloat {
    ceil(attributed(value, size, kind).boundingRect(with: NSSize(width: w, height: 10000), options: [.usesLineFragmentOrigin, .usesFontLeading]).height) + 2
}
@discardableResult func text(_ value: String, _ x: CGFloat, _ top: CGFloat, _ w: CGFloat, _ size: CGFloat = 10.5, _ kind: String = "body", _ color: NSColor = ink) -> CGFloat {
    let h = measure(value, w, size, kind)
    attributed(value, size, kind, color).draw(with: CGRect(x: x, y: height - top - h, width: w, height: h), options: [.usesLineFragmentOrigin, .usesFontLeading])
    return h
}
func rect(_ x: CGFloat, _ top: CGFloat, _ w: CGFloat, _ h: CGFloat, _ color: NSColor, radius: CGFloat = 0) {
    color.setFill()
    let r = CGRect(x: x, y: height - top - h, width: w, height: h)
    if radius > 0 { NSBezierPath(roundedRect: r, xRadius: radius, yRadius: radius).fill() } else { context.fill(r) }
}
func line(_ top: CGFloat, _ x: CGFloat = margin, _ w: CGFloat = width - margin * 2) {
    context.setStrokeColor(border.cgColor); context.setLineWidth(0.6)
    context.move(to: CGPoint(x: x, y: height - top)); context.addLine(to: CGPoint(x: x + w, y: height - top)); context.strokePath()
}
func link(_ label: String, _ url: String, _ x: CGFloat, _ top: CGFloat, _ w: CGFloat, _ size: CGFloat = 10) {
    let h = text(label, x, top, w, size, "body", accent)
    if let target = URL(string: url) { context.setURL(target as CFURL, for: CGRect(x: x, y: height - top - h, width: w, height: h)) }
}
func image(_ filename: String, _ x: CGFloat, _ top: CGFloat, _ w: CGFloat, _ maxH: CGFloat) {
    let url = dataURL.deletingLastPathComponent().appendingPathComponent(filename)
    guard let img = NSImage(contentsOf: url) else { fatalError("Missing image: \(url.path)") }
    let factor = min(w / img.size.width, maxH / img.size.height)
    let iw = img.size.width * factor, ih = img.size.height * factor
    let x0 = x + (w - iw) / 2
    rect(x0 - 0.8, top - 0.8, iw + 1.6, ih + 1.6, border, radius: 3)
    img.draw(in: CGRect(x: x0, y: height - top - ih, width: iw, height: ih), from: .zero, operation: .sourceOver, fraction: 1)
}
func standardBlocks(_ blocks: [[String: Any]], start: CGFloat = 143, x: CGFloat = margin, w: CGFloat = width - margin * 2) -> CGFloat {
    var y = start
    for b in blocks {
        let type = b["type"] as! String
        let value = b["text"] as? String ?? ""
        if type == "heading" {
            y += 4; y += text(value, x, y, w, 15.5, "serif"); y += 9
        } else if type == "paragraph" {
            y += text(value, x, y, w, (b["size"] as? CGFloat) ?? 10.5); y += 10
        } else if type == "bullet" {
            rect(x, y + 5, 4, 4, sage, radius: 2)
            y += text(value, x + 14, y, w - 14, 10.5); y += 7
        } else if type == "code" {
            let h = measure(value, w - 24, 9, "mono") + 22
            rect(x, y, w, h, tint, radius: 6)
            text(value, x + 12, y + 10, w - 24, 9, "mono"); y += h + 12
        } else if type == "callout" {
            let h = measure(value, w - 30, 10) + 25
            rect(x, y, w, h, paper, radius: 6); rect(x, y, 3, h, accent)
            text(value, x + 15, y + 11, w - 30, 10); y += h + 12
        } else if type == "table" {
            let rows = b["rows"] as! [[String]]
            let proportions = b["widths"] as? [CGFloat] ?? Array(repeating: 1 / CGFloat(rows[0].count), count: rows[0].count)
            for (rowIndex, row) in rows.enumerated() {
                let h = max(27, zip(row, proportions).map { measure($0.0, w * $0.1 - 18, rowIndex == 0 ? 9.4 : 9.7, rowIndex == 0 ? "bold" : "body") + 16 }.max()!)
                rect(x, y, w, h, rowIndex == 0 ? sage : (rowIndex % 2 == 0 ? tint : NSColor.white))
                var cx = x
                for (i, cell) in row.enumerated() {
                    text(cell, cx + 9, y + 8, w * proportions[i] - 18, rowIndex == 0 ? 9.4 : 9.7, rowIndex == 0 ? "bold" : "body", rowIndex == 0 ? NSColor.white : ink)
                    cx += w * proportions[i]
                }
                y += h
            }
            y += 12
        } else if type == "link" {
            let size: CGFloat = 10
            link(value, b["url"] as! String, x, y, w, size)
            y += measure(value, w, size) + 8
        } else if type == "space" {
            y += (b["height"] as? CGFloat) ?? 10
        }
    }
    return y
}

for (i, page) in pages.enumerated() {
    context.beginPDFPage(nil)
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(cgContext: context, flipped: false)
    rect(0, 0, width, height, .white)
    let type = page["type"] as? String ?? "standard"
    if type == "cover" {
        rect(0, 0, width, height, paper)
        rect(margin, 47, 48, 4, accent)
        text("MOBILE APPLICATION DEVELOPMENT", margin, 66, 485, 10, "bold", sage)
        text("gezgin.", margin - 2, 104, 400, 62, "title", accent)
        text("Discover Istanbul through your interests.", margin, 186, 285, 19, "serif")
        text(page["description"] as! String, margin, 255, 268, 11)
        text("FINAL PROJECT DOCUMENTATION", margin, 401, 270, 9.5, "bold", sage)
        text("Ahmet Baha Büyükadem\nIstanbul University\nManagement Information Systems", margin, 425, 276, 11)
        text("Version 1.0.0  /  14 December 2026", margin, 497, 280, 10.2, "bold")
        image("screenshots/02-home.jpg", 341, 227, 210, 455)
        for (j, stat) in [("8", "areas"), ("64", "places"), ("175", "activity suggestions")].enumerated() {
            let x = margin + CGFloat(j) * 95
            text(stat.0, x, 551, 95, 29, "serif", sage)
            text(stat.1, x, 591, 90, 8.5, "body", muted)
        }
        link("github.com/BahaBadem/MyApp", "https://github.com/BahaBadem/MyApp", margin, 655, 280, 10)
        line(706)
        text("Project overview  /  Technologies  /  Setup & run\nKey features  /  Complete screen gallery  /  Git record", margin, 725, 490, 11)
    } else {
        text("GEZGIN  /  FINAL PROJECT DOCUMENTATION", margin, 33, 430, 8.2, "bold", sage)
        text(page["section"] as? String ?? "", margin, 63, 490, 9.2, "bold", accent)
        text(page["title"] as! String, margin, 84, width - margin * 2, 25, "serif")
        if let subtitle = page["subtitle"] as? String { text(subtitle, margin, 122, width - margin * 2, 9.5, "body", muted) }
        if type == "gallery" {
            let shots = page["shots"] as! [[String: Any]]
            if shots.count == 2 {
                for (j, s) in shots.enumerated() {
                    let x = margin + CGFloat(j) * 264
                    text(s["title"] as! String, x, 158, 245, 11.2, "bold")
                    image(s["file"] as! String, x, 190, 245, 526)
                    text(s["caption"] as! String, x, 729, 245, 9.2, "body", muted)
                }
            } else {
                let s = shots[0]
                text(s["title"] as! String, margin, 155, 270, 11.2, "bold")
                image(s["file"] as! String, margin, 185, 260, 563)
                let ending = standardBlocks(page["blocks"] as? [[String: Any]] ?? [], start: 190, x: 329, w: 223)
                precondition(ending < 785, "Single gallery overflow on page \(i + 1): \(ending)")
                text(s["caption"] as! String, margin, 757, 490, 9.2, "body", muted)
            }
        } else {
            let ending = standardBlocks(page["blocks"] as? [[String: Any]] ?? [], start: 152)
            precondition(ending < 785, "Content overflow on page \(i + 1): \(ending)")
        }
    }
    line(800)
    text("GEZGIN 1.0.0  |  14 DECEMBER 2026", margin, 811, 410, 8, "body", muted)
    text(String(format: "%02d / %02d", i + 1, pages.count), 494, 811, 65, 8, "body", muted)
    NSGraphicsContext.restoreGraphicsState()
    context.endPDFPage()
}
context.closePDF()

// Add a navigable outline and render every page for visual inspection.
let pdf = PDFDocument(url: outputURL)!
let outline = PDFOutline()
for (i, p) in pages.enumerated() {
    let entry = PDFOutline()
    entry.label = p["title"] as? String ?? "Gezgin"
    entry.destination = PDFDestination(page: pdf.page(at: i)!, at: NSPoint(x: 0, y: height))
    outline.insertChild(entry, at: i)
}
pdf.outlineRoot = outline
precondition(pdf.write(to: outputURL), "PDF finalization failed")
let rendered = outputURL.deletingLastPathComponent().appendingPathComponent("rendered")
try FileManager.default.createDirectory(at: rendered, withIntermediateDirectories: true)
var extracted = ""
for i in 0..<pdf.pageCount {
    let p = pdf.page(at: i)!
    let img = p.thumbnail(of: NSSize(width: width * 1.45, height: height * 1.45), for: .mediaBox)
    let png = NSBitmapImageRep(data: img.tiffRepresentation!)!.representation(using: .png, properties: [:])!
    try png.write(to: rendered.appendingPathComponent(String(format: "page-%02d.png", i + 1)))
    extracted += "\n\n--- PAGE \(i + 1) ---\n" + (p.string ?? "")
}
try extracted.write(to: outputURL.deletingLastPathComponent().appendingPathComponent("extracted.txt"), atomically: true, encoding: .utf8)
print("Created \(pdf.pageCount) pages: \(outputURL.path)")
