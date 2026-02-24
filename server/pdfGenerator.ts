import PDFDocument from "pdfkit";

export interface PDFReportOptions {
  title: string;
  subtitle?: string;
  content: string;
  data?: Record<string, any>;
  includeCharts?: boolean;
}

export async function generateFinancialReportPDF(options: PDFReportOptions): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 40,
    });

    const chunks: Buffer[] = [];

    doc.on("data", (chunk: any) => {
      chunks.push(chunk);
    });

    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });

    doc.on("error", reject);

    // Header
    doc.fontSize(24).font("Helvetica-Bold").text("7CG", { align: "center" });
    doc.fontSize(14).font("Helvetica").text("Fundo de Investimento", { align: "center" });
    doc.moveDown(0.5);

    // Title
    doc.fontSize(18).font("Helvetica-Bold").text(options.title, { align: "left" });
    if (options.subtitle) {
      doc.fontSize(12).font("Helvetica").text(options.subtitle, { align: "left" });
    }
    doc.moveDown(1);

    // Horizontal line
    doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
    doc.moveDown(0.5);

    // Content
    doc.fontSize(11).font("Helvetica").text(options.content, {
      align: "left",
      width: 515,
    });

    // Data table if provided
    if (options.data && Object.keys(options.data).length > 0) {
      doc.moveDown(1);
      doc.fontSize(12).font("Helvetica-Bold").text("Dados Resumidos", { align: "left" });
      doc.moveDown(0.5);

      const tableData = Object.entries(options.data).map(([key, value]) => [
        key,
        typeof value === "number" ? formatCurrency(value) : String(value),
      ]);

      drawTable(doc, tableData, [250, 250]);
    }

    // Footer
    doc.moveDown(2);
    doc.fontSize(9).font("Helvetica").text(
      `Gerado em ${new Date().toLocaleDateString("pt-BR")} às ${new Date().toLocaleTimeString("pt-BR")}`,
      { align: "center" }
    );

    doc.end();
  });
}

export async function generateAdvancesReportPDF(options: PDFReportOptions): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 40,
    });

    const chunks: Buffer[] = [];

    doc.on("data", (chunk: any) => {
      chunks.push(chunk);
    });

    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });

    doc.on("error", reject);

    // Header
    doc.fontSize(24).font("Helvetica-Bold").text("7CG", { align: "center" });
    doc.fontSize(14).font("Helvetica").text("Fundo de Investimento", { align: "center" });
    doc.moveDown(0.5);

    // Title
    doc.fontSize(18).font("Helvetica-Bold").text(options.title, { align: "left" });
    doc.moveDown(1);

    // Horizontal line
    doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
    doc.moveDown(0.5);

    // Content
    doc.fontSize(11).font("Helvetica").text(options.content, {
      align: "left",
      width: 515,
    });

    // Data table
    if (options.data && Object.keys(options.data).length > 0) {
      doc.moveDown(1);
      doc.fontSize(12).font("Helvetica-Bold").text("Resumo de Adiantamentos", { align: "left" });
      doc.moveDown(0.5);

      const tableData = Object.entries(options.data).map(([key, value]) => [
        key,
        typeof value === "number" ? formatCurrency(value) : String(value),
      ]);

      drawTable(doc, tableData, [250, 250]);
    }

    // Footer
    doc.moveDown(2);
    doc.fontSize(9).font("Helvetica").text(
      `Gerado em ${new Date().toLocaleDateString("pt-BR")} às ${new Date().toLocaleTimeString("pt-BR")}`,
      { align: "center" }
    );

    doc.end();
  });
}

