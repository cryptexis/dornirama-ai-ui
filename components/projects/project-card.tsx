"use client";

import { Project, ProjectStatus, CompanyCategory } from "@/types/project";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Mail, Phone, User } from "lucide-react";
import { useRouter } from "next/navigation";

interface ProjectCardProps {
  project: Project;
}

const STATUS_COLORS: Record<ProjectStatus, string> = {
  [ProjectStatus.DRAFT]: "bg-gray-500",
  [ProjectStatus.IN_PROGRESS]: "bg-blue-500",
  [ProjectStatus.REVIEW]: "bg-yellow-500",
  [ProjectStatus.COMPLETED]: "bg-green-500",
  [ProjectStatus.ARCHIVED]: "bg-slate-400",
};

const CATEGORY_COLORS: Record<CompanyCategory, string> = {
  [CompanyCategory.DOOR]: "bg-purple-500",
  [CompanyCategory.GARAGE]: "bg-orange-500",
};

const formatStatus = (status: ProjectStatus): string => {
  return status
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

const formatCategory = (category: CompanyCategory): string => {
  return category.charAt(0).toUpperCase() + category.slice(1);
};

const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export function ProjectCard({ project }: ProjectCardProps) {
  const router = useRouter();

  const handleViewDetails = () => {
    router.push(`/projects/${project.id}`);
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-200">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <CardTitle className="text-xl">{project.title}</CardTitle>
          <div className="flex gap-2">
            <Badge className={`${STATUS_COLORS[project.status]} text-white`}>
              {formatStatus(project.status)}
            </Badge>
            <Badge className={`${CATEGORY_COLORS[project.category]} text-white`}>
              {formatCategory(project.category)}
            </Badge>
          </div>
        </div>
        <CardDescription className="line-clamp-2">
          {project.description || "No description provided"}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-2">
        {project.customer_name && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <User className="h-4 w-4" />
            <span>{project.customer_name}</span>
          </div>
        )}

        {project.customer_email && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Mail className="h-4 w-4" />
            <span className="truncate">{project.customer_email}</span>
          </div>
        )}

        {project.customer_phone && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Phone className="h-4 w-4" />
            <span>{project.customer_phone}</span>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-muted-foreground pt-2">
          <Calendar className="h-4 w-4" />
          <span>Created {formatDate(project.created_at)}</span>
        </div>
      </CardContent>

      <CardFooter className="flex justify-between items-center">
        {project.creator_name && (
          <span className="text-sm text-muted-foreground">
            By {project.creator_name}
          </span>
        )}
        <Button variant="outline" size="sm" onClick={handleViewDetails}>
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
