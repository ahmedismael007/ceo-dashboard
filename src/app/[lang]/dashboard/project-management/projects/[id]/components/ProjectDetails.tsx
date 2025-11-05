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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Rating,
} from '@mui/material';
import {
  ArrowBack,
  CalendarToday,
  Schedule,
  PlayArrow,
  CheckCircle,
  Pause,
  GetApp,
  Close as CloseIcon,
  Cancel,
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
  
  // Close Project Dialog State
  const [closeDialogOpen, setCloseDialogOpen] = useState(false);
  const [closeProjectData, setCloseProjectData] = useState({
    final_status: 'approved' as 'approved' | 'canceled',
    notes: '',
    rating: 0,
    review_notes: ''
  });
  
  // Change Status State
  const [changeStatusOpen, setChangeStatusOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);
  
  // Notification Dialog State
  const [notificationDialog, setNotificationDialog] = useState({
    open: false,
    type: 'success' as 'success' | 'error',
    title: '',
    message: '',
  });

  // Show notification helper
  const showNotification = (type: 'success' | 'error', title: string, message: string) => {
    setNotificationDialog({
      open: true,
      type,
      title,
      message,
    });
    
    // Auto-close after 3 seconds
    setTimeout(() => {
      setNotificationDialog({ open: false, type: 'success', title: '', message: '' });
    }, 3000);
  };

  // Fetch project data function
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
      console.log('📋 Project Data:', projectData);
      console.log('📎 Files:', (projectData as any).files);
      console.log('📎 Media:', (projectData as any).media);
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

  useEffect(() => {
    fetchProjectData();
  }, [projectId]);

  // Live countdown timer - updates every second (only if project is not closed)
  useEffect(() => {
    // Don't run timer if project is closed
    if (project && isProjectClosed(project.status)) {
      return;
    }
    
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);
    
    return () => clearInterval(interval);
  }, [project]);

  // Handle Close Project
  const handleCloseProject = async () => {
    if (!project) return;
    
    setSubmitting(true);
    try {
      const response = await projectManagementApi.closeProject({
        project_id: project.id,
        final_status: closeProjectData.final_status,
        rating: closeProjectData.rating,
        review_notes: closeProjectData.review_notes,
      });
      
      console.log('Close project response:', response);
      
      // Close dialog first
      setCloseDialogOpen(false);
      
      // Show success notification
      setNotificationDialog({
        open: true,
        type: 'success',
        title: lang === 'ar' ? 'نجح!' : 'Success!',
        message: lang === 'ar' ? 'تم إغلاق المشروع بنجاح!' : 'Project closed successfully!',
      });
      
      // Auto-close success notification after 3 seconds
      setTimeout(() => {
        setNotificationDialog({ open: false, type: 'success', title: '', message: '' });
      }, 3000);
      
      // Refresh project data in background
      fetchProjectData();
    } catch (error: any) {
      console.error('Error closing project:', error);
      const errorMessage = error?.response?.data?.message || error?.message || 'Unknown error';
      
      // Show error notification
      setNotificationDialog({
        open: true,
        type: 'error',
        title: lang === 'ar' ? 'خطأ!' : 'Error!',
        message: lang === 'ar' 
          ? `حدث خطأ أثناء إغلاق المشروع: ${errorMessage}` 
          : `Error closing project: ${errorMessage}`,
      });
    } finally {
      setSubmitting(false);
    }
  };
  // Check if project is closed (approved or canceled)
  const isProjectClosed = (status: string) => {
    return status === 'approved' || status === 'canceled' || status === 'cancelled';
  };

  const getProjectStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'success'; // Green for approved
      case 'canceled':
      case 'cancelled':
        return 'error'; // Red for canceled
      case 'in_progress':
        return 'primary'; // Blue for in progress
      case 'completed':
        return 'info'; // Light blue for completed
      case 'pending':
        return 'warning'; // Yellow for pending
      default:
        return 'default';
    }
  };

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

  // Calculate project duration from start to end
  const getProjectDuration = (startDate: string, endDate: string) => {
    if (!startDate || !endDate) return null;
    
    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const diff = end - start;
    
    if (diff < 0) return null;
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (lang === 'ar') {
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
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Button
              variant="outlined"
              onClick={() => router.back()}
              startIcon={<ArrowBack />}
            >
              {lang === 'ar' ? 'العودة للمشاريع' : 'Back to Projects'}
            </Button>

            {/* Project Status Actions - Only show for pending/in_progress */}
            {project && (project.status === 'pending' || project.status === 'in_progress') && (
              <Box sx={{ display: 'flex', gap: 2 }}>
                {/* Mark as Completed Button */}
                <Button
                  variant="contained"
                  color="success"
                  onClick={async () => {
                    try {
                      const response = await fetch(`http://localhost:8000/api/projects/${project.id}`, {
                        method: 'PUT',
                        headers: {
                          'Content-Type': 'application/json',
                          'Accept': 'application/json',
                        },
                        body: JSON.stringify({ status: 'completed' }),
                      });
                      
                      if (!response.ok) {
                        throw new Error('Failed to update project');
                      }
                      
                      showNotification('success', 
                        lang === 'ar' ? 'نجح!' : 'Success!',
                        lang === 'ar' ? 'تم تحويل المشروع إلى مكتمل!' : 'Project marked as completed!'
                      );
                      fetchProjectData();
                    } catch (error) {
                      showNotification('error',
                        lang === 'ar' ? 'خطأ!' : 'Error!',
                        lang === 'ar' ? 'حدث خطأ أثناء تحديث المشروع' : 'Error updating project'
                      );
                    }
                  }}
                  sx={{
                    borderRadius: 1,
                    px: 3,
                    py: 1,
                    minWidth: 'auto',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {lang === 'ar' ? 'تحويل المشروع إلى مكتمل' : 'Mark as Completed'}
                </Button>
                
                {/* Change Status Dropdown */}
                <Button
                  variant="outlined"
                  color="primary"
                  onClick={() => setChangeStatusOpen(true)}
                  sx={{
                    borderRadius: 1,
                    px: 3,
                    py: 1,
                    minWidth: 'auto',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {lang === 'ar' ? 'تغيير حالة المشروع' : 'Change Project Status'}
                </Button>
              </Box>
            )}
            
            {/* Close Project Button - Only show when status is completed and not already closed */}
            {project && project.status === 'completed' && !isProjectClosed(project.status) && (
              <Button
                variant="contained"
                color="primary"
                onClick={() => setCloseDialogOpen(true)}
                sx={{
                  borderRadius: 1,
                  px: 3,
                  py: 1,
                  minWidth: 'auto',
                  whiteSpace: 'nowrap'
                }}
              >
                {lang === 'ar' ? 'إغلاق المشروع' : 'Close Project'}
              </Button>
            )}
            
            {/* Show read-only badge if project is closed */}
            {project && isProjectClosed(project.status) && (
              <Chip 
                label={lang === 'ar' ? '🔒 مشروع مغلق - للعرض فقط' : '🔒 Closed Project - Read Only'}
                color="error"
                variant="outlined"
                sx={{ fontWeight: 'bold' }}
              />
            )}
          </Box>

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
              {/* Timer at top - aligned based on language (only for active projects) */}
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                {!isProjectClosed(project.status) && project.end_datetime && getTimeRemaining(project.end_datetime) && (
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
                    label={
                      project.status === 'approved' ? (lang === 'ar' ? 'مقبول' : 'Approved') :
                      project.status === 'canceled' ? (lang === 'ar' ? 'ملغي' : 'Canceled') :
                      project.status === 'in_progress' ? (lang === 'ar' ? 'جاري العمل' : 'In Progress') :
                      project.status === 'completed' ? (lang === 'ar' ? 'مكتمل' : 'Completed') :
                      project.status === 'pending' ? (lang === 'ar' ? 'معلق' : 'Pending') :
                      project.status
                    } 
                    color={getProjectStatusColor(project.status) as any}
                    size="small"
                  />
                </Grid>

                {/* Show project duration if closed */}
                {isProjectClosed(project.status) && project.start_datetime && project.end_datetime && (
                  <Grid item xs={12}>
                    <Alert 
                      severity={project.status === 'approved' ? 'success' : 'error'}
                      icon={project.status === 'approved' ? <CheckCircle /> : <Cancel />}
                      sx={{ 
                        borderRadius: 2,
                        fontWeight: 'bold',
                        '& .MuiAlert-message': {
                          width: '100%'
                        }
                      }}
                    >
                      <Box>
                        <Typography variant="body1" fontWeight="bold" gutterBottom>
                          {project.status === 'approved' 
                            ? (lang === 'ar' ? '✅ تم قبول المشروع' : '✅ Project Approved')
                            : (lang === 'ar' ? '❌ تم إلغاء المشروع' : '❌ Project Canceled')
                          }
                        </Typography>
                        <Typography variant="body2">
                          {lang === 'ar' ? 'المدة الإجمالية: ' : 'Total Duration: '}
                          <strong>{getProjectDuration(project.start_datetime, project.end_datetime)}</strong>
                        </Typography>
                        <Typography variant="caption" display="block" sx={{ mt: 1, opacity: 0.8 }}>
                          {lang === 'ar' ? 'تاريخ الإغلاق: ' : 'Closed on: '}
                          {formatDate(project.end_datetime)}
                        </Typography>
                      </Box>
                    </Alert>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        )}

        {/* Files Section - Separate Card */}
        {project && (project as any).files && (project as any).files.length > 0 && (
          <Card sx={{ mb: 4 }}>
            <Box sx={{ p: '15px 16px 16px 16px' }}>
              {/* Header with Gradient */}
              <Box 
                display="flex" 
                alignItems="center" 
                gap={1.5}
                sx={{
                  p: 1.5,
                  borderRadius: 2,
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
                  mb: 0
                }}
              >
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    bgcolor: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem'
                  }}
                >
                  📁
                </Box>
                <Typography variant="h6" fontWeight="700" sx={{ color: 'white', flex: 1 }}>
                  {lang === 'ar' ? 'المرفقات' : 'Attachments'}
                </Typography>
                <Chip 
                  label={(project as any).files.length} 
                  size="small"
                  sx={{ 
                    bgcolor: 'rgba(255,255,255,0.9)', 
                    color: '#667eea', 
                    fontWeight: 'bold',
                    fontSize: '0.875rem',
                    height: '28px',
                    minWidth: '32px'
                  }}
                />
              </Box>

              {/* Files Horizontal Scroll */}
              <Box sx={{ 
                display: 'flex', 
                gap: 2, 
                overflowX: 'auto', 
                pb: 2, 
                pt: 3,
                px: 1,
                mx: -1,
                '&::-webkit-scrollbar': { height: 8 }, 
                '&::-webkit-scrollbar-thumb': { bgcolor: '#667eea', borderRadius: 4 } 
              }}>
                {(project as any).files.map((file: any, index: number) => {
                          const fileExt = file.name.split('.').pop()?.toLowerCase() || '';
                          
                          // Fun colors for different file types
                          const getFileColor = (ext: string) => {
                            if (['pdf'].includes(ext)) return { bg: '#ff6b6b', icon: '📕' };
                            if (['doc', 'docx'].includes(ext)) return { bg: '#4ecdc4', icon: '📘' };
                            if (['xls', 'xlsx'].includes(ext)) return { bg: '#45b7d1', icon: '📗' };
                            if (['txt'].includes(ext)) return { bg: '#ffa502', icon: '📄' };
                            if (['jpg', 'jpeg', 'png', 'gif'].includes(ext)) return { bg: '#a29bfe', icon: '🖼️' };
                            if (['zip', 'rar'].includes(ext)) return { bg: '#fd79a8', icon: '📦' };
                            return { bg: '#95afc0', icon: '📋' };
                          };

                          const fileColor = getFileColor(fileExt);

                          return (
                            <Box
                              key={file.id}
                              onClick={() => window.open(file.url, '_blank')}
                              sx={{
                                position: 'relative',
                                p: 2,
                                borderRadius: 2,
                                bgcolor: 'white',
                                border: '2px solid #f0f0f0',
                                cursor: 'pointer',
                                minWidth: '180px',
                                flexShrink: 0,
                                transition: 'all 0.3s ease',
                                '&:hover': {
                                  transform: 'translateY(-8px) scale(1.02)',
                                  boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                                  borderColor: fileColor.bg
                                }
                              }}
                            >
                              {/* File Icon */}
                              <Box
                                sx={{
                                  width: '100%',
                                  height: 80,
                                  borderRadius: 1.5,
                                  background: `linear-gradient(135deg, ${fileColor.bg} 0%, ${fileColor.bg}dd 100%)`,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  mb: 1.5,
                                  fontSize: '2.5rem',
                                  boxShadow: `0 4px 12px ${fileColor.bg}40`
                                }}
                              >
                                {fileColor.icon}
                              </Box>

                              {/* File Name */}
                              <Typography 
                                variant="body2" 
                                fontWeight="600"
                                sx={{ 
                                  overflow: 'hidden',
                                  textOverflow: 'ellipsis',
                                  whiteSpace: 'nowrap',
                                  mb: 0.5,
                                  color: '#2d3436'
                                }}
                                title={file.name}
                              >
                                {file.name}
                              </Typography>

                              {/* File Extension Badge */}
                              <Chip
                                label={fileExt.toUpperCase()}
                                size="small"
                                sx={{
                                  bgcolor: `${fileColor.bg}20`,
                                  color: fileColor.bg,
                                  fontWeight: 'bold',
                                  fontSize: '0.7rem',
                                  height: '20px',
                                  borderRadius: 1
                                }}
                              />

                              {/* Download Button */}
                              <Box
                                sx={{
                                  position: 'absolute',
                                  top: 8,
                                  right: 8,
                                  width: 32,
                                  height: 32,
                                  borderRadius: '50%',
                                  bgcolor: 'white',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                                  transition: 'all 0.2s ease',
                                  '&:hover': {
                                    bgcolor: fileColor.bg,
                                    transform: 'scale(1.1)',
                                    '& svg': {
                                      color: 'white'
                                    }
                                  }
                                }}
                              >
                                <GetApp sx={{ fontSize: '1rem', color: fileColor.bg }} />
                              </Box>
                            </Box>
                          );
                        })}
              </Box>
            </Box>
          </Card>
        )}

        {/* Review Notes Section */}
        {project && (project as any).review && (project as any).review.review_notes && (
          <Card sx={{ mb: 4, borderRadius: 3, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
            <Box sx={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              p: 3
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: 2,
                    bgcolor: 'rgba(255,255,255,0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem'
                  }}
                >
                  📝
                </Box>
                <Typography variant="h6" fontWeight="700" sx={{ color: 'white', flex: 1 }}>
                  {lang === 'ar' ? 'ملاحظات التقييم' : 'Review Notes'}
                </Typography>
                <Chip 
                  label={`⭐ ${(project as any).review.rating}`}
                  size="small"
                  sx={{ 
                    bgcolor: 'rgba(255,255,255,0.9)', 
                    color: '#f5576c', 
                    fontWeight: 'bold',
                    fontSize: '0.875rem',
                    height: '28px',
                    minWidth: '32px'
                  }}
                />
              </Box>
            </Box>
            
            <Box sx={{ p: 3 }}>
              <Typography 
                variant="body1" 
                sx={{ 
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.8,
                  color: '#333'
                }}
              >
                {(project as any).review.review_notes}
              </Typography>
            </Box>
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

        {/* Close Project Dialog */}
        <Dialog 
          open={closeDialogOpen} 
          onClose={() => !submitting && setCloseDialogOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            {lang === 'ar' ? 'إغلاق المشروع' : 'Close Project'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 2 }}>
              {/* Final Status Selection */}
              <FormControl fullWidth sx={{ mb: 3 }}>
                <InputLabel>{lang === 'ar' ? 'حالة المشروع النهائية' : 'Final Project Status'}</InputLabel>
                <Select
                  value={closeProjectData.final_status}
                  label={lang === 'ar' ? 'حالة المشروع النهائية' : 'Final Project Status'}
                  onChange={(e) => setCloseProjectData({ 
                    ...closeProjectData, 
                    final_status: e.target.value as 'approved' | 'canceled' 
                  })}
                >
                  <MenuItem value="approved">
                    {lang === 'ar' ? 'مقبول' : 'Approved'}
                  </MenuItem>
                  <MenuItem value="canceled">
                    {lang === 'ar' ? 'ملغي' : 'Canceled'}
                  </MenuItem>
                </Select>
              </FormControl>

              {/* Rating */}
              <Box sx={{ mb: 3 }}>
                <Typography component="legend" sx={{ mb: 1 }}>
                  {lang === 'ar' ? 'التقييم (اختياري)' : 'Rating (Optional)'}
                </Typography>
                <Rating
                  value={closeProjectData.rating}
                  onChange={(event, newValue) => {
                    setCloseProjectData({ 
                      ...closeProjectData, 
                      rating: newValue || 0 
                    });
                  }}
                  size="large"
                />
              </Box>

              {/* Review Notes */}
              <TextField
                fullWidth
                multiline
                rows={4}
                label={lang === 'ar' ? 'ملاحظات التقييم (اختياري)' : 'Review Notes (Optional)'}
                value={closeProjectData.review_notes}
                onChange={(e) => setCloseProjectData({ 
                  ...closeProjectData, 
                  review_notes: e.target.value 
                })}
                placeholder={lang === 'ar' 
                  ? 'أضف ملاحظاتك حول المشروع...' 
                  : 'Add your notes about the project...'
                }
              />
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 2 }}>
            <Button 
              onClick={() => setCloseDialogOpen(false)}
              disabled={submitting}
              sx={{ borderRadius: 1 }}
            >
              {lang === 'ar' ? 'إلغاء' : 'Cancel'}
            </Button>
            <Button 
              onClick={handleCloseProject}
              variant="contained"
              color="primary"
              disabled={submitting}
              sx={{ borderRadius: 1 }}
            >
              {submitting 
                ? (lang === 'ar' ? 'جاري الإغلاق...' : 'Closing...') 
                : (lang === 'ar' ? 'إغلاق المشروع' : 'Close Project')
              }
            </Button>
          </DialogActions>
        </Dialog>

        {/* Change Status Dialog */}
        <Dialog
          open={changeStatusOpen}
          onClose={() => !submitting && setChangeStatusOpen(false)}
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>
            {lang === 'ar' ? 'تغيير حالة المشروع' : 'Change Project Status'}
          </DialogTitle>
          <DialogContent>
            <Box sx={{ pt: 2 }}>
              <FormControl fullWidth>
                <InputLabel>{lang === 'ar' ? 'الحالة الجديدة' : 'New Status'}</InputLabel>
                <Select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  label={lang === 'ar' ? 'الحالة الجديدة' : 'New Status'}
                >
                  <MenuItem value="pending">{lang === 'ar' ? 'معلق' : 'Pending'}</MenuItem>
                  <MenuItem value="in_progress">{lang === 'ar' ? 'قيد التنفيذ' : 'In Progress'}</MenuItem>
                  <MenuItem value="completed">{lang === 'ar' ? 'مكتمل' : 'Completed'}</MenuItem>
                </Select>
              </FormControl>
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setChangeStatusOpen(false)} disabled={submitting}>
              {lang === 'ar' ? 'إلغاء' : 'Cancel'}
            </Button>
            <Button
              onClick={async () => {
                if (!newStatus || !project) return;
                try {
                  setSubmitting(true);
                  
                  const response = await fetch(`http://localhost:8000/api/projects/${project.id}`, {
                    method: 'PUT',
                    headers: {
                      'Content-Type': 'application/json',
                      'Accept': 'application/json',
                    },
                    body: JSON.stringify({ status: newStatus }),
                  });
                  
                  if (!response.ok) {
                    throw new Error('Failed to update project');
                  }
                  
                  showNotification('success',
                    lang === 'ar' ? 'نجح!' : 'Success!',
                    lang === 'ar' ? 'تم تغيير حالة المشروع بنجاح!' : 'Project status changed successfully!'
                  );
                  setChangeStatusOpen(false);
                  setNewStatus('');
                  fetchProjectData();
                } catch (error) {
                  showNotification('error',
                    lang === 'ar' ? 'خطأ!' : 'Error!',
                    lang === 'ar' ? 'حدث خطأ أثناء تغيير الحالة' : 'Error changing status'
                  );
                } finally {
                  setSubmitting(false);
                }
              }}
              variant="contained"
              color="primary"
              disabled={submitting || !newStatus}
            >
              {submitting
                ? (lang === 'ar' ? 'جاري التغيير...' : 'Changing...')
                : (lang === 'ar' ? 'تغيير الحالة' : 'Change Status')
              }
            </Button>
          </DialogActions>
        </Dialog>

        {/* Notification Dialog */}
        <Dialog 
          open={notificationDialog.open} 
          onClose={() => setNotificationDialog({ open: false, type: 'success', title: '', message: '' })}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 0,
            }
          }}
        >
          <DialogTitle sx={{ 
            backgroundColor: notificationDialog.type === 'success' ? '#4caf50' : '#f44336',
            color: 'white',
            borderRadius: 0,
          }}>
            {notificationDialog.title}
          </DialogTitle>
          <DialogContent sx={{ mt: 2, borderRadius: 0 }}>
            <Typography>{notificationDialog.message}</Typography>
          </DialogContent>
          <DialogActions sx={{ borderRadius: 0 }}>
            <Button 
              onClick={() => setNotificationDialog({ open: false, type: 'success', title: '', message: '' })}
              sx={{ 
                borderRadius: 0,
                px: 4, 
                py: 1.5,
              }}
            >
              {lang === 'ar' ? 'موافق' : 'OK'}
            </Button>
          </DialogActions>
        </Dialog>
      </main>
    </div>
  );
};

export default ProjectDetails;