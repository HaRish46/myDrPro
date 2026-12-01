"use client";

import { Eye, EyeOff, LockKeyhole, UserRound } from "lucide-react";
import { useActionState, useState } from "react";
import { Button } from "@/components/ui/button";
import { signIn, type SignInState } from "@/lib/wishes/actions";

const initialState: SignInState = { error: null, attempts: 0, userId: "" };

const fieldCls =
  "flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-3.5 py-3 transition focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20";

export function LoginForm() {
  const [state, action, pending] = useActionState(signIn, initialState);
  const [showPassword, setShowPassword] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  return (
    <form action={action} className="space-y-5">
      {state.error && (
        <p key={state.attempts} role="alert" className="animate-shake rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      )}

      <label className="block">
        <span className="text-sm font-medium text-slate-700">User ID</span>
        <div className={`mt-1.5 ${fieldCls}`}>
          <UserRound className="h-4 w-4 text-slate-400" />
          <input name="userId" required defaultValue={state.userId} autoComplete="username" placeholder="Email or mobile number" className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400" />
        </div>
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700">Password</span>
        <div className={`mt-1.5 ${fieldCls}`}>
          <LockKeyhole className="h-4 w-4 text-slate-400" />
          <input
            name="password"
            type={showPassword ? "text" : "password"}
            required
            autoComplete="current-password"
            placeholder="Enter your password"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Hide password" : "Show password"} className="text-slate-400 hover:text-slate-600">
            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
      </label>

      <div className="flex items-center justify-between text-sm">
        <label className="flex items-center gap-2 text-slate-600">
          <input type="checkbox" name="remember" defaultChecked className="h-4 w-4 rounded border-slate-300 accent-brand-600" />
          Keep me signed in
        </label>
        <button type="button" onClick={() => setShowHelp(!showHelp)} className="font-medium text-brand-700 hover:underline">
          Forgot password?
        </button>
      </div>
      {showHelp && <p className="text-xs text-slate-500">Please contact the clinic administrator to reset your password.</p>}

      <Button type="submit" disabled={pending} className="w-full">
        {pending && <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
        {pending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
