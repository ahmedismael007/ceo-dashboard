// API service for project management backend
import { getApiHeaders, handleApiError } from '@/lib/utils/api';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export interface Project {
  id: number;
  name: {
    ar: string;
    en: string;
  };
  owner_id: number;
  department_id?: number | null;
  key: string;
  description: {
    ar: string;
    en: string;
  };
  start_datetime: string;
  end_datetime: string;
  estimated_datetime: string;
  status: string;
  notes?: string;
  created_at: string;
  updated_at: string;
  sprints?: Sprint[];
  users?: User[];
  department?: {
    id: number;
    name: {
      ar: string;
      en: string;
    };
  };
}

export interface Sprint {
  id: number;
  name: {
    ar: string;
    en: string;
  } | string;
  description: {
    ar: string;
    en: string;
  } | string;
  project_id: number;
  start_date: string;
  end_date: string;
  status: string;
  is_closed?: boolean;
  closed_at?: string | null;
  created_at: string;
  updated_at: string;
  tasks?: any[]; // Add tasks array for sprint with tasks
}

export interface Department {
  id: number;
  name: {
    ar: string;
    en: string;
  };
  description: string;
  parent_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  username: string;
  email: string;
  name?: string; // Computed field for backward compatibility
  avatar?: string;
  created_at?: string;
  updated_at?: string;
}

interface ApiResponse<T> {
  status: boolean;
  messages: {
    ar: string;
    en: string;
  };
  data: T;
}

