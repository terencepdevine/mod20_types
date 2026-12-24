/** What a user may do: admins change content and media, users read */
export type UserRole = 'user' | 'admin';

export interface UserType {
  id: string;
  name: string;
  email: string;
  photo?: string;
  role: UserRole;
  password?: string;
  passwordConfirm?: string;
  passwordChangedAt?: Date;
  passwordResetToken?: string;
  passwordResetExpires?: Date;
  active: boolean;
}