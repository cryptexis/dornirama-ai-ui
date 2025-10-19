import { Project, ProjectListResponse, ProjectStatus, CompanyCategory } from "@/types/project";
import { User, UserListResponse } from "@/types/user";
import { Company, CompanyListResponse } from "@/types/company";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export interface FetchProjectsParams {
  page?: number;
  page_size?: number;
  status?: ProjectStatus;
  category?: CompanyCategory;
  company_id?: number;
  creator_id?: number;
  q?: string;
  include_deleted?: boolean;
}

export const projectsApi = {
  /**
   * Fetch projects list with filters
   */
  async fetchProjects(params: FetchProjectsParams = {}): Promise<ProjectListResponse> {
    const searchParams = new URLSearchParams();

    if (params.page) searchParams.append("page", params.page.toString());
    if (params.page_size) searchParams.append("page_size", params.page_size.toString());
    if (params.status) searchParams.append("status", params.status);
    if (params.category) searchParams.append("category", params.category);
    if (params.company_id) searchParams.append("company_id", params.company_id.toString());
    if (params.creator_id) searchParams.append("creator_id", params.creator_id.toString());
    if (params.q) searchParams.append("q", params.q);
    if (params.include_deleted) searchParams.append("include_deleted", "true");

    const url = `${API_BASE_URL}/projects?${searchParams.toString()}`;
    const response = await fetch(url, {
      cache: "no-store", // Disable caching for real-time data
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Fetch a single project by ID
   */
  async fetchProject(id: number): Promise<Project> {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch project: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Create a new project
   */
  async createProject(projectData: Partial<Project>): Promise<Project> {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(projectData),
    });

    if (!response.ok) {
      throw new Error(`Failed to create project: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Update a project
   */
  async updateProject(id: number, projectData: Partial<Project>): Promise<Project> {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(projectData),
    });

    if (!response.ok) {
      throw new Error(`Failed to update project: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Delete a project (soft delete)
   */
  async deleteProject(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/projects/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Failed to delete project: ${response.statusText}`);
    }
  },
};

export const usersApi = {
  /**
   * Fetch users list
   */
  async fetchUsers(): Promise<UserListResponse> {
    const url = `${API_BASE_URL}/users?page_size=100`; // Get all users
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch users: ${response.statusText}`);
    }

    return response.json();
  },
};

export const companiesApi = {
  /**
   * Fetch companies list
   */
  async fetchCompanies(): Promise<CompanyListResponse> {
    const url = `${API_BASE_URL}/companies?page_size=100`; // Get all companies
    const response = await fetch(url, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch companies: ${response.statusText}`);
    }

    return response.json();
  },

  /**
   * Fetch a single company by ID
   */
  async fetchCompany(id: number): Promise<Company> {
    const response = await fetch(`${API_BASE_URL}/companies/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch company: ${response.statusText}`);
    }

    return response.json();
  },
};
