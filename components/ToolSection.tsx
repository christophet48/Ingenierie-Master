
import React, { useState } from 'react';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';
import DownloadIcon from './icons/DownloadIcon';
import PDFIcon from './icons/PDFIcon';
import StyledModelViewer from './StyledModelViewer';

interface ToolSectionProps {
  content: string;
  filename: string;
  pdfFilename?: string;
  hideViewer?: boolean;
  disableResponseLines?: boolean; // Nouvelle prop pour désactiver les lignes pointillées
}

const ToolSection: React.FC<ToolSectionProps> = ({ content, filename, pdfFilename, hideViewer = false, disableResponseLines = false }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(err => console.error(err));
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePdfDownload = () => {
    if (!pdfFilename) return;
    const { jsPDF } = (window as any).jspdf;
    const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
    
    const margin = 20;
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const maxLineWidth = pageWidth - (margin * 2);
    let y = margin + 10;
    
    // Couleurs de la charte
    const tealColor = [13, 148, 136]; // Teal-600
    const slateDark = [30, 41, 59];   // Slate-800
    const slateLight = [100, 116, 139]; // Slate-500
    const lightGray = [226, 232, 240]; // Slate-200

    // Vérification saut de page
    const checkPageBreak = (heightNeeded: number) => {
      if (y + heightNeeded > pageHeight - margin) { 
          doc.addPage(); 
          y = margin + 10; 
      }
    };

    // Fonction pour dessiner les lignes de réponse
    const drawResponseLines = (count: number = 3) => {
        // Si désactivé (pour le Cahier des Charges), on ne fait rien
        if (disableResponseLines) return;

        checkPageBreak(count * 10);
        doc.setDrawColor(lightGray[0], lightGray[1], lightGray[2]);
        doc.setLineWidth(0.5);
        // Lignes pointillées
        doc.setLineDash([1, 1], 0);
        
        for (let i = 0; i < count; i++) {
            y += 9; // Espacement entre les lignes
            doc.line(margin, y, pageWidth - margin, y);
        }
        
        doc.setLineDash([], 0); // Reset solid line
        y += 8; // Marge après les lignes
    };

    const contentLines = content.split('\n');

    contentLines.forEach((line) => {
      const trimmedLine = line.trim();
      
      // Ignorer les séparateurs Markdown
      if (trimmedLine.startsWith('---')) { 
          y += 5; 
          return; 
      }

      // 1. TITRE DU DOCUMENT
      if (trimmedLine.startsWith('Titre :') || trimmedLine.includes('CAHIER DES CHARGES')) {
         checkPageBreak(25);
         // Fond subtil pour le titre
         doc.setFillColor(240, 253, 250); // Teal-50
         doc.rect(0, 0, pageWidth, 40, 'F'); // En-tête de page
         
         doc.setFontSize(22);
         doc.setFont('helvetica', 'bold');
         doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]);
         
         const title = trimmedLine.replace('Titre :', '').trim();
         const splitTitle = doc.splitTextToSize(title, maxLineWidth);
         doc.text(splitTitle, pageWidth / 2, 25, { align: 'center' });
         
         y = 50; // Reset Y après le header
         return;
      }

      // 1.bis. CLIENT (Cahier des Charges)
      if (trimmedLine.startsWith('Client :')) {
          checkPageBreak(15);
          doc.setFontSize(14);
          doc.setFont('helvetica', 'bold');
          doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
          doc.text(trimmedLine, pageWidth / 2, y, { align: 'center' });
          y += 15;
          return;
      }

      // 2. SECTIONS (Bandeaux colorés)
      if (trimmedLine.startsWith('SECTION')) {
         y += 5; 
         checkPageBreak(15);
         
         // Bandeau Teal
         doc.setFillColor(tealColor[0], tealColor[1], tealColor[2]);
         doc.rect(margin, y - 6, maxLineWidth, 10, 'F');
         
         doc.setFontSize(12);
         doc.setFont('helvetica', 'bold');
         doc.setTextColor(255, 255, 255); // Blanc
         doc.text(trimmedLine, margin + 2, y);
         
         // Reset couleurs
         doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
         y += 12;
         return;
      }

      // 3. QUESTIONS (Numérotées)
      if (/^\d+\./.test(trimmedLine)) {
         checkPageBreak(15);
         doc.setFontSize(11);
         doc.setFont('helvetica', 'bold');
         doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]);
         
         const splitText = doc.splitTextToSize(trimmedLine, maxLineWidth);
         doc.text(splitText, margin, y);
         y += (splitText.length * 6) + 2;
         return;
      }

      // 4. EXEMPLES / AIDES (Indices pour dessiner les lignes après)
      if (trimmedLine.startsWith('(') || trimmedLine.startsWith('Exemple') || trimmedLine.startsWith('Aide')) {
          checkPageBreak(10);
          doc.setFontSize(10);
          doc.setFont('helvetica', 'italic');
          doc.setTextColor(slateLight[0], slateLight[1], slateLight[2]);
          
          const splitText = doc.splitTextToSize(trimmedLine, maxLineWidth);
          doc.text(splitText, margin, y);
          y += (splitText.length * 5);

          // N'appelle drawResponseLines QUE si disableResponseLines est faux (donc pour les questionnaires vierges)
          drawResponseLines(4); 
          return;
      }

      // 5. CAHIER DES CHARGES : Modules / Jours
      if (/^(Module\s+\d+|Séquence\s+\d+|Jour\s+\d+)/i.test(trimmedLine)) {
         y += 6; 
         checkPageBreak(10); 
         
         doc.setDrawColor(tealColor[0], tealColor[1], tealColor[2]);
         doc.setLineWidth(0.5);
         doc.line(margin, y - 5, margin, y + 3); // Barre verticale gauche

         doc.setFontSize(11); 
         doc.setFont('helvetica', 'bold'); 
         doc.setTextColor(tealColor[0], tealColor[1], tealColor[2]); 
         doc.text(trimmedLine, margin + 3, y); 
         
         doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]); 
         doc.setFontSize(10); 
         doc.setFont('helvetica', 'normal'); 
         y += 7; 
         return;
      }

      // 6. TEXTE STANDARD
      if (trimmedLine) {
        const splitText = doc.splitTextToSize(trimmedLine, maxLineWidth);
        checkPageBreak(splitText.length * 5);
        doc.setFontSize(10); 
        doc.setTextColor(slateDark[0], slateDark[1], slateDark[2]); 
        doc.setFont('helvetica', 'normal');
        doc.text(splitText, margin, y);
        y += (splitText.length * 5) + 2;
      }
    });
    
    // Footer : Pagination
    const pageCount = doc.internal.getNumberOfPages();
    for(let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(`Page ${i} / ${pageCount} - Généré par Ingénierie Master`, pageWidth / 2, pageHeight - 10, { align: 'center' });
    }

    doc.save(pdfFilename);
  };

  // DESIGN MODERNE : BARRE FLOTTANTE (PILL)
  if (hideViewer) {
      return (
          <div className="flex items-center gap-2 bg-white/90 backdrop-blur border border-slate-200 p-1.5 rounded-full shadow-lg">
             {pdfFilename && (
                <button onClick={handlePdfDownload} className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-full text-xs font-bold transition-colors shadow-sm">
                    <PDFIcon /> <span>PDF</span>
                </button>
             )}
             <button onClick={handleDownload} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors" title="Télécharger TXT">
                <DownloadIcon />
             </button>
             <div className="w-px h-4 bg-slate-200 mx-1"></div>
             <button onClick={handleCopy} className="p-2 hover:bg-emerald-50 rounded-full text-emerald-600 transition-colors" title="Copier">
                {copied ? <CheckIcon className="h-5 w-5"/> : <CopyIcon />}
             </button>
          </div>
      );
  }

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-900 transition-colors">
      <div className="flex flex-wrap items-center justify-end gap-2 p-3 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        {pdfFilename && (
          <button onClick={handlePdfDownload} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
            <PDFIcon /> <span>PDF</span>
          </button>
        )}
        <button onClick={handleDownload} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors">
          <DownloadIcon /> <span>TXT</span>
        </button>
        <button onClick={handleCopy} className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-amber-400 hover:bg-amber-500 text-emerald-950 rounded transition-colors shadow-sm">
          {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon />} <span>Copier</span>
        </button>
      </div>
      <StyledModelViewer content={content} />
    </div>
  );
};

export default ToolSection;
