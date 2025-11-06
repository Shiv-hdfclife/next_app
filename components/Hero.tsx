import Image from 'next/image';


export default function Hero() {
return (
<section className="p-12 text-center">
<h1 className="text-4xl font-bold">Welcome to Secure Dashboard</h1>
<p className="mt-4">Fast, secure, and optimized with Next.js</p>
<div className="mt-6 mx-auto" style={{ width: 700, height: 400 }}>
<Image
src="https://images.unsplash.com/photo-1557682250-30f0a5a6d7b6"
alt="abstract"
fill
sizes="(max-width: 768px) 100vw, 700px"
style={{ objectFit: 'cover' }}
priority
/>
</div>
</section>
);
}