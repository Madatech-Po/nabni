// Privacy policy and terms (NAB-159).
// While the text is under legal review both pages show a draft banner. Once a lawyer approves the
// final text, set LEGAL_DRAFT to false and update LEGAL_LAST_UPDATED.
export const LEGAL_DRAFT = true;

// Shown as "آخر تحديث" on both pages. Update it whenever the text of either page changes.
export const LEGAL_LAST_UPDATED = '20 نوفمبر 2026';

export const LEGAL_DRAFT_NOTICE = 'مسودة — قيد المراجعة القانونية، النص النهائي قد يختلف';

export const BRAND_NAME = 'يَنبوع';

// One section of a legal page: a heading, then an optional bullet list, then optional paragraphs.
export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
}

export interface LegalDocument {
  title: string;
  intro: string[];
  sections: LegalSection[];
}
