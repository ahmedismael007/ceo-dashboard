"use client";

import React, { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  Skeleton,
  IconButton,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from "@mui/material";
import {
  MoreVert,
  Edit,
  Folder,
  Add,
  AttachFile,
  AccessTime,
} from "@mui/icons-material";
import { Project, User } from "@/types/projectManagement";
import { projectManagementApi } from "@/services/projectManagementApi";
import Link from "next/link";
import { UserAutocomplete } from "@/components/common/UserAutocomplete";

interface CardsProps {
  dict: any;
  projects: Project[];
  loading: boolean;
  lang?: string;
  onEditProject?: (project: Project) => void;
  onAddProject?: () => void;
  onRefreshProjects?: () => void;
}

const Cards = ({
  dict,
  projects,
  loading,
  lang = "en",
  onEditProject,
  onAddProject,
  onRefreshProjects,
}: CardsProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [addUserAnchor, setAddUserAnchor] = useState<null | HTMLElement>(null);
  const [selectedProjectForUsers, setSelectedProjectForUsers] =
    useState<Project | null>(null);
  const [showUsersDropdown, setShowUsersDropdown] =
    useState<null | HTMLElement>(null);
  const [selectedProjectForShowUsers, setSelectedProjectForShowUsers] =
    useState<Project | null>(null);
  const [currentTime, setCurrentTime] = useState<number>(Date.now());
  const [confirmDialog, setConfirmDialog] = useState<{
    open: boolean;
    user: User | null;
    project: Project | null;
    onConfirm: () => void;
  }>({
    open: false,
    user: null,
    project: null,
    onConfirm: () => {},
  });

  // Removed fetchUsers useEffect - now using UserAutocomplete with pagination

  // Check if project is closed
  const isProjectClosed = (status: string) => {
    return (
      status === "approved" || status === "canceled" || status === "cancelled"
    );
  };

  // Live countdown timer - updates every second (only for non-closed projects)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleMenuClick = (
    event: React.MouseEvent<HTMLElement>,
    project: Project
  ) => {
    event.preventDefault();
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setSelectedProject(project);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedProject(null);
  };

  const handleEdit = () => {
    if (selectedProject && onEditProject) {
      onEditProject(selectedProject);
    }
    handleMenuClose();
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "active":
      case "in_progress":
        return "bg-blue-500";
      case "completed":
        return "bg-green-500";
      case "pending":
        return "bg-yellow-500";
      case "paused":
        return "bg-gray-500";
      default:
        return "bg-gray-400";
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  // Calculate project duration from start to end (for closed projects)
  const getProjectDuration = (startDate: string, endDate: string) => {
    if (!startDate || !endDate) return null;

    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const diff = end - start;

    if (diff < 0) return null;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    // Format same as ProjectDetails: "0 يوم، 0 ساعة، 59 دقيقة"
    if (lang === "ar") {
      return `${days} يوم، ${hours} ساعة، ${minutes} دقيقة`;
    } else {
      return `${days} days, ${hours} hours, ${minutes} minutes`;
    }
  };

  // Calculate live countdown timer with format: 4days 01:59:48
  const getTimeRemaining = (endDate: string) => {
    if (!endDate) return null;

    const end = new Date(endDate).getTime();
    const diff = end - currentTime;

    // Calculate time units
    const absDiff = Math.abs(diff);
    const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((absDiff % (1000 * 60)) / 1000);

    // Format time as 01:59:48
    const timeString = `${String(hours).padStart(2, "0")}:${String(
      minutes
    ).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    // Determine color based on time remaining
    let color = "";
    let bgColor = "";
    let text = "";

    if (diff < 0) {
      // Expired - Red
      color = "text-red-700";
      bgColor = "bg-red-100";
      text =
        lang === "ar"
          ? `متأخر ${days > 0 ? `${days} يوم` : ""} ${timeString}`
          : `Overdue ${days > 0 ? `${days}days` : ""} ${timeString}`;
    } else if (diff < 24 * 60 * 60 * 1000) {
      // Less than 24 hours - Red
      color = "text-red-700";
      bgColor = "bg-red-100";
      text = timeString;
    } else if (diff < 2 * 24 * 60 * 60 * 1000) {
      // Less than 2 days (24-48 hours) - Orange
      color = "text-orange-700";
      bgColor = "bg-orange-100";
      text =
        lang === "ar"
          ? `${days} يوم ${timeString}`
          : `${days}day ${timeString}`;
    } else {
      // More than 2 days - Green
      color = "text-green-700";
      bgColor = "bg-green-100";
      text =
        lang === "ar"
          ? `${days} يوم ${timeString}`
          : `${days}days ${timeString}`;
    }

    return { text, color, bgColor };
  };

  const getProjectUsers = (project: Project) => {
    // Get users assigned to this project (assuming project has users array)
    const projectUsers = project.users || [];
    // If no users assigned, return empty array
    if (projectUsers.length === 0) return [];
    // Return up to 3 random users
    const shuffled = [...projectUsers].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 3);
  };

  const handleAddUserClick = (
    event: React.MouseEvent<HTMLElement | SVGSVGElement>,
    project: Project
  ) => {
    event.preventDefault();
    event.stopPropagation();
    setSelectedProjectForUsers(project);
    setAddUserAnchor(event.currentTarget as HTMLElement);
  };

  const handleAddUserToProject = async (userId: number) => {
    if (!selectedProjectForUsers) return;

    try {
      // Add user to project via API
      await projectManagementApi.addUserToProject(
        selectedProjectForUsers.id,
        userId
      );

      // Show success message
      console.log("User added to project successfully");

      // Close menu
      setAddUserAnchor(null);
      setSelectedProjectForUsers(null);

      // Refresh projects data
      if (onRefreshProjects) {
        onRefreshProjects();
      } else {
        // Fallback to page reload if no callback provided
        window.location.reload();
      }
    } catch (error) {
      console.error("Error adding user to project:", error);
      alert("Failed to add user to project. Please try again.");
    }
  };

  const handleShowUsersClick = (
    event: React.MouseEvent<HTMLElement>,
    project: Project
  ) => {
    event.preventDefault();
    event.stopPropagation();
    setShowUsersDropdown(event.currentTarget);
    setSelectedProjectForShowUsers(project);
  };

  const handleRemoveUserFromProject = async (userId: number) => {
    if (!selectedProjectForShowUsers) return;

    try {
      // Remove user from project via API
      await projectManagementApi.removeUserFromProject(
        selectedProjectForShowUsers.id,
        userId
      );

      // Show success message
      console.log("User removed from project successfully");

      // Close dropdown
      setShowUsersDropdown(null);
      setSelectedProjectForShowUsers(null);

      // Refresh projects data
      if (onRefreshProjects) {
        onRefreshProjects();
      } else {
        // Fallback to page reload if no callback provided
        window.location.reload();
      }
    } catch (error) {
      console.error("Error removing user from project:", error);
      alert("Failed to remove user from project. Please try again.");
    }
  };

  const showConfirmDialog = (
    user: User,
    project: Project,
    onConfirm: () => void
  ) => {
    setConfirmDialog({
      open: true,
      user,
      project,
      onConfirm,
    });
  };

  const handleConfirmDialogClose = () => {
    setConfirmDialog({
      open: false,
      user: null,
      project: null,
      onConfirm: () => {},
    });
  };

  const handleConfirmRemove = async () => {
    if (!confirmDialog.user || !confirmDialog.project) return;

    try {
      // Remove user from project via API
      await projectManagementApi.removeUserFromProject(
        confirmDialog.project.id,
        confirmDialog.user.id
      );

      // Show success message
      console.log("User removed from project successfully");

      // Close all dropdowns and dialogs
      setShowUsersDropdown(null);
      setSelectedProjectForShowUsers(null);
      handleConfirmDialogClose();

      // Refresh projects data
      if (onRefreshProjects) {
        onRefreshProjects();
      } else {
        // Fallback to page reload if no callback provided
        window.location.reload();
      }
    } catch (error) {
      console.error("Error removing user from project:", error);
      alert("Failed to remove user from project. Please try again.");
      handleConfirmDialogClose();
    }
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(loading ? Array.from({ length: 6 }) : projects).map(
          (project: any, index: number) =>
            loading ? (
              <Card
                key={index}
                sx={{
                  borderRadius: 3,
                  boxShadow: 3,
                  height: "90%",
                }}
                className="cursor-pointer relative"
              >
                <CardContent className="flex justify-between mt-1">
                  <Skeleton
                    variant="text"
                    width="60%"
                    height={28}
                    animation="wave"
                  />
                  <Skeleton
                    variant="circular"
                    width={24}
                    height={24}
                    animation="wave"
                  />
                </CardContent>
                <CardContent className="pt-0">
                  <Skeleton
                    variant="text"
                    width="100%"
                    height={20}
                    animation="wave"
                  />
                  <Skeleton
                    variant="text"
                    width="80%"
                    height={20}
                    animation="wave"
                  />
                </CardContent>
                <CardContent className="pt-0">
                  <Skeleton
                    variant="rectangular"
                    width={80}
                    height={24}
                    animation="wave"
                  />
                </CardContent>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-2">
                      {Array.from({ length: 3 }).map((_, i) => (
                        <Skeleton
                          key={i}
                          variant="circular"
                          width={35}
                          height={35}
                          animation="wave"
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Link
                href={`/${lang}/dashboard/project-management/projects/${project.id}`}
                key={project.id}
              >
                <Card
                  sx={{
                    borderRadius: 3,
                    boxShadow: 3,
                    transition: "all 0.2s ease",
                    "&:hover": { boxShadow: 6 },
                    height: "90%",
                  }}
                  className="cursor-pointer relative"
                >
                  {/* Header - Timer/Status and Menu in same row */}
                  <CardContent
                    className="flex justify-between items-center"
                    sx={{ pb: 0 }}
                  >
                    {/* Show Timer for active projects, Duration for closed projects */}
                    {isProjectClosed(project.status) &&
                    project.start_datetime &&
                    project.end_datetime ? (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          px: 2,
                          py: 0.75,
                          borderRadius: 2,
                          fontSize: "0.875rem",
                          fontWeight: 700,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                          bgcolor:
                            project.status === "approved"
                              ? "#4caf50"
                              : "#f44336",
                          color: "white",
                          fontFamily: "monospace",
                        }}
                      >
                        <AccessTime sx={{ fontSize: 16 }} />
                        <span>
                          {dict.project_management.total}
                          {getProjectDuration(
                            project.start_datetime,
                            project.end_datetime
                          )}
                        </span>
                      </Box>
                    ) : project.end_datetime &&
                      getTimeRemaining(project.end_datetime) ? (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 0.5,
                          px: 2,
                          py: 0.75,
                          borderRadius: 2,
                          fontSize: "0.875rem",
                          fontWeight: 700,
                          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                          fontFamily: "monospace",
                        }}
                        className={`${
                          getTimeRemaining(project.end_datetime)?.bgColor
                        } ${getTimeRemaining(project.end_datetime)?.color}`}
                      >
                        <AccessTime sx={{ fontSize: 16 }} />
                        <span>
                          {getTimeRemaining(project.end_datetime)?.text}
                        </span>
                      </Box>
                    ) : (
                      <div></div>
                    )}

                    {/* Menu Button */}
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, project)}
                      sx={{
                        bgcolor: "rgba(0,0,0,0.1)",
                        "&:hover": { bgcolor: "rgba(0,0,0,0.2)" },
                        width: 28,
                        height: 28,
                      }}
                    >
                      <MoreVert fontSize="small" />
                    </IconButton>
                  </CardContent>

                  {/* Title Below Timer and Menu */}
                  <CardContent sx={{ pt: 1, pb: 1 }}>
                    <h1 className="text-lg font-semibold text-gray-900">
                      {lang === "ar" ? project.name.ar : project.name.en}
                    </h1>
                  </CardContent>

                  {/* Status */}
                  <CardContent sx={{ pt: 0 }}>
                    <div
                      className={`rounded-xl px-2 py-1 text-sm font-medium text-white w-fit ${getStatusColor(
                        project.status
                      )}`}
                    >
                      {project.status}
                    </div>
                  </CardContent>

                  {/* Department */}
                  {project.department && (
                    <CardContent sx={{ pt: 0, pb: 1 }}>
                      <div className="flex items-center gap-2">
                        <Folder fontSize="small" className="text-gray-500" />
                        <p className="text-sm text-gray-700 font-medium">
                          {lang === "ar"
                            ? project.department.name.ar
                            : project.department.name.en}
                        </p>
                      </div>
                    </CardContent>
                  )}

                  {/* Date & Description */}
                  <CardContent sx={{ pt: project.department ? 0 : 2 }}>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-sm text-gray-600 text-start mb-1">
                          {formatDate(project.start_datetime)}
                          {project.end_datetime &&
                            ` - ${formatDate(project.end_datetime)}`}
                        </p>
                        <p className="text-sm text-gray-600 line-clamp-2">
                          {lang === "ar"
                            ? project.description?.ar
                            : project.description?.en}
                        </p>
                      </div>
                    </div>
                  </CardContent>

                  {/* Footer */}
                  <CardContent className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      <div className="flex -space-x-4">
                        {getProjectUsers(project).length > 0 ? (
                          <>
                            {getProjectUsers(project).map(
                              (user: User, userIndex: number) => (
                                <div
                                  key={userIndex}
                                  className="h-9 w-9 rounded-full border-2 border-white bg-blue-500 flex items-center justify-center text-white text-sm font-semibold cursor-pointer hover:bg-blue-600 transition-colors"
                                  title={`${user.first_name} ${user.last_name} - Click to remove`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    showConfirmDialog(user, project, () => {});
                                  }}
                                >
                                  {user.first_name?.charAt(0).toUpperCase()}
                                  {user.last_name?.charAt(0).toUpperCase()}
                                </div>
                              )
                            )}
                            {(project.users?.length || 0) > 3 && (
                              <div
                                className="h-9 w-9 flex items-center justify-center text-sm font-semibold text-gray-800 bg-gray-300 border-2 border-white rounded-full cursor-pointer hover:bg-gray-400 transition-colors"
                                title="Show all users"
                                onClick={(e) =>
                                  handleShowUsersClick(e, project)
                                }
                              >
                                +{(project.users?.length || 0) - 3}
                              </div>
                            )}
                          </>
                        ) : (
                          <div
                            className="h-9 w-9 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400 cursor-pointer hover:border-green-500 hover:text-green-500 transition-colors"
                            onClick={(e) => handleAddUserClick(e, project)}
                          >
                            <Add className="w-4 h-4" />
                          </div>
                        )}
                      </div>

                      {/* User count and Add button */}
                      <div className="flex items-center ml-6 mr-3 gap-2">
                        <span className="text-sm text-gray-600">
                          {project.users?.length || 0}{" "}
                          {dict.project_management.users}
                        </span>
                        <Add
                          sx={{
                            height: 24,
                            width: 24,
                            cursor: "pointer",
                            ml: 1,
                          }}
                          className="text-white bg-green-500 rounded-full p-1 hover:bg-green-600 transition-colors"
                          onClick={(e) => handleAddUserClick(e, project)}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 items-center">
                      <AttachFile className="text-gray-400 hover:text-gray-600 transition-colors" />
                      <div className="text-black">
                        {(project as any).files?.length || 0}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
        )}
      </div>

      {/* Project Actions Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          style: {
            borderRadius: 8,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          },
        }}
      >
        <MenuItem onClick={handleEdit}>
          <ListItemIcon>
            <Edit fontSize="small" />
          </ListItemIcon>
          <ListItemText primary={dict.project_management.edit} />
        </MenuItem>
      </Menu>

      {/* Add User Dropdown Menu with Autocomplete */}
      <Menu
        anchorEl={addUserAnchor}
        open={Boolean(addUserAnchor)}
        onClose={() => {
          setAddUserAnchor(null);
          setSelectedProjectForUsers(null);
        }}
        PaperProps={{
          style: {
            width: "400px",
            maxHeight: "500px",
            borderRadius: 8,
            boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          },
        }}
      >
        <Box sx={{ p: 2 }}>
          <UserAutocomplete
            value={null}
            onChange={(user) => {
              if (user) {
                handleAddUserToProject(user.id);
              }
            }}
            label={dict.project_management.select_user}
            placeholder={dict.project_management.search_for_user}
            excludeUserIds={
              selectedProjectForUsers?.users?.map((u) => u.id) || []
            }
            lang={lang}
            size="small"
          />
        </Box>
      </Menu>

      {/* Show All Users Dropdown Menu */}
      <Menu
        anchorEl={showUsersDropdown}
        open={Boolean(showUsersDropdown)}
        onClose={() => {
          setShowUsersDropdown(null);
          setSelectedProjectForShowUsers(null);
        }}
        PaperProps={{
          style: {
            maxHeight: 300,
            width: "250px",
            borderRadius: 8,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          },
        }}
      >
        {selectedProjectForShowUsers?.users?.map((user) => (
          <MenuItem
            key={user.id}
            onClick={() => {
              showConfirmDialog(user, selectedProjectForShowUsers!, () => {});
            }}
            sx={{ py: 1, "&:hover": { backgroundColor: "error.light" } }}
          >
            <ListItemIcon>
              <div className="h-8 w-8 rounded-full bg-red-500 flex items-center justify-center text-white text-sm font-semibold">
                {user.first_name?.charAt(0).toUpperCase()}
                {user.last_name?.charAt(0).toUpperCase()}
              </div>
            </ListItemIcon>
            <ListItemText
              primary={`${user.first_name} ${user.last_name}`}
              secondary={dict.project_management.click_to_remove}
            />
          </MenuItem>
        ))}
        {(!selectedProjectForShowUsers?.users ||
          selectedProjectForShowUsers.users.length === 0) && (
          <MenuItem disabled>
            <ListItemText primary={dict.project_management.no_users_found} />
          </MenuItem>
        )}
      </Menu>

      {/* Confirmation Dialog */}
      <Dialog
        open={confirmDialog.open}
        onClose={handleConfirmDialogClose}
        PaperProps={{
          style: {
            borderRadius: 12,
            padding: "8px",
          },
        }}
      >
        <DialogTitle sx={{ pb: 1, fontWeight: 600 }}>
          {dict.project_management.confirm_removal}
        </DialogTitle>
        <DialogContent sx={{ pb: 2 }}>
          <div className="flex items-center gap-3 mb-3">
            {confirmDialog.user && (
              <div className="h-12 w-12 rounded-full bg-red-500 flex items-center justify-center text-white text-lg font-semibold">
                {confirmDialog.user.first_name?.charAt(0).toUpperCase()}
                {confirmDialog.user.last_name?.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <Typography variant="body1" fontWeight={500}>
                {confirmDialog.user?.first_name} {confirmDialog.user?.last_name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {confirmDialog.user?.email}
              </Typography>
            </div>
          </div>
          <Typography variant="body1">
            {lang === "ar"
              ? "هل تريد إزالة هذا المستخدم من المشروع؟"
              : "Are you sure you want to remove this user from the project?"}
          </Typography>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button
            onClick={handleConfirmDialogClose}
            variant="outlined"
            sx={{ borderRadius: 2 }}
          >
            {dict.common.cancel}
          </Button>
          <Button
            onClick={handleConfirmRemove}
            variant="contained"
            color="error"
            sx={{ borderRadius: 2 }}
          >
            {dict.project_management.remove}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default Cards;
