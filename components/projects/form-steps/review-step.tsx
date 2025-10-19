"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProjectFormData } from "@/types/project-form";
import { User } from "@/types/user";
import { projectsApi } from "@/lib/api";
import { Loader2 } from "lucide-react";

interface ReviewStepProps {
  formData: Partial<ProjectFormData>;
  onPrevious: () => void;
  onSuccess: () => void;
  users: User[];
}

export function ReviewStep({
  formData,
  onPrevious,
  onSuccess,
  users,
}: ReviewStepProps) {
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const assignedBuilder = users.find((u) => u.id === formData.creator_id);

  // Create preview URL for the uploaded image
  useEffect(() => {
    if (formData.images && formData.images.length > 0) {
      const file = formData.images[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result) {
          setImagePreview(e.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setImagePreview(null);
    }
  }, [formData.images]);

  const handleCreate = async () => {
    try {
      setCreating(true);
      setError(null);

      // Generate title from customer name and category
      const title = `${formData.customer_name} - ${formData.category?.toUpperCase()} Project`;

      // Prepare project data
      const projectData = {
        title,
        description: formData.description || null,
        status: formData.status!,
        category: formData.category!,
        company_id: formData.company_id || null,
        customer_name: formData.customer_name || null,
        customer_email: formData.customer_email || null,
        customer_phone: formData.customer_phone || null,
        creator_id: formData.creator_id || null,
        creator_name: assignedBuilder?.email || null,
      };

      // Create the project
      await projectsApi.createProject(projectData);

      // TODO: Upload images if any (requires S3 integration)
      // For now, we'll skip image upload

      onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create project");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Customer Information */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Customer Information</h3>
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Name</dt>
            <dd className="font-medium">{formData.customer_name}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Address</dt>
            <dd className="font-medium">
              {formData.customer_address_street}
              <br />
              {formData.customer_address_city}, {formData.customer_address_zip}
              <br />
              {formData.customer_address_country}
            </dd>
          </div>
          {formData.customer_phone && (
            <div>
              <dt className="text-muted-foreground">Phone</dt>
              <dd className="font-medium">{formData.customer_phone}</dd>
            </div>
          )}
          {formData.customer_email && (
            <div>
              <dt className="text-muted-foreground">Email</dt>
              <dd className="font-medium">{formData.customer_email}</dd>
            </div>
          )}
        </dl>
      </Card>

      {/* Project Details */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Project Details</h3>
        <dl className="space-y-2 text-sm">
          <div>
            <dt className="text-muted-foreground">Type</dt>
            <dd className="font-medium capitalize">{formData.category}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Status</dt>
            <dd className="font-medium">
              {formData.status?.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Assigned Builder</dt>
            <dd className="font-medium">{assignedBuilder?.email || "Unknown"}</dd>
          </div>
          {formData.description && (
            <div>
              <dt className="text-muted-foreground">Description</dt>
              <dd className="font-medium">{formData.description}</dd>
            </div>
          )}
        </dl>
      </Card>

      {/* Photo Preview */}
      <Card className="p-4">
        <h3 className="font-semibold mb-3">Photo</h3>
        {imagePreview ? (
          <div className="max-w-md mx-auto">
            <img
              src={imagePreview}
              alt="Project photo"
              className="w-full h-64 object-cover rounded-lg border"
            />
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No photo uploaded</p>
        )}
      </Card>

      {/* Error Message */}
      {error && (
        <div className="bg-destructive/10 text-destructive border border-destructive rounded-lg p-4">
          <strong>Error:</strong> {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onPrevious} disabled={creating}>
          Previous
        </Button>
        <Button onClick={handleCreate} disabled={creating}>
          {creating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {creating ? "Creating..." : "Create Project"}
        </Button>
      </div>
    </div>
  );
}
