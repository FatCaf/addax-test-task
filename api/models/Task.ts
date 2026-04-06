import mongoose, { Schema, Document } from 'mongoose';

export interface ITask extends Document {
  title: string;
  description?: string;
  date: string;
  order: number;
  labelColor?: string;
}

const TaskSchema: Schema = new Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: String, required: true },
  order: { type: Number, required: true, default: 0 },
  labelColor: { type: String },
});

export default mongoose.models.Task || mongoose.model<ITask>('Task', TaskSchema);
