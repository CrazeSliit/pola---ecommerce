import { Hero, PromoCarousel, CategoryRing, FlashSale, Vouchers } from "@/components/home/HomeA";
import { BrandStatement, PolaMall, ShopByNeed, HowItWorks, Stats, Marquee } from "@/components/home/HomeB";
import { TopSellers, JustForYou, ReviewsGuides, FAQ, AppDownload, ClosingCTA } from "@/components/home/HomeC";

export default function Home() {
  return (
    <>
      <Hero />
      <PromoCarousel />
      <CategoryRing />
      <FlashSale />
      <Vouchers />
      <BrandStatement />
      <PolaMall />
      <ShopByNeed />
      <HowItWorks />
      <Stats />
      <Marquee />
      <TopSellers />
      <JustForYou />
      <ReviewsGuides />
      <FAQ />
      <AppDownload />
      <ClosingCTA />
    </>
  );
}
