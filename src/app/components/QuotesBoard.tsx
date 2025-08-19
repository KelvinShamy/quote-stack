"use client";
// tells Next.js to run this component in the browser
// by default Next.js would run this in the server

import { useEffect, useState } from "react";

type Quote = { id: string; text: string };

export default function QuotesBoard() {
    const [quotes, setQuotes] = useState<Quote[]>([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // <string | null> === union type ^^.  This state can be either a string or null.

    useEffect(() => {
        (async () => {
            try {
                const res = await fetch("api/quotes", { cache: "no-store" });
                const data = (await res.json()) as { quotes: Quote[] };
                // Type assertion ^^ tells TypeScript what shape of JSON we expect.
                setQuotes(data.quotes);
            } catch {
                setError("Failed to load quotes");
            } finally {
                setLoading(false);
            }
        })();
    }, []);

    const addQuote = async () => {
        const value = text.trim();
        if (!value) return;
        setSubmitting(true);
        setError(null);
        try {
            const res = await fetch("/api/quotes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ text: value })
            });
            if (!res.ok) throw new Error (await res.text());
            const created = (await res.json()) as { quote: Quote };
            setQuotes((prev) => [...prev, created.quote]);
            setText("");
        } catch (e: unknown) {
            if (e instanceof Error) {
                setError(e.message);
            } else {
                setError("Unknown POST Error");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const deleteQuote = async (id: string) => {
        setSubmitting(true);
        setError(null);
        try {
            const res = await fetch("/api/quotes", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ id })
            });
            if (!res.ok) throw new Error (await res.text())
            const data = (await res.json()) as { quotes: Quote[] };
            // Type assertion ^^  tells TypeScript what shape of JSON we expect.
            setQuotes(data.quotes);
            
        } catch (e: unknown) {
            if (e instanceof Error) {
                setError(e.message);
            } else {
                setError("Unknown DELETE Error")
            }
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section>
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p className="text-red-600">{error}</p>
            ) : quotes.length === 0 ? (
                <p>No quotes yet. Be the first.</p>
            ) : (
                <ul>
                    {quotes.map((q) => (
                        <div key={q.id} className="mb-1.5 flex">
                            <button
                                className="w-6 h-6 mr-1.5 items-center justify-center rounded bg-red-200 hover:bg-gray-300 text-gray-700 font-bold"
                                onClick={() => deleteQuote(q.id)}
                            >
                                x
                            </button>
                            <li>
                                {q.text}
                            </li>
                        </div>
                    ))}
                </ul>
            )
            }
            <div className="flex flex-col mt-3">
                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Add a quote"
                    className="px-2 my-2 mr-2 w-[280px] border rounded disabled:opacity-50"
                    disabled={submitting}
                />
                <button
                    onClick={addQuote}
                    className="px-2 mt-2 w-[140px] border rounded"
                    disabled={submitting}
                >
                    {submitting ? "Adding..." : "Add Quote"}
                </button>
            </div>
        </section>
    )
};
