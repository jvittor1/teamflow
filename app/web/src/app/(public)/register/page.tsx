"use client";
import Link from "next/link";

export default function Register() {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Password:", password);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex min-h-screen flex-col items-center justify-center bg-gray-700"
    >
      <div className="mb-4 flex flex-col">
        <label htmlFor="name" className="mb-2 block font-medium">
          Nome
        </label>
        <input
          type="text"
          id="name"
          placeholder="Nome"
          className="mb-4 w-full rounded border border-gray-300 px-4 py-2"
        />
      </div>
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

      <Link href="/login" className="mt-4 text-blue-500 hover:underline">
        Already have an account? Login
      </Link>
    </form>
  );
}
