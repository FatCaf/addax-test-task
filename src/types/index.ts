export interface Task {
  _id: string;
  title: string;
  description?: string;
  date: string;
  order: number;
  labelColor?: string;
}

export interface Holiday {
  date: string;
  localName: string;
  name: string;
  countryCode: string;
}

export interface DayData {
  date: string;
  dayOfMonth: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  tasks: Task[];
  holiday?: Holiday;
}
