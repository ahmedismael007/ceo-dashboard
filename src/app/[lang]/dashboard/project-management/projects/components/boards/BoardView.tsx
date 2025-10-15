"use client";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { Button, Typography } from "@mui/material";
import Column from "./Column";
import type { Board, Column as ColumnType, Task } from "./services";

interface Props {
  board: Board;
  columns: ColumnType[];
  onCreateColumn: () => void;
  onCreateTask: (colId: string, data: Omit<Task, "id">) => Promise<void>;
  onMoveTask: (sourceCol: string, targetCol: string, taskId: string) => void;
  onUpdateColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
}

export default function BoardView({
  board,
  columns,
  onCreateColumn,
  onCreateTask,
  onMoveTask,
  onUpdateColumns,
}: Props) {
  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id.toString();

    // Find the source column
    const sourceCol = columns.find((col) =>
      col.tasks.some((t) => t.id.toString() === taskId)
    );
    if (!sourceCol) return;

    // Find the target column (could be a column itself or a task inside a column)
    const targetCol =
      columns.find((col) => col.id === over.id) ||
      columns.find((col) => col.tasks.some((t) => t.id.toString() === over.id));
    if (!targetCol) return;

    const task = sourceCol.tasks.find((t) => t.id.toString() === taskId);
    if (!task) return;

    // Moving within the same column
    if (sourceCol.id === targetCol.id) {
      const fromIndex = sourceCol.tasks.findIndex(
        (t) => t.id.toString() === taskId
      );
      const toIndex = sourceCol.tasks.findIndex(
        (t) => t.id.toString() === over.id
      );
      if (fromIndex === toIndex) return;

      const updatedTasks = [...sourceCol.tasks];
      const [moved] = updatedTasks.splice(fromIndex, 1);
      updatedTasks.splice(toIndex, 0, moved);

      const updatedColumns = columns.map((col) =>
        col.id === sourceCol.id ? { ...col, tasks: updatedTasks } : col
      );
      onUpdateColumns(updatedColumns);
      return;
    }

    // Moving between columns
    const updatedColumns = columns.map((col) => {
      if (col.id === sourceCol.id) {
        return {
          ...col,
          tasks: col.tasks.filter((t) => t.id.toString() !== taskId),
        };
      }
      if (col.id === targetCol.id) {
        return { ...col, tasks: [...col.tasks, task] };
      }
      return col;
    });

    onUpdateColumns(updatedColumns);
    onMoveTask(sourceCol.id, targetCol.id, taskId);
  };

  return (
    <div className="  mt-4">
      <Typography variant="h5" sx={{ mb: 2 }}>
        {board.title}
      </Typography>

      <Button variant="contained" sx={{ mb: 2 }} onClick={onCreateColumn}>
        + Add Column
      </Button>

      <DndContext onDragEnd={handleDragEnd}>
        <div
          className="overflow-x-auto flex flex-col lg:flex-row lg:space-x-6 lg:overflow-x-auto 
            lg:pb-6 lg:px-2 lg:-mx-2 lg:[&::-webkit-scrollbar]:h-2 
            lg:[&::-webkit-scrollbar-track]:bg-gray-100 
            lg:[&::-webkit-scrollbar-thumb]:bg-gray-300 lg:[&::-webkit-scrollbar-thumb]:rounded-full 
            space-y-4 lg:space-y-0"
        >
          {columns.map((col) => (
            <div key={col.id} className="w-80 flex-shrink-0  md:w-1/3">
              <Column
                column={col}
                allColumns={columns}
                onCreateTask={onCreateTask}
                onMoveTask={onMoveTask}
              />
            </div>
          ))}
        </div>
      </DndContext>
    </div>
  );
}
