import { NextResponse } from "next/server";
import { getRecentMail } from "@/lib/integrations/microsoft";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await getRecentMail(15);
  return NextResponse.json(result);
}
