import { createFormRequestScheme } from 'lib/pages/create/models';
import { sealGreeting } from 'lib/utils/greetingToken';
import type { NextApiRequest, NextApiResponse } from 'next';

export const config = {
  api: { bodyParser: { sizeLimit: '16kb' } },
};

const encrypt = (req: NextApiRequest, res: NextApiResponse) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const result = createFormRequestScheme.safeParse(req.body);
  if (!result.success) {
    res.status(400).json({ error: 'Invalid greeting' });
    return;
  }

  const { occasion, name, customMessage, from } = result.data;
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    token: sealGreeting({
      occasion,
      name,
      message: customMessage || null,
      from: from || null,
    }),
  });
};

export default encrypt;
