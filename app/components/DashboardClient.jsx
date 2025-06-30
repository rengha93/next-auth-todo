"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import Image from "next/image";
import {
  ClipboardDocumentCheckIcon,
  UserCircleIcon,
} from "@heroicons/react/16/solid";

export default function DashboardClient({ session }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <div>
      <header className="flex justify-between items-center bg-white p-4 rounded-xl shadow-md mb-8">
        <div className="flex items-center">
          <ClipboardDocumentCheckIcon className="h-8 w-8 text-gray-600 mr-2" />
          <h1 className="text-3xl font-extrabold text-gray-800">Todo</h1>
        </div>
        <div className="relative">
          {session?.user?.image ? (
            <Image
              src={session?.user?.image}
              alt="Avatar"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full cursor-pointer border border-gray-300"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            />
          ) : (
            <UserCircleIcon
              className="h-10 w-10 text-gray-400 cursor-pointer"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            />
          )}

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md z-10 p-4">
              <p className="text-sm mb-2 text-gray-800">
                Hello, {session?.user?.name || session?.user?.email}!
              </p>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-sm text-gray-600 hover:underline"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}
