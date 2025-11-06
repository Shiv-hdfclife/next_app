'use client';
import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';


export default function Nav() {
const { data: session } = useSession();
return (
<nav className="p-4 flex gap-4">
<Link href="/">Home</Link>
<Link href="/about">About</Link>
{!session && <Link href="/signin">Sign in</Link>}
{session && <Link href="/dashboard">Dashboard</Link>}
{session && <button onClick={() => signOut()}>Sign out</button>}
</nav>
);
}