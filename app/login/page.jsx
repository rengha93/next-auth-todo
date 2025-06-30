"use client";

import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { signIn, useSession} from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Login() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/dashboard");
    }
  }, [status, router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen -mt-40 p-4">
      <div className="border border-gray-300 rounded-xl p-8 shadow-sm w-full max-w-md">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Sign In to My TodoList
        </h1>
        <div className="flex flex-col items-center space-y-6">
          <button
            className="flex items-center justify-center w-full py-4 px-4 
          rounded-lg shadow-md font-bold border border-gray-200 hover:bg-gray-50 cursor-pointer"
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          >
            <FcGoogle className="w-5 h-5 mr-3" />
            Sign in with Google
          </button>
          <button
            className="flex items-center justify-center w-full py-4 px-4 
          rounded-lg shadow-md font-bold border border-gray-200 hover:bg-gray-50 cursor-pointer"
            onClick={() => {
              signIn("github", { callbackUrl: "/dashboard" });
            }}
          >
            <FaGithub className="w-5 h-5 mr-3" />
            Sign in with GitHub
          </button>
        </div>
      </div>
    </div>
  );
}
