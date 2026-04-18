import HeroV2 from "@/components/sections/HeroV2";
import WorkShowcase from "@/components/sections/WorkShowcase";
import MiniGame from "@/components/sections/MiniGame";
import AboutV2 from "@/components/sections/AboutV2";
import ServicesCompact from "@/components/sections/ServicesCompact";
import CaseStudiesPreview from "@/components/sections/CaseStudiesPreview";
import BlogPreview from "@/components/sections/BlogPreview";
import GDH from "@/components/sections/GDH";
import Contact from "@/components/sections/Contact";
import { supabase } from "@/lib/supabase";

export const revalidate = 60;

export default async function Home() {
  const [
    { data: portfolioItems },
    { data: caseStudies },
    { data: blogPosts },
  ] = await Promise.all([
    supabase.from("portfolio_items").select("*").eq("published", true).order("sort_order", { ascending: true }),
    supabase.from("case_studies").select("*").eq("published", true).order("created_at", { ascending: false }).limit(3),
    supabase.from("blog_posts").select("*").eq("published", true).order("created_at", { ascending: false }).limit(4),
  ]);

  return (
    <>
      {/* 1. Hero — minimal, typewriter, marquee ticker */}
      <HeroV2 />

      {/* 2. WORK — full-bleed, image-dominant, Pentifier-style */}
      <WorkShowcase items={portfolioItems || []} />

      {/* 3. Case study teasers */}
      <CaseStudiesPreview items={caseStudies || []} />

      {/* 4. MINI GAME — Catch the Brief */}
      <MiniGame />

      {/* 5. About — tight, confident */}
      <AboutV2 />

      {/* 6. Services — compact grid, no long copy */}
      <ServicesCompact />

      {/* 7. Blog preview */}
      <BlogPreview posts={blogPosts || []} />

      {/* 8. GDH */}
      <GDH />

      {/* 9. Contact */}
      <Contact />
    </>
  );
}
