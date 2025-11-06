import HeavyChart from "../../components/HeavyChart";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
    const session = await getServerSession(authOptions as any);
    if (!session) redirect("/signin");
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <p className="mb-6">Welcome, {session.user?.email}!</p>
            <HeavyChart />
        </main>
    );
}
