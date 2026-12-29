import { createFormRequestScheme } from 'lib/pages/create/models';
import { sealGreeting } from 'lib/utils/greetingToken';

const MAX_BODY_LENGTH = 16_384;

const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

export const POST = async (request: Request) => {
  const body = await request.text();
  if (body.length > MAX_BODY_LENGTH) {
    return Response.json({ error: 'Greeting is too large' }, { status: 413 });
  }

  const result = createFormRequestScheme.safeParse(parseJson(body));
  if (!result.success) {
    return Response.json({ error: 'Invalid greeting' }, { status: 400 });
  }

  const { occasion, name, customMessage, from } = result.data;
  const token = sealGreeting({
    occasion,
    name,
    message: customMessage || null,
    from: from || null,
  });
  return Response.json({ token }, { headers: { 'Cache-Control': 'no-store' } });
};
