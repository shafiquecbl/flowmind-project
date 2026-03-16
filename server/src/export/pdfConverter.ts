// Converts DOCX → PDF via LibreOffice headless
// Command: soffice --headless --convert-to pdf input.docx

export async function convertToPdf(docxBuffer: Buffer): Promise<Buffer> {
  // TODO: Implement using child_process to call LibreOffice
  throw new Error('PDF converter not yet implemented.');
}
