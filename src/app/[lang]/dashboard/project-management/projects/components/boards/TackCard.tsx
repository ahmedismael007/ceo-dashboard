"use client";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, Typography, Stack, Chip, Divider } from "@mui/material";
import { Task, Comment } from "./services";

interface Props {
  task: Task;
}

export default function TaskCard({ task }: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id.toString() });

  return (
    <Card
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      sx={{
        p: 2,
        m: 1,
        borderRadius: 4,
        cursor: "grab",
        boxShadow: isDragging ? 12 : 2,
        transform: isDragging
          ? `${CSS.Transform.toString(transform)} scale(1.05)`
          : CSS.Transform.toString(transform),
        transition: transition
          ? `${transition}, box-shadow 0.2s ease, transform 0.2s ease`
          : "box-shadow 0.2s ease, transform 0.2s ease",
        backgroundColor: "#fff",
      }}
    >
      <Stack spacing={1}>
        {/* Task title */}
        <Typography variant="body1" fontWeight="600">
          {task.title || "Untitled Task"}
        </Typography>

        {/* Task description */}
        {task.description && (
          <Typography variant="caption" color="text.secondary">
            {task.description}
          </Typography>
        )}

        {/* Task type and priority */}
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {task.type && <Chip label={task.type} size="small" />}
          {task.priority && (
            <Chip label={task.priority} color="warning" size="small" />
          )}
        </Stack>

        {/* Optional comments */}
      </Stack>
    </Card>
  );
}
