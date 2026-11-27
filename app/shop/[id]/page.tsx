import { SellerShop } from "@/components/SellerShop";
import { sellers } from "@/lib/data";

export function generateStaticParams() {
  return sellers.map((s) => ({ id: s.id }));
}

export default async function ShopPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <SellerShop id={id} key={id} />;
}
