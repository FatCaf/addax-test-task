import type { Task } from '../types';

const API_BASE = '/api/tasks';

export const taskService = {
  async getAllTasks(date?: string): Promise<Task[]> {
    const url = date ? `${API_BASE}?date=${date}` : API_BASE;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch tasks');
    return response.json();
  },

  async addTask(task: Omit<Task, '_id'>): Promise<Task> {
    const response = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    });
    if (!response.ok) throw new Error('Failed to add task');
    return response.json();
  },

  async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    if (!response.ok) throw new Error('Failed to update task');
    return response.json();
  },

  async deleteTask(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete task');
  },

  async reorderTasks(date: string, taskIds: string[]): Promise<void> {
    const response = await fetch(`${API_BASE}/reorder`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ date, taskIds }),
    });
    if (!response.ok) throw new Error('Failed to bulk reorder tasks');
  },
};
