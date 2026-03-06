import type { VercelRequest, VercelResponse } from '@vercel/node';
import dbConnect from '../utils/dbConnect.js';
import Task from '../models/Task.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  await dbConnect();
  const { id } = req.query;

  if (req.method === 'PUT') {
    try {
      const updatedTask = await Task.findByIdAndUpdate(id, req.body, { new: true });
      if (!updatedTask) return res.status(404).json({ error: 'Task not found' });
      return res.status(200).json(updatedTask);
    } catch (error) {
      return res.status(500).json({ error: 'Failed to update task' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const deletedTask = await Task.findByIdAndDelete(id);
      if (!deletedTask) return res.status(404).json({ error: 'Task not found' });
      return res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
      return res.status(500).json({ error: 'Failed to delete task' });
    }
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
}
