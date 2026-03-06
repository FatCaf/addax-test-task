import type { VercelRequest, VercelResponse } from '@vercel/node';
import dbConnect from '../utils/dbConnect.js';
import Task from '../models/Task.js';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  await dbConnect();

  if (req.method === 'GET') {
    try {
      const { date } = req.query;
      let query = {};

      if (date) {
        query = { date: date as string };
      }

      const tasks = await Task.find(query).sort({ order: 1 });
      return res.status(200).json(tasks);
    } catch (error) {
      console.error('GET tasks error:', error);
      return res
        .status(500)
        .json({ error: 'Failed to fetch tasks', details: (error as Error).message });
    }
  }

  if (req.method === 'POST') {
    try {
      const newTask = await Task.create(req.body);
      return res.status(201).json(newTask);
    } catch (error) {
      console.error('POST task error:', error);
      return res
        .status(500)
        .json({ error: 'Failed to add task', details: (error as Error).message });
    }
  }

  return res.status(405).json({ error: 'Method Not Allowed' });
}
