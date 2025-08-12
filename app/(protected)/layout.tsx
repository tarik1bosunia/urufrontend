"use client";
import { useAppSelector } from "@/lib/redux/hooks/reduxHooks";
import { RootState } from "@/lib/redux/store";
import { UNAUTHORISED_REDIRECT_URL } from "@/lib/utils/constants";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Header } from "@/components/Header";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthLoaded, isAuthenticated } = useAppSelector(
    (state: RootState) => state.auth
  );

  const router = useRouter();

  useEffect(() => {
    if (isAuthLoaded && !isAuthenticated) {
      router.replace(UNAUTHORISED_REDIRECT_URL);
    }
  }, [isAuthLoaded, isAuthenticated, router]);


   if (!isAuthLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600 text-lg font-medium">Checking authentication...</p>
      </div>
    );
  }

if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600 text-lg font-medium">Redirecting to login page...</p>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <main className="pt-16">{children}</main>
    </div>
  );
}
