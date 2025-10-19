"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Project, ProjectStatus } from "@/types/project";
import { User } from "@/types/user";
import { projectsApi, usersApi } from "@/lib/api";
import { getCurrentUser } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { OverviewTab } from "@/components/projects/tabs/overview-tab";
import { VisualizerTab } from "@/components/projects/tabs/visualizer-tab";
import { GalleryTab } from "@/components/projects/tabs/gallery-tab";
import { ActivityLogTab } from "@/components/projects/tabs/activity-log-tab";
import { EditProjectDialog } from "@/components/projects/edit-project-dialog";
import { DeleteProjectDialog } from "@/components/projects/delete-project-dialog";
import { ArrowLeft, Edit, Trash2, Loader2 } from "lucide-react";

export default function ProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const projectId = Number(params.id);
  const currentUser = getCurrentUser();

  const [project, setProject] = useState<Project | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Fetch project data and users
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [projectData, usersData] = await Promise.all([
          projectsApi.fetchProject(projectId),
          usersApi.fetchUsers(),
        ]);
        setProject(projectData);
        setUsers(usersData.items);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load project");
      } finally {
        setLoading(false);
      }
    };

    if (projectId) {
      fetchData();
    }
  }, [projectId]);

  // Handle status change
  const handleStatusChange = async (newStatus: ProjectStatus) => {
    if (!project) return;

    try {
      setUpdatingStatus(true);
      const updatedProject = await projectsApi.updateProject(project.id, {
        status: newStatus,
      });
      setProject(updatedProject);
    } catch (err) {
      alert(
        err instanceof Error ? err.message : "Failed to update project status"
      );
    } finally {
      setUpdatingStatus(false);
    }
  };

  // Handle edit button click
  const handleEdit = () => {
    setEditDialogOpen(true);
  };

  // Handle project update
  const handleProjectUpdate = (updatedProject: Project) => {
    setProject(updatedProject);
  };

  // Handle project deletion
  const handleProjectDelete = () => {
    // Redirect to projects list after deletion
    router.push("/projects");
  };

  // Check if current user has permission to edit/delete
  const canEditDelete =
    currentUser.company_id !== null &&
    project?.company_id !== null &&
    currentUser.company_id === project?.company_id;

  // Get status display text
  const getStatusDisplay = (status: ProjectStatus) => {
    return status.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase());
  };

  // Get category color
  const getCategoryColor = (category: string) => {
    switch (category) {
      case "door":
        return "bg-purple-500 text-white";
      case "garage":
        return "bg-orange-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    );
  }

  // Error state
  if (error || !project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-destructive">{error || "Project not found"}</p>
        <Button onClick={() => router.push("/projects")} variant="outline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Projects
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Persistent Header */}
      <div className="border-b bg-card sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          {/* Back Button */}
          <div className="mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/projects")}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Button>
          </div>

          {/* Header Content */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Left Side: Title and Meta */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-2">{project.title}</h1>
              <div className="flex flex-wrap items-center gap-2">
                <Badge className={getCategoryColor(project.category)}>
                  {project.category.toUpperCase()}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  ID: {project.id}
                </span>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">
                  Created{" "}
                  {new Date(project.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>
            </div>

            {/* Right Side: Status and Actions */}
            <div className="flex items-center gap-3">
              {/* Status Selector */}
              {canEditDelete && (
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">Status:</span>
                  <Select
                    value={project.status}
                    onValueChange={(value) =>
                      handleStatusChange(value as ProjectStatus)
                    }
                    disabled={updatingStatus}
                  >
                    <SelectTrigger className="w-[160px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="draft">Draft</SelectItem>
                      <SelectItem value="in_progress">In Progress</SelectItem>
                      <SelectItem value="review">Review</SelectItem>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="archived">Archived</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Edit and Delete Buttons (only for same company) */}
              {canEditDelete && (
                <>
                  <Button onClick={handleEdit} variant="outline">
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                  <Button
                    onClick={() => setDeleteDialogOpen(true)}
                    variant="outline"
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="visualizer">Visualizer</TabsTrigger>
            <TabsTrigger value="gallery">Gallery</TabsTrigger>
            <TabsTrigger value="activity">Activity Log</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <OverviewTab project={project} />
          </TabsContent>

          <TabsContent value="visualizer">
            <VisualizerTab project={project} />
          </TabsContent>

          <TabsContent value="gallery">
            <GalleryTab project={project} />
          </TabsContent>

          <TabsContent value="activity">
            <ActivityLogTab project={project} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Edit Dialog */}
      {project && (
        <EditProjectDialog
          open={editDialogOpen}
          onOpenChange={setEditDialogOpen}
          project={project}
          users={users}
          onUpdate={handleProjectUpdate}
        />
      )}

      {/* Delete Dialog */}
      {project && (
        <DeleteProjectDialog
          open={deleteDialogOpen}
          onOpenChange={setDeleteDialogOpen}
          project={project}
          onDelete={handleProjectDelete}
        />
      )}
    </div>
  );
}
