"use client";
import Link from "next/link";

export default function Login() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");
    const password = formData.get("password");
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-h-screen flex-col items-center justify-center bg-gray-700"
    >
      <div className="mb-4 flex flex-col">
        <label htmlFor="email" className="mb-2 block font-medium">
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="Email"
          className="mb-4 w-full rounded border border-gray-300 px-4 py-2"
        />
      </div>
      <div className="mb-4 flex flex-col">
        <label htmlFor="password" className="mb-2 block font-medium">
          Password
        </label>

        <input
          type="password"
          id="password"
          placeholder="Password"
          className="mb-4 w-full rounded border border-gray-300 px-4 py-2"
        />
      </div>

      <button
        type="submit"
        className="rounded bg-blue-500 px-4 py-2 text-white"
      >
        Login
      </button>

      <Link href="/register" className="mt-4 text-blue-500 hover:underline">
        Don't have an account? Register
      </Link>
    </form>
  );
}
