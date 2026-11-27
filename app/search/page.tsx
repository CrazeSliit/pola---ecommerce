"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Listing } from "@/components/Listing";

function Inner() {
  const sp = useSearchParams();
  const q = sp.get("q") || "";
  return <Listing q={q} key={q} />;
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="container" style={{ padding: 80 }}>Loading…</div>}>
      <Inner />
    </Suspense>
  );
}
