// src/services/taskService.ts
import { mockDataService } from "./mockDataService";
import { Task, Comment } from "./types";

export const taskService = {
  async create(columnId: string, data: Omit<Task, "id">): Promise<Task> {
    return mockDataService.createTask(columnId, data);
  },

  async move(taskId: string, from: string, to: string): Promise<void> {
    await mockDataService.moveTask(taskId, from, to);
  },
};
