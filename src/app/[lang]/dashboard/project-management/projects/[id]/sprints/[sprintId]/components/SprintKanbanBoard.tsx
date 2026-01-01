"use client";

import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem as SelectMenuItem,
  Chip,
  Avatar,
  Card,
  CardContent,
  Tooltip,
  Alert,
  CircularProgress,
  Badge,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Tab,
  Tabs,
  Paper,
} from "@mui/material";
import {
  ArrowBack,
  Add,
  MoreVert,
  Edit,
  Delete,
  DragIndicator,
  Assignment,
  Person,
  Comment,
  AttachFile,
  Flag,
  Schedule,
  BugReport,
  Task as TaskIcon,
  AutoStories,
  Layers,
  Close,
  Send,
  CheckCircle,
  Error,
  GetApp,
  Visibility,
} from "@mui/icons-material";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { projectManagementApi, User } from "@/services/projectManagementApi";
import { isBackendAvailable } from "@/lib/utils/api";
import { useRouter } from "next/navigation";
import FileUpload from "@/components/common/FileUpload";
import { UserAutocomplete } from "@/components/common/UserAutocomplete";

// Enhanced Task Interface
interface Task {
  id: number;
  project_id: number;
  sprint_id?: number;
  status_id: number;
  assignee_id?: number;
  title: {
    ar: string;
    en: string;
  } | null;
  description: {
    ar: string;
    en: string;
  } | null;
  type: "task" | "bug" | "story" | "epic";
  priority: "low" | "medium" | "high" | "critical";
  assigned_by?: number;
  start_datetime?: string;
  end_datetime?: string;
  created_at: string;
  updated_at: string;
  assignee?: User;
  assigner?: User;
  users?: User[];
  sprints?: any[];
  comments?: Comment[];
  media?: string[]; // JSON array of file URLs
  status?: {
    id: number;
    name: string;
    color: string;
  };
}

interface KanbanColumn {
  id: number;
  name: string;
  color: string;
  tasks: Task[];
}

interface Comment {
  id: number;
  content: string;
  user: User;
  created_at: string;
}

interface TaskDetailsModalProps {
  open: boolean;
  task: Task | null;
  onClose: () => void;
  onUpdate: (task: Task) => void;
  onDelete: () => Promise<void>;
  users: User[];
  lang: string;
  dict: any;
  onCommentAdded?: (taskId: number, newCount: number) => void;
  showNotification: (
    type: "success" | "error",
    title: string,
    message: string
  ) => void;
  isReadOnly?: boolean; // Add read-only mode for closed projects
}

