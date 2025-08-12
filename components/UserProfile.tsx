"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { useGetProfileQuery } from "@/lib/redux/features/user/userApi";
import { useSelector } from "react-redux";
import { selectIsAuthenticated } from "@/lib/redux/features/authSlice";
import useLogout from "@/lib/hooks/use-logout";
import { Button } from "./ui/button";

export default function UserProfile() {
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const { data: user, isLoading, isError } = useGetProfileQuery(undefined, {
    skip: !isAuthenticated,
  });
  const { handleLogout, isLoading: isLoggingOut } = useLogout();

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error...</div>;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={user?.avatar ?? `https://i.pravatar.cc/150?u=${user?.email || 'default'}`}
              alt={user?.first_name ?? 'User'}
            />
            <AvatarFallback className="bg-brand-100 text-brand-700">
              {user?.first_name?.charAt(0) ?? 'U'}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>My Account</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem>
          <Link href="/profile">Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <Link href="/settings">Settings</Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleLogout} disabled={isLoggingOut}>
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}