import type { ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";

interface GatedGuideProps {
  slug: string;
  children: (t: string[]) => ReactNode;
}

/**
 * Sign-in-only guides keep their text in the database (gated_guide_content,
 * readable by signed-in users only) rather than in the page file, which any
 * visitor could download. This reads that text and hands it to the page.
 */
const GatedGuide = ({ slug, children }: GatedGuideProps) => {
  const { data, isPending } = useQuery({
    queryKey: ["gated-guide", slug],
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const { data: row, error } = await (supabase as any)
        .from("gated_guide_content")
        .select("strings")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      return Array.isArray(row?.strings) ? (row.strings as string[]) : null;
    },
  });

  if (data) return <>{children(data)}</>;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main id="main-content" className="container mx-auto flex min-h-[50vh] max-w-6xl items-center justify-center px-4 pb-20 pt-24 lg:px-8">
        {isPending ? (
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        ) : (
          <p className="text-muted-foreground">This guide could not be loaded. Please refresh the page or try again shortly.</p>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default GatedGuide;
