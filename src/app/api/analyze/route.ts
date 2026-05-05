export const runtime = 'nodejs';
export const maxDuration = 60;
export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import { parsePDF } from '@/lib/pdf';
import { scrapeLinkedIn } from '@/lib/linkedin';
import { analyzeCV } from '@/lib/anthropic';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const pdfFile = formData.get('cv') as File | null;
    const linkedinUrl = (formData.get('linkedinUrl') as string | null) || '';
    const manualJobDesc = (formData.get('manualJobDesc') as string | null) || '';

    if (!pdfFile) {
      return NextResponse.json({ error: 'No CV file provided' }, { status: 400 });
    }
    if (pdfFile.type !== 'application/pdf') {
      return NextResponse.json({ error: 'File must be a PDF' }, { status: 400 });
    }
    if (pdfFile.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'PDF must be under 5MB' }, { status: 400 });
    }

    const arrayBuffer = await pdfFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const cvText = await parsePDF(buffer);

    let jobDescription = '';
    let linkedInFailed = false;

    if (linkedinUrl.trim()) {
      const result = await scrapeLinkedIn(linkedinUrl.trim());
      if (result.source === 'scraped') {
        jobDescription = result.jobDescription;
      } else {
        linkedInFailed = true;
        jobDescription = manualJobDesc.trim();
      }
    } else if (manualJobDesc.trim()) {
      jobDescription = manualJobDesc.trim();
    }

    const analysis = await analyzeCV(cvText, jobDescription);

    return NextResponse.json({
      success: true,
      analysis,
      meta: { linkedInFailed },
    });
  } catch (err) {
    console.error('[analyze] error:', err);
    const message = err instanceof Error ? err.message : 'Analysis failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
