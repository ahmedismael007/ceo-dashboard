"use client";

import { useState } from "react";
import {
  Card,
  Typography,
  Button,
  Box,
  Modal,
  TextField,
  Stack,
  MenuItem,
} from "@mui/material";
import { Column as ColumnType, Task, TaskType, TaskPriority } from "./services";
import TaskCard from "./TackCard";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface Props {
  column: ColumnType;
  onCreateTask: (colId: string, data: Omit<Task, "id">) => void;
}

const taskTypes: TaskType[] = ["task", "bug", "story", "epic"];
const taskPriorities: TaskPriority[] = ["low", "medium", "high", "critical"];

export default function Column({ column, onCreateTask }: Props) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState<TaskType>("task");
  const [priority, setPriority] = useState<TaskPriority>("medium");

  const handleSubmit = () => {
    if (!title) return;
    onCreateTask(column.id, { title, description, type, priority });
    setTitle("");
    setDescription("");
    setType("task");
    setPriority("medium");
    setOpen(false);
  };

  return (
    <>
      <Card
        sx={{
          p: 2,
          minHeight: 350,
          background: "#fff",
          borderRadius: 4,
          "&:hover": { boxShadow: 6 },
        }}
      >
        <Typography variant="h6" sx={{ mb: 2, textAlign: "center" }}>
          {column.title}
        </Typography>

        {/* Sortable Tasks */}
        <SortableContext
          items={column.tasks.map((t) => t.id.toString())}
          strategy={verticalListSortingStrategy}
        >
          <Box>
            {column.tasks.map((task: Task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </Box>
        </SortableContext>

        <Box mt={2}>
          <Button
            variant="outlined"
            fullWidth
            size="small"
            onClick={() => setOpen(true)}
          >
            + Add Task
          </Button>
        </Box>
      </Card>

      {/* Modal to create a task */}
      <Modal open={open} onClose={() => setOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            borderRadius: 2,
            p: 4,
            boxShadow: 24,
          }}
        >
          <Stack spacing={2}>
            <Typography variant="h6">Add Task</Typography>

            <TextField
              label="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              fullWidth
            />

            <TextField
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              multiline
              rows={3}
              fullWidth
            />

            <TextField
              select
              label="Type"
              value={type}
              onChange={(e) => setType(e.target.value as TaskType)}
              fullWidth
            >
              {taskTypes.map((t) => (
                <MenuItem key={t} value={t}>
                  {t}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              select
              label="Priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value as TaskPriority)}
              fullWidth
            >
              {taskPriorities.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>

            <Button variant="contained" onClick={handleSubmit}>
              Create Task
            </Button>
          </Stack>
        </Box>
      </Modal>
    </>
  );
}
