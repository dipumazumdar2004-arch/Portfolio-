import { jsPDF } from 'jspdf';
import {
  AXIOSCRIPT_DATA,
  CONTACT_INFO,
  EDUCATION_DATA,
  ENTREPRENEURSHIP_DATA,
  FEATURED_PROJECTS,
  PERSONAL_PROFILE,
  SKILL_CATEGORIES,
} from '../data/portfolioData';

async function loadImageAsJpegDataUrl(
  src: string
): Promise<{ dataUrl: string; width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const targetWidth = 400;
        const scale = targetWidth / (img.naturalWidth || 1);
        canvas.width = targetWidth;
        canvas.height = Math.round((img.naturalHeight || 1) * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve({
          dataUrl: canvas.toDataURL('image/jpeg', 0.88),
          width: canvas.width,
          height: canvas.height,
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadPortfolioPdf(): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 16;
  const contentWidth = pageWidth - marginX * 2;
  const bottomLimit = pageHeight - 16;

  let y = 0;

  const addPageFooter = (pageNum: number) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `${PERSONAL_PROFILE.name}  ·  ${PERSONAL_PROFILE.tagline}`,
      marginX,
      pageHeight - 8
    );
    doc.text(`Page ${pageNum}`, pageWidth - marginX, pageHeight - 8, { align: 'right' });
  };

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > bottomLimit) {
      doc.addPage();
      y = 18;
    }
  };

  const writeWrappedText = (
    text: string,
    x: number,
    maxWidth: number,
    fontSize: number,
    color: [number, number, number] = [30, 41, 59],
    fontStyle: 'normal' | 'bold' = 'normal',
    lineHeight = 5.2
  ) => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines: string[] = doc.splitTextToSize(text, maxWidth);
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, x, y);
      y += lineHeight;
    }
  };

  const writeSectionTitle = (num: string, title: string) => {
    ensureSpace(14);
    y += 4;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(37, 99, 235);
    doc.text(num, marginX, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13.5);
    doc.setTextColor(15, 23, 42);
    doc.text(title, marginX + 9, y);
    y += 2.5;

    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5.5;
  };

  // --- TOP EXECUTIVE HEADER BANNER (PAGE 1) ---
  const headerHeight = 54;
  doc.setFillColor(9, 9, 12);
  doc.rect(0, 0, pageWidth, headerHeight, 'F');

  // Blue accent rule under header
  doc.setFillColor(37, 99, 235);
  doc.rect(0, headerHeight - 1.2, pageWidth, 1.2, 'F');

  // Load portrait photo if available
  const portrait = await loadImageAsJpegDataUrl(PERSONAL_PROFILE.photoUrl);
  const textMaxWidth = portrait ? contentWidth - 36 : contentWidth;

  if (portrait) {
    const boxW = 30;
    const boxH = 38;
    const boxX = pageWidth - marginX - boxW;
    const boxY = 8;
    doc.setDrawColor(56, 189, 248);
    doc.setLineWidth(0.35);
    doc.rect(boxX - 0.5, boxY - 0.5, boxW + 1, boxH + 1, 'S');
    doc.addImage(portrait.dataUrl, 'JPEG', boxX, boxY, boxW, boxH);
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(21);
  doc.setTextColor(248, 250, 252);
  doc.text(PERSONAL_PROFILE.name, marginX, 17);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(56, 189, 248);
  const titleLines: string[] = doc.splitTextToSize(
    PERSONAL_PROFILE.professionalTitle,
    textMaxWidth
  );
  doc.text(titleLines, marginX, 23.5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(52, 211, 153);
  doc.text(PERSONAL_PROFILE.tagline, marginX, 31.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    `${CONTACT_INFO.email}   ·   ${CONTACT_INFO.phone}   ·   axioscript.ai.studio`,
    marginX,
    40
  );
  doc.setTextColor(148, 163, 184);
  doc.text(
    `${PERSONAL_PROFILE.university} — ${PERSONAL_PROFILE.degree} (${PERSONAL_PROFILE.degreeStatus})`,
    marginX,
    46
  );

  y = headerHeight + 7;

  // --- 01. PROFILE & ABOUT ME ---
  writeSectionTitle('01', 'About Me');
  writeWrappedText(PERSONAL_PROFILE.heroIntroduction, marginX, contentWidth, 9.5, [30, 41, 59], 'normal', 4.8);
  y += 2;
  for (const para of PERSONAL_PROFILE.aboutNarrative) {
    writeWrappedText(para, marginX, contentWidth, 9.2, [51, 65, 85], 'normal', 4.6);
    y += 1.5;
  }
  writeWrappedText(
    `Core Interests: ${PERSONAL_PROFILE.interests.join(' · ')}`,
    marginX,
    contentWidth,
    8.8,
    [15, 23, 42],
    'bold',
    4.5
  );

  // --- 02. EDUCATION ---
  writeSectionTitle('02', 'Education');
  writeWrappedText(
    `${EDUCATION_DATA.degree} — ${EDUCATION_DATA.institution} (${EDUCATION_DATA.status})`,
    marginX,
    contentWidth,
    10,
    [15, 23, 42],
    'bold',
    5
  );
  writeWrappedText(
    EDUCATION_DATA.mindsetSummary,
    marginX,
    contentWidth,
    9.2,
    [51, 65, 85],
    'normal',
    4.6
  );

  // --- 03. SKILLS & CAPABILITIES ---
  writeSectionTitle('03', 'Skills & Capabilities');
  for (const cat of SKILL_CATEGORIES) {
    ensureSpace(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${cat.index}. ${cat.title}`, marginX, y);
    y += 4.5;

    writeWrappedText(
      cat.skills.join('  ·  '),
      marginX + 4,
      contentWidth - 4,
      9,
      [51, 65, 85],
      'normal',
      4.5
    );
    y += 1.5;
  }

  // --- 04. AXIOSCRIPT ---
  writeSectionTitle('04', `${AXIOSCRIPT_DATA.sectionTitle}`);
  writeWrappedText(
    AXIOSCRIPT_DATA.description,
    marginX,
    contentWidth,
    9.2,
    [51, 65, 85],
    'normal',
    4.6
  );
  y += 1.5;
  writeWrappedText(
    `Official Website: ${AXIOSCRIPT_DATA.websiteUrl}`,
    marginX,
    contentWidth,
    9,
    [37, 99, 235],
    'bold',
    4.6
  );
  y += 2;

  for (const service of AXIOSCRIPT_DATA.services) {
    ensureSpace(15);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${service.index}. ${service.title}`, marginX, y);
    y += 4.5;
    writeWrappedText(
      `${service.description} (${service.points.join(' · ')})`,
      marginX + 4,
      contentWidth - 4,
      8.8,
      [51, 65, 85],
      'normal',
      4.4
    );
    y += 1.5;
  }

  // --- 05. FEATURED PROJECTS ---
  writeSectionTitle('05', 'Featured Projects (Axioscript)');
  for (const project of FEATURED_PROJECTS) {
    ensureSpace(26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(`${project.index}. ${project.title}`, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(37, 99, 235);
    doc.text(`${project.category} · ${project.company}`, pageWidth - marginX, y, {
      align: 'right',
    });
    y += 4.8;

    writeWrappedText(
      project.fullDescription,
      marginX,
      contentWidth,
      9,
      [51, 65, 85],
      'normal',
      4.5
    );
    writeWrappedText(
      `Confirmed Scope: ${project.confirmedFeatures.join(' · ')}`,
      marginX + 3,
      contentWidth - 3,
      8.6,
      [5, 150, 105],
      'bold',
      4.4
    );
    if (project.configurableModules && project.configurableModules.length > 0) {
      writeWrappedText(
        `Configurable Modules (Editable): ${project.configurableModules.join(' · ')}`,
        marginX + 3,
        contentWidth - 3,
        8.4,
        [100, 116, 139],
        'normal',
        4.2
      );
    }
    y += 3;
  }

  // --- 06. ENTREPRENEURSHIP & REAL-WORLD EXPERIENCE ---
  writeSectionTitle('06', ENTREPRENEURSHIP_DATA.sectionTitle);
  writeWrappedText(
    ENTREPRENEURSHIP_DATA.role,
    marginX,
    contentWidth,
    10,
    [15, 23, 42],
    'bold',
    5
  );
  writeWrappedText(
    ENTREPRENEURSHIP_DATA.description,
    marginX,
    contentWidth,
    9.2,
    [51, 65, 85],
    'normal',
    4.6
  );
  y += 1.5;
  writeWrappedText(
    `Focus Areas: ${ENTREPRENEURSHIP_DATA.focusAreas.join(' · ')}`,
    marginX,
    contentWidth,
    8.8,
    [51, 65, 85],
    'normal',
    4.5
  );

  // --- 07. CONTACT DETAILS ---
  writeSectionTitle('07', 'Contact Information');
  writeWrappedText(`Email: ${CONTACT_INFO.email}`, marginX, contentWidth, 9.2, [30, 41, 59], 'normal', 4.8);
  writeWrappedText(`Mobile: ${CONTACT_INFO.phone}`, marginX, contentWidth, 9.2, [30, 41, 59], 'normal', 4.8);
  writeWrappedText(`Axioscript Website: ${CONTACT_INFO.axioscriptWebsite}`, marginX, contentWidth, 9.2, [37, 99, 235], 'normal', 4.8);
  writeWrappedText(`LinkedIn: ${CONTACT_INFO.linkedin}`, marginX, contentWidth, 8.6, [37, 99, 235], 'normal', 4.5);

  // Add page footers to every page
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    addPageFooter(i);
  }

  // Trigger clean file download via Blob URL (works reliably inside iframes & static hosts)
  const blob = doc.output('blob');
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = 'Dipu_Mazumdar_Portfolio.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
}
