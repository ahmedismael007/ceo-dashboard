// src/services/statusService.ts
import { mockDataService } from "./mockDataService";
import { Status } from "./types";

export const statusService = {
  getAll: async (projectId: number): Promise<Status[]> =>
    mockDataService.getStatuses(projectId),

  create: async (data: Omit<Status, "id">): Promise<Status> =>
    mockDataService.createStatus(data),
};
