"use client";

import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert,
} from '@mui/material';
import { Project, User } from '@/types/projectManagement';
import { projectManagementApi } from '@/services/projectManagementApi';
import FileUpload from '@/components/FileUpload';

interface ProjectModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
  project?: Project | null;
  lang: string;
  dict: any;
}

const ProjectModal: React.FC<ProjectModalProps> = ({
  open,
  onClose,
  onSuccess,
  project,
  lang,
  dict
}) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>([]);
  const [files, setFiles] = useState<File[]>([]);
  const [existingFiles, setExistingFiles] = useState<any[]>([]);
  const [formData, setFormData] = useState({
    name: {
      ar: '',
      en: ''
    },
    description: {
      ar: '',
      en: ''
    },
    key: '',
    owner_id: '',
    department_id: '',
    start_datetime: '',
    end_datetime: '',
    estimated_datetime: '',
    status: 'pending',
    notes: ''
  });

  const isEditMode = !!project;

  // Load users and departments for selection
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersData, departmentsData] = await Promise.all([
          projectManagementApi.getAllUsers(),
          projectManagementApi.getAllDepartments()
        ]);
        setUsers(usersData);
        setDepartments(departmentsData);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    if (open) {
      fetchData();
    }
  }, [open]);

  // Populate form data when editing
  useEffect(() => {
    if (project && open) {
      setFormData({
        name: {
          ar: project.name.ar || '',
          en: project.name.en || ''
        },
        description: {
          ar: project.description.ar || '',
          en: project.description.en || ''
        },
        key: project.key || '',
        owner_id: project.owner_id?.toString() || '',
        department_id: project.department_id?.toString() || '',
        start_datetime: project.start_datetime ? project.start_datetime.split('T')[0] : '',
        end_datetime: project.end_datetime ? project.end_datetime.split('T')[0] : '',
        estimated_datetime: project.estimated_datetime ? project.estimated_datetime.split('T')[0] : '',
        status: project.status || 'pending',
        notes: project.notes || ''
      });
      
      // Load existing files
      if ((project as any).files) {
        setExistingFiles((project as any).files);
      }
    } else if (!project && open) {
      // Reset form for new project
      setFormData({
        name: { ar: '', en: '' },
        description: { ar: '', en: '' },
        key: '',
        owner_id: '',
        department_id: '',
        start_datetime: '',
        end_datetime: '',
        estimated_datetime: '',
        status: 'pending',
        notes: ''
      });
      setFiles([]);
      setExistingFiles([]);
    }
  }, [project, open]);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLanguageInputChange = (field: 'name' | 'description', language: 'ar' | 'en', value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: {
        ...prev[field],
        [language]: value
      }
    }));
  };


  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError(null);

      // Validate required fields
      if (!formData.name.ar || !formData.name.en) {
        setError(lang === 'ar' ? 'اسم المشروع مطلوب بالعربية والإنجليزية' : 'Project name is required in both languages');
        return;
      }

      if (!formData.description.ar || !formData.description.en) {
        setError(lang === 'ar' ? 'وصف المشروع مطلوب بالعربية والإنجليزية' : 'Project description is required in both languages');
        return;
      }

      if (!formData.key) {
        setError(lang === 'ar' ? 'رمز المشروع مطلوب' : 'Project key is required');
        return;
      }

      if (!formData.owner_id) {
        setError(lang === 'ar' ? 'مالك المشروع مطلوب' : 'Project owner is required');
        return;
      }

      // Prepare data for Laravel API (nested object structure)
      const projectData: any = {
        name: {
          ar: formData.name.ar,
          en: formData.name.en
        },
        description: {
          ar: formData.description.ar,
          en: formData.description.en
        },
        key: formData.key,
        owner_id: parseInt(formData.owner_id),
        status: formData.status,
        notes: formData.notes || '',
        start_datetime: formData.start_datetime ? `${formData.start_datetime}T00:00:00.000Z` : new Date().toISOString(),
        end_datetime: formData.end_datetime ? `${formData.end_datetime}T23:59:59.000Z` : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        estimated_datetime: formData.estimated_datetime ? `${formData.estimated_datetime}T23:59:59.000Z` : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      };

      // Add department_id (can be null for "No Department")
      projectData.department_id = formData.department_id ? parseInt(formData.department_id) : null;

      let savedProject;
      if (isEditMode && project) {
        savedProject = await projectManagementApi.updateProject(project.id, projectData, files);
      } else {
        savedProject = await projectManagementApi.createProject(projectData, files);
        console.log('Created project:', savedProject); // Debug log
      }


      onSuccess();
      onClose();
    } catch (error: any) {
      console.error('Error saving project:', error);
      
      // Parse error message if it's from API
      let errorMessage = 'Failed to save project';
      if (error.message) {
        try {
          // Try to parse JSON error message
          const errorData = JSON.parse(error.message.split('message: ')[1] || '{}');
          if (errorData.message) {
            errorMessage = errorData.message;
          } else {
            errorMessage = error.message;
          }
        } catch {
          errorMessage = error.message;
        }
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = [
    { value: 'pending', label: lang === 'ar' ? 'في الانتظار' : 'Pending' },
    { value: 'in_progress', label: lang === 'ar' ? 'قيد التنفيذ' : 'In Progress' },
    { value: 'active', label: lang === 'ar' ? 'نشط' : 'Active' },
    { value: 'completed', label: lang === 'ar' ? 'مكتمل' : 'Completed' },
    { value: 'approved', label: lang === 'ar' ? 'معتمد' : 'Approved' },
  ];

  return (
    <Dialog 
      open={open} 
      onClose={onClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: 3 }
      }}
    >
      <DialogTitle>
        <Typography variant="h6" fontWeight="bold" component="span">
          {isEditMode 
            ? (lang === 'ar' ? 'تعديل المشروع' : 'Edit Project')
            : (lang === 'ar' ? 'إضافة مشروع جديد' : 'Add New Project')
          }
        </Typography>
      </DialogTitle>

      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, mt: 2 }}>
          {/* Project Names Row */}
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
            <TextField
              fullWidth
              label={lang === 'ar' ? 'اسم المشروع (عربي)' : 'Project Name (Arabic)'}
              value={formData.name.ar}
              onChange={(e) => handleLanguageInputChange('name', 'ar', e.target.value)}
              required
            />
            <TextField
              fullWidth
              label={lang === 'ar' ? 'اسم المشروع (إنجليزي)' : 'Project Name (English)'}
              value={formData.name.en}
              onChange={(e) => handleLanguageInputChange('name', 'en', e.target.value)}
              required
            />
          </Box>

          {/* Key and Owner Row */}
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
            <TextField
              fullWidth
              label={lang === 'ar' ? 'رمز المشروع' : 'Project Key'}
              value={formData.key}
              onChange={(e) => handleInputChange('key', e.target.value)}
              placeholder="PRJ001"
              required
            />
            <FormControl fullWidth required>
              <InputLabel>{lang === 'ar' ? 'مدير المشروع' : 'Project Owner'}</InputLabel>
              <Select
                value={formData.owner_id}
                onChange={(e) => handleInputChange('owner_id', e.target.value)}
                label={lang === 'ar' ? 'مدير المشروع' : 'Project Owner'}
              >
                {users.map((user) => (
                  <MenuItem key={user.id} value={user.id.toString()}>
                    {user.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          {/* Department Row */}
          <FormControl fullWidth>
            <InputLabel>{lang === 'ar' ? 'القسم' : 'Department'}</InputLabel>
            <Select
              value={formData.department_id}
              onChange={(e) => handleInputChange('department_id', e.target.value)}
              label={lang === 'ar' ? 'القسم' : 'Department'}
            >
              <MenuItem value="">
                <em>{lang === 'ar' ? 'بدون قسم' : 'No Department'}</em>
              </MenuItem>
              {departments.map((dept) => (
                <MenuItem key={dept.id} value={dept.id.toString()}>
                  {lang === 'ar' ? dept.name.ar : dept.name.en}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Status Row */}
          <FormControl fullWidth>
            <InputLabel>{lang === 'ar' ? 'حالة المشروع' : 'Project Status'}</InputLabel>
            <Select
              value={formData.status}
              onChange={(e) => handleInputChange('status', e.target.value)}
              label={lang === 'ar' ? 'حالة المشروع' : 'Project Status'}
            >
              {statusOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Dates Row */}
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
            <TextField
              fullWidth
              type="date"
              label={lang === 'ar' ? 'تاريخ البداية' : 'Start Date'}
              value={formData.start_datetime}
              onChange={(e) => handleInputChange('start_datetime', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              type="date"
              label={lang === 'ar' ? 'تاريخ النهاية' : 'End Date'}
              value={formData.end_datetime}
              onChange={(e) => handleInputChange('end_datetime', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              fullWidth
              type="date"
              label={lang === 'ar' ? 'التاريخ المتوقع' : 'Estimated Date'}
              value={formData.estimated_datetime}
              onChange={(e) => handleInputChange('estimated_datetime', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Box>

          {/* Description Row */}
          <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', md: 'row' } }}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label={lang === 'ar' ? 'وصف المشروع (عربي)' : 'Project Description (Arabic)'}
              value={formData.description.ar}
              onChange={(e) => handleLanguageInputChange('description', 'ar', e.target.value)}
            />
            <TextField
              fullWidth
              multiline
              rows={4}
              label={lang === 'ar' ? 'وصف المشروع (إنجليزي)' : 'Project Description (English)'}
              value={formData.description.en}
              onChange={(e) => handleLanguageInputChange('description', 'en', e.target.value)}
            />
          </Box>

          {/* Notes */}
          <TextField
            fullWidth
            multiline
            rows={3}
            label={lang === 'ar' ? 'ملاحظات' : 'Notes'}
            value={formData.notes}
            onChange={(e) => handleInputChange('notes', e.target.value)}
          />

          {/* File Upload Section */}
          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
              {lang === 'ar' ? 'المرفقات' : 'Attachments'}
            </Typography>
            <FileUpload
              files={files}
              onFilesChange={setFiles}
              existingFiles={existingFiles}
              onDeleteExisting={async (fileId) => {
                if (project) {
                  try {
                    await projectManagementApi.deleteProjectFile(project.id, fileId);
                    setExistingFiles(existingFiles.filter(f => f.id !== fileId));
                  } catch (error) {
                    console.error('Error deleting file:', error);
                  }
                }
              }}
              lang={lang}
              multiple={true}
              maxSize={10}
            />
          </Box>

        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button 
          onClick={onClose} 
          disabled={loading}
          variant="outlined"
        >
          {lang === 'ar' ? 'إلغاء' : 'Cancel'}
        </Button>
        <Button 
          onClick={handleSubmit} 
          disabled={loading}
          variant="contained"
          startIcon={loading ? <CircularProgress size={20} /> : null}
        >
          {loading 
            ? (lang === 'ar' ? 'جاري الحفظ...' : 'Saving...')
            : isEditMode 
              ? (lang === 'ar' ? 'تحديث' : 'Update')
              : (lang === 'ar' ? 'إضافة' : 'Add')
          }
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProjectModal;
