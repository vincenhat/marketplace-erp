import { inngest } from '@/inngest/client';

/**
 * Amazon SP-API SQS notification webhook. Real implementation will:
 *  1. Verify signature (SNS topic / SP-API destination).
 *  2. Decode notification payload.
 *  3. Emit Inngest event of the right type.
 */
export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  // Placeholder routing.
  if (body?.notificationType === 'REPORT_SCHEDULED') {
    await inngest.send({
      name: 'amazon.settlement.report-scheduled',
      data: {
        marketplaceAccountId: body.marketplaceAccountId ?? 'unknown',
        reportId: body.reportId ?? 'unknown',
      },
    });
  }
  return Response.json({ ok: true });
}
