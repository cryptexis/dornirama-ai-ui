"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProjectFormData } from "@/types/project-form";
import { CompanyCategory, ProjectStatus } from "@/types/project";
import { User } from "@/types/user";
import { Company } from "@/types/company";

interface ProjectMetaStepProps {
  formData: Partial<ProjectFormData>;
  updateFormData: (data: Partial<ProjectFormData>) => void;
  onNext: () => void;
  onPrevious: () => void;
  currentUser: User;
  users: User[];
  company: Company | null;
}

export function ProjectMetaStep({
  formData,
  updateFormData,
  onNext,
  onPrevious,
  currentUser,
  users,
  company,
}: ProjectMetaStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Get user's company to determine supported categories
  const userCompany = currentUser.company_id;
  const companyUsers = users.filter((u) => u.company_id === userCompany);

  // Determine available categories based on company capabilities
  const supportedCategories = company?.categories_supported || [];
  const hasDoor = supportedCategories.includes(CompanyCategory.DOOR);
  const hasGarage = supportedCategories.includes(CompanyCategory.GARAGE);
  const hasBoth = hasDoor && hasGarage;

  // If only one category is supported, pre-select it
  const [doorChecked, setDoorChecked] = useState(
    hasDoor && !hasBoth ? true : formData.category === CompanyCategory.DOOR
  );
  const [garageChecked, setGarageChecked] = useState(
    hasGarage && !hasBoth ? true : formData.category === CompanyCategory.GARAGE
  );

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!doorChecked && !garageChecked) {
      newErrors.category = "At least one project type must be selected";
    }

    if (!formData.creator_id) {
      newErrors.creator_id = "Assigned builder is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    // Set category based on checkboxes
    if (doorChecked && garageChecked) {
      // Both selected - for now, we'll use DOOR (you can extend this later)
      updateFormData({ category: CompanyCategory.DOOR });
    } else if (doorChecked) {
      updateFormData({ category: CompanyCategory.DOOR });
    } else if (garageChecked) {
      updateFormData({ category: CompanyCategory.GARAGE });
    }

    if (validateForm()) {
      onNext();
    }
  };

  const handleInputChange = (field: keyof ProjectFormData, value: any) => {
    updateFormData({ [field]: value });
    // Clear error for this field
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleDoorChange = (checked: boolean) => {
    setDoorChecked(checked);
    if (errors.category) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.category;
        return newErrors;
      });
    }
  };

  const handleGarageChange = (checked: boolean) => {
    setGarageChecked(checked);
    if (errors.category) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors.category;
        return newErrors;
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Project Type - Checkboxes */}
      <div className="space-y-2">
        <label className="text-sm font-medium">
          Project Type <span className="text-destructive">*</span>
        </label>
        <div className="space-y-3">
          {hasDoor && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="category-door"
                checked={doorChecked}
                onChange={(e) => handleDoorChange(e.target.checked)}
                disabled={!hasBoth}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <label
                htmlFor="category-door"
                className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                  !hasBoth ? "text-muted-foreground" : ""
                }`}
              >
                Door
              </label>
            </div>
          )}

          {hasGarage && (
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="category-garage"
                checked={garageChecked}
                onChange={(e) => handleGarageChange(e.target.checked)}
                disabled={!hasBoth}
                className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed"
              />
              <label
                htmlFor="category-garage"
                className={`text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 ${
                  !hasBoth ? "text-muted-foreground" : ""
                }`}
              >
                Garage
              </label>
            </div>
          )}
        </div>
        {errors.category && <p className="text-sm text-destructive">{errors.category}</p>}
        {!hasBoth && (
          <p className="text-xs text-muted-foreground">
            {hasDoor && "Only Door projects are supported by your company"}
            {hasGarage && "Only Garage projects are supported by your company"}
          </p>
        )}
      </div>

      {/* Status */}
      <div className="space-y-2">
        <label htmlFor="status" className="text-sm font-medium">
          Status
        </label>
        <Select
          value={formData.status}
          onValueChange={(value) => handleInputChange("status", value as ProjectStatus)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={ProjectStatus.DRAFT}>Draft</SelectItem>
            <SelectItem value={ProjectStatus.IN_PROGRESS}>In Progress</SelectItem>
            <SelectItem value={ProjectStatus.REVIEW}>Review</SelectItem>
            <SelectItem value={ProjectStatus.COMPLETED}>Completed</SelectItem>
            <SelectItem value={ProjectStatus.ARCHIVED}>Archived</SelectItem>
          </SelectContent>
        </Select>
        <p className="text-xs text-muted-foreground">Default: In Progress</p>
      </div>

      {/* Assigned Builder */}
      <div className="space-y-2">
        <label htmlFor="creator_id" className="text-sm font-medium">
          Assigned Builder <span className="text-destructive">*</span>
        </label>
        <Select
          value={formData.creator_id?.toString()}
          onValueChange={(value) => handleInputChange("creator_id", parseInt(value))}
        >
          <SelectTrigger className={errors.creator_id ? "border-destructive" : ""}>
            <SelectValue placeholder="Select builder" />
          </SelectTrigger>
          <SelectContent>
            {companyUsers.map((user) => (
              <SelectItem key={user.id} value={user.id.toString()}>
                {user.email}
                {user.id === currentUser.id && " (You)"}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.creator_id && <p className="text-sm text-destructive">{errors.creator_id}</p>}
        <p className="text-xs text-muted-foreground">
          Default: {currentUser.email} (You)
        </p>
      </div>

      {/* Short Description */}
      <div className="space-y-2">
        <label htmlFor="description" className="text-sm font-medium">
          Short Description <span className="text-muted-foreground">(Optional)</span>
        </label>
        <Input
          id="description"
          value={formData.description || ""}
          onChange={(e) => handleInputChange("description", e.target.value)}
          placeholder="Brief description of the project"
          maxLength={255}
        />
        <p className="text-xs text-muted-foreground">
          {formData.description?.length || 0}/255 characters
        </p>
      </div>

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onPrevious}>
          Previous
        </Button>
        <Button onClick={handleNext}>Next</Button>
      </div>
    </div>
  );
}
