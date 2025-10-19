import { User, UserRole } from "@/types/user";

/**
 * Mock current user - Replace this with actual authentication
 * For now, you can manually change this to test different roles
 */
export const getCurrentUser = (): User => {
  // Change this to test different users:
  // - Use id: 4 for company admin
  // - Use id: 5 for builder1
  // - Use id: 6 for builder2

  return {
    id: 4, // Change this ID to test different users
    email: "admin@completehome.com",
    role: UserRole.COMPANY_ADMIN,
    status: "active" as any,
    company_id: 6,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    is_deleted: false,
  };
};

export const isCompanyAdmin = (user: User): boolean => {
  return user.role === UserRole.COMPANY_ADMIN || user.role === UserRole.SUPER_ADMIN;
};

export const isBuilder = (user: User): boolean => {
  return user.role === UserRole.BUILDER;
};
