"use client";

import React from "react";
import {
  Card,
  CardContent,
  Skeleton,
  IconButton,
  Chip,
} from "@mui/material";
import {
  PlayArrow,
  CheckCircle,
  Pause,
  Schedule,
  Assignment,
  CalendarToday,
} from "@mui/icons-material";
import { Sprint } from "@/services/projectManagementApi";
import Link from "next/link";
import { useParams } from "next/navigation";

interface SprintCardsProps {
  sprints: Sprint[];
  loading: boolean;
  lang?: string;
  dict: any;
}

const SprintCards = ({ sprints, loading, lang = 'en', dict }: SprintCardsProps) => {
  const params = useParams();
  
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

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'in_progress':
        return <PlayArrow className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'paused':
        return <Pause className="w-4 h-4" />;
      default:
        return <Schedule className="w-4 h-4" />;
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

  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {(loading ? Array.from({ length: 6 }) : sprints).map((sprint: any, index: number) =>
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
                    <Skeleton variant="circular" width={35} height={35} animation="wave" />
                    <Skeleton variant="circular" width={35} height={35} animation="wave" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Link href={`/${lang}/dashboard/project-management/projects/${params.id}/sprints/${sprint.id}`} key={sprint.id}>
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
                  {lang === 'ar' ? sprint.name?.ar || sprint.name : sprint.name?.en || sprint.name}
                </h1>
                <div className="flex justify-center items-center gap-1">
                  <IconButton
                    size="small"
                    sx={{
                      bgcolor: getStatusColor(sprint.status), 
                      color: 'white',
                      '&:hover': { bgcolor: getStatusColor(sprint.status) },
                      width: 28,
                      height: 28
                    }}
                  >
                    {getStatusIcon(sprint.status)}
                  </IconButton>
                </div>
              </CardContent>

              {/* Status */}
              <CardContent>
                <div className={`rounded-xl px-2 py-1 text-sm font-medium text-white w-fit ${getStatusColor(sprint.status)}`}>
                  {sprint.status}
                </div>
              </CardContent>

              {/* Date & Description */}
              <CardContent>
                <div className="flex justify-between">
                  <div>
                    <p className="text-sm text-gray-600 text-start mb-1 flex items-center gap-1">
                      <CalendarToday className="w-4 h-4" />
                      {formatDate(sprint.start_date)}
                      {sprint.end_date && ` - ${formatDate(sprint.end_date)}`}
                    </p>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {lang === 'ar' ? sprint.description?.ar || sprint.description : sprint.description?.en || sprint.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Assignment className="w-6 h-6 text-purple-600" />
                    </div>
                  </div>
                </div>
              </CardContent>

              {/* Footer */}
              <CardContent className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Chip
                    label={`${sprint.tasks?.length || 0} ${dict.project_management.tasks}`}
                    size="small"
                    sx={{
                      bgcolor: 'rgba(59, 130, 246, 0.1)',
                      color: 'rgb(59, 130, 246)',
                      fontWeight: 'medium'
                    }}
                  />
                  {sprint.tasks && sprint.tasks.length > 0 && (
                    <Chip
                      label={`${sprint.tasks.filter((task: any) => task.status === 'completed').length} ${dict.project_management.done}`}
                      size="small"
                      sx={{
                        bgcolor: 'rgba(34, 197, 94, 0.1)',
                        color: 'rgb(34, 197, 94)',
                        fontWeight: 'medium'
                      }}
                    />
                  )}
                </div>

                <div className="flex items-center gap-1">
                  <div className="text-xs text-gray-500">
                    {sprint.tasks && sprint.tasks.length > 0 
                      ? `${Math.round((sprint.tasks.filter((task: any) => task.status === 'completed').length / sprint.tasks.length) * 100)}%`
                      : '0%'
                    }
                  </div>
                  <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-500 transition-all duration-300"
                      style={{
                        width: sprint.tasks && sprint.tasks.length > 0 
                          ? `${(sprint.tasks.filter((task: any) => task.status === 'completed').length / sprint.tasks.length) * 100}%`
                          : '0%'
                      }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
            </Link>
          )
        )}
      </div>
    </div>
  );
};

export default SprintCards;
