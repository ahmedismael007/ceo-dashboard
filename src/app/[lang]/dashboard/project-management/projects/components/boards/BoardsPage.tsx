"use client";
import { useEffect, useState } from "react";
import { boardService, columnService, taskService } from "./services";
import { Board, Column, Task } from "./services";
import BoardView from "./BoardView";

export default function BoardContainer() {
  const [board, setBoard] = useState<Board | null>(null);
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    (async () => {
      const boards = await boardService.getAll();
      const selectedBoard = boards[0];
      setBoard(selectedBoard);

      const cols = await columnService.getByBoard(selectedBoard.id);
      setColumns(cols);
    })();
  }, []);

  const handleCreateColumn = async () => {
    if (!board) return;
    const newCol = await columnService.create(board.id, "New Column");
    setColumns((prev) => [...prev, newCol]);
  };

  const handleCreateTask = async (colId: string, data: Omit<Task, "id">) => {
    const newTask = await taskService.create(colId, data);
    setColumns((prev) =>
      prev.map((col) =>
        col.id === colId ? { ...col, tasks: [...col.tasks, newTask] } : col
      )
    );
  };

  const handleMoveTask = async (from: string, to: string, taskId: string) => {
    await taskService.move(taskId, from, to);

    // Update local state immediately
    const sourceCol = columns.find((c) => c.id === from);
    const targetCol = columns.find((c) => c.id === to);
    if (!sourceCol || !targetCol) return;

    const task = sourceCol.tasks.find((t) => t.id.toString() === taskId);
    if (!task) return;

    setColumns((prev) =>
      prev.map((col) => {
        if (col.id === from) {
          return {
            ...col,
            tasks: col.tasks.filter((t) => t.id.toString() !== taskId),
          };
        }
        if (col.id === to) {
          return { ...col, tasks: [...col.tasks, task] };
        }
        return col;
      })
    );
  };

  if (!board) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <BoardView
        board={board}
        columns={columns}
        onCreateColumn={handleCreateColumn}
        onCreateTask={handleCreateTask}
        onMoveTask={handleMoveTask}
        onUpdateColumns={setColumns}
      />
    </div>
  );
}
