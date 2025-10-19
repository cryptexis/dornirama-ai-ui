"use client";

import { Card } from "@/components/ui/card";
import { Project } from "@/types/project";
import { Calendar, User, Mail, Phone } from "lucide-react";

interface OverviewTabProps {
  project: Project;
}

export function OverviewTab({ project }: OverviewTabProps) {
  return (
    <div className="space-y-6">
      {/* Customer Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <User className="h-5 w-5" />
          Customer Information
        </h3>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-muted-foreground mb-1">Name</dt>
            <dd className="font-medium">{project.customer_name || "N/A"}</dd>
          </div>
          {project.customer_email && (
            <div>
              <dt className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                <Mail className="h-3 w-3" />
                Email
              </dt>
              <dd className="font-medium">{project.customer_email}</dd>
            </div>
          )}
          {project.customer_phone && (
            <div>
              <dt className="text-sm text-muted-foreground mb-1 flex items-center gap-1">
                <Phone className="h-3 w-3" />
                Phone
              </dt>
              <dd className="font-medium">{project.customer_phone}</dd>
            </div>
          )}
        </dl>
      </Card>

      {/* Project Details */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Project Details</h3>
        <dl className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-muted-foreground mb-1">Description</dt>
            <dd className="font-medium">{project.description || "No description provided"}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground mb-1">Project Type</dt>
            <dd className="font-medium capitalize">{project.category}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground mb-1">Current Status</dt>
            <dd className="font-medium">
              {project.status.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground mb-1">Assigned Builder</dt>
            <dd className="font-medium">{project.creator_name || "Unassigned"}</dd>
          </div>
        </dl>
      </Card>

      {/* Timestamps */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Timeline
        </h3>
        <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <dt className="text-sm text-muted-foreground mb-1">Created</dt>
            <dd className="font-medium">
              {new Date(project.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground mb-1">Last Updated</dt>
            <dd className="font-medium">
              {new Date(project.updated_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground mb-1">Project ID</dt>
            <dd className="font-medium font-mono text-sm">{project.id}</dd>
          </div>
        </dl>
      </Card>

      {/* Uploaded Photos */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Uploaded Photos</h3>
        {project.cover_image_url || (project.originals_urls && project.originals_urls.length > 0) ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.cover_image_url && (
              <div className="relative">
                <img
                  src={project.cover_image_url}
                  alt="Cover photo"
                  className="w-full h-48 object-cover rounded-lg border"
                />
                <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                  Cover
                </div>
              </div>
            )}
            {project.originals_urls?.map((url, index) => (
              <div key={index} className="relative">
                <img
                  src={url}
                  alt={`Photo ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg border"
                />
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No photos uploaded yet</p>
        )}
      </Card>
    </div>
  );
}
