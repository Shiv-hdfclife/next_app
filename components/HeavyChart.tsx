'use client';
import { useEffect, useState } from 'react';


export default function HeavyChart() {
    const [data, setData] = useState<number[]>([]);
    useEffect(() => {
        // simulate heavy chart data calc
        const arr = Array.from({ length: 1000 }).map((_, i) => Math.sin(i / 10) * 50 + Math.random() * 10);
        setData(arr);
    }, []);


    return (
        <div style={{ height: 300 }}>
            <h3>Heavy Chart (client)</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 2 }}>
                {data.slice(0, 100).map((value, i) => (
                    <div key={i} style={{ height: Math.abs(value), backgroundColor: '#blue' }} />
                ))}
            </div>
        </div>
    );
}