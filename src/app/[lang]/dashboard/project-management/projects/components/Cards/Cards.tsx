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
} from "@mui/material";
import {
  MoreVert,
  Edit,
  Folder,
  Add,
  AttachFile,
} from "@mui/icons-material";
import InsertCommentIcon from "@mui/icons-material/InsertComment";
import { Project, User } from "@/types/projectManagement";
import { projectManagementApi } from "@/services/projectManagementApi";
import Link from "next/link";

interface CardsProps {
  dict: any;
  projects: Project[];
  loading: boolean;
  lang?: string;
  onEditProject?: (project: Project) => void;
  onAddProject?: () => void;
}

const Cards = ({ dict, projects, loading, lang = 'en', onEditProject, onAddProject }: CardsProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const usersData = await projectManagementApi.getAllUsers();
        setUsers(usersData);
      } catch (error) {
        console.error('Error fetching users:', error);
      }
    };
    
    if (!loading) {
      fetchUsers();
    }
  }, [loading]);

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, project: Project) => {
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
      case 'active':
      case 'in_progress':
        return 'bg-blue-500';
      case 'completed':
        return 'bg-green-500';
      case 'pending':
        return 'bg-yellow-500';
      case 'paused':
        return 'bg-gray-500';
      default:
        return 'bg-gray-400';
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getProjectUsers = (project: Project, users: User[]) => {
    return users.slice(0, 3);
  };

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(loading ? Array.from({ length: 6 }) : projects).map((project: any, index: number) =>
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
                <Skeleton variant="text" width="60%" height={28} animation="wave" />
                <Skeleton variant="circular" width={24} height={24} animation="wave" />
              </CardContent>
              <CardContent className="pt-0">
                <Skeleton variant="text" width="100%" height={20} animation="wave" />
                <Skeleton variant="text" width="80%" height={20} animation="wave" />
              </CardContent>
              <CardContent className="pt-0">
                <Skeleton variant="rectangular" width={80} height={24} animation="wave" />
              </CardContent>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    {Array.from({ length: 3 }).map((_, i) => (
                      <Skeleton key={i} variant="circular" width={35} height={35} animation="wave" />
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Link href={`/${lang}/dashboard/project-management/projects/${project.id}`} key={project.id}>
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
                {/* Header */}
                <CardContent className="flex justify-between mt-1">
                  <h1 className="text-lg font-semibold text-gray-900">
                    {lang === 'ar' ? project.name.ar : project.name.en}
                  </h1>
                  <div className="flex justify-center items-center gap-1">
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuClick(e, project)}
                      sx={{
                        bgcolor: 'rgba(0,0,0,0.1)', 
                        '&:hover': { bgcolor: 'rgba(0,0,0,0.2)' },
                        width: 28,
                        height: 28
                      }}
                    >
                      <MoreVert fontSize="small" />
                    </IconButton>
                  </div>
                </CardContent>

                {/* Status */}
                <CardContent>
                  <div className={`rounded-xl px-2 py-1 text-sm font-medium text-white w-fit ${getStatusColor(project.status)}`}>
                    {project.status}
                  </div>
                </CardContent>

                {/* Date & Description */}
                <CardContent>
                  <div className="flex justify-between">
                    <div>
                      <p className="text-sm text-gray-600 text-start mb-1">
                        {formatDate(project.start_datetime)}
                        {project.end_datetime && ` - ${formatDate(project.end_datetime)}`}
                      </p>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {lang === 'ar' ? project.description?.ar : project.description?.en}
                      </p>
                    </div>
                    <div className="flex items-center justify-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Folder className="w-6 h-6 text-blue-600" />
                      </div>
                    </div>
                  </div>
                </CardContent>

                {/* Footer */}
                <CardContent className="flex items-center justify-between mb-3">
                  <div className="flex">
                    <div className="flex -space-x-4">
                      {getProjectUsers(project, users).map((user: User, userIndex: number) => (
                        <div
                          key={userIndex}
                          className="h-9 w-9 rounded-full border-2 border-white bg-blue-500 flex items-center justify-center text-white text-sm font-semibold"
                          title={user.name}
                        >
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                      ))}
                      {users.length > 3 && (
                        <div className="h-9 w-9 flex items-center justify-center text-sm font-semibold text-gray-800 bg-gray-300 border-2 border-white rounded-full">
                          +{users.length - 3}
                        </div>
                      )}
                    </div>
                    <Add
                      sx={{ ml: 1, height: 30, width: 30 }}
                      className="text-white bg-green-500 rounded-full p-1 hover:bg-green-600 transition-colors"
                    />
                  </div>

                  <div className="flex gap-2">
                    <AttachFile className="text-gray-400 hover:text-gray-600 transition-colors" />
                    <div className="pr-2">
                      <div className="flex justify-center text-white mt-1 rounded-full w-5 h-5 bg-green-400 items-center">
                        {project.attachments?.length || 0}
                      </div>
                    </div>
                    <InsertCommentIcon className="text-gray-400 hover:text-gray-600 transition-colors" />
                    <div className="pr-2">
                      <div className="flex justify-center mt-1 rounded-full text-white w-5 h-5 bg-green-400 items-center">
                        0
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        )}
      </div>

      {/* Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        PaperProps={{
          sx: {
            borderRadius: 2,
            minWidth: 150,
            boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
          }
        }}
      >
        <MenuItem onClick={handleEdit}>
          <ListItemIcon>
            <Edit fontSize="small" />
          </ListItemIcon>
          <ListItemText>
            {lang === 'ar' ? 'تعديل' : 'Edit'}
          </ListItemText>
        </MenuItem>
      </Menu>
    </div>
  );
};

export default Cards;