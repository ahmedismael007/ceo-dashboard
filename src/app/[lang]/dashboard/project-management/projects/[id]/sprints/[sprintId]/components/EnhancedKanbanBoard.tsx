'use client';

import React, { useState, useEffect } from 'react';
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
} from '@mui/material';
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
} from '@mui/icons-material';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { projectManagementApi, User } from '@/services/projectManagementApi';
import { isBackendAvailable } from '@/lib/utils/api';
import { useRouter } from 'next/navigation';

// Enhanced Task Interface
interface Task {
  id: number;
  project_id: number;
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
  type: 'task' | 'bug' | 'story' | 'epic';
  priority: 'low' | 'medium' | 'high' | 'critical';
  assigned_by?: number;
  start_datetime?: string;
  end_datetime?: string;
  created_at: string;
  updated_at: string;
  assignee?: User;
  assigner?: User;
  users?: User[];
  sprints?: any[];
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
  users: User[];
  lang: string;
}

// Task Details Modal Component
const TaskDetailsModal: React.FC<TaskDetailsModalProps> = ({
  open,
  task,
  onClose,
  onUpdate,
  users,
  lang,
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    if (task) {
      setEditingTask({ ...task });
      // Load comments here
      setComments([]);
    }
  }, [task]);

  const handleSaveTask = async () => {
    if (!editingTask) return;

    try {
      const updatedTask = await projectManagementApi.updateTask(editingTask.id, {
        title: editingTask.title,
        description: editingTask.description,
        assignee_id: editingTask.assignee_id,
        priority: editingTask.priority,
        type: editingTask.type,
      });
      onUpdate(updatedTask);
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleAddComment = async () => {
    if (!newComment.trim() || !task) return;

    try {
      // Add comment API call here
      const comment: Comment = {
        id: Date.now(),
        content: newComment,
        user: { id: 1, first_name: 'Current', last_name: 'User', username: 'current', email: 'user@example.com', created_at: '', updated_at: '' },
        created_at: new Date().toISOString(),
      };
      setComments([...comments, comment]);
      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case 'bug': return <BugReport color="error" />;
      case 'story': return <AutoStories color="primary" />;
      case 'epic': return <Layers color="secondary" />;
      default: return <TaskIcon color="action" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return '#d32f2f';
      case 'high': return '#f57c00';
      case 'medium': return '#fbc02d';
      case 'low': return '#388e3c';
      default: return '#757575';
    }
  };

  if (!task || !editingTask) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={1}>
            {getTaskTypeIcon(task.type)}
            <Typography variant="h6">
              {task.title?.[lang as keyof typeof task.title] || task.title?.en || 'Untitled Task'}
            </Typography>
          </Box>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}>
          <Tabs value={activeTab} onChange={(_, newValue) => setActiveTab(newValue)}>
            <Tab label="Details" />
            <Tab label={`Comments (${comments.length})`} />
            <Tab label="Activity" />
          </Tabs>
        </Box>

        {activeTab === 0 && (
          <Box display="flex" gap={3}>
            {/* Main Content */}
            <Box flex={2}>
              <TextField
                fullWidth
                label="Title (Arabic)"
                value={editingTask.title?.ar || ''}
                onChange={(e) => setEditingTask({
                  ...editingTask,
                  title: { ...editingTask.title!, ar: e.target.value }
                })}
                margin="normal"
              />
              <TextField
                fullWidth
                label="Title (English)"
                value={editingTask.title?.en || ''}
                onChange={(e) => setEditingTask({
                  ...editingTask,
                  title: { ...editingTask.title!, en: e.target.value }
                })}
                margin="normal"
              />
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Description (Arabic)"
                value={editingTask.description?.ar || ''}
                onChange={(e) => setEditingTask({
                  ...editingTask,
                  description: { ...editingTask.description!, ar: e.target.value }
                })}
                margin="normal"
              />
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Description (English)"
                value={editingTask.description?.en || ''}
                onChange={(e) => setEditingTask({
                  ...editingTask,
                  description: { ...editingTask.description!, en: e.target.value }
                })}
                margin="normal"
              />
            </Box>

            {/* Sidebar */}
            <Box flex={1}>
              <Paper sx={{ p: 2 }}>
                <Typography variant="subtitle2" gutterBottom>Task Details</Typography>
                
                <FormControl fullWidth margin="normal" size="small">
                  <InputLabel>Assignee</InputLabel>
                  <Select
                    value={editingTask.assignee_id || ''}
                    onChange={(e) => setEditingTask({
                      ...editingTask,
                      assignee_id: e.target.value as number
                    })}
                  >
                    <SelectMenuItem value="">Unassigned</SelectMenuItem>
                    {users.map((user) => (
                      <SelectMenuItem key={user.id} value={user.id}>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Avatar sx={{ width: 24, height: 24 }}>
                            {user.first_name[0]}
                          </Avatar>
                          {user.first_name} {user.last_name}
                        </Box>
                      </SelectMenuItem>
                    ))}
                  </Select>
                </FormControl>

                <FormControl fullWidth margin="normal" size="small">
                  <InputLabel>Priority</InputLabel>
                  <Select
                    value={editingTask.priority}
                    onChange={(e) => setEditingTask({
                      ...editingTask,
                      priority: e.target.value as Task['priority']
                    })}
                  >
                    <SelectMenuItem value="low">
                      <Chip label="Low" size="small" sx={{ bgcolor: '#388e3c', color: 'white' }} />
                    </SelectMenuItem>
                    <SelectMenuItem value="medium">
                      <Chip label="Medium" size="small" sx={{ bgcolor: '#fbc02d', color: 'white' }} />
                    </SelectMenuItem>
                    <SelectMenuItem value="high">
                      <Chip label="High" size="small" sx={{ bgcolor: '#f57c00', color: 'white' }} />
                    </SelectMenuItem>
                    <SelectMenuItem value="critical">
                      <Chip label="Critical" size="small" sx={{ bgcolor: '#d32f2f', color: 'white' }} />
                    </SelectMenuItem>
                  </Select>
                </FormControl>

                <FormControl fullWidth margin="normal" size="small">
                  <InputLabel>Type</InputLabel>
                  <Select
                    value={editingTask.type}
                    onChange={(e) => setEditingTask({
                      ...editingTask,
                      type: e.target.value as Task['type']
                    })}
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

                <Divider sx={{ my: 2 }} />

                <Typography variant="caption" color="text.secondary">
                  Created: {new Date(task.created_at).toLocaleDateString()}
                </Typography>
                <br />
                <Typography variant="caption" color="text.secondary">
                  Updated: {new Date(task.updated_at).toLocaleDateString()}
                </Typography>
              </Paper>
            </Box>
          </Box>
        )}

        {activeTab === 1 && (
          <Box>
            <Box display="flex" gap={1} mb={2}>
              <TextField
                fullWidth
                placeholder="Add a comment..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                multiline
                rows={2}
              />
              <Button
                variant="contained"
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                sx={{ minWidth: 'auto', px: 2 }}
              >
                <Send />
              </Button>
            </Box>

            <List>
              {comments.map((comment) => (
                <ListItem key={comment.id} alignItems="flex-start">
                  <ListItemAvatar>
                    <Avatar>{comment.user.first_name[0]}</Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography variant="subtitle2">
                          {comment.user.first_name} {comment.user.last_name}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {new Date(comment.created_at).toLocaleString()}
                        </Typography>
                      </Box>
                    }
                    secondary={comment.content}
                  />
                </ListItem>
              ))}
              {comments.length === 0 && (
                <Typography color="text.secondary" textAlign="center" py={4}>
                  No comments yet. Be the first to comment!
                </Typography>
              )}
            </List>
          </Box>
        )}

        {activeTab === 2 && (
          <Box>
            <Typography color="text.secondary" textAlign="center" py={4}>
              Activity log will be displayed here
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSaveTask} variant="contained">
          Save Changes
        </Button>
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
}

