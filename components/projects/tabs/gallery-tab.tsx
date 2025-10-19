"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Project } from "@/types/project";
import { ImageIcon, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GalleryTabProps {
  project: Project;
}

// Placeholder interface for renders
interface Render {
  id: string;
  url: string;
  category: "door" | "garage";
  status: "pending" | "accepted" | "rejected";
  created_at: string;
}

export function GalleryTab({ project }: GalleryTabProps) {
  // TODO: Fetch actual renders from API
  const [renders, setRenders] = useState<Render[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<"all" | "door" | "garage">("all");

  const filteredRenders = renders.filter(
    (render) =>
      (selectedCategory === "all" || render.category === selectedCategory) &&
      render.status === "accepted"
  );

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div className="flex gap-2">
        <Button
          variant={selectedCategory === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("all")}
        >
          All
        </Button>
        <Button
          variant={selectedCategory === "door" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("door")}
        >
          Door
        </Button>
        <Button
          variant={selectedCategory === "garage" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("garage")}
        >
          Garage
        </Button>
      </div>

      {/* Gallery Grid */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <ImageIcon className="h-5 w-5" />
          Accepted Renders
          {filteredRenders.length > 0 && (
            <Badge variant="secondary">{filteredRenders.length}</Badge>
          )}
        </h3>

        {filteredRenders.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRenders.map((render) => (
              <div key={render.id} className="relative group">
                <img
                  src={render.url}
                  alt={`${render.category} render`}
                  className="w-full h-48 object-cover rounded-lg border"
                />
                <div className="absolute top-2 left-2">
                  <Badge
                    variant={render.category === "door" ? "default" : "secondary"}
                    className="capitalize"
                  >
                    {render.category}
                  </Badge>
                </div>
                <div className="absolute top-2 right-2">
                  <Badge variant="outline" className="bg-green-500/90 text-white border-green-500">
                    <Check className="h-3 w-3 mr-1" />
                    Accepted
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <ImageIcon className="h-16 w-16 mx-auto mb-3 opacity-50" />
            <p className="text-sm">No accepted renders yet</p>
            <p className="text-xs mt-1">
              Run the visualizer and accept renders to see them here
            </p>
          </div>
        )}
      </Card>

      {/* Original Photos Reference */}
      {(project.cover_image_url || project.originals_urls?.length) && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Original Photos</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.cover_image_url && (
              <div className="relative">
                <img
                  src={project.cover_image_url}
                  alt="Cover"
                  className="w-full h-48 object-cover rounded-lg border"
                />
                <div className="absolute top-2 left-2 bg-primary text-primary-foreground px-2 py-1 rounded text-xs font-medium">
                  Cover
                </div>
              </div>
            )}
            {project.originals_urls?.map((url, index) => (
              <div key={index}>
                <img
                  src={url}
                  alt={`Original ${index + 1}`}
                  className="w-full h-48 object-cover rounded-lg border"
                />
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
