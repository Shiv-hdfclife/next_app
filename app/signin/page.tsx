"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SigninPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        const res = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });
        if (res?.error) setError(res.error);
        else router.push("/dashboard");
    }

    return (
        <main className="flex flex-col items-center justify-center min-h-screen">
            <form onSubmit={handleSubmit} className="bg-white p-8 rounded shadow w-80 flex flex-col gap-4">
                <h1 className="text-xl font-bold">Sign In</h1>
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                {error && <div className="text-red-500 text-sm">{error}</div>}
                <button type="submit" className="bg-black text-white p-2 rounded">Sign In</button>
                <button type="button" className="bg-blue-500 text-white p-2 rounded" onClick={() => signIn("google")}>Sign in with Google</button>
                <a href="/signup" className="text-blue-600 text-sm text-center">Don't have an account? Sign up</a>
            </form>
        </main>
    );
}
