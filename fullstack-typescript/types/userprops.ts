export interface UserCardProps {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user" | "guest";
  isActive: boolean;
  avatar?: string;
  joinDate: Date;
}

// Type-safe list component
export interface UserListProps {
  users: UserCardProps[];
  onUserClick?: (userId: number) => void;
}
