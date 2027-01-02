export const encodePath = (path: string) => encodeURI(path).replace(/'/g, '%27');
export const thumbFromPdf = (pdfUrl: string) => pdfUrl.replace(/\.pdf$/i, '-thumb.webp');
export const previewFromPdf = (pdfUrl: string) => pdfUrl.replace(/\.pdf$/i, '-preview.webp');

const dateFormat = new Intl.DateTimeFormat('it-IT', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

const monthFormat = new Intl.DateTimeFormat('it-IT', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** '2027-01' → 'gennaio 2027' */
export const formatMonth = (isoMonth: string) => monthFormat.format(new Date(isoMonth));

/** '2025-07-15' → '15 luglio 2025' */
export const formatDate = (isoDate: string) => dateFormat.format(new Date(isoDate));
