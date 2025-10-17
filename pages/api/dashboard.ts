// pages/api/dashboard.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { businessNumbers } from './mockdashboard';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json(businessNumbers);
}
