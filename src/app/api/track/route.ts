import { NextResponse } from "next/server";

// The legacy unauthenticated IP log is retired. Use private aggregate Cloudflare analytics.
export const dynamic = "force-dynamic";
export function GET() { return NextResponse.json({ error: "Legacy visitor tracking is disabled." }, { status: 410, headers: { "Cache-Control": "no-store" } }); }
export function POST() { return GET(); }
