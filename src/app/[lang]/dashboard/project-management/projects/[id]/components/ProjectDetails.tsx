"use client";

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Skeleton,
  Alert,
  Button,
  Chip,
  Grid,
} from '@mui/material';
import {
  ArrowBack,
  CalendarToday,
  Schedule,
  PlayArrow,
  CheckCircle,
  Pause,
  AccessTime,
} from '@mui/icons-material';
import { useRouter } from 'next/navigation';
import { projectManagementApi, Project, Sprint } from '@/services/projectManagementApi';
import { isBackendAvailable } from '@/lib/utils/api';
import SprintCards from './SprintCards';

interface ProjectDetailsProps {
  dict: any;
  lang: string;
  projectId: number;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ dict, lang, projectId }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [project, setProject] = useState<Project | null>(null);
  const [sprints, setSprints] = useState<Sprint[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [backendAvailable, setBackendAvailable] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(Date.now());

  useEffect(() => {
    const fetchProjectData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Check if backend is available
        const available = await isBackendAvailable();
        setBackendAvailable(available);

        if (!available) {
          return;
        }

        // Fetch project with sprints and tasks
        const projectData = await projectManagementApi.getProjectWithSprintsAndTasks(projectId);
        setProject(projectData);
        setSprints(projectData.sprints || []);

      } catch (error) {
        console.error('Error fetching project data:', error);
        setError('Failed to fetch project data. Please check the console for more details.');
        setBackendAvailable(false);
      } finally {
        setLoading(false);
      }
    };

    fetchProjectData();
  }, [projectId]);

  // Live countdown timer - updates every second
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);

  const getSprintStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'in_progress':
        return 'primary';
      case 'completed':
        return 'success';
      case 'pending':
        return 'warning';
      case 'paused':
        return 'secondary';
      default:
        return 'default';
    }
  };

  const getSprintStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'active':
      case 'in_progress':
        return <PlayArrow className="w-4 h-4" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4" />;
      case 'pending':
        return <Schedule className="w-4 h-4" />;
      case 'paused':
        return <Pause className="w-4 h-4" />;
      default:
        return <CalendarToday className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return lang === 'ar' ? 'غير محدد' : 'Not specified';
    
    const date = new Date(dateString);
    return date.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Calculate live countdown timer with format: 4days 01:59:48
  const getTimeRemaining = (endDate: string) => {
    if (!endDate) return null;
    
    const end = new Date(endDate).getTime();
    const diff = end - currentTime;
    
    // Calculate time units
    const absDiff = Math.abs(diff);
    const days = Math.floor(absDiff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((absDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((absDiff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((absDiff % (1000 * 60)) / 1000);
    
    // Format time as 01:59:48
    const timeString = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    // Determine color based on time remaining
    let color = '';
    let bgColor = '';
    let text = '';
    
    if (diff < 0) {
      // Expired - Red
      color = 'text-red-700';
      bgColor = 'bg-red-100';
      text = lang === 'ar' 
        ? `متأخر ${days > 0 ? `${days} يوم` : ''} ${timeString}`
        : `Overdue ${days > 0 ? `${days}days` : ''} ${timeString}`;
    } else if (diff < 24 * 60 * 60 * 1000) {
      // Less than 24 hours - Red
      color = 'text-red-700';
      bgColor = 'bg-red-100';
      text = timeString;
    } else if (diff < 2 * 24 * 60 * 60 * 1000) {
      // Less than 2 days (24-48 hours) - Orange
      color = 'text-orange-700';
      bgColor = 'bg-orange-100';
      text = lang === 'ar' 
        ? `${days} يوم ${timeString}`
        : `${days}day ${timeString}`;
    } else {
      // More than 2 days - Green
      color = 'text-green-700';
      bgColor = 'bg-green-100';
      text = lang === 'ar' 
        ? `${days} يوم ${timeString}`
        : `${days}days ${timeString}`;
    }
    
    return { text, color, bgColor };
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <main className="container mx-auto px-4 py-8">
          {/* Header Skeleton */}
          <Box mb={4}>
            <Skeleton variant="rectangular" width={100} height={40} sx={{ mb: 2 }} />
            <Skeleton variant="text" width={300} height={40} />
            <Skeleton variant="text" width={200} height={28} />
          </Box>

          {/* Project Info Skeleton */}
          <Card sx={{ mb: 4 }}>
            <CardContent>
              <Skeleton variant="text" width={250} height={32} sx={{ mb: 2 }} />
              <Skeleton variant="text" width="100%" height={20} />
              <Skeleton variant="text" width="80%" height={20} />
            </CardContent>
          </Card>

          {/* Sprints Skeleton */}
          <Grid container spacing={3}>
            {Array.from({ length: 4 }).map((_, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card>
                  <CardContent>
                    <Skeleton variant="text" width="70%" height={24} sx={{ mb: 1 }} />
                    <Skeleton variant="text" width="50%" height={20} sx={{ mb: 2 }} />
                    <Skeleton variant="rectangular" width={80} height={24} />
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <main className="container mx-auto px-4 py-8">
          <Alert severity="error" sx={{ mb: 4 }}>
            {error}
          </Alert>
          <Button
            variant="outlined"
            onClick={() => router.back()}
            startIcon={<ArrowBack />}
          >
            {lang === 'ar' ? 'العودة' : 'Go Back'}
          </Button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <main className="container mx-auto px-4 py-8">
        {/* Header */}
        <Box mb={4}>
          <Button
            variant="outlined"
            onClick={() => router.back()}
            startIcon={<ArrowBack />}
            sx={{ mb: 2 }}
          >
            {lang === 'ar' ? 'العودة للمشاريع' : 'Back to Projects'}
          </Button>

          <Typography variant="h4" fontWeight="bold" gutterBottom>
            {project?.name?.[lang as keyof typeof project.name] || project?.name?.en || 'Project Details'}
          </Typography>
          
          <Typography variant="body1" color="text.secondary">
            {lang === 'ar' ? 'تفاصيل المشروع والفترات الزمنية' : 'Project Details and Sprints'}
          </Typography>
        </Box>

        {/* Project Information */}
        {project && (
          <Card sx={{ mb: 4, borderRadius: 3 }}>
            <CardContent sx={{ p: 3 }}>
              {/* Timer at top - aligned based on language */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                {project.end_datetime && getTimeRemaining(project.end_datetime) && (
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      px: 3,
                      py: 1,
                      borderRadius: 2,
                      fontSize: '1rem',
                      fontWeight: 700,
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                      fontFamily: 'monospace',
                    }}
                    className={`${getTimeRemaining(project.end_datetime)?.bgColor} ${getTimeRemaining(project.end_datetime)?.color}`}
                  >
                    <AccessTime sx={{ fontSize: 20 }} />
                    <span>{getTimeRemaining(project.end_datetime)?.text}</span>
                  </Box>
                )}
              </Box>

              <Typography variant="h6" fontWeight="bold" gutterBottom>
                {lang === 'ar' ? 'معلومات المشروع' : 'Project Information'}
              </Typography>
              
              <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {lang === 'ar' ? 'الوصف' : 'Description'}
                  </Typography>
                  <Typography variant="body1">
                    {project.description?.[lang as keyof typeof project.description] || project.description?.en || (lang === 'ar' ? 'لا يوجد وصف' : 'No description')}
                  </Typography>
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {lang === 'ar' ? 'رمز المشروع' : 'Project Key'}
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">
                    {project.key}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {lang === 'ar' ? 'تاريخ البداية' : 'Start Date'}
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(project.start_datetime)}
                  </Typography>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {lang === 'ar' ? 'تاريخ النهاية' : 'End Date'}
                  </Typography>
                  <Typography variant="body1">
                    {formatDate(project.end_datetime)}
                  </Typography>
                </Grid>

                {project.department && (
                  <Grid item xs={12} md={6}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {lang === 'ar' ? 'القسم' : 'Department'}
                    </Typography>
                    <Typography variant="body1" fontWeight="medium">
                      {lang === 'ar' ? project.department.name.ar : project.department.name.en}
                    </Typography>
                  </Grid>
                )}

                <Grid item xs={12} md={6}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    {lang === 'ar' ? 'الحالة' : 'Status'}
                  </Typography>
                  <Chip 
                    label={project.status} 
                    color={getSprintStatusColor(project.status) as any}
                    size="small"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Sprints Section */}
        <Box mb={4}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            {lang === 'ar' ? 'الفترات الزمنية (Sprints)' : 'Sprints'}
          </Typography>
          
          {loading ? (
            <SprintCards sprints={[]} loading={true} lang={lang} />
          ) : sprints.length === 0 ? (
            <Alert severity="info">
              {lang === 'ar' ? 'لا توجد فترات زمنية لهذا المشروع' : 'No sprints found for this project'}
            </Alert>
          ) : (
            <SprintCards sprints={sprints} loading={false} lang={lang} />
          )}
        </Box>
      </main>
    </div>
  );
};

export default ProjectDetails;