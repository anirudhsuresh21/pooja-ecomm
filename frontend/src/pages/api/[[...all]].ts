import type { NextApiRequest, NextApiResponse } from 'next';
import app, { connectDB } from '../../../../backend/src/index';

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  await connectDB();
  return (app as any)(req, res);
}
