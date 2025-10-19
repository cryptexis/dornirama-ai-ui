"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProjectFormData } from "@/types/project-form";

interface CustomerMetaStepProps {
  formData: Partial<ProjectFormData>;
  updateFormData: (data: Partial<ProjectFormData>) => void;
  onNext: () => void;
  onCancel: () => void;
}

export function CustomerMetaStep({
  formData,
  updateFormData,
  onNext,
  onCancel,
}: CustomerMetaStepProps) {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.customer_name?.trim()) {
      newErrors.customer_name = "Name is required";
    }

    if (!formData.customer_address_street?.trim()) {
      newErrors.customer_address_street = "Street address is required";
    }

    if (!formData.customer_address_city?.trim()) {
      newErrors.customer_address_city = "City is required";
    }

    if (!formData.customer_address_zip?.trim()) {
      newErrors.customer_address_zip = "ZIP code is required";
    }

    if (!formData.customer_address_country?.trim()) {
      newErrors.customer_address_country = "Country is required";
    }

    // Phone validation (E.164 format)
    if (formData.customer_phone && formData.customer_phone.trim()) {
      const phoneRegex = /^\+?[1-9]\d{1,14}$/;
      if (!phoneRegex.test(formData.customer_phone.replace(/[\s-]/g, ""))) {
        newErrors.customer_phone = "Invalid phone format (use E.164: +1234567890)";
      }
    }

    // Email validation
    if (formData.customer_email && formData.customer_email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.customer_email)) {
        newErrors.customer_email = "Invalid email format";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateForm()) {
      onNext();
    }
  };

  const handleInputChange = (field: keyof ProjectFormData, value: string) => {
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

  return (
    <div className="space-y-6">
      {/* Name */}
      <div className="space-y-2">
        <label htmlFor="customer_name" className="text-sm font-medium">
          Customer Name <span className="text-destructive">*</span>
        </label>
        <Input
          id="customer_name"
          value={formData.customer_name || ""}
          onChange={(e) => handleInputChange("customer_name", e.target.value)}
          placeholder="John Doe"
          className={errors.customer_name ? "border-destructive" : ""}
        />
        {errors.customer_name && (
          <p className="text-sm text-destructive">{errors.customer_name}</p>
        )}
      </div>

      {/* Address */}
      <div className="space-y-4">
        <h3 className="text-sm font-medium">
          Address <span className="text-destructive">*</span>
        </h3>

        <div className="space-y-2">
          <Input
            id="customer_address_street"
            value={formData.customer_address_street || ""}
            onChange={(e) => handleInputChange("customer_address_street", e.target.value)}
            placeholder="123 Main Street"
            className={errors.customer_address_street ? "border-destructive" : ""}
          />
          {errors.customer_address_street && (
            <p className="text-sm text-destructive">{errors.customer_address_street}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Input
              id="customer_address_city"
              value={formData.customer_address_city || ""}
              onChange={(e) => handleInputChange("customer_address_city", e.target.value)}
              placeholder="City"
              className={errors.customer_address_city ? "border-destructive" : ""}
            />
            {errors.customer_address_city && (
              <p className="text-sm text-destructive">{errors.customer_address_city}</p>
            )}
          </div>

          <div className="space-y-2">
            <Input
              id="customer_address_zip"
              value={formData.customer_address_zip || ""}
              onChange={(e) => handleInputChange("customer_address_zip", e.target.value)}
              placeholder="ZIP Code"
              className={errors.customer_address_zip ? "border-destructive" : ""}
            />
            {errors.customer_address_zip && (
              <p className="text-sm text-destructive">{errors.customer_address_zip}</p>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Input
            id="customer_address_country"
            value={formData.customer_address_country || ""}
            onChange={(e) => handleInputChange("customer_address_country", e.target.value)}
            placeholder="Country"
            className={errors.customer_address_country ? "border-destructive" : ""}
          />
          {errors.customer_address_country && (
            <p className="text-sm text-destructive">{errors.customer_address_country}</p>
          )}
        </div>
      </div>

      {/* Phone (Optional) */}
      <div className="space-y-2">
        <label htmlFor="customer_phone" className="text-sm font-medium">
          Phone <span className="text-muted-foreground">(Optional)</span>
        </label>
        <Input
          id="customer_phone"
          value={formData.customer_phone || ""}
          onChange={(e) => handleInputChange("customer_phone", e.target.value)}
          placeholder="+1234567890"
          className={errors.customer_phone ? "border-destructive" : ""}
        />
        {errors.customer_phone && (
          <p className="text-sm text-destructive">{errors.customer_phone}</p>
        )}
        <p className="text-xs text-muted-foreground">E.164 format recommended</p>
      </div>

      {/* Email (Optional) */}
      <div className="space-y-2">
        <label htmlFor="customer_email" className="text-sm font-medium">
          Email <span className="text-muted-foreground">(Optional)</span>
        </label>
        <Input
          id="customer_email"
          type="email"
          value={formData.customer_email || ""}
          onChange={(e) => handleInputChange("customer_email", e.target.value)}
          placeholder="customer@example.com"
          className={errors.customer_email ? "border-destructive" : ""}
        />
        {errors.customer_email && (
          <p className="text-sm text-destructive">{errors.customer_email}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={handleNext}>Next</Button>
      </div>
    </div>
  );
}
