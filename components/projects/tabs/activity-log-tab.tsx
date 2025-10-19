"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/types/project";
import {
  Activity,
  Plus,
  Wand2,
  Check,
  X,
  Download,
  Edit,
} from "lucide-react";

interface ActivityLogTabProps {
  project: Project;
}

// Placeholder interface for activity logs
interface ActivityLog {
  id: string;
  type:
    | "project_created"
    | "visualizer_run"
    | "render_accepted"
    | "render_rejected"
    | "export"
    | "status_change"
    | "edit";
  description: string;
  user: string;
  timestamp: string;
}

const getActivityIcon = (type: ActivityLog["type"]) => {
  switch (type) {
    case "project_created":
      return <Plus className="h-4 w-4" />;
    case "visualizer_run":
      return <Wand2 className="h-4 w-4" />;
    case "render_accepted":
      return <Check className="h-4 w-4" />;
    case "render_rejected":
      return <X className="h-4 w-4" />;
    case "export":
      return <Download className="h-4 w-4" />;
    case "status_change":
    case "edit":
      return <Edit className="h-4 w-4" />;
  }
};

const getActivityColor = (type: ActivityLog["type"]) => {
  switch (type) {
    case "project_created":
      return "bg-blue-500";
    case "visualizer_run":
      return "bg-purple-500";
    case "render_accepted":
      return "bg-green-500";
    case "render_rejected":
      return "bg-red-500";
    case "export":
      return "bg-orange-500";
    case "status_change":
    case "edit":
      return "bg-yellow-500";
  }
};

export function ActivityLogTab({ project }: ActivityLogTabProps) {
  // TODO: Fetch actual activity logs from API
  // For now, create initial activity log from project creation
  const activityLogs: ActivityLog[] = [
    {
      id: "1",
      type: "project_created",
      description: `Project created by ${project.creator_name || "Unknown"}`,
      user: project.creator_name || "System",
      timestamp: project.created_at,
    },
  ];

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Project Activity
          <Badge variant="secondary">{activityLogs.length}</Badge>
        </h3>

        <div className="space-y-4">
          {activityLogs.map((log, index) => (
            <div key={log.id} className="flex gap-4">
              {/* Timeline */}
              <div className="flex flex-col items-center">
                <div
                  className={`${getActivityColor(log.type)} rounded-full p-2 text-white`}
                >
                  {getActivityIcon(log.type)}
                </div>
                {index < activityLogs.length - 1 && (
                  <div className="w-0.5 h-full bg-border mt-2" />
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium">{log.description}</p>
                    <p className="text-sm text-muted-foreground mt-1">
                      by {log.user}
                    </p>
                  </div>
                  <time className="text-xs text-muted-foreground">
                    {new Date(log.timestamp).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </time>
                </div>
              </div>
            </div>
          ))}
        </div>

        {activityLogs.length === 1 && (
          <div className="mt-6 text-center py-4 text-muted-foreground">
            <p className="text-sm">Activity history will appear here</p>
          </div>
        )}
      </Card>
    </div>
  );
}