export async function generateParticipantsReportPDF(options: PDFReportOptions): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 40,
    });

    const chunks: Buffer[] = [];

    doc.on("data", (chunk: any) => {
      chunks.push(chunk);
    });

    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });

    doc.on("error", reject);

    // Header
    doc.fontSize(24).font("Helvetica-Bold").text("7CG", { align: "center" });
    doc.fontSize(14).font("Helvetica").text("Fundo de Investimento", { align: "center" });
    doc.moveDown(0.5);

    // Title
    doc.fontSize(18).font("Helvetica-Bold").text(options.title, { align: "left" });
    doc.moveDown(1);

    // Horizontal line
    doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
    doc.moveDown(0.5);

    // Content
    doc.fontSize(11).font("Helvetica").text(options.content, {
      align: "left",
      width: 515,
    });

    // Data table
    if (options.data && Object.keys(options.data).length > 0) {
      doc.moveDown(1);
      doc.fontSize(12).font("Helvetica-Bold").text("Distribuição de Cotas", { align: "left" });
      doc.moveDown(0.5);

      const tableData = Object.entries(options.data).map(([key, value]) => [
        key,
        typeof value === "number" ? String(value) : String(value),
      ]);

      drawTable(doc, tableData, [250, 250]);
    }

    // Footer
    doc.moveDown(2);
    doc.fontSize(9).font("Helvetica").text(
      `Gerado em ${new Date().toLocaleDateString("pt-BR")} às ${new Date().toLocaleTimeString("pt-BR")}`,
      { align: "center" }
    );

    doc.end();
  });
}

export async function generateDistributionReportPDF(options: PDFReportOptions): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margin: 40,
    });

    const chunks: Buffer[] = [];

    doc.on("data", (chunk: any) => {
      chunks.push(chunk);
    });

    doc.on("end", () => {
      resolve(Buffer.concat(chunks));
    });

    doc.on("error", reject);

    // Header
    doc.fontSize(24).font("Helvetica-Bold").text("7CG", { align: "center" });
    doc.fontSize(14).font("Helvetica").text("Fundo de Investimento", { align: "center" });
    doc.moveDown(0.5);

    // Title
    doc.fontSize(18).font("Helvetica-Bold").text(options.title, { align: "left" });
    doc.moveDown(1);

    // Horizontal line
    doc.moveTo(40, doc.y).lineTo(555, doc.y).stroke();
    doc.moveDown(0.5);

    // Content
    doc.fontSize(11).font("Helvetica").text(options.content, {
      align: "left",
      width: 515,
    });

    // Data table
    if (options.data && Object.keys(options.data).length > 0) {
      doc.moveDown(1);
      doc.fontSize(12).font("Helvetica-Bold").text("Distribuição de Lucros", { align: "left" });
      doc.moveDown(0.5);

      const tableData = Object.entries(options.data).map(([key, value]) => [
        key,
        typeof value === "number" ? formatCurrency(value) : String(value),
      ]);

      drawTable(doc, tableData, [250, 250]);
    }

    // Footer
    doc.moveDown(2);
    doc.fontSize(9).font("Helvetica").text(
      `Gerado em ${new Date().toLocaleDateString("pt-BR")} às ${new Date().toLocaleTimeString("pt-BR")}`,
      { align: "center" }
    );

    doc.end();
  });
}

function drawTable(doc: any, data: string[][], columnWidths: number[]) {
  const startX = 40;
  let y = doc.y;
  const rowHeight = 25;

  // Draw header
  data.forEach((row, rowIndex) => {
    row.forEach((cell, colIndex) => {
      const x = startX + columnWidths.slice(0, colIndex).reduce((a, b) => a + b, 0);

      if (rowIndex === 0) {
        doc.rect(x, y, columnWidths[colIndex], rowHeight).stroke();
        doc.fontSize(10).font("Helvetica-Bold").text(cell, x + 5, y + 5, {
          width: columnWidths[colIndex] - 10,
        });
      } else {
        doc.rect(x, y, columnWidths[colIndex], rowHeight).stroke();
        doc.fontSize(9).font("Helvetica").text(cell, x + 5, y + 5, {
          width: columnWidths[colIndex] - 10,
        });
      }
    });

    y += rowHeight;
  });

  doc.y = y;
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}
