// src/services/boardService.ts
import { mockDataService } from "./mockDataService";
import { Board } from "./types";

export const boardService = {
  getAll: async (): Promise<Board[]> => mockDataService.getBoards(),
  create: async (data: Omit<Board, "id">): Promise<Board> =>
    mockDataService.createBoard(data),
};
