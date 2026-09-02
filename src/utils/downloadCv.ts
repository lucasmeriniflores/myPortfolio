import { DEVELOPER_PROFILE, EXPERIENCES, EDUCATION, CERTIFICATES, SKILLS, PROJECTS } from '../data/portfolioData';

/**
 * Downloads the Curriculum Vitae in PDF format.
 * First checks if a static PDF file exists at `/curriculo-lucas-merini-flores.pdf` or `/curriculo.pdf`.
 * If not, generates an elegant printable HTML/PDF document blob and triggers the download.
 */
export async function downloadCurriculoPdf(): Promise<{ success: boolean; message: string }> {
  const possibleStaticFiles = [
    '/cv_lucasflores.pdf',
    '/curriculo-lucas-merini-flores.pdf',
    '/curriculo.pdf',
  ];

  // Try to check if any static PDF exists
  for (const filePath of possibleStaticFiles) {
    try {
      const res = await fetch(filePath, { method: 'HEAD' });
      if (res.ok) {
        const link = document.createElement('a');
        link.href = filePath;
        link.download = 'cv_lucasflores.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        return { success: true, message: 'Download de cv_lucasflores.pdf iniciado com sucesso!' };
      }
    } catch {
      // Continue to next check or fallback
    }
  }

  // Fallback: Generate an elegant, print-ready HTML document and trigger download/print
  try {
    const htmlContent = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Currículo - Lucas Merini Flores</title>
  <style>
    @page { margin: 15mm; size: A4; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      color: #1a1a1a;
      line-height: 1.5;
      margin: 0;
      padding: 20px;
      font-size: 13px;
    }
    .header {
      border-bottom: 2px solid #0284c7;
      padding-bottom: 12px;
      margin-bottom: 16px;
    }
    h1 {
      margin: 0 0 4px 0;
      font-size: 24px;
      color: #0f172a;
      letter-spacing: -0.5px;
    }
    .subtitle {
      font-size: 14px;
      font-weight: 600;
      color: #0284c7;
      margin-bottom: 8px;
    }
    .contact {
      font-size: 12px;
      color: #475569;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }
    .section-title {
      font-size: 14px;
      font-weight: 700;
      text-transform: uppercase;
      color: #0f172a;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 4px;
      margin-top: 16px;
      margin-bottom: 10px;
      letter-spacing: 0.5px;
    }
    .item {
      margin-bottom: 10px;
    }
    .item-header {
      display: flex;
      justify-content: space-between;
      font-weight: 600;
      color: #1e293b;
    }
    .company {
      color: #0284c7;
    }
    .date {
      color: #64748b;
      font-size: 12px;
      font-weight: normal;
    }
    ul {
      margin: 4px 0 0 0;
      padding-left: 18px;
      color: #334155;
    }
    li {
      margin-bottom: 2px;
    }
    .skills-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 6px;
      font-size: 12px;
    }
    .badge {
      display: inline-block;
      background: #f1f5f9;
      padding: 2px 6px;
      border-radius: 4px;
      margin-right: 4px;
      margin-bottom: 4px;
      font-size: 11px;
      color: #334155;
    }
  </style>
</head>
<body>
  <div class="header">
    <h1>${DEVELOPER_PROFILE.name}</h1>
    <div class="subtitle">${DEVELOPER_PROFILE.title}</div>
    <div class="contact">
      <span>📍 ${DEVELOPER_PROFILE.location}</span>
      <span>✉️ ${DEVELOPER_PROFILE.email}</span>
      <span>🔗 linkedin.com/in/lucasmeriniflores</span>
      <span>💻 github.com/lucasmeriniflores</span>
    </div>
  </div>

  <div class="section-title">Resumo Profissional</div>
  <p style="margin: 0; color: #334155;">
    ${DEVELOPER_PROFILE.bio.join(' ')}
  </p>

  <div class="section-title">Experiência Profissional</div>
  ${EXPERIENCES.map(exp => `
    <div class="item">
      <div class="item-header">
        <span>${exp.role} — <span class="company">${exp.company}</span></span>
        <span class="date">${exp.period}</span>
      </div>
      <div style="font-size: 12px; color: #475569; margin-top: 2px;">${exp.summary}</div>
      <ul>
        ${exp.achievements.map(ach => `<li>${ach}</li>`).join('')}
      </ul>
    </div>
  `).join('')}

  <div class="section-title">Formação Acadêmica</div>
  ${EDUCATION.map(edu => `
    <div class="item">
      <div class="item-header">
        <span>${edu.degree}</span>
        <span class="date">${edu.period}</span>
      </div>
      <div style="font-size: 12px; color: #0284c7;">${edu.institution}</div>
      <div style="font-size: 12px; color: #475569; margin-top: 2px;">${edu.description}</div>
    </div>
  `).join('')}

  <div class="section-title">Projetos em Destaque</div>
  ${PROJECTS.map(p => `
    <div class="item">
      <div class="item-header">
        <span>${p.name}</span>
        <span class="date">${p.status}</span>
      </div>
      <div style="font-size: 12px; color: #475569; margin-top: 2px;">${p.shortDesc}</div>
      <div style="font-size: 11px; color: #0284c7; margin-top: 2px;">Stack: ${p.techStack.join(', ')}</div>
    </div>
  `).join('')}

  <div class="section-title">Certificações Oficiais</div>
  <div class="skills-grid">
    ${CERTIFICATES.map(c => `
      <div>• <strong>${c.title}</strong> — ${c.organization} (${c.date})</div>
    `).join('')}
  </div>

  <div class="section-title">Principais Tecnologias</div>
  <div>
    ${SKILLS.map(s => `<span class="badge">${s.name}</span>`).join('')}
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'cv_lucasflores.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);

    return { 
      success: true, 
      message: 'Currículo gerado e baixado com sucesso!' 
    };
  } catch (error) {
    return { 
      success: false, 
      message: 'Erro ao gerar o arquivo de currículo. Tente novamente.' 
    };
  }
}
