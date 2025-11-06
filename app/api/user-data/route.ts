import { getServerSession } from 'next-auth';
import { authOptions } from '../../../lib/auth';
import { NextResponse } from 'next/server';


export async function GET(req: Request) {
const session = await getServerSession(authOptions as any) as any;
if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });


// Example user-specific payload
const payload = {
message: `Hello ${session.user?.email}`,
secrets: session.user?.role === 'admin' ? ['admin-secret-1'] : []
};
return NextResponse.json(payload);
}