const TaskCard: React.FC<TaskCardProps> = ({ task, onClick, users, lang }) => {
  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case 'bug': return <BugReport fontSize="small" color="error" />;
      case 'story': return <AutoStories fontSize="small" color="primary" />;
      case 'epic': return <Layers fontSize="small" color="secondary" />;
      default: return <TaskIcon fontSize="small" color="action" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return '#d32f2f';
      case 'high': return '#f57c00';
      case 'medium': return '#fbc02d';
      case 'low': return '#388e3c';
      default: return '#757575';
    }
  };

  const assignedUser = users.find(u => u.id === task.assignee_id);

  return (
    <Card 
      sx={{ 
        mb: 1, 
        cursor: 'pointer',
        '&:hover': { boxShadow: 3 },
        borderLeft: `4px solid ${getPriorityColor(task.priority)}`
      }}
      onClick={onClick}
    >
      <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
        <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={1}>
          <Box display="flex" alignItems="center" gap={1}>
            {getTaskTypeIcon(task.type)}
            <Typography variant="caption" color="text.secondary">
              #{task.id}
            </Typography>
          </Box>
          <Chip 
            label={task.priority} 
            size="small" 
            sx={{ 
              bgcolor: getPriorityColor(task.priority), 
              color: 'white',
              fontSize: '0.7rem',
              height: 20
            }} 
          />
        </Box>

        <Typography variant="body2" fontWeight="medium" mb={1}>
          {task.title?.[lang as keyof typeof task.title] || task.title?.en || 'Untitled Task'}
        </Typography>

        {task.description && (
          <Typography variant="caption" color="text.secondary" mb={2} display="block">
            {(task.description[lang as keyof typeof task.description] || task.description.en || '').substring(0, 100)}
            {(task.description[lang as keyof typeof task.description] || task.description.en || '').length > 100 && '...'}
          </Typography>
        )}

        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={1}>
            {assignedUser && (
              <Tooltip title={`${assignedUser.first_name} ${assignedUser.last_name}`}>
                <Avatar sx={{ width: 24, height: 24, fontSize: '0.8rem' }}>
                  {assignedUser.first_name[0]}
                </Avatar>
              </Tooltip>
            )}
            {!assignedUser && (
              <Avatar sx={{ width: 24, height: 24, bgcolor: 'grey.300' }}>
                <Person fontSize="small" />
              </Avatar>
            )}
          </Box>

          <Box display="flex" alignItems="center" gap={0.5}>
            <Comment fontSize="small" color="disabled" />
            <Typography variant="caption" color="text.secondary">0</Typography>
            <AttachFile fontSize="small" color="disabled" />
            <Typography variant="caption" color="text.secondary">0</Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

// Main Enhanced Kanban Board Component
interface EnhancedKanbanBoardProps {
  dict: any;
  lang: string;
}

const EnhancedKanbanBoard: React.FC<EnhancedKanbanBoardProps> = ({ dict, lang }) => {
  const router = useRouter();
  const [sprint, setSprint] = useState<any>(null);
  const [columns, setColumns] = useState<KanbanColumn[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Task Details Modal State
  const [taskDetailsModal, setTaskDetailsModal] = useState({
    open: false,
    task: null as Task | null,
  });

  // Task Dialog State
  const [taskDialog, setTaskDialog] = useState({
    open: false,
    mode: 'add' as 'add' | 'edit',
    task: null as Partial<Task> | null,
    columnId: null as number | null,
  });

  // Status Dialog State
  const [statusDialog, setStatusDialog] = useState({
    open: false,
    mode: 'add' as 'add' | 'edit',
    status: null as any,
  });

  // Menu States
  const [statusMenuAnchor, setStatusMenuAnchor] = useState<null | HTMLElement>(null);
  const [selectedStatusId, setSelectedStatusId] = useState<number | null>(null);

  // User Filter State
  const [userFilter, setUserFilter] = useState<number | null>(null);

  useEffect(() => {
    fetchSprintData();
    fetchUsers();
  }, []);

  const fetchSprintData = async () => {
    try {
      setLoading(true);
      setError(null);

      const pathSegments = window.location.pathname.split('/');
      const projectId = pathSegments[pathSegments.indexOf('projects') + 1];
      const sprintId = pathSegments[pathSegments.indexOf('sprints') + 1];

      if (!projectId || !sprintId) {
        throw new Error('Project ID or Sprint ID not found in URL');
      }

      // Fetch sprint with tasks
      const sprintData = await projectManagementApi.getSprintWithTasks(parseInt(sprintId));
      setSprint(sprintData);

      // Fetch project statuses
      const statusesData = await projectManagementApi.getProjectStatuses(parseInt(projectId));

      // Organize tasks by status
      const columnsData: KanbanColumn[] = statusesData.map((status: any) => ({
        id: status.id,
        name: status.name,
        color: status.color,
        tasks: sprintData.tasks?.filter((task: any) => task.status_id === status.id) || [],
      }));

      setColumns(columnsData);
    } catch (error) {
      console.error('Error fetching sprint data:', error);
      setError('Failed to load sprint data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const fetchUsers = async () => {
    try {
      const usersData = await projectManagementApi.getAllUsers();
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const onDragEnd = async (result: any) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;
    const taskId = parseInt(draggableId);
    const newStatusId = parseInt(destination.droppableId);

    if (source.droppableId === destination.droppableId) return;

    try {
      // Update task status in backend
      await projectManagementApi.updateTask(taskId, { status_id: newStatusId });

      // Update local state
      const newColumns = [...columns];
      const sourceColumn = newColumns.find(col => col.id === parseInt(source.droppableId));
      const destColumn = newColumns.find(col => col.id === newStatusId);

      if (sourceColumn && destColumn) {
        const taskIndex = sourceColumn.tasks.findIndex(task => task.id === taskId);
        if (taskIndex !== -1) {
          const [movedTask] = sourceColumn.tasks.splice(taskIndex, 1);
          movedTask.status_id = newStatusId;
          destColumn.tasks.splice(destination.index, 0, movedTask);
          setColumns(newColumns);
        }
      }
    } catch (error) {
      console.error('Error updating task status:', error);
      // Revert the change or show error message
    }
  };

  const handleTaskClick = (task: Task) => {
    setTaskDetailsModal({
      open: true,
      task,
    });
  };

  const handleTaskUpdate = (updatedTask: Task) => {
    const newColumns = columns.map(column => ({
      ...column,
      tasks: column.tasks.map(task => 
        task.id === updatedTask.id ? updatedTask : task
      ),
    }));
    setColumns(newColumns);
    setTaskDetailsModal({ open: false, task: null });
  };

  const handleAddTask = (columnId: number) => {
    setTaskDialog({
      open: true,
      mode: 'add',
      task: {
        title: { ar: '', en: '' },
        description: { ar: '', en: '' },
        status_id: columnId,
        priority: 'medium',
        type: 'task',
        project_id: parseInt(window.location.pathname.split('/')[4]),
      },
      columnId,
    });
  };

  const handleTaskDialogSave = async () => {
    if (!taskDialog.task || !taskDialog.columnId) return;

    try {
      if (taskDialog.mode === 'add') {
        const newTask = await projectManagementApi.createTask(taskDialog.task);
        const newColumns = [...columns];
        const targetColumn = newColumns.find(col => col.id === taskDialog.columnId);
        if (targetColumn) {
          targetColumn.tasks.push(newTask);
          setColumns(newColumns);
        }
      }
      setTaskDialog({ open: false, mode: 'add', task: null, columnId: null });
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const filteredColumns = userFilter 
    ? columns.map(column => ({
        ...column,
        tasks: column.tasks.filter(task => task.assignee_id === userFilter),
      }))
    : columns;

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" height="400px">
        <CircularProgress />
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
              {sprint && typeof sprint.name === 'object' 
                ? sprint.name[lang as keyof typeof sprint.name] || sprint.name.en
                : sprint?.name || 'Sprint'}
            </Typography>
           
          </div>
        </div>

        <Box display="flex" alignItems="center" gap={2}>
          {/* User Filter */}
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Filter by User</InputLabel>
            <Select
              value={userFilter || ''}
              onChange={(e) => setUserFilter(e.target.value as number || null)}
            >
              <SelectMenuItem value="">All Users</SelectMenuItem>
              {users.map((user) => (
                <SelectMenuItem key={user.id} value={user.id}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Avatar sx={{ width: 20, height: 20 }}>
                      {user.first_name[0]}
                    </Avatar>
                    {user.first_name} {user.last_name}
                  </Box>
                </SelectMenuItem>
              ))}
            </Select>
          </FormControl>

          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setStatusDialog({ open: true, mode: 'add', status: null })}
            sx={{ bgcolor: '#1976d2' }}
          >
            Add Column
          </Button>
        </Box>
      </div>

      {/* Kanban Board Container */}
      <div className="flex-1 flex flex-col overflow-hidden px-6 pb-20">
        <DragDropContext onDragEnd={onDragEnd}>
          <Box 
            className="overflow-hidden relative"
            tabIndex={0}
            sx={{
              overflowX: 'scroll',
              overflowY: 'hidden',
              outline: 'none',
              height: 'calc(100vh - 120px)',
              '&:focus': {
                outline: '2px solid #3B82F6',
                outlineOffset: '-2px',
              },
              '&::-webkit-scrollbar': {
                height: '16px',
                position: 'fixed',
                bottom: '80px',
                left: '84px',
                right: '24px',
                zIndex: 1000,
                backgroundColor: '#F8FAFC',
                borderRadius: '8px',
                border: '1px solid #E2E8F0',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#F1F5F9',
                borderRadius: '8px',
                border: 'none',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#64748B',
                borderRadius: '8px',
                border: '2px solid #F1F5F9',
                minWidth: '50px',
                '&:hover': {
                  backgroundColor: '#475569',
                },
                '&:active': {
                  backgroundColor: '#334155',
                },
              },
              '&::-webkit-scrollbar-corner': {
                backgroundColor: '#F8FAFC',
              },
              scrollbarWidth: 'auto',
              scrollbarColor: '#64748B #F1F5F9',
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.currentTarget.scrollLeft -= 100;
              } else if (e.key === 'ArrowRight') {
                e.currentTarget.scrollLeft += 100;
              }
            }}
          >
            <div 
              className="flex gap-6 p-6" 
              style={{ 
                minWidth: `${Math.max(filteredColumns.length * 320, 1400)}px`,
                width: 'max-content',
                height: 'calc(100vh - 40px)',
                paddingBottom: '120px'
              }}
            >
              {filteredColumns.map((column) => (
                <div key={column.id} className="bg-gray-50 rounded-lg p-4 min-w-[300px] flex flex-col" style={{ height: 'calc(100vh - 160px)' }}>
                  {/* Column Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: column.color }}
                      />
                      <Typography variant="h6" fontWeight="bold">
                        {column.name}
                      </Typography>
                      <Badge badgeContent={column.tasks.length} color="primary" />
                    </div>
                    <div className="flex items-center gap-1">
                      <IconButton
                        size="small"
                        onClick={() => handleAddTask(column.id)}
                      >
                        <Add fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          setStatusMenuAnchor(e.currentTarget);
                          setSelectedStatusId(column.id);
                        }}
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
                        style={{ minHeight: '400px' }}
                      >
                        {column.tasks.map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                            {(provided) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                              >
                                <TaskCard
                                  task={task}
                                  onClick={() => handleTaskClick(task)}
                                  users={users}
                                  lang={lang}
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
              ))}
            </div>
          </Box>
        </DragDropContext>
      </div>

      {/* Task Details Modal */}
      <TaskDetailsModal
        open={taskDetailsModal.open}
        task={taskDetailsModal.task}
        onClose={() => setTaskDetailsModal({ open: false, task: null })}
        onUpdate={handleTaskUpdate}
        users={users}
        lang={lang}
      />

      {/* Task Dialog */}
      <Dialog open={taskDialog.open} onClose={() => setTaskDialog({ open: false, mode: 'add', task: null, columnId: null })} maxWidth="sm" fullWidth>
        <DialogTitle>
          {taskDialog.mode === 'add' ? 'Add New Task' : 'Edit Task'}
        </DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            label="Title (Arabic)"
            value={taskDialog.task?.title?.ar || ''}
            onChange={(e) => setTaskDialog(prev => ({
              ...prev,
              task: { 
                ...prev.task!, 
                title: { 
                  ...prev.task!.title!, 
                  ar: e.target.value 
                } 
              }
            }))}
            margin="dense"
          />
          <TextField
            fullWidth
            label="Title (English)"
            value={taskDialog.task?.title?.en || ''}
            onChange={(e) => setTaskDialog(prev => ({
              ...prev,
              task: { 
                ...prev.task!, 
                title: { 
                  ...prev.task!.title!, 
                  en: e.target.value 
                } 
              }
            }))}
            margin="dense"
          />
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description (Arabic)"
            value={taskDialog.task?.description?.ar || ''}
            onChange={(e) => setTaskDialog(prev => ({
              ...prev,
              task: { 
                ...prev.task!, 
                description: { 
                  ...prev.task!.description!, 
                  ar: e.target.value 
                } 
              }
            }))}
            margin="dense"
          />
          <TextField
            fullWidth
            multiline
            rows={3}
            label="Description (English)"
            value={taskDialog.task?.description?.en || ''}
            onChange={(e) => setTaskDialog(prev => ({
              ...prev,
              task: { 
                ...prev.task!, 
                description: { 
                  ...prev.task!.description!, 
                  en: e.target.value 
                } 
              }
            }))}
            margin="dense"
          />
          <FormControl fullWidth margin="dense">
            <InputLabel>Assign to User</InputLabel>
            <Select
              value={taskDialog.task?.assignee_id || ''}
              onChange={(e) => setTaskDialog(prev => ({
                ...prev,
                task: { ...prev.task!, assignee_id: e.target.value as number }
              }))}
            >
              <SelectMenuItem value="">Unassigned</SelectMenuItem>
              {users.map((user) => (
                <SelectMenuItem key={user.id} value={user.id}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Avatar sx={{ width: 24, height: 24 }}>
                      {user.first_name[0]}
                    </Avatar>
                    {user.first_name} {user.last_name} ({user.username})
                  </Box>
                </SelectMenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl fullWidth margin="dense">
            <InputLabel>Priority</InputLabel>
            <Select
              value={taskDialog.task?.priority || 'medium'}
              onChange={(e) => setTaskDialog(prev => ({
                ...prev,
                task: { ...prev.task!, priority: e.target.value as Task['priority'] }
              }))}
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
              value={taskDialog.task?.type || 'task'}
              onChange={(e) => setTaskDialog(prev => ({
                ...prev,
                task: { ...prev.task!, type: e.target.value as Task['type'] }
              }))}
            >
              <SelectMenuItem value="task">Task</SelectMenuItem>
              <SelectMenuItem value="bug">Bug</SelectMenuItem>
              <SelectMenuItem value="story">Story</SelectMenuItem>
              <SelectMenuItem value="epic">Epic</SelectMenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTaskDialog({ open: false, mode: 'add', task: null, columnId: null })}>
            Cancel
          </Button>
          <Button onClick={handleTaskDialogSave} variant="contained">
            {taskDialog.mode === 'add' ? 'Add Task' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Status Menu */}
      <Menu
        anchorEl={statusMenuAnchor}
        open={Boolean(statusMenuAnchor)}
        onClose={() => setStatusMenuAnchor(null)}
      >
        <MenuItem onClick={() => {
          const status = columns.find(col => col.id === selectedStatusId);
          setStatusDialog({ open: true, mode: 'edit', status });
          setStatusMenuAnchor(null);
        }}>
          <Edit fontSize="small" sx={{ mr: 1 }} />
          Edit Column
        </MenuItem>
        <MenuItem onClick={() => {
          // Delete status logic here
          setStatusMenuAnchor(null);
        }}>
          <Delete fontSize="small" sx={{ mr: 1 }} />
          Delete Column
        </MenuItem>
      </Menu>
    </Box>
  );
};

export default EnhancedKanbanBoard;