// Task Details Modal Component
const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({
  open,
  task,
  onClose,
  onUpdate,
  onDelete,
  users,
  lang,
  dict,
  onCommentAdded,
  showNotification,
  isReadOnly = false,
}) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [existingMedia, setExistingMedia] = useState<any[]>([]);

  useEffect(() => {
    if (task) {
      setEditingTask({ ...task });
      loadComments(task.id);
      // Use files array instead of media
      setExistingMedia((task as any).files || (task as any).media || []);
      setUploadedFiles([]);
    }
  }, [task]);

  const loadComments = async (taskId: number) => {
    try {
      const taskComments = await projectManagementApi.getTaskComments(taskId);
      setComments(taskComments);

      // Update comment count in parent component
      if (onCommentAdded) {
        onCommentAdded(taskId, taskComments.length);
      }

      console.log("Comments loaded:", taskComments);
    } catch (error) {
      console.error("Error loading comments:", error);
      // Fallback to empty array if API fails
      setComments([]);

      // Update comment count to 0 if loading fails
      if (onCommentAdded) {
        onCommentAdded(taskId, 0);
      }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      const newFiles = Array.from(files);
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleRemoveFile = async (
    index: number,
    isExisting: boolean = false
  ) => {
    if (isExisting) {
      const file = existingMedia[index];
      const fileId = typeof file === "object" ? file.id : null;

      if (!fileId || !task?.id) {
        console.error("Missing file ID or task ID");
        return;
      }

      try {
        // Delete from server using projectManagementApi
        await projectManagementApi.deleteTaskFile(task.id, fileId);

        // Remove from UI
        setExistingMedia((prev) => prev.filter((_, i) => i !== index));

        console.log("File deleted successfully");
      } catch (error) {
        console.error("Error deleting file:", error);
        showNotification(
          "error",
          dict.project_management.error,
          dict.project_management.failed_to_delete_file
        );
      }
    } else {
      setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const uploadFilesToServer = async (files: File[]): Promise<string[]> => {
    const uploadedUrls: string[] = [];

    for (const file of files) {
      try {
        console.log(
          `🚀 Uploading file: ${file.name} (${(file.size / 1024 / 1024).toFixed(
            2
          )} MB)`
        );
        console.log(`📋 Task ID: ${task?.id}`);

        const formData = new FormData();
        formData.append("file", file);

        // Debug: Log FormData contents
        console.log("FormData contents:");
        for (let [key, value] of formData.entries()) {
          console.log(`${key}:`, value);
        }

        // Use the Laravel API endpoint with longer timeout for large files
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 300000); // 5 minutes timeout

        const uploadUrl = `http://localhost:8000/api/tasks/${task?.id}/upload`;
        console.log(`🌐 Upload URL: ${uploadUrl}`);

        const response = await fetch(uploadUrl, {
          method: "POST",
          body: formData,
          signal: controller.signal,
          mode: "cors",
          // Don't set Content-Type header - let browser set it automatically for FormData
        });

        clearTimeout(timeoutId);

        if (response.ok) {
          const result = await response.json();
          console.log("Upload response:", result);

          if (result.status && result.data && result.data.url) {
            uploadedUrls.push(result.data.url);
            console.log(
              `✅ Successfully uploaded: ${file.name} -> ${result.data.url}`
            );
          } else {
            console.error("Unexpected response format:", result);
            uploadedUrls.push(`/uploads/${Date.now()}_${file.name}`);
          }
        } else {
          const errorText = await response.text();
          console.error(
            "Failed to upload file:",
            file.name,
            "Status:",
            response.status,
            "Error:",
            errorText
          );

          // Handle specific error codes
          if (response.status === 413) {
            alert(
              `فشل في رفع الملف "${file.name}" - الملف كبير جداً. جاري المحاولة مرة أخرى...`
            );
          } else if (response.status === 422) {
            alert(
              `خطأ في التحقق من الملف "${file.name}". جاري المحاولة مرة أخرى...`
            );
          } else {
            alert(`فشل في رفع الملف "${file.name}". يرجى المحاولة مرة أخرى.`);
          }

          // Don't add mock URL for failed uploads
          continue;
        }
      } catch (error: any) {
        console.error("Error uploading file:", error);

        if (error.name === "AbortError") {
          alert(
            `انتهت مهلة رفع الملف "${file.name}". الملف كبير جداً وتحتاج وقت أكثر.`
          );
        } else if (error.message.includes("Failed to fetch")) {
          console.error("Network error: Failed to fetch. Possible causes:");
          console.error("1. Server not running on port 8000");
          console.error("2. CORS issues");
          console.error("3. Network connectivity problems");
          alert(
            `فشل الاتصال بالخادم أثناء رفع "${file.name}".\nتأكد من أن الخادم يعمل على المنفذ 8000.`
          );
        } else {
          console.error(
            "Network error or server not responding. Check if project management service is running on port 8000"
          );
          alert(
            `خطأ في الشبكة أثناء رفع "${file.name}". تأكد من اتصال الإنترنت.`
          );
        }

        // Don't add mock URL for failed uploads
        continue;
      }
    }

    return uploadedUrls;
  };

  const handleSaveTask = async () => {
    if (!editingTask) return;

    try {
      // Update task with new files using the correct API method
      const updatedTask = await projectManagementApi.updateTask(
        editingTask.id,
        {
          title: editingTask.title,
          description: editingTask.description,
          assignee_id: editingTask.assignee_id,
          priority: editingTask.priority,
          type: editingTask.type,
          status_id: editingTask.status_id,
          project_id: editingTask.project_id,
        },
        uploadedFiles // Pass files array directly
      );

      // Update parent component (this will refresh the data in background)
      onUpdate(updatedTask);

      // Reset files
      setUploadedFiles([]);

      // Reload existing files from updated task
      setExistingMedia(
        (updatedTask as any).files || (updatedTask as any).media || []
      );
    } catch (error) {
      console.error("Error updating task:", error);
      showNotification(
        "error",
        dict.project_management.error,
        dict.project_management.failed_to_update_task
      );
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !task) return;

    try {
      // Save comment to database using real API
      const savedComment = await projectManagementApi.addTaskComment(task.id, {
        content: newComment,
        user_id: 1, // TODO: Get current user ID from auth context
      });

      // Add the saved comment to the list
      const updatedComments = [...comments, savedComment];
      setComments(updatedComments);
      setNewComment("");

      // Update comment count in parent component
      if (onCommentAdded && task) {
        onCommentAdded(task.id, updatedComments.length);
      }

      console.log("Comment saved to database:", savedComment);
      console.log("Total comments:", updatedComments.length);
    } catch (error) {
      console.error("Error saving comment to database:", error);

      // Fallback: Show comment locally even if API fails
      const fallbackComment: Comment = {
        id: Date.now(),
        content: newComment,
        user: {
          id: 1,
          first_name: "Current",
          last_name: "User",
          username: "current",
          email: "user@example.com",
          created_at: "",
          updated_at: "",
        },
        created_at: new Date().toISOString(),
      };

      const updatedComments = [...comments, fallbackComment];
      setComments(updatedComments);
      setNewComment("");

      // Update comment count in parent component even for fallback
      if (onCommentAdded && task) {
        onCommentAdded(task.id, updatedComments.length);
      }

      // Show error to user
      alert("تعذر حفظ التعليق في قاعدة البيانات، لكن تم عرضه محلياً");
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      await projectManagementApi.deleteTask(taskId);
      await onDelete(); // Call parent's delete handler to refresh data
    } catch (error) {
      console.error("Error deleting task:", error);
      alert(
        dict.project_management.error +
          ": " +
          dict.project_management.delete_task
      );
    }
  };

  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case "bug":
        return <BugReport color="error" />;
      case "story":
        return <AutoStories color="primary" />;
      case "epic":
        return <Layers color="secondary" />;
      default:
        return <TaskIcon color="action" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "#d32f2f";
      case "high":
        return "#f57c00";
      case "medium":
        return "#fbc02d";
      case "low":
        return "#388e3c";
      default:
        return "#757575";
    }
  };

  if (!task || !editingTask) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xl"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 0, // Remove border radius to make it square/rectangular
          "& *": {
            outline: "none !important",
            outlineOffset: "0 !important",
            "&:focus": {
              outline: "none !important",
              outlineOffset: "0 !important",
              boxShadow: "none !important",
            },
            "&:focus-visible": {
              outline: "none !important",
              outlineOffset: "0 !important",
              boxShadow: "none !important",
            },
          },
          "& .mui-rtl-wdrrs7": {
            outline: "none !important",
            "&:focus": {
              outline: "none !important",
              outlineOffset: "0 !important",
            },
          },
          '& [class*="mui-"]': {
            outline: "none !important",
            "&:focus": {
              outline: "none !important",
              outlineOffset: "0 !important",
            },
          },
        },
      }}
    >
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={1}>
            {getTaskTypeIcon(task.type)}
            <Typography variant="h6">
              {task.title?.[lang as keyof typeof task.title] ||
                task.title?.en ||
                "Untitled Task"}
            </Typography>
            <Chip
              label={task.priority}
              size="small"
              sx={{
                bgcolor: getPriorityColor(task.priority),
                color: "white",
                ml: 1,
              }}
            />
          </Box>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      {/* Read-Only Warning */}
      {isReadOnly && (
        <Alert
          severity="warning"
          sx={{
            mx: 3,
            mt: 2,
            borderRadius: 0,
            fontWeight: "bold",
          }}
        >
          {lang === "ar"
            ? "🔒 هذا المشروع مغلق - جميع البيانات للعرض فقط. لا يمكن التعديل أو الحذف."
            : "🔒 This project is closed - All data is read-only. No editing or deletion allowed."}
        </Alert>
      )}

      <DialogContent
        sx={{
          minHeight: "80vh",
          p: 4,
          "&::-webkit-scrollbar": {
            display: "none",
          },
          msOverflowStyle: "none",
          scrollbarWidth: "none",
        }}
      >
        <Box display="flex" gap={6} sx={{ height: "100%", px: 2 }}>
          {/* Left Side - Task Details */}
          <Box flex={2} sx={{ pr: 2 }}>
            <Box display="flex" gap={3}>
              {/* Main Content */}
              <Box flex={2}>
                <TextField
                  fullWidth
                  label="Title (Arabic)"
                  value={editingTask.title?.ar || ""}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      title: { ...editingTask.title!, ar: e.target.value },
                    })
                  }
                  margin="normal"
                />
                <TextField
                  fullWidth
                  label="Title (English)"
                  value={editingTask.title?.en || ""}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      title: { ...editingTask.title!, en: e.target.value },
                    })
                  }
                  margin="normal"
                />
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Description (Arabic)"
                  value={editingTask.description?.ar || ""}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      description: {
                        ...editingTask.description!,
                        ar: e.target.value,
                      },
                    })
                  }
                  margin="normal"
                />
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Description (English)"
                  value={editingTask.description?.en || ""}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      description: {
                        ...editingTask.description!,
                        en: e.target.value,
                      },
                    })
                  }
                  margin="normal"
                />

                {/* Files Section */}
                <Box mt={4} sx={{ px: 1 }}>
                  <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
                    {dict.project_management.attached_files} (
                    {existingMedia.length + uploadedFiles.length})
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ mb: 2, display: "block" }}
                  >
                    {dict.project_management.upload_unlimited_files}
                  </Typography>

                  {/* File Upload */}
                  {!isReadOnly && (
                    <Box sx={{ mb: 3 }}>
                      <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        style={{ display: "none" }}
                        id="file-upload"
                        accept="*/*"
                      />
                      <label htmlFor="file-upload">
                        <Button
                          variant="outlined"
                          component="span"
                          startIcon={<AttachFile />}
                          sx={{ borderRadius: 0 }}
                        >
                          {dict.project_management.attach_files}
                        </Button>
                      </label>
                    </Box>
                  )}

                  {/* Existing Files */}
                  {existingMedia.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {dict.project_management.existing_files}
                      </Typography>
                      {existingMedia.map((file, index) => (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 1,
                            p: 1,
                            bgcolor: "#f0f0f0",
                            borderRadius: 1,
                          }}
                        >
                          <AttachFile fontSize="small" />
                          <Typography variant="body2" sx={{ flex: 1 }}>
                            {typeof file === "string"
                              ? file.split("/").pop()
                              : file.name || "File"}
                          </Typography>
                          <IconButton
                            size="small"
                            onClick={() =>
                              window.open(
                                typeof file === "string" ? file : file.url,
                                "_blank"
                              )
                            }
                            title={dict.project_management.download}
                          >
                            <GetApp fontSize="small" />
                          </IconButton>
                          {!isReadOnly && (
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveFile(index, true)}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          )}
                        </Box>
                      ))}
                    </Box>
                  )}

                  {/* New Uploaded Files */}
                  {uploadedFiles.length > 0 && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="subtitle2" gutterBottom>
                        {dict.project_management.new_files}
                      </Typography>
                      {uploadedFiles.map((file, index) => (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 1,
                            p: 1,
                            bgcolor: "#e8f5e8",
                            borderRadius: 1,
                          }}
                        >
                          <AttachFile fontSize="small" color="success" />
                          <Typography variant="body2" sx={{ flex: 1 }}>
                            {file.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ({(file.size / 1024).toFixed(1)} KB)
                          </Typography>
                          {!isReadOnly && (
                            <IconButton
                              size="small"
                              onClick={() => handleRemoveFile(index, false)}
                            >
                              <Delete fontSize="small" />
                            </IconButton>
                          )}
                        </Box>
                      ))}
                    </Box>
                  )}
                </Box>

                {/* Comments Section */}
                <Box mt={4} sx={{ px: 1 }}>
                  <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
                    Comments ({comments.length})
                  </Typography>

                  {/* Comments List */}
                  <Box
                    sx={{
                      maxHeight: "300px",
                      overflowY: "auto",
                      mb: 3,
                      px: 1,
                      "&::-webkit-scrollbar": {
                        display: "none",
                      },
                      msOverflowStyle: "none",
                      scrollbarWidth: "none",
                    }}
                  >
                    {comments.length === 0 ? (
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ p: 2, textAlign: "center" }}
                      >
                        No comments yet. Be the first to comment!
                      </Typography>
                    ) : (
                      comments.map((comment) => (
                        <Box
                          key={comment.id}
                          sx={{
                            mb: 2,
                            p: 2,
                            bgcolor: "#f5f5f5",
                            borderRadius: 1,
                          }}
                        >
                          <Box
                            display="flex"
                            alignItems="center"
                            gap={1}
                            mb={1}
                          >
                            <Avatar sx={{ width: 32, height: 32 }}>
                              {comment.user.first_name[0]}
                            </Avatar>
                            <Box>
                              <Typography variant="subtitle2">
                                {comment.user.first_name}{" "}
                                {comment.user.last_name}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {new Date(comment.created_at).toLocaleString()}
                              </Typography>
                            </Box>
                          </Box>
                          <Typography variant="body2">
                            {comment.content}
                          </Typography>
                        </Box>
                      ))
                    )}
                  </Box>

                  {/* Add Comment */}
                  {!isReadOnly && (
                    <Box display="flex" gap={2}>
                      <TextField
                        fullWidth
                        multiline
                        rows={2}
                        placeholder="Add a comment..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        variant="outlined"
                      />
                      <IconButton
                        onClick={handleAddComment}
                        disabled={!newComment.trim()}
                        sx={{
                          backgroundColor: "transparent",
                          color: newComment.trim() ? "#4caf50" : "#9e9e9e", // Green when typing, gray when empty
                          width: "40px",
                          height: "40px",
                          borderRadius: 0, // Make button rectangular
                          "&:hover": {
                            backgroundColor: "rgba(76, 175, 80, 0.1)", // Light green hover
                            color: newComment.trim() ? "#388e3c" : "#757575",
                          },
                          "&:disabled": {
                            backgroundColor: "transparent",
                            color: "#e0e0e0",
                          },
                          transition: "all 0.3s ease",
                        }}
                      >
                        <Send />
                      </IconButton>
                    </Box>
                  )}
                </Box>
              </Box>

              {/* Right Side - Sidebar */}
              <Box flex={1} sx={{ pl: 2 }}>
                <Paper
                  sx={{
                    p: 3,
                    "&::-webkit-scrollbar": {
                      display: "none",
                    },
                    msOverflowStyle: "none",
                    scrollbarWidth: "none",
                  }}
                >
                  <Box sx={{ mt: 3, mb: 2 }}>
                    <Typography variant="subtitle2" sx={{ mb: 1 }}>
                      {dict.project_management.assignee}
                    </Typography>
                    <UserAutocomplete
                      value={editingTask.assignee || null}
                      onChange={(user) =>
                        setEditingTask({
                          ...editingTask,
                          assignee: user || undefined,
                        })
                      }
                      label=""
                      placeholder={dict.project_management.search_user}
                      lang={lang}
                      size="small"
                      disabled={isReadOnly}
                    />
                  </Box>

                  <FormControl fullWidth sx={{ mt: 3, mb: 2 }} size="small">
                    <InputLabel sx={{ mb: 1 }}>Priority</InputLabel>
                    <Select
                      value={editingTask.priority}
                      onChange={(e) =>
                        setEditingTask({
                          ...editingTask,
                          priority: e.target.value as Task["priority"],
                        })
                      }
                      disabled={isReadOnly}
                      sx={{
                        "& .mui-rtl-wdrrs7:focus": {
                          outline: "0px solid rgb(219, 215, 180)",
                          outlineOffset: "-2px",
                        },
                        "& .MuiMenuItem-root:focus": {
                          outline: "none !important",
                          backgroundColor: "transparent !important",
                        },
                        "& .MuiMenuItem-root:focus-visible": {
                          outline: "none !important",
                          backgroundColor: "transparent !important",
                        },
                        "& .MuiChip-root:focus": {
                          outline: "none !important",
                          border: "none !important",
                        },
                        "& .MuiChip-root:focus-visible": {
                          outline: "none !important",
                          border: "none !important",
                        },
                      }}
                    >
                      <SelectMenuItem
                        value="low"
                        sx={{
                          "&:focus": {
                            outline: "none",
                            backgroundColor: "transparent",
                          },
                          "&:focus-visible": {
                            outline: "none",
                            backgroundColor: "transparent",
                          },
                        }}
                      >
                        <Chip
                          label="Low"
                          size="small"
                          sx={{
                            bgcolor: "#388e3c",
                            color: "white",
                            outline: "none !important",
                            border: "none !important",
                            "&:focus": {
                              outline: "none !important",
                              border: "none !important",
                              boxShadow: "none !important",
                            },
                            "&:focus-visible": {
                              outline: "none !important",
                              border: "none !important",
                              boxShadow: "none !important",
                            },
                            "&:hover": {
                              outline: "none !important",
                              border: "none !important",
                            },
                          }}
                        />
                      </SelectMenuItem>
                      <SelectMenuItem
                        value="medium"
                        sx={{
                          "&:focus": {
                            outline: "none",
                            backgroundColor: "transparent",
                          },
                          "&:focus-visible": {
                            outline: "none",
                            backgroundColor: "transparent",
                          },
                        }}
                      >
                        <Chip
                          label="Medium"
                          size="small"
                          sx={{
                            bgcolor: "#fbc02d",
                            color: "white",
                            outline: "none !important",
                            border: "none !important",
                            "&:focus": {
                              outline: "none !important",
                              border: "none !important",
                              boxShadow: "none !important",
                            },
                            "&:focus-visible": {
                              outline: "none !important",
                              border: "none !important",
                              boxShadow: "none !important",
                            },
                            "&:hover": {
                              outline: "none !important",
                              border: "none !important",
                            },
                          }}
                        />
                      </SelectMenuItem>
                      <SelectMenuItem
                        value="high"
                        sx={{
                          "&:focus": {
                            outline: "none",
                            backgroundColor: "transparent",
                          },
                          "&:focus-visible": {
                            outline: "none",
                            backgroundColor: "transparent",
                          },
                        }}
                      >
                        <Chip
                          label="High"
                          size="small"
                          sx={{
                            bgcolor: "#f57c00",
                            color: "white",
                            outline: "none !important",
                            border: "none !important",
                            "&:focus": {
                              outline: "none !important",
                              border: "none !important",
                              boxShadow: "none !important",
                            },
                            "&:focus-visible": {
                              outline: "none !important",
                              border: "none !important",
                              boxShadow: "none !important",
                            },
                            "&:hover": {
                              outline: "none !important",
                              border: "none !important",
                            },
                          }}
                        />
                      </SelectMenuItem>
                      <SelectMenuItem
                        value="critical"
                        sx={{
                          "&:focus": {
                            outline: "none",
                            backgroundColor: "transparent",
                          },
                          "&:focus-visible": {
                            outline: "none",
                            backgroundColor: "transparent",
                          },
                        }}
                      >
                        <Chip
                          label="Critical"
                          size="small"
                          sx={{
                            bgcolor: "#d32f2f",
                            color: "white",
                            outline: "none !important",
                            border: "none !important",
                            "&:focus": {
                              outline: "none !important",
                              border: "none !important",
                              boxShadow: "none !important",
                            },
                            "&:focus-visible": {
                              outline: "none !important",
                              border: "none !important",
                              boxShadow: "none !important",
                            },
                            "&:hover": {
                              outline: "none !important",
                              border: "none !important",
                            },
                          }}
                        />
                      </SelectMenuItem>
                    </Select>
                  </FormControl>

                  <FormControl fullWidth sx={{ mt: 4, mb: 3 }} size="small">
                    <InputLabel sx={{ mb: 1 }}>Type</InputLabel>
                    <Select
                      value={editingTask.type}
                      onChange={(e) =>
                        setEditingTask({
                          ...editingTask,
                          type: e.target.value as Task["type"],
                        })
                      }
                      disabled={isReadOnly}
                    >
                      <SelectMenuItem value="task">
                        <Box display="flex" alignItems="center" gap={1}>
                          <TaskIcon fontSize="small" />
                          Task
                        </Box>
                      </SelectMenuItem>
                      <SelectMenuItem value="bug">
                        <Box display="flex" alignItems="center" gap={1}>
                          <BugReport fontSize="small" color="error" />
                          Bug
                        </Box>
                      </SelectMenuItem>
                      <SelectMenuItem value="story">
                        <Box display="flex" alignItems="center" gap={1}>
                          <AutoStories fontSize="small" color="primary" />
                          Story
                        </Box>
                      </SelectMenuItem>
                      <SelectMenuItem value="epic">
                        <Box display="flex" alignItems="center" gap={1}>
                          <Layers fontSize="small" color="secondary" />
                          Epic
                        </Box>
                      </SelectMenuItem>
                    </Select>
                  </FormControl>

                  <Divider sx={{ my: 3 }} />

                  <Typography variant="caption" color="text.secondary">
                    {dict.project_management.created_at}:{" "}
                    {new Date(task.created_at).toLocaleDateString()}
                  </Typography>
                  <br />
                  <Typography variant="caption" color="text.secondary">
                    {dict.project_management.updated_at}:{" "}
                    {new Date(task.updated_at).toLocaleDateString()}
                  </Typography>

                  {!isReadOnly && (
                    <>
                      <Divider sx={{ my: 2 }} />

                      <Button
                        variant="contained"
                        color="error"
                        fullWidth
                        startIcon={<Delete />}
                        onClick={() => handleDeleteTask(task.id)}
                        sx={{
                          borderRadius: 0, // Make button rectangular
                          mt: 2,
                        }}
                      >
                        {dict.project_management.delete_task}
                      </Button>
                    </>
                  )}
                </Paper>
              </Box>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, gap: 2 }}>
        <Button onClick={onClose} size="large" sx={{ borderRadius: 0 }}>
          {isReadOnly
            ? dict.project_management.close
            : dict.project_management.cancel}
        </Button>
        {!isReadOnly && (
          <Button
            onClick={handleSaveTask}
            variant="contained"
            size="large"
            sx={{ borderRadius: 0 }}
          >
            Save Changes
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

// Enhanced Task Card Component
interface TaskCardProps {
  task: Task;
  onClick: () => void;
  users: User[];
  lang: string;
  dict: any;
  commentsCount?: number;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onClick,
  users,
  lang,
  dict,
  commentsCount = 0,
}) => {
  console.log(`TaskCard ${task.id} - commentsCount:`, commentsCount);
  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case "bug":
        return <BugReport fontSize="small" color="error" />;
      case "story":
        return <AutoStories fontSize="small" color="primary" />;
      case "epic":
        return <Layers fontSize="small" color="secondary" />;
      default:
        return <TaskIcon fontSize="small" color="action" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "#d32f2f";
      case "high":
        return "#f57c00";
      case "medium":
        return "#fbc02d";
      case "low":
        return "#388e3c";
      default:
        return "#757575";
    }
  };

  // Get assigned user from task's assignee data or users array
  const assignedUser =
    task.assignee || users.find((u) => u.id === task.assignee_id);

  return (
    <Card
      onClick={onClick}
      sx={{
        mb: 1.5,
        borderRadius: 3,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        border: "1px solid rgba(0,0,0,0.06)",
        transition: "all 0.3s ease",
        cursor: "pointer",
        "&:hover": {
          boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
          transform: "translateY(-2px)",
        },
      }}
    >
      <CardContent
        sx={{ p: 2.5, "&:last-child": { pb: 2.5 }, textAlign: "center" }}
      >
        {/* Task ID, Priority & Type - Top Row */}
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mb={1.5}
        >
          <Chip
            label={`#${task.id}`}
            size="small"
            sx={{
              fontSize: "0.7rem",
              height: 22,
              fontWeight: "bold",
              bgcolor: "rgba(0,0,0,0.05)",
            }}
          />
          <Box display="flex" gap={0.5}>
            <Tooltip title={task.type}>{getTaskTypeIcon(task.type)}</Tooltip>
            <Chip
              label={task.priority}
              size="small"
              sx={{
                bgcolor: getPriorityColor(task.priority),
                color: "white",
                fontSize: "0.65rem",
                height: 22,
                fontWeight: "bold",
              }}
            />
          </Box>
        </Box>

        {/* User Avatar with Image */}
        <Box display="flex" justifyContent="center" mb={1.5}>
          {assignedUser ? (
            <Avatar
              src={
                (assignedUser as any).profile_picture ||
                (assignedUser as any).avatar ||
                (assignedUser as any).avatar_url ||
                (assignedUser as any).profile?.avatar_url ||
                `https://randomuser.me/api/portraits/${
                  assignedUser.id % 2 === 0 ? "men" : "women"
                }/${(assignedUser.id % 50) + 1}.jpg`
              }
              sx={{
                width: 64,
                height: 64,
                fontSize: "1.5rem",
                bgcolor: getPriorityColor(task.priority),
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                border: "3px solid white",
              }}
            >
              {assignedUser.first_name[0]}
              {assignedUser.last_name?.[0] || ""}
            </Avatar>
          ) : (
            <Avatar
              sx={{
                width: 64,
                height: 64,
                bgcolor: "grey.300",
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                border: "3px solid white",
              }}
            >
              <Person />
            </Avatar>
          )}
        </Box>

        {/* User Name - English */}
        <Typography
          variant="body1"
          fontWeight="600"
          color="text.primary"
          mb={0.5}
        >
          {assignedUser
            ? `${assignedUser.first_name} ${assignedUser.last_name}`
            : dict.project_management.unassigned}
        </Typography>

        {/* Task Title - Arabic/English */}
        <Typography
          variant="body2"
          color="text.secondary"
          mb={1.5}
          sx={{
            minHeight: "40px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            px: 1,
          }}
        >
          {task.title?.[lang as keyof typeof task.title] ||
            task.title?.en ||
            dict.project_management.untitled_task}
        </Typography>

        {/* Files & Comments Count */}
        <Box display="flex" justifyContent="center" gap={2.5} pt={1}>
          {/* Files Count */}
          <Box display="flex" alignItems="center" gap={0.5}>
            <AttachFile
              fontSize="small"
              sx={{
                color:
                  (task as any).files && (task as any).files.length > 0
                    ? "#4CAF50"
                    : "#9E9E9E",
                fontSize: "1.1rem",
              }}
            />
            <Typography
              variant="body2"
              fontWeight="600"
              sx={{
                color:
                  (task as any).files && (task as any).files.length > 0
                    ? "#4CAF50"
                    : "#9E9E9E",
              }}
            >
              {(task as any).files?.length || 0}
            </Typography>
          </Box>

          {/* Comments Count */}
          <Box display="flex" alignItems="center" gap={0.5}>
            <Comment
              fontSize="small"
              sx={{
                color: commentsCount > 0 ? "#2196F3" : "#9E9E9E",
                fontSize: "1.1rem",
              }}
            />
            <Typography
              variant="body2"
              fontWeight="600"
              sx={{
                color: commentsCount > 0 ? "#2196F3" : "#9E9E9E",
              }}
            >
              {commentsCount}
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

// Main Sprint Kanban Board Component
interface SprintKanbanBoardProps {
  dict: any;
  lang: string;
  projectId: number;
  sprintId: number;
}

const SprintKanbanBoard: React.FC<SprintKanbanBoardProps> = ({
  dict,
  lang,
  projectId,
  sprintId,
}) => {
  const router = useRouter();
  const [sprint, setSprint] = useState<any>(null);
  const [project, setProject] = useState<any>(null);
  const [columns, setColumns] = useState<KanbanColumn[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [taskCommentsCounts, setTaskCommentsCounts] = useState<
    Record<number, number>
  >({});

  // Task Details Modal State
  const [taskDetailsModal, setTaskDetailsModal] = useState({
    open: false,
    task: null as Task | null,
  });

  // Task Dialog State
  const [taskDialog, setTaskDialog] = useState({
    open: false,
    mode: "add" as "add" | "edit",
    task: null as Partial<Task> | null,
    columnId: null as number | null,
  });

  // Selected assignee for task dialog
  const [selectedAssignee, setSelectedAssignee] = useState<User | null>(null);

  // Task Files State
  const [taskFiles, setTaskFiles] = useState<File[]>([]);
  const [existingTaskFiles, setExistingTaskFiles] = useState<any[]>([]);

  // Status Dialog State
  const [statusDialog, setStatusDialog] = useState({
    open: false,
    mode: "add" as "add" | "edit",
    status: null as any,
  });

  // Delete Confirmation Dialog State
  const [deleteDialog, setDeleteDialog] = useState({
    open: false,
    statusId: null as number | null,
    statusName: "",
    taskCount: 0,
  });

  // Success/Error Dialog State
  const [notificationDialog, setNotificationDialog] = useState({
    open: false,
    type: "success" as "success" | "error",
    title: "",
    message: "",
  });

  // Close Sprint Dialog State
  const [closeSprintDialog, setCloseSprintDialog] = useState({
    open: false,
    endDate: "",
  });

  // Reorder Statuses Dialog State
  const [reorderDialog, setReorderDialog] = useState({
    open: false,
    statuses: [] as any[],
  });

  // Handle comment count updates
  const handleCommentAdded = (taskId: number, newCount: number) => {
    console.log(`Updating comment count for task ${taskId}: ${newCount}`);
    setTaskCommentsCounts((prev) => ({
      ...prev,
      [taskId]: newCount,
    }));
  };

  // Load comment counts for all tasks
  const loadAllCommentsCounts = async () => {
    const allTasks = columns.flatMap((column) => column.tasks);
    const commentCounts: Record<number, number> = {};

    for (const task of allTasks) {
      try {
        const comments = await projectManagementApi.getTaskComments(task.id);
        commentCounts[task.id] = comments.length;
      } catch (error) {
        console.error(`Error loading comments for task ${task.id}:`, error);
        commentCounts[task.id] = 0;
      }
    }

    setTaskCommentsCounts(commentCounts);
    console.log("All comment counts loaded:", commentCounts);
  };

  // Menu States
  const [statusMenuAnchor, setStatusMenuAnchor] = useState<null | HTMLElement>(
    null
  );
  const [selectedStatusId, setSelectedStatusId] = useState<number | null>(null);

  useEffect(() => {
    fetchSprintData();
    fetchProjectData();
  }, []);

  // Fetch project data to check if it's closed
  const fetchProjectData = async () => {
    try {
      const projectData =
        await projectManagementApi.getProjectWithSprintsAndTasks(projectId);
      setProject(projectData);
    } catch (error) {
      console.error("Error fetching project data:", error);
    }
  };

  // Check if project is closed (approved or canceled)
  const isProjectClosed = () => {
    return (
      project?.status === "approved" ||
      project?.status === "canceled" ||
      project?.status === "cancelled"
    );
  };

  // Load comment counts after columns are loaded
  useEffect(() => {
    if (columns.length > 0) {
      loadAllCommentsCounts();
    }
  }, [columns]);

  // Load existing files when task dialog opens for editing
  useEffect(() => {
    if (taskDialog.open && taskDialog.mode === "edit" && taskDialog.task) {
      // Load existing files from task
      const files = (taskDialog.task as any).files || [];
      setExistingTaskFiles(files);
      setTaskFiles([]); // Reset new files
    } else if (taskDialog.open && taskDialog.mode === "add") {
      // Reset for new task
      setExistingTaskFiles([]);
      setTaskFiles([]);
    }
  }, [taskDialog.open, taskDialog.mode, taskDialog.task]);

  // Helper function to show notifications
  const showNotification = (
    type: "success" | "error",
    title: string,
    message: string
  ) => {
    setNotificationDialog({
      open: true,
      type,
      title,
      message,
    });

    // Auto-close success notifications after 3 seconds
    if (type === "success") {
      setTimeout(() => {
        setNotificationDialog({
          open: false,
          type: "success",
          title: "",
          message: "",
        });
      }, 3000);
    }
  };

  const fetchSprintData = async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch sprint with tasks
      const sprintData = await projectManagementApi.getSprintWithTasks(
        sprintId
      );
      setSprint(sprintData);

      // Fetch project statuses
      const statusesData = await projectManagementApi.getProjectStatuses(
        projectId
      );

      // Organize tasks by status
      const columnsData: KanbanColumn[] = statusesData.map((status: any) => ({
        id: status.id,
        name: status.name,
        color: status.color,
        tasks:
          sprintData.tasks?.filter((task: any) => {
            // Handle both status_id and status object
            const taskStatusId = task.status_id || task.status?.id;
            return taskStatusId === status.id;
          }) || [],
      }));

      setColumns(columnsData);
    } catch (error) {
      console.error("Error fetching sprint data:", error);
      setError("Failed to load sprint data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const refreshSprintData = async () => {
    try {
      console.log("Refreshing sprint data...");

      // Fetch sprint with tasks
      const sprintData = await projectManagementApi.getSprintWithTasks(
        sprintId
      );
      console.log("📊 Sprint data received:", sprintData);
      console.log("📋 Tasks:", sprintData.tasks);
      if (sprintData.tasks && sprintData.tasks.length > 0) {
        console.log("👤 First task assignee:", sprintData.tasks[0].assignee);
      }
      setSprint(sprintData);

      // Fetch project statuses
      const statusesData = await projectManagementApi.getProjectStatuses(
        projectId
      );

      // Organize tasks by status
      const columnsData: KanbanColumn[] = statusesData.map((status: any) => ({
        id: status.id,
        name: status.name,
        color: status.color,
        tasks:
          sprintData.tasks?.filter((task: any) => {
            // Handle both status_id and status object
            const taskStatusId = task.status_id || task.status?.id;
            return taskStatusId === status.id;
          }) || [],
      }));

      setColumns(columnsData);
      console.log("Sprint data refreshed successfully");
      console.log("Total columns:", columnsData.length);
      console.log("Total tasks:", sprintData.tasks?.length || 0);
      columnsData.forEach((col, index) => {
        console.log(`Column ${index + 1}: ${col.tasks.length} tasks`);
      });
    } catch (error) {
      console.error("Error refreshing sprint data:", error);
    }
  };

  // Users will be loaded via UserAutocomplete component with infinite scroll
  // No need to fetch all users upfront

  // Handle close sprint and start new
  const handleCloseSprintAndStartNew = async () => {
    try {
      // Prepare data - only send end_date if provided
      const newSprintData: any = {};

      if (
        closeSprintDialog.endDate &&
        closeSprintDialog.endDate.trim() !== ""
      ) {
        newSprintData.end_date = closeSprintDialog.endDate;
      }

      console.log("Closing sprint with data:", newSprintData);

      const result = await projectManagementApi.closeSprintAndStartNew(
        sprintId,
        newSprintData
      );

      console.log("Sprint closed successfully:", result);

      const newSprintName =
        typeof result.new_sprint.name === "string"
          ? result.new_sprint.name
          : lang === "ar"
          ? result.new_sprint.name?.ar
          : result.new_sprint.name?.en;

      const movedTasksCount = result.moved_tasks_count || 0;

      let message = "";
      if (result.message && result.message.includes("already closed")) {
        // Sprint was already closed
        const tasksMessage =
          lang === "ar"
            ? `تم نسخ ${movedTasksCount} مهمة إلى السباق الجديد`
            : `${movedTasksCount} tasks copied to new sprint`;

        message =
          lang === "ar"
            ? `السباق كان مقفولاً بالفعل. تم إنشاء سباق جديد (${newSprintName}). ${tasksMessage}`
            : `Sprint was already closed. New sprint created (${newSprintName}). ${tasksMessage}`;
      } else {
        // Normal close and create
        const tasksMessage =
          lang === "ar"
            ? `تم نسخ ${movedTasksCount} مهمة إلى السباق الجديد`
            : `${movedTasksCount} tasks copied to new sprint`;

        message =
          lang === "ar"
            ? `تم إغلاق السباق الحالي وبدء سباق جديد (${newSprintName}). ${tasksMessage}`
            : `Current sprint closed and new sprint started (${newSprintName}). ${tasksMessage}`;
      }

      showNotification("success", dict.project_management.success, message);

      setCloseSprintDialog({ open: false, endDate: "" });

      // Small delay before redirect to ensure notification is visible
      setTimeout(() => {
        router.push(
          `/${lang}/dashboard/project-management/projects/${projectId}/sprints/${result.new_sprint.id}`
        );
      }, 1000);
    } catch (error: any) {
      console.error("Error closing sprint:", error);

      // Extract error message if available
      let errorMessage = dict.project_management.failed_close_sprint;

      if (error?.message) {
        errorMessage += `: ${error.message}`;
      }

      showNotification("error", dict.project_management.error, errorMessage);
    }
  };

  const onDragEnd = async (result: any) => {
    // Prevent drag & drop if project is closed
    if (isProjectClosed()) {
      showNotification(
        "error",
        dict.project_management.project_closed,
        dict.project_management.cannot_move_tasks_closed_project
      );
      return;
    }

    // Prevent drag & drop if sprint is closed
    if (sprint?.is_closed) {
      showNotification(
        "error",
        dict.project_management.sprint_closed,
        dict.project_management.cannot_move_tasks_closed_sprint
      );
      return;
    }

    if (!result.destination) return;

    const { source, destination, draggableId, type } = result;

    // Handle column reordering
    if (type === "column") {
      const newColumns = Array.from(columns);
      const [reorderedColumn] = newColumns.splice(source.index, 1);
      newColumns.splice(destination.index, 0, reorderedColumn);

      // Update order for all columns
      const updatedColumns = newColumns.map((col, index) => ({
        ...col,
        order: index + 1,
      }));

      setColumns(updatedColumns);

      // Send reorder request to backend
      try {
        await projectManagementApi.reorderStatuses(
          updatedColumns.map((col, index) => ({
            id: col.id,
            order: index + 1,
          }))
        );
        showNotification(
          "success",
          dict.project_management.reordered,
          dict.project_management.statuses_reordered_successfully
        );
      } catch (error) {
        console.error("Error reordering columns:", error);
        showNotification(
          "error",
          dict.project_management.error,
          dict.project_management.failed_to_reorder_statuses
        );
        // Revert on error
        setColumns(columns);
      }
      return;
    }

    // Handle task movement between columns
    const taskId = parseInt(draggableId);
    const newStatusId = parseInt(destination.droppableId);

    if (source.droppableId === destination.droppableId) return;

    try {
      // Update task status in backend
      await projectManagementApi.updateTask(taskId, { status_id: newStatusId });

      // Update local state
      const newColumns = [...columns];
      const sourceColumn = newColumns.find(
        (col) => col.id === parseInt(source.droppableId)
      );
      const destColumn = newColumns.find((col) => col.id === newStatusId);

      if (sourceColumn && destColumn) {
        const taskIndex = sourceColumn.tasks.findIndex(
          (task) => task.id === taskId
        );
        if (taskIndex !== -1) {
          const [movedTask] = sourceColumn.tasks.splice(taskIndex, 1);
          movedTask.status_id = newStatusId;
          destColumn.tasks.splice(destination.index, 0, movedTask);
          setColumns(newColumns);
        }
      }
    } catch (error) {
      console.error("Error updating task status:", error);
      // Revert the change or show error message
    }
  };

  const handleTaskClick = (task: Task) => {
    console.log("🔍 Sprint is_closed:", sprint?.is_closed);
    console.log("🔍 Project closed:", isProjectClosed());
    console.log(
      "🔍 Final isReadOnly:",
      isProjectClosed() || (sprint?.is_closed ?? false)
    );

    setTaskDetailsModal({
      open: true,
      task,
    });

    // Initialize comment count for this task if not already set
    if (!(task.id in taskCommentsCounts)) {
      setTaskCommentsCounts((prev) => ({
        ...prev,
        [task.id]: 0,
      }));
    }
  };

  const handleTaskUpdate = async (updatedTask: Task) => {
    console.log("Task updated, refreshing data...", updatedTask);
    console.log("Updated task assignee:", updatedTask.assignee);

    // Close modal first
    setTaskDetailsModal({ open: false, task: null });

    // Refresh sprint data to get latest data from server
    await refreshSprintData();
  };

  const handleTaskDelete = async () => {
    // Refresh sprint data after task deletion
    await refreshSprintData();
    setTaskDetailsModal({ open: false, task: null });
  };

  const handleAddTask = (columnId: number) => {
    // Prevent adding tasks if project is closed
    if (isProjectClosed()) {
      showNotification(
        "error",
        dict.project_management.project_closed,
        dict.project_management.cannot_add_tasks_closed_project
      );
      return;
    }

    setTaskDialog({
      open: true,
      mode: "add",
      task: {
        title: { ar: "", en: "" },
        description: { ar: "", en: "" },
        status_id: columnId,
        priority: "medium",
        type: "task",
        project_id: projectId,
        sprint_id: sprintId,
        assignee_id: undefined,
      },
      columnId,
    });
    // Reset files for new task
    setTaskFiles([]);
    setExistingTaskFiles([]);
  };

  const handleTaskDialogSave = async () => {
    if (!taskDialog.task || !taskDialog.columnId) return;

    try {
      if (taskDialog.mode === "add") {
        // Prepare task data with proper validation
        const taskData = {
          title: taskDialog.task.title || { ar: "", en: "" },
          description: taskDialog.task.description || { ar: "", en: "" },
          project_id: taskDialog.task.project_id || projectId,
          status_id: taskDialog.task.status_id || taskDialog.columnId,
          sprint_id: taskDialog.task.sprint_id || sprintId,
          priority: taskDialog.task.priority || "medium",
          type: taskDialog.task.type || "task",
          assignee_id: taskDialog.task.assignee_id || null,
          media: taskDialog.task.media || [], // Initialize empty media array
        };

        // Validate required fields
        if (!taskData.title.ar && !taskData.title.en) {
          showNotification(
            "error",
            dict.project_management.validation_error,
            dict.project_management.please_enter_task_title
          );
          return;
        }

        console.log("Creating task with data:", taskData);
        console.log("Creating task with files:", taskFiles.length);

        const newTask = await projectManagementApi.createTask(
          taskData,
          taskFiles
        );

        // Close the dialog first
        setTaskDialog({ open: false, mode: "add", task: null, columnId: null });

        // Reset files
        setTaskFiles([]);
        setExistingTaskFiles([]);

        // Refresh the entire sprint data in background (real-time feel)
        await refreshSprintData();
      } else if (taskDialog.mode === "edit" && taskDialog.task?.id) {
        // Edit mode
        const taskData = {
          title: taskDialog.task.title || { ar: "", en: "" },
          description: taskDialog.task.description || { ar: "", en: "" },
          project_id: taskDialog.task.project_id || projectId,
          status_id: taskDialog.task.status_id || taskDialog.columnId,
          sprint_id: taskDialog.task.sprint_id || sprintId,
          priority: taskDialog.task.priority || "medium",
          type: taskDialog.task.type || "task",
          assignee_id: taskDialog.task.assignee_id || null,
        };

        console.log("Updating task with data:", taskData);
        console.log("Updating task with files:", taskFiles.length);

        await projectManagementApi.updateTask(
          taskDialog.task.id,
          taskData,
          taskFiles
        );

        // Close the dialog
        setTaskDialog({ open: false, mode: "add", task: null, columnId: null });

        // Reset files
        setTaskFiles([]);
        setExistingTaskFiles([]);

        // Refresh data in background (real-time feel)
        await refreshSprintData();
      }
    } catch (error) {
      console.error("Error saving task:", error);
      showNotification(
        "error",
        dict.project_management.error,
        dict.project_management.error_creating_task + (error as Error).message
      );
    }
  };

  const handleStatusDialogSave = async () => {
    console.log("handleStatusDialogSave called");
    console.log("statusDialog.status:", statusDialog.status);

    if (!statusDialog.status) {
      console.log("No status data, returning");
      return;
    }

    // Validate required fields
    if (!statusDialog.status.name?.ar || !statusDialog.status.name?.en) {
      showNotification(
        "error",
        dict.project_management.validation_error,
        dict.project_management.please_fill_required_fields
      );
      return;
    }

    try {
      if (statusDialog.mode === "add") {
        console.log("Creating status with data:", statusDialog.status);

        const statusData = {
          name: statusDialog.status.name,
          color: statusDialog.status.color,
          project_id: projectId,
          label:
            statusDialog.status.name?.en?.toUpperCase().replace(/\s+/g, "_") ||
            "NEW_STATUS",
          order: columns.length + 1, // إضافة order field
        };

        console.log("Sending status data to API:", statusData);

        const newStatus = await projectManagementApi.createStatus(statusData);
        console.log("Status created successfully:", newStatus);

        showNotification(
          "success",
          dict.project_management.success,
          dict.project_management.status_created_successfully
        );

        // Refresh the entire sprint data to get the updated statuses from database
        await refreshSprintData();
        console.log("Sprint data refreshed after status creation");
      } else if (statusDialog.mode === "edit") {
        console.log("Updating status with data:", statusDialog.status);

        const statusData = {
          name: statusDialog.status.name,
          color: statusDialog.status.color,
          label:
            statusDialog.status.name?.en?.toUpperCase().replace(/\s+/g, "_") ||
            "UPDATED_STATUS",
        };

        console.log("Sending updated status data to API:", statusData);

        const updatedStatus = await projectManagementApi.updateStatus(
          statusDialog.status.id,
          statusData
        );
        console.log("Status updated successfully:", updatedStatus);

        showNotification(
          "success",
          dict.project_management.success,
          dict.project_management.status_updated_successfully
        );

        // Refresh the entire sprint data to get the updated statuses from database
        await refreshSprintData();
        console.log("Sprint data refreshed after status update");
      }

      // Close the dialog
      setStatusDialog({ open: false, mode: "add", status: null });
    } catch (error) {
      console.error("Error saving status:", error);
      showNotification(
        "error",
        dict.project_management.error,
        dict.project_management.error_saving_status + (error as Error).message
      );
    }
  };

  const handleDeleteStatus = (statusId: number | null) => {
    if (!statusId) return;

    // Check if this is the last column
    if (columns.length <= 1) {
      showNotification(
        "error",
        dict.project_management.error,
        dict.project_management.cannot_delete_last_status
      );
      return;
    }

    // Find the column to delete
    const columnToDelete = columns.find((col) => col.id === statusId);
    if (!columnToDelete) return;

    // Open delete confirmation dialog
    setDeleteDialog({
      open: true,
      statusId: statusId,
      statusName:
        typeof columnToDelete.name === "object"
          ? (columnToDelete.name as any)[lang] ||
            (columnToDelete.name as any).en ||
            "Column"
          : columnToDelete.name,
      taskCount: columnToDelete.tasks.length,
    });
  };

  const confirmDeleteStatus = async () => {
    if (!deleteDialog.statusId) return;

    try {
      console.log("Deleting status with ID:", deleteDialog.statusId);

      await projectManagementApi.deleteStatus(deleteDialog.statusId);
      console.log("Status deleted successfully");

      // Close delete dialog
      setDeleteDialog({
        open: false,
        statusId: null,
        statusName: "",
        taskCount: 0,
      });

      showNotification(
        "success",
        dict.project_management.success,
        dict.project_management.status_deleted_successfully
      );

      // Refresh the entire sprint data to get the updated statuses from database
      await refreshSprintData();
      console.log("Sprint data refreshed after status deletion");
    } catch (error) {
      console.error("Error deleting status:", error);
      showNotification(
        "error",
        dict.project_management.error,
        dict.project_management.error_deleting_status + (error as Error).message
      );
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="400px"
      >
        <CircularProgress />
        <Typography variant="h6" color="text.secondary" className="mt-4">
          {dict.common.loading}
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Button onClick={fetchSprintData} variant="contained">
          Retry
        </Button>
      </Box>
    );
  }

  return (
    <Box className="h-screen flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-6 pb-4 flex-shrink-0">
        <div className="flex items-center gap-4">
          <IconButton onClick={() => router.back()}>
            <ArrowBack />
          </IconButton>
          <div>
            <Typography variant="h5" fontWeight="bold">
              {sprint && typeof sprint.name === "object"
                ? sprint.name[lang as keyof typeof sprint.name] ||
                  sprint.name.en
                : sprint?.name || "Sprint"}
            </Typography>
          </div>
        </div>

        <Box display="flex" alignItems="center" gap={2}>
          {/* Close Sprint Button - Only show if sprint is active and not closed */}
          {sprint && sprint.status === "active" && !sprint.is_closed && (
            <Button
              variant="outlined"
              color="warning"
              onClick={() => setCloseSprintDialog({ open: true, endDate: "" })}
              sx={{ borderColor: "#f57c00", color: "#f57c00" }}
            >
              {dict.project_management.close_sprint_start_new}
            </Button>
          )}

          {/* Sprint Closed Badge */}
          {sprint && sprint.is_closed && (
            <Chip
              label={dict.project_management.sprint_closed}
              color="error"
              size="medium"
            />
          )}

          {/* Sprint Inactive Badge */}
          {sprint && sprint.status !== "active" && !sprint.is_closed && (
            <Chip
              label={dict.project_management.sprint_inactive}
              color="warning"
              size="medium"
            />
          )}

          {/* Only show action buttons if sprint is ACTIVE and NOT closed */}
          {sprint && sprint.status === "active" && !sprint.is_closed && (
            <>
              <Button
                variant="outlined"
                startIcon={<DragIndicator />}
                onClick={() =>
                  setReorderDialog({
                    open: true,
                    statuses: columns.map((col) => ({ ...col })),
                  })
                }
                sx={{ mr: 2 }}
              >
                {dict.project_management.reorder_statuses}
              </Button>
              <Button
                variant="contained"
                startIcon={<Add />}
                onClick={() =>
                  setStatusDialog({
                    open: true,
                    mode: "add",
                    status: {
                      name: { ar: "", en: "" },
                      color: "#1976d2",
                    },
                  })
                }
                sx={{
                  borderRadius: 1,
                  px: 3,
                  py: 1,
                  minWidth: "auto",
                  whiteSpace: "nowrap",
                }}
              >
                {dict.project_management.add_status}
              </Button>
            </>
          )}
        </Box>
      </div>

      {/* Sprint Closed Warning Banner */}
      {sprint && sprint.is_closed && (
        <Alert
          severity="warning"
          icon={<Error />}
          sx={{
            mx: 6,
            mt: 2,
            borderRadius: 2,
            fontWeight: "bold",
          }}
        >
          {lang === "ar"
            ? "⚠️ هذا السباق مغلق - لا يمكن تحريك أو تعديل المهام. جميع المهام للعرض فقط."
            : "⚠️ This sprint is closed - Tasks cannot be moved or edited. All tasks are read-only."}
        </Alert>
      )}

      {/* Project Closed Warning */}
      {isProjectClosed() && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
            fontSize: "1rem",
            fontWeight: "bold",
            "& .MuiAlert-icon": { fontSize: "1.5rem" },
          }}
        >
          {lang === "ar"
            ? "🔒 هذا المشروع مغلق - لا يمكن إضافة أو تحريك أو تعديل المهام. جميع المهام للعرض فقط."
            : "🔒 This project is closed - Tasks cannot be added, moved or edited. All tasks are read-only."}
        </Alert>
      )}

      {/* Kanban Board Container */}
      <div className="flex-1 flex flex-col overflow-hidden px-6 pb-20">
        <DragDropContext onDragEnd={onDragEnd}>
          <Box
            className="overflow-hidden relative"
            tabIndex={0}
            sx={{
              overflowX: "scroll",
              overflowY: "hidden",
              outline: "none",
              height: "calc(100vh - 120px)",
              "&:focus": {
                outline: "2px solid #3B82F6",
                outlineOffset: "-2px",
              },
              "&::-webkit-scrollbar": {
                height: "16px",
                position: "fixed",
                bottom: "80px",
                left: "84px",
                right: "24px",
                zIndex: 1000,
                backgroundColor: "#F8FAFC",
                borderRadius: "8px",
                border: "1px solid #E2E8F0",
              },
              "&::-webkit-scrollbar-track": {
                backgroundColor: "#F1F5F9",
                borderRadius: "8px",
                border: "none",
              },
              "&::-webkit-scrollbar-thumb": {
                backgroundColor: "#64748B",
                borderRadius: "8px",
                border: "2px solid #F1F5F9",
                minWidth: "50px",
                "&:hover": {
                  backgroundColor: "#475569",
                },
                "&:active": {
                  backgroundColor: "#334155",
                },
              },
              "&::-webkit-scrollbar-corner": {
                backgroundColor: "#F8FAFC",
              },
              scrollbarWidth: "auto",
              scrollbarColor: "#64748B #F1F5F9",
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") {
                e.currentTarget.scrollLeft -= 100;
              } else if (e.key === "ArrowRight") {
                e.currentTarget.scrollLeft += 100;
              }
            }}
          >
            <Droppable
              droppableId="all-columns"
              direction="horizontal"
              type="column"
            >
              {(provided) => (
                <div
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="flex gap-6 p-6"
                  style={{
                    minWidth: `${Math.max(columns.length * 320, 1400)}px`,
                    width: "max-content",
                    height: "calc(100vh - 40px)",
                    paddingBottom: "120px",
                  }}
                >
                  {columns.map((column, index) => (
                    <Draggable
                      key={column.id}
                      draggableId={`column-${column.id}`}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className="bg-gray-50 rounded-lg p-4 min-w-[300px] flex flex-col"
                          style={{
                            height: "calc(100vh - 160px)",
                            ...provided.draggableProps.style,
                            opacity: snapshot.isDragging ? 0.8 : 1,
                          }}
                        >
                          {/* Column Header */}
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center gap-2">
                              <div
                                {...provided.dragHandleProps}
                                style={{ cursor: "grab" }}
                              >
                                <DragIndicator
                                  fontSize="small"
                                  className="text-gray-400"
                                />
                              </div>
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: column.color }}
                              />
                              <Typography variant="h6" fontWeight="bold">
                                {typeof column.name === "object"
                                  ? (column.name as any)[lang] ||
                                    (column.name as any).en ||
                                    "Column"
                                  : column.name}
                              </Typography>
                              <Box
                                sx={{
                                  ml: "2px", // 2 pixel spacing
                                  px: 1,
                                  py: 0.5,
                                  backgroundColor: "transparent", // No background
                                  color: "#4caf50", // Green color
                                  fontWeight: "bold",
                                  fontSize: "0.875rem",
                                  borderRadius: 0, // No border radius
                                }}
                              >
                                {column.tasks.length}
                              </Box>
                            </div>
                            <div className="flex items-center gap-1">
                              <IconButton
                                size="small"
                                onClick={() => handleAddTask(column.id)}
                                disabled={
                                  sprint?.is_closed || isProjectClosed()
                                }
                              >
                                <Add fontSize="small" />
                              </IconButton>
                              <IconButton
                                size="small"
                                onClick={(e) => {
                                  setStatusMenuAnchor(e.currentTarget);
                                  setSelectedStatusId(column.id);
                                }}
                                disabled={sprint?.is_closed}
                              >
                                <MoreVert fontSize="small" />
                              </IconButton>
                            </div>
                          </div>

                          {/* Tasks */}
                          <Droppable droppableId={column.id.toString()}>
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.droppableProps}
                                className="space-y-3 flex-1 overflow-y-auto"
                                style={{ minHeight: "400px" }}
                              >
                                {column.tasks.map((task, index) => (
                                  <Draggable
                                    key={task.id}
                                    draggableId={task.id.toString()}
                                    index={index}
                                    isDragDisabled={
                                      sprint?.is_closed ||
                                      sprint?.status === "inactive"
                                    }
                                  >
                                    {(provided, snapshot) => (
                                      <div
                                        ref={provided.innerRef}
                                        {...provided.draggableProps}
                                        {...provided.dragHandleProps}
                                        style={{
                                          ...provided.draggableProps.style,
                                          opacity: sprint?.is_closed ? 0.7 : 1,
                                          cursor: sprint?.is_closed
                                            ? "not-allowed"
                                            : "grab",
                                        }}
                                      >
                                        <TaskCard
                                          task={task}
                                          onClick={() => handleTaskClick(task)}
                                          users={users}
                                          lang={lang}
                                          dict={dict}
                                          commentsCount={
                                            taskCommentsCounts[task.id] || 0
                                          }
                                        />
                                      </div>
                                    )}
                                  </Draggable>
                                ))}
                                {provided.placeholder}
                              </div>
                            )}
                          </Droppable>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </Box>
        </DragDropContext>
      </div>

      {/* Task Details Modal */}
      <TaskDetailsModal
        open={taskDetailsModal.open}
        task={taskDetailsModal.task}
        onClose={() => setTaskDetailsModal({ open: false, task: null })}
        onUpdate={handleTaskUpdate}
        onDelete={handleTaskDelete}
        users={users}
        lang={lang}
        dict={dict}
        onCommentAdded={handleCommentAdded}
        showNotification={showNotification}
        isReadOnly={isProjectClosed() || (sprint?.is_closed ?? false)}
      />

      {/* Task Dialog */}
      <Dialog
        open={taskDialog.open}
        onClose={() =>
          setTaskDialog({
            open: false,
            mode: "add",
            task: null,
            columnId: null,
          })
        }
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 0, // Remove border radius to make it square/rectangular
          },
        }}
      >
        <DialogTitle>
          {taskDialog.mode === "add" ? "Add New Task" : "Edit Task"}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Title (Arabic)"
            value={taskDialog.task?.title?.ar || ""}
            onChange={(e) =>
              setTaskDialog((prev) => ({
                ...prev,
                task: {
                  ...prev.task!,
                  title: {
                    ...prev.task!.title!,
                    ar: e.target.value,
                  },
                },
              }))
            }
            margin="dense"
          />
          <TextField
            fullWidth
            label="Title (English)"
            value={taskDialog.task?.title?.en || ""}
            onChange={(e) =>
              setTaskDialog((prev) => ({
                ...prev,
                task: {
                  ...prev.task!,
                  title: {
                    ...prev.task!.title!,
                    en: e.target.value,
                  },
                },
              }))
            }
            margin="dense"
          />
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description (Arabic)"
            value={taskDialog.task?.description?.ar || ""}
            onChange={(e) =>
              setTaskDialog((prev) => ({
                ...prev,
                task: {
                  ...prev.task!,
                  description: {
                    ...prev.task!.description!,
                    ar: e.target.value,
                  },
                },
              }))
            }
            margin="dense"
          />
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description (English)"
            value={taskDialog.task?.description?.en || ""}
            onChange={(e) =>
              setTaskDialog((prev) => ({
                ...prev,
                task: {
                  ...prev.task!,
                  description: {
                    ...prev.task!.description!,
                    en: e.target.value,
                  },
                },
              }))
            }
            margin="dense"
          />

          <Box sx={{ mt: 1, mb: 1 }}>
            <UserAutocomplete
              value={selectedAssignee}
              onChange={(user) => {
                setSelectedAssignee(user);
                setTaskDialog((prev) => ({
                  ...prev,
                  task: { ...prev.task!, assignee_id: user?.id || undefined },
                }));
              }}
              label={dict.project_management.assignee}
              placeholder={dict.project_management.search_user}
              lang={lang}
              size="small"
            />
          </Box>

          <FormControl fullWidth margin="dense">
            <InputLabel>Priority</InputLabel>
            <Select
              value={taskDialog.task?.priority || "medium"}
              onChange={(e) =>
                setTaskDialog((prev) => ({
                  ...prev,
                  task: {
                    ...prev.task!,
                    priority: e.target.value as Task["priority"],
                  },
                }))
              }
            >
              <SelectMenuItem value="low">Low</SelectMenuItem>
              <SelectMenuItem value="medium">Medium</SelectMenuItem>
              <SelectMenuItem value="high">High</SelectMenuItem>
              <SelectMenuItem value="critical">Critical</SelectMenuItem>
            </Select>
          </FormControl>
          <FormControl fullWidth margin="dense">
            <InputLabel>Type</InputLabel>
            <Select
              value={taskDialog.task?.type || "task"}
              onChange={(e) =>
                setTaskDialog((prev) => ({
                  ...prev,
                  task: { ...prev.task!, type: e.target.value as Task["type"] },
                }))
              }
            >
              <SelectMenuItem value="task">Task</SelectMenuItem>
              <SelectMenuItem value="bug">Bug</SelectMenuItem>
              <SelectMenuItem value="story">Story</SelectMenuItem>
              <SelectMenuItem value="epic">Epic</SelectMenuItem>
            </Select>
          </FormControl>

          {/* File Upload Section */}
          <Box sx={{ mt: 2 }}>
            <FileUpload
              files={taskFiles}
              onFilesChange={setTaskFiles}
              existingFiles={existingTaskFiles}
              onDeleteExisting={async (fileId) => {
                if (taskDialog.task?.id) {
                  try {
                    await projectManagementApi.deleteTaskFile(
                      taskDialog.task.id,
                      fileId
                    );
                    setExistingTaskFiles(
                      existingTaskFiles.filter((f) => f.id !== fileId)
                    );
                    showNotification(
                      "success",
                      dict.project_management.deleted,
                      dict.project_management.file_deleted_successfully
                    );
                  } catch (error) {
                    console.error("Error deleting file:", error);
                    showNotification(
                      "error",
                      dict.project_management.error,
                      dict.project_management.failed_to_delete_file
                    );
                  }
                }
              }}
              lang={lang}
              multiple={true}
              maxSize={10}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              setTaskDialog({
                open: false,
                mode: "add",
                task: null,
                columnId: null,
              })
            }
          >
            Cancel
          </Button>
          <Button onClick={handleTaskDialogSave} variant="contained">
            {taskDialog.mode === "add" ? "Add Task" : "Save Changes"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Status Menu */}
      <Menu
        anchorEl={statusMenuAnchor}
        open={Boolean(statusMenuAnchor)}
        onClose={() => setStatusMenuAnchor(null)}
      >
        <MenuItem
          onClick={() => {
            const status = columns.find((col) => col.id === selectedStatusId);
            setStatusDialog({ open: true, mode: "edit", status });
            setStatusMenuAnchor(null);
          }}
        >
          <Edit fontSize="small" sx={{ mr: 1 }} />
          {dict.project_management.edit_status}
        </MenuItem>
        <MenuItem
          onClick={() => {
            handleDeleteStatus(selectedStatusId);
            setStatusMenuAnchor(null);
          }}
        >
          <Delete fontSize="small" sx={{ mr: 1 }} />
          {dict.project_management.delete_status}
        </MenuItem>
      </Menu>

      {/* Status Dialog */}
      <Dialog
        open={statusDialog.open}
        onClose={() =>
          setStatusDialog({ open: false, mode: "add", status: null })
        }
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 0, // Remove border radius to make it square/rectangular
          },
        }}
      >
        <DialogTitle>
          {statusDialog.mode === "add"
            ? dict.project_management.add_new_status
            : dict.project_management.edit_status}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label={dict.project_management.status_name_arabic}
            value={statusDialog.status?.name?.ar || ""}
            onChange={(e) =>
              setStatusDialog((prev) => ({
                ...prev,
                status: {
                  ...prev.status!,
                  name: {
                    ...prev.status?.name!,
                    ar: e.target.value,
                  },
                },
              }))
            }
            margin="dense"
          />
          <TextField
            fullWidth
            label={dict.project_management.status_name_english}
            value={statusDialog.status?.name?.en || ""}
            onChange={(e) =>
              setStatusDialog((prev) => ({
                ...prev,
                status: {
                  ...prev.status!,
                  name: {
                    ...prev.status?.name!,
                    en: e.target.value,
                  },
                },
              }))
            }
            margin="dense"
          />
          <TextField
            fullWidth
            type="color"
            label={dict.project_management.status_color}
            value={statusDialog.status?.color || "#1976d2"}
            onChange={(e) =>
              setStatusDialog((prev) => ({
                ...prev,
                status: { ...prev.status!, color: e.target.value },
              }))
            }
            margin="dense"
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              setStatusDialog({ open: false, mode: "add", status: null })
            }
          >
            {dict.project_management.cancel}
          </Button>
          <Button onClick={handleStatusDialogSave} variant="contained">
            {statusDialog.mode === "add"
              ? dict.project_management.add
              : dict.project_management.save}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={() =>
          setDeleteDialog({
            open: false,
            statusId: null,
            statusName: "",
            taskCount: 0,
          })
        }
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 0, // Remove border radius to make it square/rectangular
          },
        }}
      >
        <DialogTitle sx={{ color: "#d32f2f" }}>
          {dict.project_management.confirm_delete}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" gutterBottom>
            {dict.project_management.confirm_delete_status} "
            {deleteDialog.statusName}"?
          </Typography>
          {deleteDialog.taskCount > 0 && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              {dict.project_management.warning_status_contains_tasks}{" "}
              {deleteDialog.taskCount}{" "}
              {dict.project_management.tasks_will_be_deleted}
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              setDeleteDialog({
                open: false,
                statusId: null,
                statusName: "",
                taskCount: 0,
              })
            }
          >
            {dict.project_management.cancel}
          </Button>
          <Button
            onClick={confirmDeleteStatus}
            variant="contained"
            color="error"
            startIcon={<Delete />}
          >
            {dict.project_management.delete}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Close Sprint Dialog */}
      <Dialog
        open={closeSprintDialog.open}
        onClose={() => setCloseSprintDialog({ open: false, endDate: "" })}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {lang === "ar"
            ? "إغلاق السباق وبدء جديد"
            : "Close Sprint & Start New"}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" gutterBottom sx={{ mb: 2 }}>
            {lang === "ar"
              ? "سيتم إغلاق السباق الحالي وبدء سباق جديد. يمكنك تحديد تاريخ انتهاء للسباق الجديد (اختياري)."
              : "The current sprint will be closed and a new sprint will be started. You can specify an end date for the new sprint (optional)."}
          </Typography>
          <TextField
            label={
              lang === "ar"
                ? "تاريخ انتهاء السباق الجديد (اختياري)"
                : "New Sprint End Date (Optional)"
            }
            type="datetime-local"
            value={closeSprintDialog.endDate}
            onChange={(e) =>
              setCloseSprintDialog({
                ...closeSprintDialog,
                endDate: e.target.value,
              })
            }
            fullWidth
            margin="dense"
            InputLabelProps={{ shrink: true }}
          />
          <Alert severity="warning" sx={{ mt: 2 }}>
            {lang === "ar"
              ? "تحذير: لن تتمكن من تعديل المهام في السباق المغلق."
              : "Warning: You will not be able to edit tasks in the closed sprint."}
          </Alert>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setCloseSprintDialog({ open: false, endDate: "" })}
          >
            {lang === "ar" ? "إلغاء" : "Cancel"}
          </Button>
          <Button
            onClick={handleCloseSprintAndStartNew}
            variant="contained"
            color="warning"
          >
            {lang === "ar" ? "إغلاق وبدء جديد" : "Close & Start New"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notification Dialog */}
      <Dialog
        open={notificationDialog.open}
        onClose={() =>
          setNotificationDialog({
            open: false,
            type: "success",
            title: "",
            message: "",
          })
        }
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 0, // Remove border radius to make it square/rectangular
            "& .MuiDialogTitle-root": {
              borderRadius: 0,
            },
            "& .MuiDialogContent-root": {
              borderRadius: 0,
            },
            "& .MuiDialogActions-root": {
              borderRadius: 0,
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            color:
              notificationDialog.type === "success" ? "#2e7d32" : "#d32f2f",
          }}
        >
          {notificationDialog.type === "success" ? (
            <CheckCircle sx={{ color: "#2e7d32" }} />
          ) : (
            <Error sx={{ color: "#d32f2f" }} />
          )}
          {notificationDialog.title}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1">{notificationDialog.message}</Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              setNotificationDialog({
                open: false,
                type: "success",
                title: "",
                message: "",
              })
            }
            variant="contained"
            sx={{
              bgcolor:
                notificationDialog.type === "success" ? "#2e7d32" : "#d32f2f",
              "&:hover": {
                bgcolor:
                  notificationDialog.type === "success" ? "#1b5e20" : "#b71c1c",
              },
            }}
          >
            {lang === "ar" ? "موافق" : "OK"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Reorder Statuses Dialog */}
      <Dialog
        open={reorderDialog.open}
        onClose={() => setReorderDialog({ open: false, statuses: [] })}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {lang === "ar" ? "ترتيب الحالات" : "Reorder Statuses"}
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {lang === "ar"
              ? `أدخل رقم الترتيب لكل حالة (من 1 إلى ${reorderDialog.statuses.length})`
              : `Enter the order number for each status (1 to ${reorderDialog.statuses.length})`}
          </Typography>
          {reorderDialog.statuses.map((status, index) => (
            <Box
              key={status.id}
              sx={{ mb: 2, display: "flex", alignItems: "center", gap: 2 }}
            >
              <Box
                sx={{ display: "flex", alignItems: "center", gap: 1, flex: 1 }}
              >
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: status.color,
                  }}
                />
                <Typography variant="body1">
                  {typeof status.name === "object"
                    ? (status.name as any)[lang] || (status.name as any).en
                    : status.name}
                </Typography>
              </Box>
              <TextField
                type="number"
                label={lang === "ar" ? "الترتيب" : "Order"}
                value={status.order || index + 1}
                onChange={(e) => {
                  const newStatuses = [...reorderDialog.statuses];
                  const newValue = parseInt(e.target.value) || 1;
                  // Limit to max number of columns
                  const limitedValue = Math.min(
                    Math.max(newValue, 1),
                    reorderDialog.statuses.length
                  );
                  newStatuses[index].order = limitedValue;
                  setReorderDialog({ ...reorderDialog, statuses: newStatuses });
                }}
                sx={{ width: 100 }}
                inputProps={{
                  min: 1,
                  max: reorderDialog.statuses.length,
                }}
              />
            </Box>
          ))}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setReorderDialog({ open: false, statuses: [] })}
          >
            {lang === "ar" ? "إلغاء" : "Cancel"}
          </Button>
          <Button
            onClick={async () => {
              try {
                // Check for duplicate order numbers
                const orderNumbers = reorderDialog.statuses.map((s) => s.order);
                const hasDuplicates = orderNumbers.some(
                  (order, index) => orderNumbers.indexOf(order) !== index
                );

                if (hasDuplicates) {
                  showNotification(
                    "error",
                    lang === "ar" ? "خطأ في الترتيب" : "Order Error",
                    lang === "ar"
                      ? "يوجد أرقام مكررة، يرجى مراجعة الترتيب"
                      : "Duplicate order numbers found, please review the order"
                  );
                  return;
                }

                // Sort by order
                const sortedStatuses = [...reorderDialog.statuses].sort(
                  (a, b) => a.order - b.order
                );

                // Update order values to be sequential
                const statusesWithOrder = sortedStatuses.map(
                  (status, index) => ({
                    id: status.id,
                    order: index + 1,
                  })
                );

                // Send to backend
                await projectManagementApi.reorderStatuses(statusesWithOrder);

                // Update local state
                const newColumns = sortedStatuses.map((status, index) => ({
                  ...status,
                  order: index + 1,
                }));
                setColumns(newColumns);

                setReorderDialog({ open: false, statuses: [] });
                showNotification(
                  "success",
                  dict.project_management.reordered,
                  dict.project_management.statuses_reordered_successfully
                );
              } catch (error) {
                console.error("Error reordering statuses:", error);
                showNotification(
                  "error",
                  dict.project_management.error,
                  dict.project_management.failed_to_reorder_statuses
                );
              }
            }}
            variant="contained"
            color="error"
          >
            {dict.project_management.delete}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SprintKanbanBoard;
