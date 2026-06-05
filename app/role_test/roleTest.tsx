import { UserCardProps, UserListProps } from "@/types/userprops";
import Image from "next/image";

export default function roleTest() {
  const UserCard = ({
    name,
    email,
    role,
    isActive,
    avatar,
    joinDate,
  }: UserCardProps) => {
    const roleColor = {
      admin: "red",
      user: "blue",
      guest: "gray",
    } as const;

    return (
      <div className="user-card">
        {avatar && <Image src={avatar} alt={name} className="avatar" />}
        <div className="user-info">
          <h2>{name}</h2>
          <p className="email">{email}</p>
          <span
            className={`role role-${role}`}
            style={{ color: roleColor[role] }}
          >
            {role.toUpperCase()}
          </span>
          <p className="status">{isActive ? "🟢 Active" : "🔴 Inactive"}</p>
          <time>{joinDate.toLocaleDateString()}</time>
        </div>
      </div>
    );
  };
  function UserList({ users, onUserClick }: UserListProps) {
    return (
      <div className="user-list">
        {users.map((user) => (
          <div
            key={user.id}
            onClick={() => onUserClick?.(user.id)}
            role="button"
            tabIndex={0}
          >
            <UserCard {...user} />
          </div>
        ))}
      </div>
    );
  }
  const user1 = [
    {
      id: 1,
      name: "John",
      email: "marius@gmail.com",
      isActive: true,
      role: "admin" as const,
      joinDate: new Date("2026-06-05"),
    },
  ];
  return (
    <div>
      <UserList users={user1} />
    </div>
  );
}
