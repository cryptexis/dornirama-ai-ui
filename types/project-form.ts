import { CompanyCategory, ProjectStatus } from "./project";

export interface CustomerMetaData {
  customer_name: string;
  customer_address_street: string;
  customer_address_city: string;
  customer_address_zip: string;
  customer_address_country: string;
  customer_phone?: string;
  customer_email?: string;
}

export interface ProjectMetaData {
  category: CompanyCategory;
  status: ProjectStatus;
  creator_id: number;
  description?: string;
}

export interface ProjectUploadData {
  images: File[];
  coverImageIndex: number;
}

export interface ProjectFormData extends CustomerMetaData, ProjectMetaData {
  title: string; // Auto-generated from customer name + category
  company_id: number;
  images?: File[];
  coverImageIndex?: number;
}

export type FormStep = "customer" | "project" | "upload" | "review";
