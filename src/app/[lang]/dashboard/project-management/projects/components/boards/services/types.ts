// src/services/types.ts
export interface Board {
  id: string;
  title: string;
  description?: string;
}

export interface Column {
  id: string;
  title: string;
  boardId: string;
  tasks: Task[];
}

export interface Comment {
  id: string;
  text: string;
  createdAt: string;
}

export type TaskType = "task" | "bug" | "story" | "epic";
export type TaskPriority = "low" | "medium" | "high" | "critical";

export interface Task {
  id: number;
  project_id?: number | null;
  status_id?: number | null;
  assignee_id?: number | null;
  title?: string | null;
  description?: string | null;
  type?: TaskType | null;
  priority?: TaskPriority | null;
  assigned_by?: number | null;
  start_datetime?: string | null; // ISO datetime string
  end_datetime?: string | null; // ISO datetime string
}

// src/services/types.ts

export interface Status {
  id: number;
  project_id?: number | null;
  name?: string | null;
  label?: string | null;
  order?: string | null;
  created_at?: string | null; // ISO datetime string
  updated_at?: string | null; // ISO datetime string
}
