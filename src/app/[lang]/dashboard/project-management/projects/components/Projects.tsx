/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import {
  Search,
  FilterList,
  Folder,
  AccessTime,
  CheckCircle,
  BarChart,
  Add,
  RocketLaunch,
  AssignmentTurnedIn,
  AttachFile,
} from "@mui/icons-material";
import {
  Card,
  CardContent,
  Box,
  Typography,
  Avatar,
  InputAdornment,
  TextField,
  Skeleton,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
} from "@mui/material";
import { useEffect, useState } from "react";
import Image from "next/image";

import InsertCommentIcon from "@mui/icons-material/InsertComment";
import Cards from "./Cards/Cards";
import { projectManagementApi, Department } from "@/services/projectManagementApi";
import { ProjectStats, Project } from "@/types/projectManagement";
import { isBackendAvailable } from "@/lib/utils/api";
import ProjectModal from "./ProjectModal";

const Projects = ({ dict, lang }: { dict: any; lang: string }) => {
  const [loading, setLoading] = useState(true);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [projectStats, setProjectStats] = useState<ProjectStats>({
    total: 0,
    pending: 0,
    approved: 0,
    in_progress: 0,
    cancelled: 0,
    completed: 0,
    accepted: 0,
  });
  const [allStatuses, setAllStatuses] = useState<string[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [filteredProjects, setFilteredProjects] = useState<Project[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [backendAvailable, setBackendAvailable] = useState<boolean>(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [departmentFilter, setDepartmentFilter] = useState('all');

  // Filter projects based on search, status, and department
  useEffect(() => {
    let filtered = projects;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project => 
        project.name.ar.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.name.en.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.key.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by department
    if (departmentFilter !== 'all') {
      if (departmentFilter === 'no_department') {
        // Show projects without department
        filtered = filtered.filter(project => !project.department_id);
      } else {
        // Show projects with specific department
        filtered = filtered.filter(project => project.department_id?.toString() === departmentFilter);
      }
    }

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(project => {
        const status = project.status?.toLowerCase();
        switch (statusFilter) {
          case 'pending':
            return status === 'pending';
          case 'approved':
            return status === 'approved';
          case 'in_progress':
            return status === 'in_progress';
          case 'cancelled':
            return status === 'cancelled';
          case 'completed':
            return status === 'completed';
          case 'accepted':
            return status === 'accepted';
          // Legacy support
          case 'active':
            return status === 'active' || status === 'in_progress' || status === 'in-progress' || status === 'ongoing';
          default:
            // For any other status, match exactly
            return status === statusFilter;
        }
      });
    }

    setFilteredProjects(filtered);
  }, [projects, searchTerm, statusFilter, departmentFilter]);

  // Create dynamic project stats for display (6 cards)
  const projectStatsDisplay = [
    {
      label: lang === 'ar' ? "إجمالي المشاريع" : "Total Projects",
      value: projectStats.total,
      icon: <Folder className="w-4 h-4 text-blue-600" />,
      color: "bg-blue-50 border-blue-200",
      textColor: "text-blue-700"
    },
    {
      label: lang === 'ar' ? "مكتملة" : "Completed",
      value: projectStats.completed || 0,
      icon: <CheckCircle className="w-4 h-4 text-green-600" />,
      color: "bg-green-50 border-green-200", 
      textColor: "text-green-700"
    },
    {
      label: lang === 'ar' ? "جاري العمل" : "In Progress",
      value: (projectStats as any).in_progress || 0,
      icon: <AccessTime className="w-4 h-4 text-indigo-600" />,
      color: "bg-indigo-50 border-indigo-200",
      textColor: "text-indigo-700"
    },
    {
      label: lang === 'ar' ? "معتمد" : "Approved",
      value: (projectStats as any).approved || 0,
      icon: <CheckCircle className="w-4 h-4 text-teal-600" />,
      color: "bg-teal-50 border-teal-200", 
      textColor: "text-teal-700"
    },
    {
      label: lang === 'ar' ? "معلقة" : "Pending",
      value: projectStats.pending || 0,
      icon: <AccessTime className="w-4 h-4 text-amber-600" />,
      color: "bg-amber-50 border-amber-200",
      textColor: "text-amber-700"
    },
    {
      label: lang === 'ar' ? "ملغي" : "Cancelled",
      value: (projectStats as any).cancelled || 0,
      icon: <BarChart className="w-4 h-4 text-red-600" />,
      color: "bg-red-50 border-red-200",
      textColor: "text-red-700"
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Check if backend is available
        const available = await isBackendAvailable();
        setBackendAvailable(available);
        
        if (!available) {
          // Set fallback data
          setDepartments([]);
          setProjectStats({ total: 0, pending: 0, approved: 0, in_progress: 0, cancelled: 0, completed: 0, accepted: 0 });
          setProjects([]);
          return;
        }
        
        // Fetch departments
        const departmentsData = await projectManagementApi.getAllDepartments();
        setDepartments(departmentsData);
        
        // Fetch project stats
        const stats = await projectManagementApi.getProjectStats();
        console.log('📊 Project Stats:', stats);
        setProjectStats(stats);
        
        // Fetch projects
        console.log('🔄 Fetching projects...');
        const projectsData = await projectManagementApi.getAllProjects();
        console.log('✅ Projects fetched:', projectsData.length, 'projects');
        console.log('📋 First project:', projectsData[0]);
        setProjects(projectsData);
        
        // Extract all unique statuses from projects
        const uniqueStatuses = [...new Set(projectsData.map(p => p.status?.toLowerCase()).filter(Boolean))];
        setAllStatuses(uniqueStatuses);
        

      } catch (error) {
        console.error('Error fetching data:', error);
        setError('Failed to fetch data from the backend. Please check the console for more details.');
        setBackendAvailable(false);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAddProject = () => {
    setSelectedProject(null);
    setModalOpen(true);
  };

  const handleEditProject = (project: Project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const handleModalSuccess = async () => {
    setModalOpen(false);
    await refreshProjectsData();
  };

  const refreshProjectsData = async () => {
    // Refresh projects list
    const projectsData = await projectManagementApi.getAllProjects();
    setProjects(projectsData);
    
    // Update stats
    const stats = await projectManagementApi.getProjectStats();
    setProjectStats(stats);
    
    // Extract all unique statuses from projects
    const uniqueStatuses = [...new Set(projectsData.map(p => p.status?.toLowerCase()).filter(Boolean))];
    setAllStatuses(uniqueStatuses);
  };
  return (
    <div className="min-h-screen ">
      <main className="container mx-auto px-4 py-8 sm:py-8">
        {/* Header */}
        <Box mb={4} sx={{ ml: { sm: 2 } }}>
          {loading ? (
            <>
              <Skeleton variant="text" width={220} height={40} />
              <Skeleton variant="text" width={180} height={28} />
            </>
          ) : (
            <>
              <Typography
                variant="h4"
                fontWeight="bold"
                color="text.primary"
                gutterBottom
              >
                {lang === 'ar' ? 'إدارة المشاريع' : 'Project Management'}
              </Typography>
              
              {error && (
                <Box mt={2} p={2} bgcolor="error.light" borderRadius={2}>
                  <Typography variant="body2" color="error.dark">
                    ⚠️ {error}
                  </Typography>
                </Box>
              )}
             
            </>
          )}
        </Box>


        {/* Project Status Statistics */}
        <Box mb={2}>
          <Typography variant="h6" fontWeight={600} color="text.primary" gutterBottom>
            {lang === 'ar' ? 'إحصائيات المشاريع حسب الحالة' : 'Project Statistics by Status'}
          </Typography>
         
        </Box>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          {projectStatsDisplay.map((stat, index) => (
            <Card
              key={index}
              sx={{
                borderRadius: 3,
                border: '1px solid',
                borderColor: 'divider',
                "&:hover": { 
                  boxShadow: 4,
                  transform: 'translateY(-2px)'
                },
                transition: "all 0.3s ease",
              }}
              className={stat.color}
            >
              <CardContent sx={{ p: 3 }}>
                <Box display="flex" flexDirection="column" gap={2}>
                  {/* Title */}
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    fontWeight={500}
                    textAlign="center"
                  >
                    {stat.label}
                  </Typography>
                  
                  {/* Number and Icon - Icon always on right */}
                  <Box display="flex" alignItems="center" justifyContent="space-between">
                    <Typography
                      variant="h3"
                      fontWeight={700}
                      className={stat.textColor}
                      sx={{ flex: 1, textAlign: 'center' }}
                    >
                      {loading ? (
                        <Skeleton variant="text" width={40} height={40} />
                      ) : (
                        stat.value
                      )}
                    </Typography>
                    <Box sx={{ ml: 2 }}>
                      {stat.icon}
                    </Box>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex items-center justify-between w-full mb-6">
          <div className="flex items-center gap-4">
            {/* Filter Icon */}
            <div className="bg-gray-100 p-2 rounded-full">
              <FilterList className="w-5 h-5" />
            </div>
            
            {/* Status Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { value: 'all', label: lang === 'ar' ? 'الكل' : 'All', count: projectStats.total },
                { value: 'pending', label: lang === 'ar' ? 'معلقة' : 'Pending', count: projectStats.pending },
                { value: 'approved', label: lang === 'ar' ? 'معتمد' : 'Approved', count: projectStats.approved },
                { value: 'in_progress', label: lang === 'ar' ? 'جاري العمل' : 'In Progress', count: projectStats.in_progress },
                { value: 'cancelled', label: lang === 'ar' ? 'ملغي' : 'Cancelled', count: projectStats.cancelled },
                { value: 'completed', label: lang === 'ar' ? 'مكتملة' : 'Completed', count: projectStats.completed },
                { value: 'accepted', label: lang === 'ar' ? 'مقبول' : 'Accepted', count: projectStats.accepted },
                // Add all other statuses dynamically
                ...allStatuses
                  .filter(status => !['pending', 'approved', 'in_progress', 'cancelled', 'completed', 'accepted'].includes(status))
                  .map(status => ({
                    value: status,
                    label: status.charAt(0).toUpperCase() + status.slice(1).replace('_', ' '),
                    count: (projectStats as any)[status] || projects.filter(p => p.status?.toLowerCase() === status).length
                  }))
              ].map((filter) => (
                <Chip
                  key={filter.value}
                  label={`${filter.label} (${filter.count})`}
                  onClick={() => setStatusFilter(filter.value)}
                  variant={statusFilter === filter.value ? "filled" : "outlined"}
                  color={statusFilter === filter.value ? "primary" : "default"}
                  size="medium"
                  sx={{
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    '&:hover': {
                      backgroundColor: statusFilter === filter.value ? 'primary.dark' : 'action.hover'
                    }
                  }}
                />
              ))}
            </div>
          </div>

          {/* Department Filter, Search Bar and Add Button */}
          <Box display="flex" alignItems="center" gap={2}>
            {/* Department Filter Dropdown */}
            <FormControl sx={{ minWidth: 200 }}>
              <InputLabel>{lang === 'ar' ? 'القسم' : 'Department'}</InputLabel>
              <Select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                label={lang === 'ar' ? 'القسم' : 'Department'}
                size="small"
              >
                <MenuItem value="all">
                  {lang === 'ar' ? 'كل الأقسام' : 'All Departments'}
                </MenuItem>
                <MenuItem value="no_department">
                  {lang === 'ar' ? 'بدون قسم' : 'No Department'}
                </MenuItem>
                {departments.map((dept) => (
                  <MenuItem key={dept.id} value={dept.id.toString()}>
                    {lang === 'ar' ? dept.name.ar : dept.name.en}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Box sx={{ position: "relative", width: 300 }}>
              {loading ? (
                <Skeleton
                  variant="rectangular"
                  height={40}
                  animation="wave"
                  sx={{ borderRadius: 3, width: 300 }}
                />
              ) : (
                <TextField
                  id="search"
                  placeholder={lang === 'ar' ? 'البحث في المشاريع...' : 'Search projects...'}
                  variant="outlined"
                  size="small"
                  fullWidth
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search style={{ color: "#6B7280" }} />
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: 3,
                      bgcolor: "background.paper",
                    },
                    "& input": {
                      pl: 0.5,
                    },
                  }}
                />
              )}
            </Box>
            
            {/* Add Project Button */}
            {!loading && (
              <Button
                variant="contained"
                onClick={handleAddProject}
                sx={{
                  borderRadius: 3,
                  px: 3,
                  py: 1,
                  minWidth: 'auto',
                  whiteSpace: 'nowrap'
                }}
                startIcon={<Add />}
              >
                {lang === 'ar' ? 'إضافة مشروع' : 'Add Project'}
              </Button>
            )}
          </Box>
        </div>

        <div>
          {loading ? (
            <Skeleton
              variant="text"
              width={220}
              height={40}
              animation="wave"
              sx={{ borderRadius: 2 }}
            />
          ) : (
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h5" fontWeight={600} color="text.primary">
                {lang === 'ar' ? 'المشاريع' : 'Projects'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {lang === 'ar' ? `عرض ${filteredProjects.length} من ${projects.length} مشروع` : `Showing ${filteredProjects.length} of ${projects.length} projects`}
              </Typography>
            </Box>
          )}
        </div>

        {/* Cards Grid */}
        {!loading && filteredProjects.length === 0 ? (
          <Box 
            display="flex" 
            flexDirection="column" 
            alignItems="center" 
            justifyContent="center" 
            py={8}
            textAlign="center"
          >
            <Typography variant="h6" color="text.secondary" gutterBottom>
              {lang === 'ar' ? 'لا توجد مشاريع' : 'No projects found'}
            </Typography>
            <Typography variant="body2" color="text.secondary" mb={3}>
              {searchTerm || statusFilter !== 'all' || departmentFilter !== 'all'
                ? (lang === 'ar' ? 'جرب تغيير البحث أو الفلتر' : 'Try changing your search or filter')
                : (lang === 'ar' ? 'ابدأ بإضافة مشروع جديد' : 'Start by adding a new project')
              }
            </Typography>
            {(!searchTerm && statusFilter === 'all' && departmentFilter === 'all') && (
              <Button 
                variant="contained" 
                onClick={handleAddProject}
                sx={{ borderRadius: 3 }}
              >
                {lang === 'ar' ? 'إضافة مشروع جديد' : 'Add New Project'}
              </Button>
            )}
          </Box>
        ) : (
          <Cards 
            dict={dict} 
            projects={filteredProjects} 
            loading={loading} 
            lang={lang}
            onEditProject={handleEditProject}
            onAddProject={handleAddProject}
            onRefreshProjects={refreshProjectsData}
          />
        )}
        
        {/* Project Modal */}
        <ProjectModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSuccess={handleModalSuccess}
          project={selectedProject}
          lang={lang}
          dict={dict}
        />
      </main>
    </div>
  );
};

export default Projects;
