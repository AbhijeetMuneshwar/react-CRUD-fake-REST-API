import Link from "next/link";

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-slate-950 px-4 py-16 text-slate-100 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/10 shadow-2xl shadow-black/30 backdrop-blur">
                <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 p-10 sm:p-14">
                        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-indigo-100/90">
                            Secure access
                        </p>
                        <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
                            Sign in to manage your workspace with ease.
                        </h1>
                        <p className="mt-4 max-w-md text-sm leading-7 text-indigo-50/90 sm:text-base">
                            Welcome back. Use your credentials to continue where you left off.
                        </p>
                        <div className="mt-8 rounded-2xl border border-white/20 bg-white/10 p-4 text-sm text-indigo-50/90">
                            <p className="font-medium">Why users love it</p>
                            <ul className="mt-3 space-y-2">
                                <li>• Fast and secure sign-in</li>
                                <li>• Clean dashboard experience</li>
                                <li>• Built for modern workflows</li>
                            </ul>
                        </div>
                    </div>

                    <div className="p-8 sm:p-10">
                        <div className="mb-8">
                            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-indigo-300">
                                Welcome back
                            </p>
                            <h2 className="mt-2 text-3xl font-semibold text-white">Login</h2>
                            <p className="mt-2 text-sm text-slate-300">
                                Enter your details to continue.
                            </p>
                        </div>

                        <form className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="email">
                                    Email address
                                </label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-indigo-400"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="password">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full rounded-xl border border-white/10 bg-slate-900/70 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-indigo-400"
                                />
                            </div>

                            <div className="flex items-center justify-between text-sm text-slate-300">
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="rounded border-white/20 bg-slate-900" />
                                    Remember me
                                </label>
                                <a href="#" className="text-indigo-300 hover:text-indigo-200">
                                    Forgot password?
                                </a>
                            </div>

                            <a href="/dashboard"
                                type="submit"
                                className="w-full rounded-xl bg-indigo-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
                            >
                                Sign in
                            </a>
                        </form>

                        <p className="mt-6 text-center text-sm text-slate-400">
                            Don&apos;t have an account?{" "}
                            <Link href="/" className="font-medium text-indigo-300 hover:text-indigo-200">
                                Back to home
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

