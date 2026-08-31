import type { FormEvent } from "react";
import { useState } from "react";

import { api } from "../services/api";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    try {
      setLoading(true);
      setError("");

      const response = await api.signup(
        name,
        email,
        password,
      );

      localStorage.setItem(
        "ds_token",
        response.token,
      );

      localStorage.setItem(
        "ds_user",
        JSON.stringify(response.user),
      );

      window.location.href = "/";
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Signup failed.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black px-6 pb-20 pt-28 text-white">
      <div className="mx-auto max-w-md">
        <div className="ds-card p-7 md:p-8">
          <span className="ds-eyebrow">
            ✦ Get Started
          </span>

          <h1 className="mt-5 text-3xl font-black tracking-tight">
            Create your Digital Saathi account
          </h1>

          <p className="mt-3 text-sm leading-6 text-white/45">
            Create an account so your profile and
            personalized recommendations can be
            connected to you.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-4"
          >
            <div>
              <label
                htmlFor="signup-name"
                className="mb-2 block text-sm font-medium text-white/70"
              >
                Full name
              </label>

              <input
                id="signup-name"
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                placeholder="Your name"
                autoComplete="name"
                required
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/40 focus:bg-white/[0.05]"
              />
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-2 block text-sm font-medium text-white/70"
              >
                Email
              </label>

              <input
                id="signup-email"
                type="email"
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/40 focus:bg-white/[0.05]"
              />
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-2 block text-sm font-medium text-white/70"
              >
                Password
              </label>

              <input
                id="signup-password"
                type="password"
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Minimum 8 characters"
                autoComplete="new-password"
                minLength={8}
                required
                className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-300/40 focus:bg-white/[0.05]"
              />

              <p className="mt-2 text-xs text-white/25">
                Use at least 8 characters.
              </p>
            </div>

            {error && (
              <div className="rounded-xl border border-red-400/20 bg-red-400/5 px-4 py-3 text-sm leading-6 text-red-200">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-cyan-300 px-5 py-3.5 font-bold text-black transition hover:bg-cyan-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading
                ? "Creating account..."
                : "Create Account"}
            </button>
          </form>

          <div className="my-6 h-px bg-white/10" />

          <button
            type="button"
            onClick={() => {
              window.location.href = "/login";
            }}
            className="w-full rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-white/65 transition hover:border-cyan-300/20 hover:text-cyan-300"
          >
            Already have an account? Login →
          </button>

          <p className="mt-5 text-center text-xs leading-5 text-white/25">
            Digital Saathi will only ask for information
            needed for your eligibility profile.
          </p>
        </div>
      </div>
    </main>
  );
}