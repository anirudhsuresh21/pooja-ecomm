import os from 'os';
import { createWorker } from 'tesseract.js';

export interface UpiOcrResult {
  success: boolean;
  amount?: number;
  utrNumber?: string;
  receiverUpiId?: string;
  receiverName?: string;
  paymentSuccess?: boolean;
  rawSnippet?: string;
  error?: string;
}

export async function extractUpiDetailsFromScreenshot(imageUrl: string): Promise<UpiOcrResult> {
  if (!imageUrl || !/^https?:\/\//i.test(imageUrl)) {
    return { success: false, error: 'Invalid screenshot URL' };
  }

  let worker: Awaited<ReturnType<typeof createWorker>> | null = null;
  try {
    worker = await createWorker('eng', 1, {
      cachePath: os.tmpdir(),
    });

    const recognizePromise = worker.recognize(imageUrl);
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('OCR timeout')), 15000)
    );

    const result = await Promise.race([recognizePromise, timeoutPromise]);
    const text = (result?.data?.text || '').replace(/\r/g, '\n');
    const cleanSnippet = text.replace(/\s+/g, ' ').trim().slice(0, 260);

    // 1. Amount extraction (₹ 1,299.00 | Rs. 499 | INR 500)
    let amount: number | undefined;
    const amtMatch = text.match(/(?:₹|Rs\.?|INR)\s*([\d,]+(?:\.\d{1,2})?)/i);
    if (amtMatch?.[1]) {
      const parsed = parseFloat(amtMatch[1].replace(/,/g, ''));
      if (Number.isFinite(parsed) && parsed > 0) {
        amount = parsed;
      }
    }

    // 2. UTR / UPI Reference ID extraction (prefer labeled ref, fallback to 12-digit number)
    let utrNumber: string | undefined;
    const labeledUtr = text.match(
      /(?:UTR|UPI\s*(?:Ref(?:\.|erence)?|Txn|Transaction)\s*(?:No\.?|ID)?|Ref(?:erence)?\s*(?:No\.?|ID)?|Transaction\s*ID)\s*[:#-]?\s*([A-Z0-9]{10,22})/i
    );
    if (labeledUtr?.[1]) {
      utrNumber = labeledUtr[1].toUpperCase();
    } else {
      const twelveDigit = text.match(/\b(\d{12})\b/);
      if (twelveDigit?.[1]) {
        utrNumber = twelveDigit[1];
      }
    }

    // 3. Receiver UPI ID (e.g. poojabhandar@okaxis)
    const upiIdMatch = text.match(/([a-zA-Z0-9._-]{2,}@[a-zA-Z0-9]{2,})/);
    const receiverUpiId = upiIdMatch?.[1]?.toLowerCase();

    // 4. Receiver Name (e.g. "To Pooja Bhandar" or "Paid to Pooja Bhandar")
    let receiverName: string | undefined;
    const nameMatch = text.match(/(?:Paid\s*to|To|Receiver)\s*[:\n-]?\s*([A-Za-z][A-Za-z0-9\s.&'-]{2,40})/i);
    if (nameMatch?.[1]) {
      receiverName = nameMatch[1].split('\n')[0].trim();
    }

    // 5. Status check
    const hasSuccessWord = /\b(completed|paid|successful|success|sent)\b/i.test(text);
    const hasFailureWord = /\b(failed|declined|cancelled|rejected)\b/i.test(text);
    const paymentSuccess = hasSuccessWord && !hasFailureWord;

    return {
      success: true,
      amount,
      utrNumber,
      receiverUpiId,
      receiverName,
      paymentSuccess,
      rawSnippet: cleanSnippet,
    };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || 'OCR recognition failed',
    };
  } finally {
    if (worker) {
      await worker.terminate().catch(() => {});
    }
  }
}
