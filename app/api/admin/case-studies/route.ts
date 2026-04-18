import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import slugify from "slugify";

async function isAdmin() {
  const c = await cookies();
  return c.get("admin_auth")?.value === process.env.ADMIN_PASSWORD;
}

function db() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

async function uploadCover(file: File, path: string): Promise<string | null> {
  const client = db();
  const { data, error } = await client.storage
    .from("portfolio-media")
    .upload(path, file, { upsert: true, contentType: file.type });
  if (error || !data) return null;
  return client.storage.from("portfolio-media").getPublicUrl(data.path).data.publicUrl;
}

export async function POST(req: NextRequest) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const title = form.get("title") as string;
  const slug = slugify(title, { lower: true, strict: true });

  let cover_image_url: string | null = null;
  const cover = form.get("cover") as File | null;
  if (cover && cover.size > 0) {
    cover_image_url = await uploadCover(cover, `case-studies/${slug}-${Date.now()}`);
  }

  const { data, error } = await db().from("case_studies").insert({
    title,
    slug,
    client: (form.get("client") as string) || null,
    category: form.get("category") as string,
    year: (form.get("year") as string) || null,
    duration: (form.get("duration") as string) || null,
    excerpt: (form.get("excerpt") as string) || null,
    content: (form.get("content") as string) || null,
    result_1_num: (form.get("result_1_num") as string) || null,
    result_1_label: (form.get("result_1_label") as string) || null,
    result_2_num: (form.get("result_2_num") as string) || null,
    result_2_label: (form.get("result_2_label") as string) || null,
    result_3_num: (form.get("result_3_num") as string) || null,
    result_3_label: (form.get("result_3_label") as string) || null,
    published: form.get("published") === "true",
    featured: form.get("featured") === "true",
    cover_image_url,
  }).select("id").single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

export async function PUT(req: NextRequest) {
  if (!await isAdmin()) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const form = await req.formData();
  const id = form.get("id") as string;

  let cover_image_url: string | null | undefined = undefined;
  const cover = form.get("cover") as File | null;
  if (cover && cover.size > 0) {
    cover_image_url = await uploadCover(cover, `case-studies/${id}-${Date.now()}`);
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const payload: Record<string, any> = {
    title: form.get("title") as string,
    client: (form.get("client") as string) || null,
    category: form.get("category") as string,
    year: (form.get("year") as string) || null,
    duration: (form.get("duration") as string) || null,
    excerpt: (form.get("excerpt") as string) || null,
    content: (form.get("content") as string) || null,
    result_1_num: (form.get("result_1_num") as string) || null,
    result_1_label: (form.get("result_1_label") as string) || null,
    result_2_num: (form.get("result_2_num") as string) || null,
    result_2_label: (form.get("result_2_label") as string) || null,
    result_3_num: (form.get("result_3_num") as string) || null,
    result_3_label: (form.get("result_3_label") as string) || null,
    published: form.get("published") === "true",
    featured: form.get("featured") === "true",
  };
  if (cover_image_url !== undefined) payload.cover_image_url = cover_image_url;

  const { data, error } = await db().from("case_studies").update(payload).eq("id", id).select("id").single();
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}
