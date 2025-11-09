export type VisionType = {
    id: number;
    description: Record<string, string>;
    created_at?: string;
    updated_at?: string;
};

export interface ProjectMedia {
  original_name: string;
  file_name: string;
  file_path: string;
  mime_type: string;
  file_size: number;
  uploaded_at: string;
}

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
  media?: ProjectMedia[];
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
    first_name: string;
    last_name: string;
    username: string;
    email: string;
    name?: string; // Computed field for backward compatibility
    avatar?: string;
    created_at?: string;
    updated_at?: string;
}

export interface Attachment {
    id: number;
    name: string;
    path: string;
    type: string;
    size: number;
}

export interface ProjectStats {
  total: number;
  pending: number;
  approved: number;
  in_progress: number;
  cancelled: number;
  completed: number;
  accepted: number;
  // Legacy support
  active?: number;
  // Additional statuses
  paused?: number;
  archived?: number;
  planning?: number;
  review?: number;
  testing?: number;
  deployed?: number;
  maintenance?: number;
  [key: string]: number | undefined; // Allow dynamic status properties
}