"use client";

import { useRouter } from 'next/navigation';

export default function SignInButton() {
  const router = useRouter();
  return (
    <button
      className="bg-black text-white rounded-lg p-4 w-2xs mb-8"
      onClick={() => router.push("/login")}
    >
      Sign In
    </button>
  );
}
