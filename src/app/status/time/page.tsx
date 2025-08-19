export const dynamic = "force-dynamic";
import Link from "next/link";

export default async function TimePage() {
    const time = new Date().toLocaleString();
    return (
        <main className="p-5">
            <h1 className="text-2xl font-bold mb-4">Server-Rendered Time</h1>
            <p>The server says the time is: {time}</p>
            <p className="mt-3">
                <Link href="/" className="text-blue-600 hover:underline">Back Home</Link>
            </p>
        </main>
    );
};
