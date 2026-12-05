import type { ErrorResponse } from '@/domain/errors';
import { canReadDemoScenario, readDemoScenario } from '@/server/demo';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const headers = {
  'Cache-Control': 'private, no-store, max-age=0, must-revalidate',
};

export function GET() {
  if (!canReadDemoScenario()) {
    return Response.json(
      {
        error: {
          code: 'DEMO_UNAVAILABLE',
          message: 'Demo data is unavailable in this mode.',
        },
      } satisfies ErrorResponse,
      { status: 404, headers },
    );
  }

  return Response.json(readDemoScenario(), { headers });
}