class ProjectManagementApi {
  private async fetchApi<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        headers: getApiHeaders(),
        mode: 'cors',
      });

      if (!response.ok) {
        const errorData = await response.text();
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorData}`);
      }

      const data = await response.json();
      return data;
    } catch (error) {
      const apiError = handleApiError(error);
      console.error('API Error:', apiError);
      throw error;
    }
  }

  // Projects API
  async getAllProjects(): Promise<Project[]> {
    const response = await this.fetchApi<Project[]>('/projects');
    return response.data;
  }

  async createProject(projectData: any, files?: File[]): Promise<Project> {
    console.log('Sending project data:', projectData); // Debug log
    
    try {
      const formData = new FormData();
      
      // Add project data
      Object.keys(projectData).forEach(key => {
        const value = projectData[key];
        if (typeof value === 'object' && value !== null) {
          // Handle nested objects (like name, description)
          Object.keys(value).forEach(subKey => {
            formData.append(`${key}[${subKey}]`, value[subKey]);
          });
        } else if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });
      
      // Add files
      if (files && files.length > 0) {
        files.forEach(file => {
          formData.append('files[]', file);
        });
      }

      const response = await fetch(`${API_BASE_URL}/projects`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          // Don't set Content-Type for FormData
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Server response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, response: ${errorText}`);
      }

      const data = await response.json();
      console.log('Server response:', data); // Debug log
      return data.data;
    } catch (error) {
      console.error('Error creating project:', error);
      throw handleApiError(error);
    }
  }

  async updateProject(projectId: number, projectData: any, files?: File[]): Promise<Project> {
    try {
      const formData = new FormData();
      formData.append('_method', 'PUT'); // Laravel method spoofing
      
      // Add project data
      Object.keys(projectData).forEach(key => {
        const value = projectData[key];
        if (typeof value === 'object' && value !== null) {
          Object.keys(value).forEach(subKey => {
            formData.append(`${key}[${subKey}]`, value[subKey]);
          });
        } else if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });
      
      // Add files
      if (files && files.length > 0) {
        files.forEach(file => {
          formData.append('files[]', file);
        });
      }

      const response = await fetch(`${API_BASE_URL}/projects/${projectId}`, {
        method: 'POST', // Use POST with _method=PUT for file uploads
        headers: {
          'Accept': 'application/json',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating project:', error);
      throw handleApiError(error);
    }
  }

  async deleteProject(projectId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}`, {
        method: 'DELETE',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      throw handleApiError(error);
    }
  }

  async deleteProjectFile(projectId: number, mediaId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}/files/${mediaId}`, {
        method: 'DELETE',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting project file:', error);
      throw handleApiError(error);
    }
  }

  async getProjectWithSprints(projectId: number): Promise<Project> {
    const response = await this.fetchApi<Project>(`/projects-with-sprints/${projectId}`);
    return response.data;
  }

  async getProjectWithSprintsAndTasks(projectId: number): Promise<Project> {
    const response = await this.fetchApi<Project>(`/projects-with-sprints-tasks/${projectId}`);
    return response.data;
  }

  // Departments API
  async getAllDepartments(): Promise<Department[]> {
    const response = await this.fetchApi<Department[]>('/departments/all');
    return response.data;
  }

  // Users API
  async getAllUsers(): Promise<User[]> {
    const response = await this.fetchApi<User[]>('/users');
    return response.data;
  }

  async getLimitedUsers(limit: number = 10): Promise<User[]> {
    const response = await this.fetchApi<User[]>(`/users?limit=${limit}`);
    return response.data;
  }

  async getUsersPaginated(page: number = 1, perPage: number = 20, search: string = ''): Promise<{
    data: User[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number;
    to: number;
  }> {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        per_page: perPage.toString(),
      });
      
      if (search) {
        params.append('search', search);
      }

      const response = await fetch(`${API_BASE_URL}/users?${params.toString()}`, {
        headers: getApiHeaders(),
        mode: 'cors',
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      return result.data;
    } catch (error) {
      console.error('Error fetching paginated users:', error);
      throw handleApiError(error);
    }
  }

  async getLatestUsers(): Promise<User[]> {
    const response = await this.fetchApi<User[]>('/users/latest');
    return response.data;
  }

  // Add user to project
  async addUserToProject(projectId: number, userId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}/users`, {
        method: 'POST',
        headers: getApiHeaders(),
        body: JSON.stringify({ user_id: userId }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error adding user to project:', error);
      throw handleApiError(error);
    }
  }

  // Remove user from project
  async removeUserFromProject(projectId: number, userId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}/users/${userId}`, {
        method: 'DELETE',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error removing user from project:', error);
      throw handleApiError(error);
    }
  }

  // Get project statistics
  async getProjectStats(): Promise<any> {
    try {
      const projects = await this.getAllProjects();
      
      // Calculate stats from projects
      const stats = {
        total: projects.length,
        pending: projects.filter(p => p.status === 'pending').length,
        approved: projects.filter(p => p.status === 'approved').length,
        in_progress: projects.filter(p => p.status === 'in_progress').length,
        canceled: projects.filter(p => p.status === 'canceled' || p.status === 'cancelled').length,
        cancelled: projects.filter(p => p.status === 'canceled' || p.status === 'cancelled').length, // Keep for backward compatibility
        completed: projects.filter(p => p.status === 'completed').length,
      };
      
      return stats;
    } catch (error) {
      console.error('Error fetching project stats:', error);
      throw handleApiError(error);
    }
  }

  // Get sprint with tasks
  async getSprintWithTasks(sprintId: number): Promise<Sprint> {
    try {
      const response = await fetch(`${API_BASE_URL}/sprints-with-tasks/${sprintId}`, {
        method: 'GET',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data; // Extract data from API response
    } catch (error) {
      console.error('Error fetching sprint with tasks:', error);
      throw handleApiError(error);
    }
  }

  // Sprint Management
  async createSprint(sprintData: any): Promise<Sprint> {
    try {
      const response = await fetch(`${API_BASE_URL}/sprints`, {
        method: 'POST',
        headers: getApiHeaders(),
        body: JSON.stringify(sprintData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error creating sprint:', error);
      throw handleApiError(error);
    }
  }

  async updateSprint(sprintId: number, sprintData: any): Promise<Sprint> {
    try {
      const response = await fetch(`${API_BASE_URL}/sprints/${sprintId}`, {
        method: 'PUT',
        headers: getApiHeaders(),
        body: JSON.stringify(sprintData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating sprint:', error);
      throw handleApiError(error);
    }
  }

  // Close current sprint and start new one
  async closeSprintAndStartNew(sprintId: number, newSprintData?: any): Promise<{ closed_sprint: Sprint; new_sprint: Sprint; moved_tasks_count: number; message?: string }> {
    try {
      console.log('API Call: closeSprintAndStartNew', { sprintId, newSprintData });
      
      const response = await fetch(`${API_BASE_URL}/sprints/${sprintId}/close-and-start-new`, {
        method: 'POST',
        headers: getApiHeaders(),
        body: JSON.stringify(newSprintData || {}),
      });

      console.log('Response status:', response.status);

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        console.error('Error response:', errorData);
        
        if (errorData?.message) {
          throw new Error(errorData.message);
        }
        
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log('Success response:', data);
      return data.data;
    } catch (error) {
      console.error('Error closing sprint and starting new:', error);
      throw handleApiError(error);
    }
  }

  // Status Management
  async getProjectStatuses(projectId: number): Promise<any[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/statuses?project_id=${projectId}`, {
        method: 'GET',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching project statuses:', error);
      throw handleApiError(error);
    }
  }

  async createStatus(statusData: any): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/statuses`, {
        method: 'POST',
        headers: getApiHeaders(),
        body: JSON.stringify(statusData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error creating status:', error);
      throw handleApiError(error);
    }
  }

  async updateStatus(statusId: number, statusData: any): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/statuses/${statusId}`, {
        method: 'PUT',
        headers: getApiHeaders(),
        body: JSON.stringify(statusData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating status:', error);
      throw handleApiError(error);
    }
  }

  async deleteStatus(statusId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/statuses/${statusId}`, {
        method: 'DELETE',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting status:', error);
      throw handleApiError(error);
    }
  }

  // Task Management
  async createTask(taskData: any, files?: File[]): Promise<any> {
    try {
      const formData = new FormData();
      
      // Add task data
      Object.keys(taskData).forEach(key => {
        const value = taskData[key];
        if (typeof value === 'object' && value !== null) {
          Object.keys(value).forEach(subKey => {
            formData.append(`${key}[${subKey}]`, value[subKey]);
          });
        } else if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });
      
      // Add files
      if (files && files.length > 0) {
        files.forEach(file => {
          formData.append('files[]', file);
        });
      }

      const response = await fetch(`${API_BASE_URL}/tasks`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error creating task:', error);
      throw handleApiError(error);
    }
  }

  async updateTask(taskId: number, taskData: any, files?: File[]): Promise<any> {
    try {
      const formData = new FormData();
      formData.append('_method', 'PUT');
      
      // Add task data
      Object.keys(taskData).forEach(key => {
        const value = taskData[key];
        if (typeof value === 'object' && value !== null) {
          Object.keys(value).forEach(subKey => {
            formData.append(`${key}[${subKey}]`, value[subKey]);
          });
        } else if (value !== null && value !== undefined) {
          formData.append(key, value);
        }
      });
      
      // Add files
      if (files && files.length > 0) {
        files.forEach(file => {
          formData.append('files[]', file);
        });
      }

      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating task:', error);
      throw handleApiError(error);
    }
  }

  async deleteTaskFile(taskId: number, mediaId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/files/${mediaId}`, {
        method: 'DELETE',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting task file:', error);
      throw handleApiError(error);
    }
  }

  async reorderStatuses(statuses: { id: number; order: number }[]): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/statuses/reorder`, {
        method: 'POST',
        headers: getApiHeaders(),
        body: JSON.stringify({ statuses }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error reordering statuses:', error);
      throw handleApiError(error);
    }
  }

  async deleteTask(taskId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
        method: 'DELETE',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      throw handleApiError(error);
    }
  }

  // Task User Management
  async addUserToTask(taskId: number, userId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/users`, {
        method: 'POST',
        headers: getApiHeaders(),
        body: JSON.stringify({ user_id: userId }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error adding user to task:', error);
      throw handleApiError(error);
    }
  }

  async removeUserFromTask(taskId: number, userId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/users/${userId}`, {
        method: 'DELETE',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error removing user from task:', error);
      throw handleApiError(error);
    }
  }

  // Comments API
  async getTaskComments(taskId: number): Promise<any[]> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/comments`, {
        method: 'GET',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error fetching task comments:', error);
      throw handleApiError(error);
    }
  }

  async addTaskComment(taskId: number, commentData: { content: string; user_id: number }): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/comments`, {
        method: 'POST',
        headers: getApiHeaders(),
        body: JSON.stringify(commentData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error adding task comment:', error);
      throw handleApiError(error);
    }
  }

  async updateTaskComment(commentId: number, commentData: { content: string }): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
        method: 'PUT',
        headers: getApiHeaders(),
        body: JSON.stringify(commentData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error updating task comment:', error);
      throw handleApiError(error);
    }
  }

  async deleteTaskComment(commentId: number): Promise<void> {
    try {
      const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
        method: 'DELETE',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error deleting task comment:', error);
      throw handleApiError(error);
    }
  }

  // Project Review APIs
  async closeProject(projectData: {
    project_id: number;
    final_status: 'approved' | 'canceled';
    rating?: number;
    review_notes?: string;
  }): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/close`, {
        method: 'POST',
        headers: getApiHeaders(),
        body: JSON.stringify(projectData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error closing project:', error);
      throw handleApiError(error);
    }
  }

  async getProjectReview(projectId: number): Promise<any> {
    try {
      const response = await fetch(`${API_BASE_URL}/projects/${projectId}/review`, {
        method: 'GET',
        headers: getApiHeaders(),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error getting project review:', error);
      throw handleApiError(error);
    }
  }

}

export const projectManagementApi = new ProjectManagementApi();
