"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Project } from "@/types/project";
import { Wand2, Play, Clock } from "lucide-react";

interface VisualizerTabProps {
  project: Project;
}

export function VisualizerTab({ project }: VisualizerTabProps) {
  const [isRunning, setIsRunning] = useState(false);

  const handleRunVisualizer = () => {
    setIsRunning(true);
    // TODO: Implement visualizer job execution
    setTimeout(() => {
      setIsRunning(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Visualizer Controls */}
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold flex items-center gap-2 mb-2">
              <Wand2 className="h-5 w-5" />
              AI Visualizer
            </h3>
            <p className="text-sm text-muted-foreground">
              Generate AI-powered visualizations for this {project.category} project
            </p>
          </div>
          <Button onClick={handleRunVisualizer} disabled={isRunning}>
            {isRunning ? (
              <>
                <Clock className="mr-2 h-4 w-4 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="mr-2 h-4 w-4" />
                Run Visualizer
              </>
            )}
          </Button>
        </div>

        {/* Input Photo */}
        {project.cover_image_url && (
          <div className="mt-6">
            <h4 className="text-sm font-medium mb-2">Source Photo</h4>
            <img
              src={project.cover_image_url}
              alt="Source"
              className="w-full max-w-md h-64 object-cover rounded-lg border"
            />
          </div>
        )}
      </Card>

      {/* Visualizer Jobs History */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">Visualizer Jobs</h3>
        <div className="text-center py-8 text-muted-foreground">
          <Wand2 className="h-12 w-12 mx-auto mb-2 opacity-50" />
          <p className="text-sm">No visualizer jobs run yet</p>
          <p className="text-xs mt-1">Click "Run Visualizer" to generate AI renders</p>
        </div>
      </Card>
    </div>
  );
}
