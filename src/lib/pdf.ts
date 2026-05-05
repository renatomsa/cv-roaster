import pdfParse from 'pdf-parse';

export async function parsePDF(buffer: Buffer): Promise<string> {
  const data = await pdfParse(buffer);
  const text = data.text.trim();
  if (!text || text.length < 50) {
    throw new Error('PDF appears to be image-only or has no readable text. Please use a text-based PDF.');
  }
  return text;
}
