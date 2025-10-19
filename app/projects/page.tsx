"use client";

import { useEffect, useState } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { CreateProjectDialog } from "@/components/projects/create-project-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { projectsApi, usersApi, companiesApi } from "@/lib/api";
import { Project, ProjectStatus, CompanyCategory } from "@/types/project";
import { User } from "@/types/user";
import { Company } from "@/types/company";
import { getCurrentUser, isBuilder } from "@/lib/auth";
import { Search, Plus } from "lucide-react";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(12);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Current user (from auth context)
  const currentUser = getCurrentUser();

  // Users for dropdowns
  const [users, setUsers] = useState<User[]>([]);

  // Company data
  const [company, setCompany] = useState<Company | null>(null);

  // Impersonation - which user we're acting as
  const [impersonatedUserId, setImpersonatedUserId] = useState<number | "all">("all");

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectStatus | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<CompanyCategory | "all">("all");
  const [creatorFilter, setCreatorFilter] = useState<number | "all">(
    isBuilder(currentUser) ? currentUser.id : "all"
  );

  // Selected project for details
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Create project dialog
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  // Get filtered users based on impersonated user's company
  const filteredUsers = users.filter((user) => {
    if (impersonatedUserId === "all") {
      return true; // Show all users when "All Users" is selected
    }
    const impersonatedUser = users.find((u) => u.id === impersonatedUserId);
    return impersonatedUser && user.company_id === impersonatedUser.company_id;
  });

  useEffect(() => {
    fetchUsers();
    fetchCompany();
  }, []);

  // Reset creator filter when impersonated user changes
  useEffect(() => {
    setCreatorFilter("all");
  }, [impersonatedUserId]);

  useEffect(() => {
    fetchProjects();
  }, [page, statusFilter, categoryFilter, searchQuery, creatorFilter, impersonatedUserId]);

  const fetchUsers = async () => {
    try {
      const response = await usersApi.fetchUsers();
      setUsers(response.items);
    } catch (err) {
      console.error("Failed to fetch users:", err);
    }
  };

  const fetchCompany = async () => {
    try {
      if (currentUser.company_id) {
        const companyData = await companiesApi.fetchCompany(currentUser.company_id);
        setCompany(companyData);
      }
    } catch (err) {
      console.error("Failed to fetch company:", err);
    }
  };

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError(null);

      const params: any = {
        page,
        page_size: pageSize,
      };

      // Filter by company if a specific user is impersonated
      if (impersonatedUserId !== "all") {
        const impersonatedUser = users.find((u) => u.id === impersonatedUserId);
        if (impersonatedUser && impersonatedUser.company_id) {
          params.company_id = impersonatedUser.company_id;
        }
      }

      if (statusFilter !== "all") params.status = statusFilter;
      if (categoryFilter !== "all") params.category = categoryFilter;
      if (creatorFilter !== "all") params.creator_id = creatorFilter;
      if (searchQuery) params.q = searchQuery;

      const response = await projectsApi.fetchProjects(params);
      setProjects(response.items);
      setTotal(response.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setPage(1); // Reset to first page on new search
    fetchProjects();
  };

  const totalPages = Math.ceil(total / pageSize);

  return (
    <div className="container mx-auto py-8 px-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold">Projects</h1>
          <p className="text-muted-foreground mt-2">
            {isBuilder(currentUser)
              ? "View and manage your projects"
              : "Manage and view all your projects"}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* Select User - Impersonation */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Select User:</span>
            <Select
              value={impersonatedUserId.toString()}
              onValueChange={(value) =>
                setImpersonatedUserId(value === "all" ? "all" : parseInt(value))
              }
            >
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="Select User" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Users</SelectItem>
                {users.map((user) => (
                  <SelectItem key={user.id} value={user.id.toString()}>
                    {user.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button onClick={() => setCreateDialogOpen(true)}>
            <Plus className="mr-2 h-4 w-4" /> New Project
          </Button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-card rounded-lg border p-4 mb-6">
        <div className="flex flex-col gap-4">
          {/* Search Bar */}
          <div className="flex gap-2">
            <Input
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              className="flex-1"
            />
            <Button onClick={handleSearch} variant="secondary">
              <Search className="h-4 w-4" />
            </Button>
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Creator Filter */}
            <Select
              value={creatorFilter.toString()}
              onValueChange={(value) =>
                setCreatorFilter(value === "all" ? "all" : parseInt(value))
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Creator" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Creators</SelectItem>
                {filteredUsers.map((user) => (
                  <SelectItem key={user.id} value={user.id.toString()}>
                    {user.email}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Status Filter */}
            <Select
              value={statusFilter}
              onValueChange={(value) =>
                setStatusFilter(value as ProjectStatus | "all")
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value={ProjectStatus.DRAFT}>Draft</SelectItem>
                <SelectItem value={ProjectStatus.IN_PROGRESS}>
                  In Progress
                </SelectItem>
                <SelectItem value={ProjectStatus.REVIEW}>Review</SelectItem>
                <SelectItem value={ProjectStatus.COMPLETED}>Completed</SelectItem>
                <SelectItem value={ProjectStatus.ARCHIVED}>Archived</SelectItem>
              </SelectContent>
            </Select>

            {/* Category Filter */}
            <Select
              value={categoryFilter}
              onValueChange={(value) => setCategoryFilter(value as CompanyCategory | "all")}
            >
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value={CompanyCategory.DOOR}>
                  Door
                </SelectItem>
                <SelectItem value={CompanyCategory.GARAGE}>
                  Garage
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results count */}
        <div className="mt-4 text-sm text-muted-foreground">
          {!loading && `Showing ${projects.length} of ${total} projects`}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="bg-destructive/10 text-destructive border border-destructive rounded-lg p-4 mb-6">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="p-6">
              <Skeleton className="h-6 w-3/4 mb-4" />
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-4 w-5/6" />
            </Card>
          ))}
        </div>
      )}

      {/* Projects Grid */}
      {!loading && projects.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onView={setSelectedProject}
            />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && projects.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No projects found</p>
          <p className="text-sm text-muted-foreground mt-2">
            Try adjusting your filters or create a new project
          </p>
        </div>
      )}

      {/* Pagination */}
      {!loading && totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <Button
            variant="outline"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </Button>
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          <Button
            variant="outline"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
          >
            Next
          </Button>
        </div>
      )}

      {/* Project Details Dialog */}
      <Dialog
        open={!!selectedProject}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedProject?.title}</DialogTitle>
            <DialogDescription>
              Project ID: {selectedProject?.id}
            </DialogDescription>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-1">Description</h4>
                <p className="text-sm text-muted-foreground">
                  {selectedProject.description || "No description provided"}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Status</h4>
                  <p className="text-sm">{selectedProject.status}</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Category</h4>
                  <p className="text-sm">{selectedProject.category}</p>
                </div>
              </div>
              {selectedProject.customer_name && (
                <div>
                  <h4 className="font-semibold mb-1">Customer</h4>
                  <p className="text-sm">{selectedProject.customer_name}</p>
                  {selectedProject.customer_email && (
                    <p className="text-sm text-muted-foreground">
                      {selectedProject.customer_email}
                    </p>
                  )}
                  {selectedProject.customer_phone && (
                    <p className="text-sm text-muted-foreground">
                      {selectedProject.customer_phone}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Create Project Dialog */}
      <CreateProjectDialog
        open={createDialogOpen}
        onOpenChange={setCreateDialogOpen}
        currentUser={currentUser}
        users={users}
        company={company}
        onProjectCreated={() => {
          fetchProjects(); // Refresh projects list
        }}
      />
    </div>
  );
}

// Missing Card import
import { Card } from "@/components/ui/card";
