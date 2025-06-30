import Image from "next/image";
import SignInButton from "./components/SignInButton";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 items-start">
        <div className="w-full">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">
            <span>Organize your day,</span>
            <br />
            <span>One task at a time</span>
          </h1>
          <h2 className="text-3xl font-light text-gray-900 mb-8 max-w-md">
            Your personal task manager to help you stay on track every day.
          </h2>
          <SignInButton />
        </div>
        <div>
          <Image
            className="rounded-lg"
            src="/todo-unsplash.jpg"
            width={400}
            height={400}
            alt="hero_banner"
            priority
          />
        </div>
      </div>
    </div>
  );
}
