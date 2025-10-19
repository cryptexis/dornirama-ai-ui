export enum ProjectStatus {
  DRAFT = "draft",
  IN_PROGRESS = "in_progress",
  REVIEW = "review",
  COMPLETED = "completed",
  ARCHIVED = "archived",
}

export enum CompanyCategory {
  DOOR = "door",
  GARAGE = "garage",
}

export interface Project {
  id: number;
  title: string;
  description: string | null;
  status: ProjectStatus;
  category: CompanyCategory;
  company_id: number | null;
  customer_name: string | null;
  customer_email: string | null;
  customer_phone: string | null;
  cover_image_url: string | null;
  originals_urls: string[] | null;
  creator_id: number | null;
  creator_name: string | null;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
}

export interface ProjectListResponse {
  items: Project[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
}
