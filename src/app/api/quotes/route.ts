import { NextResponse } from "next/server";

type Quote = { id: string, text: string };

const QUOTES: Quote[] = [
    { id: Date.now().toString(), text: "The Truth will set you free." },
    { id: (Date.now()+1).toString(), text: "The only way to do great work is to love what you do." },
    { id: (Date.now()+2).toString(), text: "Simplicity is the soul of efficiency." }
];

export async function GET() {
    return NextResponse.json({ quotes: QUOTES }, { status: 200 });
};

export async function POST(req: Request) {
    // Request and Response are global classes (not from Typescript nor from Next.js)
    try {
        const body = await req.json();
        const text = String(body?.text ?? "").trim();
        if (!text) {
            return NextResponse.json(
                { error: "Field 'text' is requried" },
                { status: 400 }
            );
        }
        const quote: Quote = { id: Date.now().toString(), text };
        QUOTES.push(quote)
        return NextResponse.json({ quote }, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }
};

export async function DELETE(req: Request) {
    console.log('DELETE')
    try {
        const body = await req.json();
        console.log('DELETE body in route.ts',body);
        const id = String(body?.id ?? "").trim();
        if (!id) {
            return "no id received"
        }
        const index = QUOTES.findIndex(obj => obj.id === id);
        QUOTES.splice(index, 1);
        return NextResponse.json({ quotes: QUOTES }, { status: 200 });
    } catch {
        return NextResponse.json({ error: "Error in DELETE" }, { status: 401 });
    }
};
