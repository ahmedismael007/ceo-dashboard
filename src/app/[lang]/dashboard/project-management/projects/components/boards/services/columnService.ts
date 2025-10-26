// src/services/columnService.ts
import { mockDataService } from "./mockDataService";
import { Column } from "./types";

export const columnService = {
  async getByBoard(boardId: string): Promise<Column[]> {
    return mockDataService.getColumns(boardId);
  },

  async create(boardId: string, title: string): Promise<Column> {
    return mockDataService.createColumn(boardId, title);
  },
};
