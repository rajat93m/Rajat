import { NextResponse } from "next/server";
import { getUpcomingEvents } from "@/lib/integrations/microsoft";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await getUpcomingEvents(10);
  return NextResponse.json(result);
}
