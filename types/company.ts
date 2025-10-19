import { CompanyCategory } from "./project";

export interface Company {
  id: number;
  name: string;
  categories_supported: CompanyCategory[];
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
  deleted_at: string | null;
}

export interface CompanyListResponse {
  items: Company[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
}