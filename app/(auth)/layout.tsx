'use client'
import { useAppSelector } from "@/lib/redux/hooks/reduxHooks";
import { AUTHORISED_REDIRECT_URL } from "@/lib/utils/constants";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { RootState } from "@/lib/redux/store";


export default function PublicLayout({
    children,
}: Readonly<{
    children: React.ReactNode;


}>) {
    const { isAuthLoaded, isAuthenticated } = useAppSelector((state: RootState) => state.auth)
    const router = useRouter()

    useEffect(() => {
        if (isAuthLoaded && isAuthenticated) {
            router.replace(AUTHORISED_REDIRECT_URL)
        }
    }, [isAuthLoaded, isAuthenticated, router])

   if (!isAuthLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600 text-lg font-medium">Checking authentication...</p>
      </div>
    );
  }  

  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600 text-lg font-medium">Redirecting to home page...</p>
      </div>
    );
  }

    return (

        <div>
            <h1> Without Auth</h1>
            {children}
        </div>

    );
}
