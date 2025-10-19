"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProjectFormData } from "@/types/project-form";
import { Upload, X } from "lucide-react";

interface UploadPhotosStepProps {
  formData: Partial<ProjectFormData>;
  updateFormData: (data: Partial<ProjectFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function UploadPhotosStep({
  formData,
  updateFormData,
  onNext,
  onPrevious,
}: UploadPhotosStepProps) {
  const [previews, setPreviews] = useState<string[]>([]);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;

    // Only process the first file
    const file = files[0];

    // Validate file type
    if (!file.type.startsWith("image/")) {
      alert(`${file.name} is not an image file`);
      return;
    }

    // Validate file size (25MB max)
    if (file.size > 25 * 1024 * 1024) {
      alert(`${file.name} is too large (max 25MB)`);
      return;
    }

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setPreviews([e.target.result as string]);
      }
    };
    reader.readAsDataURL(file);

    // Replace any existing image with the new one
    updateFormData({ images: [file], coverImageIndex: 0 });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    processFiles(e.dataTransfer.files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFiles(e.target.files);
  };

  const removeImage = (index: number) => {
    setPreviews([]);
    updateFormData({
      images: [],
      coverImageIndex: undefined,
    });
  };

  const handleNext = () => {
    // Photos are optional, so we can proceed even without them
    onNext();
  };

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center ${
          dragActive ? "border-primary bg-primary/5" : "border-border"
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <Upload className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
        <h3 className="text-lg font-medium mb-2">Drag & drop a photo here</h3>
        <p className="text-sm text-muted-foreground mb-4">or</p>
        <label htmlFor="file-upload">
          <Button type="button" variant="outline" asChild>
            <span>Browse Files</span>
          </Button>
          <input
            id="file-upload"
            type="file"
            accept="image/jpeg,image/png,image/jpg"
            className="hidden"
            onChange={handleFileInput}
          />
        </label>
        <div className="mt-4 text-xs text-muted-foreground space-y-1">
          <p>JPG, PNG formats</p>
          <p>Maximum 25MB</p>
          <p>Only one photo allowed</p>
          <p>Recommended: ≥ 1200px width</p>
        </div>
      </div>

      {/* Image Preview */}
      {previews.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-sm font-medium">Uploaded Photo</h3>
          <div className="relative group max-w-md mx-auto">
            <img
              src={previews[0]}
              alt="Project preview"
              className="w-full h-64 object-cover rounded-lg border"
            />
            {/* Remove button */}
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center">
              <Button
                size="sm"
                variant="destructive"
                onClick={() => removeImage(0)}
              >
                <X className="h-4 w-4 mr-2" />
                Remove Photo
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onPrevious}>
          Previous
        </Button>
        <Button onClick={handleNext}>
          {previews.length > 0 ? "Next" : "Skip for now"}
        </Button>
      </div>
    </div>
  );
}
