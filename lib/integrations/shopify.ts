// ---------------------------------------------------------------------------
// Shopify Admin API adapter — shop info, recent orders, sales snapshot.
//
// Env:
//   SHOPIFY_SHOP          — e.g. "your-store.myshopify.com"
//   SHOPIFY_ADMIN_TOKEN   — Admin API access token (custom app)
//
// Fails soft: returns { connected: false } when unconfigured or on error.
// ---------------------------------------------------------------------------

const API_VERSION = "2024-10";

export interface ShopifyOrder {
  id: string;
  name: string;
  createdAt: string;
  total: number;
  currency: string;
  status: string;
}

export interface ShopifySnapshot {
  connected: boolean;
  shopName?: string;
  currency?: string;
  recentRevenue?: number;
  orderCount?: number;
  orders: ShopifyOrder[];
}

export function shopifyConfigured() {
  return Boolean(process.env.SHOPIFY_SHOP && process.env.SHOPIFY_ADMIN_TOKEN);
}

const QUERY = `
  query DashboardSnapshot {
    shop { name currencyCode }
    orders(first: 25, sortKey: CREATED_AT, reverse: true) {
      edges {
        node {
          id
          name
          createdAt
          displayFinancialStatus
          currentTotalPriceSet { shopMoney { amount currencyCode } }
        }
      }
    }
  }
`;

export async function getShopifySnapshot(): Promise<ShopifySnapshot> {
  if (!shopifyConfigured()) return { connected: false, orders: [] };
  const shop = process.env.SHOPIFY_SHOP!;
  try {
    const res = await fetch(
      `https://${shop}/admin/api/${API_VERSION}/graphql.json`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Shopify-Access-Token": process.env.SHOPIFY_ADMIN_TOKEN!,
        },
        body: JSON.stringify({ query: QUERY }),
        cache: "no-store",
      }
    );
    if (!res.ok) return { connected: false, orders: [] };
    const json = await res.json();
    const data = json.data;
    if (!data) return { connected: false, orders: [] };

    const orders: ShopifyOrder[] = (data.orders?.edges ?? []).map((e: any) => ({
      id: e.node.id,
      name: e.node.name,
      createdAt: e.node.createdAt,
      total: parseFloat(e.node.currentTotalPriceSet?.shopMoney?.amount ?? "0"),
      currency: e.node.currentTotalPriceSet?.shopMoney?.currencyCode ?? "USD",
      status: e.node.displayFinancialStatus ?? "",
    }));

    return {
      connected: true,
      shopName: data.shop?.name,
      currency: data.shop?.currencyCode ?? "USD",
      recentRevenue: orders.reduce((s, o) => s + o.total, 0),
      orderCount: orders.length,
      orders,
    };
  } catch {
    return { connected: false, orders: [] };
  }
}
