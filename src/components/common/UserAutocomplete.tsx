"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Autocomplete, TextField, CircularProgress, Avatar, Box, Typography } from '@mui/material';
import { projectManagementApi, User } from '@/services/projectManagementApi';

interface UserAutocompleteProps {
  value: User | null;
  onChange: (user: User | null) => void;
  label?: string;
  placeholder?: string;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  size?: 'small' | 'medium';
  fullWidth?: boolean;
  excludeUserIds?: number[];
  lang?: string;
}

export const UserAutocomplete: React.FC<UserAutocompleteProps> = ({
  value,
  onChange,
  label = 'Select User',
  placeholder = 'Search users...',
  error = false,
  helperText = '',
  disabled = false,
  size = 'medium',
  fullWidth = true,
  excludeUserIds = [],
  lang = 'en',
}) => {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [totalUsers, setTotalUsers] = useState(0);
  const listboxRef = useRef<HTMLUListElement>(null);

  // Fetch users with pagination
  const fetchUsers = useCallback(async (pageNum: number, search: string = '', append: boolean = false) => {
    if (loading) return;
    
    setLoading(true);
    try {
      const response = await projectManagementApi.getUsersPaginated(pageNum, 20, search);
      
      const filteredData = response.data.filter(user => !excludeUserIds.includes(user.id));
      
      if (append) {
        // Remove duplicates by creating a Map with user.id as key
        setOptions(prev => {
          const existingIds = new Set(prev.map(u => u.id));
          const newUsers = filteredData.filter(u => !existingIds.has(u.id));
          return [...prev, ...newUsers];
        });
      } else {
        setOptions(filteredData);
      }
      
      setHasMore(response.current_page < response.last_page);
      setTotalUsers(response.total);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  }, [loading, excludeUserIds]);

  // Initial load when dropdown opens
  useEffect(() => {
    if (open && options.length === 0) {
      setPage(1);
      fetchUsers(1, ''); // Load first page without search
    }
  }, [open]);

  // Search with debounce
  useEffect(() => {
    if (!open) return;

    const timeoutId = setTimeout(() => {
      setPage(1);
      fetchUsers(1, inputValue, false);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [inputValue, open]);

  // Infinite scroll handler
  const handleScroll = useCallback((event: React.SyntheticEvent) => {
    const listboxNode = event.currentTarget;
    const position = listboxNode.scrollTop + listboxNode.clientHeight;
    const bottom = listboxNode.scrollHeight - 10; // 10px threshold

    if (position >= bottom && hasMore && !loading) {
      const nextPage = page + 1;
      setPage(nextPage);
      fetchUsers(nextPage, inputValue, true);
    }
  }, [hasMore, loading, page, inputValue, fetchUsers]);

  return (
    <Autocomplete
      open={open}
      onOpen={() => {
        setOpen(true);
        setInputValue(''); // Clear input when opening
      }}
      onClose={() => setOpen(false)}
      value={value}
      onChange={(_, newValue) => onChange(newValue)}
      inputValue={inputValue}
      onInputChange={(_, newInputValue) => setInputValue(newInputValue)}
      options={options}
      loading={loading}
      disabled={disabled}
      fullWidth={fullWidth}
      size={size}
      getOptionKey={(option) => `user-${option.id}`}
      getOptionLabel={(option) => {
        if (typeof option === 'string') return option;
        return `${option.first_name} ${option.last_name}`;
      }}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      ListboxProps={{
        onScroll: handleScroll,
        ref: listboxRef,
        style: { maxHeight: '300px' },
      }}
      renderOption={(props, option) => {
        const { key, ...otherProps } = props;
        return (
          <Box 
            key={key}
            component="li" 
            {...otherProps}
            sx={{ display: 'flex', alignItems: 'center', gap: 2 }}
          >
            <Avatar
              sx={{
                width: 32,
                height: 32,
                bgcolor: 'primary.main',
                fontSize: '0.875rem',
              }}
            >
              {option.first_name?.[0]}{option.last_name?.[0]}
            </Avatar>
            <Box>
              <Typography variant="body2">
                {option.first_name} {option.last_name}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {option.email}
              </Typography>
            </Box>
          </Box>
        );
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          placeholder={placeholder}
          error={error}
          helperText={helperText}
          InputProps={{
            ...params.InputProps,
            endAdornment: (
              <>
                {loading ? <CircularProgress color="inherit" size={20} /> : null}
                {params.InputProps.endAdornment}
              </>
            ),
          }}
        />
      )}
      noOptionsText={
        loading 
          ? (lang === 'ar' ? 'جاري التحميل...' : 'Loading...') 
          : (lang === 'ar' ? 'لا يوجد مستخدمين' : 'No users found')
      }
      loadingText={lang === 'ar' ? 'جاري التحميل...' : 'Loading...'}
    />
  );
};

export default UserAutocomplete;
