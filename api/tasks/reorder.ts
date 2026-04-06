import type { VercelRequest, VercelResponse } from '@vercel/node';
import dbConnect from '../utils/dbConnect.js';
import Task from '../models/Task.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  await dbConnect();

  if (req.method !== 'PATCH') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { date, taskIds } = req.body;

    if (!date || !Array.isArray(taskIds)) {
      return res
        .status(400)
        .json({ error: 'Invalid payload. "date" and "taskIds" array are required.' });
    }

    // Perform bulk update: set the new date and order for each task in the provided list
    const bulkOps = taskIds.map((id: string, index: number) => ({
      updateOne: {
        filter: { _id: id },
        update: { $set: { date, order: index } },
      },
    }));

    if (bulkOps.length > 0) {
      await Task.bulkWrite(bulkOps);
    }

    return res.status(200).json({ message: 'Tasks reordered successfully' });
  } catch (error) {
    console.error('Bulk reorder error:', error);
    return res.status(500).json({ error: 'Failed to reorder tasks' });
  }
}
