import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/lib/supabase/server";

type RouteContext = {
  params: Promise<{ slug: string }>;
};

export async function GET(
  _request: Request,
  context: RouteContext,
) {
  const { slug } = await context.params;
  const supabase = createSupabaseServerClient();

  const { data, error } = await supabase
    .from("interventions")
    .select("title, slug, summary, expected_outcomes")
    .eq("slug", slug)
    .eq("status", "published")
    .single();

  if (error || !data) {
    return NextResponse.json(
      { error: "Intervention not found." },
      { status: 404 },
    );
  }

  return NextResponse.json(data);
}
