const configuredAdmins = (import.meta.env.VITE_ADMIN_EMAILS || 'admin@digitalmindhub.com')
  .split(',')
  .map((email: string) => email.trim().toLowerCase())
  .filter(Boolean);

export interface SessionUser {
  name: string;
  email: string;
  role: string;
}

export const isAdminUser = (user: SessionUser | null) => {
  if (!user) return false;
  return user.role === 'super_admin' || user.role === 'admin' || configuredAdmins.includes(user.email.toLowerCase());
};

export const resolveUserRole = (email: string, selectedRole: string) => {
  return configuredAdmins.includes(email.toLowerCase()) ? 'super_admin' : selectedRole;
};
