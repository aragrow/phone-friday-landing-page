import { NextApiRequest, NextApiResponse } from 'next';

export const businessNumbers = [
  { number: '425-555-1234', balance: 45.15 },
  { number: '206-987-6543', balance: 4.40 },
  { number: '360-800-1010', balance: 14.30 },
  { number: '509-310-5000', balance: 19.50 },
  { number: '253-558-1122', balance: 3.75 },
  { number: '425-800-7777', balance: 7.20 },
  { number: '206-555-2015', balance: 21.68 },
  { number: '253-440-1235', balance: 43.89 },
  { number: '360-200-0987', balance: 11.80 },
  { number: '509-555-4411', balance: 17.05 }
];

export const ringGroup = [
  {
    id: "owners",
    name: "Owners",
    assignedNumbers: [
      "425-555-1234",
      "206-987-6543"
    ]
  }
];

export const flowCalls = [
  {
    id: "business-hours",
    name: "Business Hours",
    assignedNumbers: [
      "Owners",
      "360-800-1010",
      "509-310-5000",
      "253-558-1122",
      "425-800-7777",
    ]
  },
  {
    id: "after-hours",
    name: "After Hours",
    assignedNumbers: [
      "509-555-4411",
      "360-200-0987",
      "253-440-1235",
      "206-555-2015",
    ]
  }
];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    businessNumbers,
    ringGroup,
    flowCalls
  });
}