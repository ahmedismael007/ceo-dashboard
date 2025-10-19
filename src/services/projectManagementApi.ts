// API service for project management backend
import { getApiHeaders, handleApiError } from '@/lib/utils/api';

const API_BASE_URL = 'http://127.0.0.1:8000/api';

export interface Project {
  id: number;
  name: {
    ar: string;
    en: string;
  };
  owner_id: number;
  key: string;
  description: {
    ar: string;
    en: string;
  };
  start_datetime: string;
  end_datetime: string;
  estimated_datetime: string;
  status: string;
  notes: string;
  created_at: string;
  updated_at: string;
  sprints?: Sprint[];
}

export interface Sprint {
  id: number;
  name: {
    ar: string;
    en: string;
  };
  description: {
    ar: string;
    en: string;
  };
  project_id: number;
  start_date: string;
  end_date: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface Department {
  id: number;
  name: {
    ar: string;
    en: string;
  };
  description: string;
  parent_id: number | null;
  manager_id: number | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  level: number;
  is_root: boolean;
  has_children: boolean;
  children_count: number;
  path: Array<{ id: number; name: { ar: string; en: string } }>;
}

export interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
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

  async createProject(projectData: any): Promise<Project> {
    console.log('Sending project data:', projectData); // Debug log
    
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: 'POST',
      headers: getApiHeaders(),
      mode: 'cors',
      body: JSON.stringify(projectData),
    });

    console.log('Response status:', response.status); // Debug log

    if (!response.ok) {
      const errorData = await response.text();
      console.error('API Error:', errorData); // Debug log
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorData}`);
    }

    const data = await response.json();
    return data.data;
  }

  async updateProject(id: number, projectData: any): Promise<Project> {
    console.log('Updating project data:', projectData); // Debug log
    
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'PUT',
      headers: getApiHeaders(),
      mode: 'cors',
      body: JSON.stringify(projectData),
    });

    console.log('Update response status:', response.status); // Debug log

    if (!response.ok) {
      const errorData = await response.text();
      console.error('Update API Error:', errorData); // Debug log
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorData}`);
    }

    const data = await response.json();
    return data.data;
  }

  async deleteProject(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: 'DELETE',
      headers: getApiHeaders(),
      mode: 'cors',
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorData}`);
    }
  }

  // Get project with its sprints
  async getProjectWithSprints(id: number): Promise<Project> {
    const response = await fetch(`${API_BASE_URL}/projects/${id}/sprints`, {
      method: 'GET',
      headers: getApiHeaders(),
      mode: 'cors',
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorData}`);
    }

    const data = await response.json();
    return data.data;
  }

  // Get sprints for a specific project
  async getProjectSprints(projectId: number): Promise<Sprint[]> {
    const response = await fetch(`${API_BASE_URL}/projects/${projectId}/sprints`, {
      method: 'GET',
      headers: getApiHeaders(),
      mode: 'cors',
    });

    if (!response.ok) {
      const errorData = await response.text();
      throw new Error(`HTTP error! status: ${response.status}, message: ${errorData}`);
    }

    const data = await response.json();
    return data.data.sprints || [];
  }

  async getProjectsWithSprintsAndTasks(): Promise<Project[]> {
    const response = await this.fetchApi<Project[]>('/projects-with-sprints-tasks');
    return response.data;
  }

  async getProjectWithSprintsAndTasks(id: number): Promise<Project> {
    const response = await this.fetchApi<Project>(`/projects-with-sprints-tasks/${id}`);
    return response.data;
  }

  async getProjectsWithSprints(): Promise<Project[]> {
    const response = await this.fetchApi<Project[]>('/projects-with-sprints');
    return response.data;
  }

  async getProjectById(id: number): Promise<Project> {
    const response = await this.fetchApi<Project>(`/projects/${id}`);
    return response.data;
  }

  // Departments API
  async getAllDepartments(): Promise<Department[]> {
    const response = await this.fetchApi<Department[]>('/departments');
    return response.data;
  }

  async getDepartmentTree(): Promise<Department[]> {
    const response = await this.fetchApi<Department[]>('/departments/tree');
    return response.data;
  }

  async getRootDepartments(): Promise<Department[]> {
    const response = await this.fetchApi<Department[]>('/departments/roots');
    return response.data;
  }

  async getDepartmentsWithProjects(): Promise<Department[]> {
    const response = await this.fetchApi<Department[]>('/departments-with-projects');
    return response.data;
  }

  // Users API
  async getAllUsers(): Promise<User[]> {
    const response = await this.fetchApi<User[]>('/users');
    return response.data;
  }

  async getLatestUsers(): Promise<User[]> {
    const response = await this.fetchApi<User[]>('/users/latest');
    return response.data;
  }

  // Project Statistics
  async getProjectStats() {
    try {
      const projects = await this.getAllProjects();
      
      // Count projects by actual status values from backend
      const statusCounts = projects.reduce((acc, project) => {
        const status = project.status?.toLowerCase() || 'unknown';
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const stats = {
        total: projects.length,
        // Main status categories based on your database
        pending: statusCounts['pending'] || 0,
        approved: statusCounts['approved'] || 0,
        in_progress: statusCounts['in_progress'] || 0,
        cancelled: statusCounts['cancelled'] || 0,
        completed: statusCounts['completed'] || 0,
        accepted: statusCounts['accepted'] || 0,
        // Legacy mappings for backward compatibility
        active: (statusCounts['active'] || 0) + 
                (statusCounts['in_progress'] || 0) + 
                (statusCounts['in-progress'] || 0) + 
                (statusCounts['ongoing'] || 0),
        // Add all other statuses found in the data
        paused: statusCounts['paused'] || 0,
        archived: statusCounts['archived'] || 0,
        planning: statusCounts['planning'] || 0,
        review: statusCounts['review'] || 0,
        testing: statusCounts['testing'] || 0,
        deployed: statusCounts['deployed'] || 0,
        maintenance: statusCounts['maintenance'] || 0,
        // Include any unknown statuses
        ...Object.keys(statusCounts).reduce((acc, status) => {
          if (!['pending', 'approved', 'cancelled', 'completed', 'accepted', 'active', 'in_progress', 
                'in-progress', 'ongoing', 'paused', 'archived', 'planning', 'review', 'testing', 
                'deployed', 'maintenance'].includes(status)) {
            acc[status] = statusCounts[status];
          }
          return acc;
        }, {} as Record<string, number>)
      };


      return stats;
    } catch (error) {
      console.error('Error getting project stats:', error);
      return {
        total: 0,
        pending: 0,
        approved: 0,
        in_progress: 0,
        cancelled: 0,
        completed: 0,
        accepted: 0,
      };
    }
  }
}

export const projectManagementApi = new ProjectManagementApi();
