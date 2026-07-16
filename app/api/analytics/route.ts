import { NextResponse } from "next/server";
import { getShopifySnapshot } from "@/lib/integrations/shopify";
import { getPolarSnapshot } from "@/lib/integrations/polar";

// Unified analytics endpoint aggregating connected commerce/analytics sources.
// Each source reports its own connection state so the UI shows live data where
// available and a connect prompt otherwise.
export const dynamic = "force-dynamic";

export async function GET() {
  const [shopify, polar] = await Promise.all([
    getShopifySnapshot(),
    getPolarSnapshot(),
  ]);

  return NextResponse.json({
    shopify,
    polar,
    sources: {
      shopify: shopify.connected,
      polar: polar.connected,
    },
  });
}
