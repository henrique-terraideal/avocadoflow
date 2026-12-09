// Documento HTML da Ficha de Aplicação (A4) — usado na impressão em lote e na ficha de exemplo.
// Layout otimizado para impressão em preto e branco (sem cores).

export function buildFichaDocument(fichasHtml, { autoPrint = true } = {}) {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Fichas de Aplicação — BRAVO!</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { background: white; font-family: Arial, Helvetica, sans-serif; color: #000; }
    .ficha-page {
      width: 210mm;
      height: 296mm;
      max-width: 210mm;
      padding: 0;
      overflow: hidden;
      page-break-after: always;
      break-after: page;
      position: relative;
    }
    .ficha-page:last-child { page-break-after: auto; break-after: auto; }
    .ficha-content {
      width: 210mm;
      padding: 7mm 12mm;
      transform-origin: top left;
    }
    @media print {
      @page { size: A4 portrait; margin: 0; }
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    }
    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      border-bottom: 1.2mm solid #000;
      padding-bottom: 1.5mm;
      margin-bottom: 2mm;
    }
    .header-left { font-family: Georgia, 'Times New Roman', serif; font-size: 12pt; font-weight: 700; color: #000; letter-spacing: 0.4px; }
    .header-right { text-align: right; }
    .header-right .title { font-size: 9.5pt; font-weight: 700; color: #000; text-transform: uppercase; }
    .header-right .subtitle { font-size: 7pt; color: #444; margin-top: 0.5mm; }

    .ra-info-box {
      background: #f4f4f4;
      border: 0.6mm solid #000;
      border-radius: 2mm;
      padding: 1.8mm;
      margin-bottom: 1.5mm;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .ra-info-left { flex: 1; }
    .ra-info-right { text-align: right; }
    .ra-code { font-size: 10.5pt; font-weight: 900; color: #000; margin-bottom: 0.5mm; }
    .ra-type { font-size: 8pt; font-weight: 700; color: #000; }
    .ra-orchard { font-size: 7.5pt; color: #333; margin-top: 0.3mm; }
    .ra-date { font-size: 7.5pt; color: #333; }

    .section-title {
      font-size: 8.5pt;
      font-weight: 800;
      color: #000;
      text-transform: uppercase;
      border-bottom: 0.4mm solid #000;
      padding-bottom: 0.8mm;
      margin-top: 2mm;
      margin-bottom: 1mm;
    }

    .products-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 2mm;
    }
    .products-table th {
      background: #1a1a1a;
      color: #fff;
      font-size: 7pt;
      font-weight: 700;
      padding: 1.4mm 1.2mm;
      text-align: left;
      border: 0.3mm solid #1a1a1a;
    }
    .products-table td {
      font-size: 7pt;
      padding: 1.5mm 1.2mm;
      border: 0.3mm solid #999;
      vertical-align: top;
    }
    .products-table tr:nth-child(even) td { background: #f2f2f2; }
    .product-name { font-weight: 700; color: #000; }
    .product-pa { font-style: italic; color: #333; }
    .product-target { color: #333; }
    .product-carencia { font-weight: 700; color: #000; font-size: 7.5pt; }

    .tank-section {
      margin: 2.5mm 0 3mm;
      page-break-inside: avoid;
    }
    .tank-section .section-title {
      font-size: 10pt;
      color: #000;
      border-bottom: 0.6mm solid #000;
      padding-bottom: 1.2mm;
      margin-bottom: 1.5mm;
    }
    .tank-calc-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      border: 0.6mm solid #000;
    }
    .tank-calc-table th {
      background: #1a1a1a;
      color: #fff;
      font-size: 9.5pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      padding: 2.6mm 3mm;
      text-align: left;
      border: 0.3mm solid #1a1a1a;
    }
    .tank-calc-table td {
      font-size: 10pt;
      padding: 3mm;
      border: 0.3mm solid #999;
      vertical-align: middle;
      background: #fff;
    }
    .tank-calc-table tr:nth-child(even) td { background: #f2f2f2; }
    .tank-calc-table .tank-product { font-weight: 800; color: #000; }
    .tank-calc-table .tank-qty { font-size: 13pt; font-weight: 900; color: #000; text-align: center; }
    .tank-calc-table .tank-tipo { text-align: center; font-weight: 600; color: #000; }
    .tank-bula { display: block; font-size: 7pt; font-weight: 400; color: #555; margin-top: 0.5mm; }

    .info-grid {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      gap: 1.5mm;
      margin-bottom: 1.5mm;
    }
    .info-item {
      font-size: 8.5pt;
      padding: 0.3mm 0;
    }
    .info-label { font-weight: 700; display: block; font-size: 7.5pt; text-transform: uppercase; color: #444; margin-bottom: 0.2mm; }
    .info-value { color: #000; font-weight: 700; font-size: 8.5pt; line-height: 1.15; }

    .obs-box {
      background: #f4f4f4;
      border: 0.4mm solid #000;
      border-left: 1.5mm solid #000;
      border-radius: 1mm;
      padding: 2mm;
      margin-bottom: 2mm;
      font-size: 7.5pt;
      color: #000;
    }
    .obs-box strong { color: #000; }

    .critical-box {
      background: #fff;
      border: 0.7mm solid #000;
      border-radius: 2mm;
      padding: 1.5mm 2mm;
      margin: 1.2mm 0;
      display: flex;
      align-items: center;
      gap: 2mm;
    }
    .critical-icon {
      flex-shrink: 0;
      width: 5mm;
      height: 5mm;
      border: 0.5mm solid #000;
      border-radius: 50%;
      font-size: 9pt;
      font-weight: 900;
      line-height: 4.6mm;
      text-align: center;
      color: #000;
    }
    .critical-text {
      font-size: 8.5pt;
      font-weight: 800;
      color: #000;
      text-transform: uppercase;
      line-height: 1.25;
    }

    .manual-section {
      margin: 2.5mm 0;
      page-break-inside: avoid;
    }
    .manual-table {
      width: 100%;
      border-collapse: collapse;
      table-layout: fixed;
      margin-bottom: 2.5mm;
    }
    .manual-table th {
      background: #1a1a1a;
      color: #fff;
      font-size: 7pt;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.2px;
      text-align: left;
      padding: 1.6mm 1.8mm;
      border: 0.3mm solid #1a1a1a;
    }
    .manual-table td {
      height: 13mm;
      border: 0.3mm solid #000;
      background: #fff;
    }
    .manual-label {
      display: block;
      font-size: 7.5pt;
      font-weight: 800;
      color: #000;
      text-transform: uppercase;
      letter-spacing: 0.3px;
      margin-bottom: 1mm;
    }
    .manual-hint {
      font-size: 6.5pt;
      font-weight: 600;
      color: #555;
      text-transform: none;
      letter-spacing: 0;
    }
    .manual-box {
      height: 10mm;
      border: 0.4mm solid #000;
      border-radius: 1mm;
      background: #fff;
    }
    .manual-box.obs {
      height: 16mm;
      background-image: repeating-linear-gradient(to bottom, transparent 0, transparent 4.9mm, #bbb 4.9mm, #bbb 5mm);
    }
    .tank-grid {
      display: grid;
      grid-template-columns: repeat(10, 1fr);
      gap: 1.8mm;
    }
    .tank-slot {
      position: relative;
      height: 14mm;
      border: 0.4mm solid #000;
      border-radius: 1mm;
      background: #fff;
    }
    .tank-num {
      position: absolute;
      top: 0.6mm;
      left: 1.2mm;
      font-size: 7.5pt;
      font-weight: 800;
      color: #000;
    }

    .safety-banner {
      background: #000;
      border-radius: 2mm;
      padding: 1.5mm 2mm;
      margin: 1.2mm 0;
      display: flex;
      align-items: center;
      gap: 2mm;
      page-break-inside: avoid;
    }
    .safety-banner .safety-text {
      font-size: 9pt;
      font-weight: 800;
      color: #fff;
      line-height: 1.25;
      letter-spacing: 0.2px;
    }

    .epi-section, .lembrete-section {
      margin: 1.5mm 0;
      page-break-inside: avoid;
    }
    .epi-list, .lembrete-list {
      list-style: none;
      padding: 0;
      margin: 0;
    }
    .epi-list li, .lembrete-list li {
      font-size: 8pt;
      line-height: 1.25;
      padding: 0.2mm 0;
      padding-left: 3.5mm;
      position: relative;
      color: #000;
      break-inside: avoid;
    }
    .epi-list { column-count: 2; column-gap: 4mm; }
    .epi-list li::before {
      content: "▪";
      position: absolute;
      left: 0;
      font-weight: 900;
    }
    .lembrete-list li::before {
      content: "–";
      position: absolute;
      left: 0;
      font-weight: 900;
    }
    .epi-box {
      background: #fff;
      border: 0.4mm solid #000;
      border-radius: 2mm;
      padding: 1mm 1.5mm;
    }
    .lembrete-box {
      background: #f4f4f4;
      border: 0.4mm solid #000;
      border-radius: 2mm;
      padding: 1mm 1.5mm;
    }

    .climate-box {
      background: #f4f4f4;
      border: 0.3mm solid #999;
      border-radius: 2mm;
      padding: 1mm 2mm;
      margin-bottom: 1mm;
      font-size: 8.5pt;
      font-weight: 600;
      color: #000;
    }

    .footer {
      position: absolute;
      bottom: 3mm;
      left: 12mm;
      right: 12mm;
      font-size: 7pt;
      color: #555;
      text-align: center;
      border-top: 0.3mm solid #999;
      padding-top: 2mm;
    }
  </style>
</head>
<body>
${fichasHtml}
<script>
window.addEventListener('load', function () {
  // Comprime o conteúdo de cada ficha para caber sempre em uma única folha A4
  document.querySelectorAll('.ficha-page').forEach(function (page) {
    var content = page.querySelector('.ficha-content');
    var footer = page.querySelector('.footer');
    if (!content) return;
    var avail = page.clientHeight - (footer ? footer.offsetHeight + 14 : 0);
    var scale = 1;
    for (var i = 0; i < 5; i++) {
      var h = content.offsetHeight;
      if (h <= avail) break;
      scale = Math.max(0.4, avail / h);
      content.style.width = (210 / scale).toFixed(2) + 'mm';
      content.style.transform = 'scale(' + scale + ')';
    }
    var finalH = content.offsetHeight;
    if (finalH * scale > avail) {
      scale = Math.max(0.25, avail / finalH);
      content.style.width = (210 / scale).toFixed(2) + 'mm';
      content.style.transform = 'scale(' + scale + ')';
    }
  });
  ${autoPrint ? 'setTimeout(function () { window.print(); }, 300);' : ''}
});
</script>
</body>
</html>`;
}

export function printHtmlDocument(html) {
  const blob = new Blob([html], { type: "text/html" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}