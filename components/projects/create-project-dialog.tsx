"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ProjectFormData, FormStep } from "@/types/project-form";
import { CompanyCategory, ProjectStatus } from "@/types/project";
import { CustomerMetaStep } from "./form-steps/customer-meta-step";
import { ProjectMetaStep } from "./form-steps/project-meta-step";
import { UploadPhotosStep } from "./form-steps/upload-photos-step";
import { ReviewStep } from "./form-steps/review-step";
import { User } from "@/types/user";
import { Company } from "@/types/company";

interface CreateProjectDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currentUser: User;
  users: User[];
  company: Company | null;
  onProjectCreated?: () => void;
}

export function CreateProjectDialog({
  open,
  onOpenChange,
  currentUser,
  users,
  company,
  onProjectCreated,
}: CreateProjectDialogProps) {
  const [currentStep, setCurrentStep] = useState<FormStep>("customer");
  const [formData, setFormData] = useState<Partial<ProjectFormData>>({
    status: ProjectStatus.IN_PROGRESS,
    creator_id: currentUser.id,
    company_id: currentUser.company_id || undefined,
    coverImageIndex: 0,
  });

  const steps: { id: FormStep; title: string; description: string }[] = [
    {
      id: "customer",
      title: "Customer Information",
      description: "Enter customer details and address",
    },
    {
      id: "project",
      title: "Project Details",
      description: "Set project type, status, and builder",
    },
    {
      id: "upload",
      title: "Upload Photos",
      description: "Upload customer photos for the project",
    },
    {
      id: "review",
      title: "Review & Create",
      description: "Review all details before creating",
    },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === currentStep);
  const currentStepData = steps[currentStepIndex];

  const updateFormData = (data: Partial<ProjectFormData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const goToNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStep(steps[currentStepIndex + 1].id);
    }
  };

  const goToPreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStep(steps[currentStepIndex - 1].id);
    }
  };

  const handleClose = () => {
    setCurrentStep("customer");
    setFormData({
      status: ProjectStatus.IN_PROGRESS,
      creator_id: currentUser.id,
      company_id: currentUser.company_id || undefined,
      coverImageIndex: 0,
    });
    onOpenChange(false);
  };

  const handleProjectCreated = () => {
    handleClose();
    onProjectCreated?.();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{currentStepData.title}</DialogTitle>
          <DialogDescription>{currentStepData.description}</DialogDescription>
        </DialogHeader>

        {/* Progress indicator */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    index <= currentStepIndex
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {index + 1}
                </div>
                <span className="text-xs mt-1 hidden md:block">{step.title.split(" ")[0]}</span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`h-0.5 flex-1 ${
                    index < currentStepIndex ? "bg-primary" : "bg-muted"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form Steps */}
        {currentStep === "customer" && (
          <CustomerMetaStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={goToNextStep}
            onCancel={handleClose}
          />
        )}

        {currentStep === "project" && (
          <ProjectMetaStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={goToNextStep}
            onPrevious={goToPreviousStep}
            currentUser={currentUser}
            users={users}
            company={company}
          />
        )}

        {currentStep === "upload" && (
          <UploadPhotosStep
            formData={formData}
            updateFormData={updateFormData}
            onNext={goToNextStep}
            onPrevious={goToPreviousStep}
          />
        )}

        {currentStep === "review" && (
          <ReviewStep
            formData={formData}
            onPrevious={goToPreviousStep}
            onSuccess={handleProjectCreated}
            users={users}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
