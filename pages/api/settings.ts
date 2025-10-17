// pages/api/dashboard.ts

import { NextApiRequest, NextApiResponse } from 'next';
import { businessNumbers,ringGroup, flowCalls } from './mocksettings';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    businessNumbers,
    ringGroup,
    flowCalls
  });
}