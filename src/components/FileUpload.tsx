'use client';

import React, { useState } from 'react';
import {
  Box,
  Button,
  IconButton,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Paper,
  Chip,
} from '@mui/material';
import {
  CloudUpload,
  Delete,
  InsertDriveFile,
  Image as ImageIcon,
  PictureAsPdf,
  Description,
} from '@mui/icons-material';

interface FileUploadProps {
  files: File[];
  onFilesChange: (files: File[]) => void;
  existingFiles?: ExistingFile[];
  onDeleteExisting?: (fileId: number) => void;
  multiple?: boolean;
  accept?: string;
  maxSize?: number; // in MB
  lang?: string;
}

interface ExistingFile {
  id: number;
  name: string;
  size: number;
  mime_type: string;
  url: string;
  created_at: string;
}

const FileUpload: React.FC<FileUploadProps> = ({
  files,
  onFilesChange,
  existingFiles = [],
  onDeleteExisting,
  multiple = true,
  accept = '*/*',
  maxSize = 10,
  lang = 'en',
}) => {
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(Array.from(e.target.files));
    }
  };

  const handleFiles = (newFiles: File[]) => {
    // Filter files by size
    const validFiles = newFiles.filter((file) => {
      const fileSizeMB = file.size / (1024 * 1024);
      if (fileSizeMB > maxSize) {
        alert(
          lang === 'ar'
            ? `الملف ${file.name} أكبر من ${maxSize} ميجابايت`
            : `File ${file.name} is larger than ${maxSize}MB`
        );
        return false;
      }
      return true;
    });

    if (multiple) {
      onFilesChange([...files, ...validFiles]);
    } else {
      onFilesChange(validFiles.slice(0, 1));
    }
  };

  const handleRemove = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    onFilesChange(newFiles);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const getFileIcon = (fileName: string, mimeType?: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase();
    const mime = mimeType?.toLowerCase() || '';

    if (mime.startsWith('image/') || ['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp'].includes(ext || '')) {
      return <ImageIcon color="primary" />;
    }
    if (mime === 'application/pdf' || ext === 'pdf') {
      return <PictureAsPdf color="error" />;
    }
    if (mime.includes('word') || ['doc', 'docx'].includes(ext || '')) {
      return <Description color="info" />;
    }
    return <InsertDriveFile />;
  };

  return (
    <Box>
      {/* Upload Area */}
      <Paper
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        sx={{
          border: dragActive ? '2px dashed #2196f3' : '2px dashed #ccc',
          borderRadius: 2,
          p: 3,
          textAlign: 'center',
          backgroundColor: dragActive ? '#f0f8ff' : '#fafafa',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: '#2196f3',
            backgroundColor: '#f5f5f5',
          },
        }}
      >
        <input
          type="file"
          id="file-upload"
          multiple={multiple}
          accept={accept}
          onChange={handleChange}
          style={{ display: 'none' }}
        />
        <label htmlFor="file-upload" style={{ cursor: 'pointer', width: '100%', display: 'block' }}>
          <CloudUpload sx={{ fontSize: 48, color: '#2196f3', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            {lang === 'ar' ? 'اسحب الملفات هنا أو انقر للتحميل' : 'Drag files here or click to upload'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {lang === 'ar'
              ? `الحد الأقصى: ${maxSize} ميجابايت لكل ملف`
              : `Maximum: ${maxSize}MB per file`}
          </Typography>
        </label>
      </Paper>

      {/* Existing Files */}
      {existingFiles.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            {lang === 'ar' ? 'الملفات المرفوعة' : 'Uploaded Files'}
          </Typography>
          <List>
            {existingFiles.map((file) => (
              <ListItem
                key={file.id}
                sx={{
                  border: '1px solid #e0e0e0',
                  borderRadius: 1,
                  mb: 1,
                  backgroundColor: '#fff',
                }}
              >
                <Box sx={{ mr: 2 }}>{getFileIcon(file.name, file.mime_type)}</Box>
                <ListItemText
                  primary={file.name}
                  secondary={formatFileSize(file.size)}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    edge="end"
                    onClick={() => window.open(file.url, '_blank')}
                    sx={{ mr: 1 }}
                  >
                    <InsertDriveFile />
                  </IconButton>
                  {onDeleteExisting && (
                    <IconButton
                      edge="end"
                      onClick={() => onDeleteExisting(file.id)}
                      color="error"
                    >
                      <Delete />
                    </IconButton>
                  )}
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </Box>
      )}

      {/* New Files to Upload */}
      {files.length > 0 && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
            {lang === 'ar' ? 'ملفات جديدة' : 'New Files'}
            <Chip
              label={files.length}
              size="small"
              color="primary"
              sx={{ ml: 1 }}
            />
          </Typography>
          <List>
            {files.map((file, index) => (
              <ListItem
                key={index}
                sx={{
                  border: '1px solid #e3f2fd',
                  borderRadius: 1,
                  mb: 1,
                  backgroundColor: '#f5f5f5',
                }}
              >
                <Box sx={{ mr: 2 }}>{getFileIcon(file.name)}</Box>
                <ListItemText
                  primary={file.name}
                  secondary={formatFileSize(file.size)}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    edge="end"
                    onClick={() => handleRemove(index)}
                    color="error"
                  >
                    <Delete />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Box>
  );
};

export default FileUpload;
