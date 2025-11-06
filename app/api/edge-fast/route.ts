export const runtime = 'edge';


export async function GET() {
    return new Response(JSON.stringify({ now: new Date().toISOString(), fast: true }), {
        status: 200,
        headers: { 'content-type': 'application/json' }
    });
}