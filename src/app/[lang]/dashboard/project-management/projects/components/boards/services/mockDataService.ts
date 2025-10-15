import { Board, Column, Task, Status } from "./types";

let boards: Board[] = [
  { id: "1", title: "Website Redesign", description: "Marketing project" },
];

let statuses: Status[] = [
  { id: 1, project_id: 1, name: "To Do", label: "todo", order: "1" },
  {
    id: 2,
    project_id: 1,
    name: "In Progress",
    label: "in_progress",
    order: "2",
  },
  { id: 3, project_id: 1, name: "Done", label: "done", order: "3" },
];

let columns: Column[] = [
  { id: "col-1", boardId: "1", title: "To Do", tasks: [] },
  { id: "col-2", boardId: "1", title: "In Progress", tasks: [] },
  { id: "col-3", boardId: "1", title: "Done", tasks: [] },
];

let tasks: Task[] = [];
let taskId = 0;

export const mockDataService = {
  // ---- Boards ----
  getBoards: async (): Promise<Board[]> => boards,

  createBoard: async (data: Omit<Board, "id">): Promise<Board> => {
    const newBoard: Board = { id: Date.now().toString(), ...data };
    boards.push(newBoard);
    return newBoard;
  },

  // ---- Columns ----
  getColumns: async (boardId: string): Promise<Column[]> =>
    columns.filter((col) => col.boardId === boardId),

  createColumn: async (boardId: string, title: string): Promise<Column> => {
    const newColumn: Column = {
      id: Date.now().toString(),
      boardId,
      title,
      tasks: [],
    };
    columns.push(newColumn);
    return newColumn;
  },

  // ---- Tasks ----
  createTask: async (
    columnId: string,
    taskData: Omit<Task, "id">
  ): Promise<Task> => {
    const newTask: Task = { id: ++taskId, ...taskData };
    const column = columns.find((c) => c.id === columnId);
    if (column) column.tasks.push(newTask);
    tasks.push(newTask);
    return newTask;
  },

  moveTask: async (
    taskId: string,
    sourceColId: string,
    targetColId: string
  ) => {
    const source = columns.find((c) => c.id === sourceColId);
    const target = columns.find((c) => c.id === targetColId);
    if (!source || !target) return;

    const taskIndex = source.tasks.findIndex((t) => t.id.toString() === taskId);
    if (taskIndex === -1) return;

    const [task] = source.tasks.splice(taskIndex, 1);
    target.tasks.push(task);
  },

  // ---- Statuses ----
  getStatuses: async (projectId: number): Promise<Status[]> =>
    statuses.filter((s) => s.project_id === projectId),

  createStatus: async (data: Omit<Status, "id">): Promise<Status> => {
    const newStatus: Status = { id: Date.now(), ...data };
    statuses.push(newStatus);
    return newStatus;
  },
};
