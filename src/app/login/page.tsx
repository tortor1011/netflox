"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { useLanguage } from "@/providers/language-provider";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const { dictionary } = useLanguage();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email);
      router.push("/");
    }
  };

  return (
    <div
      className="flex min-h-screen items-center justify-center p-4 bg-cover bg-center"
      style={{
        backgroundImage:
          "url(https://assets.nflxext.com/ffe/siteui/vlv3/ca6a7616-0acb-4bc5-be25-c4deef0419ea/c693cb84-7a1a-4d29-a579-dd2fbdfa3382/TH-en-20231211-popsignuptwoweeks-perspective_alpha_website_small.jpg)",
      }}
    >
      <div className="absolute inset-0 bg-black/60" />

      <form
        onSubmit={handleLogin}
        className="relative z-10 flex w-full max-w-lg flex-col gap-6 rounded-md bg-black/75 p-12 py-16"
      >
        <h1 className="text-3xl font-bold text-white mb-2">{dictionary.login.title}</h1>
        <div className="flex flex-col gap-4">
          <input
            type="email"
            placeholder={dictionary.login.emailPlaceholder}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded bg-[#333] px-4 py-3 text-white placeholder-gray-400 focus:bg-[#454545] focus:outline-none focus:ring-0"
            required
          />
          <input
            type="password"
            placeholder={dictionary.login.passwordPlaceholder}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded bg-[#333] px-4 py-3 text-white placeholder-gray-400 focus:bg-[#454545] focus:outline-none focus:ring-0"
            required
          />
        </div>
        <button
          type="submit"
          className="mt-4 w-full rounded bg-[#e50914] py-3 font-semibold text-white transition-colors hover:bg-[#f6121d]"
        >
          {dictionary.login.signInButton}
        </button>
        <div className="flex items-center justify-between text-sm text-[#b3b3b3]">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="h-4 w-4 bg-[#333]" defaultChecked />
            {dictionary.login.rememberMe}
          </label>
        </div>
        <p className="mt-8 text-[#b3b3b3]">
          {dictionary.login.newToNetflox}{" "}
          <span className="text-white hover:underline cursor-pointer">
            {dictionary.login.signUpNow}
          </span>.
        </p>
      </form>
    </div>
  );
}
