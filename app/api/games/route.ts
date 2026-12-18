import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { authenticate, adminClient } from "@/lib/admin";
import { validateGame } from "@/lib/validation";

function revalidateAll(slug?: string) {
  revalidatePath("/");
  revalidatePath("/games");
  revalidatePath("/dashboard");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/games/${slug}`);
}

async function readJson(request: Request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

// إضافة لعبة
export async function POST(request: Request) {
  const denied = authenticate(request);
  if (denied) return denied;

  const parsed = validateGame(await readJson(request));
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });

  const supabase = adminClient();
  if (!supabase) return NextResponse.json({ error: "Supabase غير مهيأ. أضف المتغيرات في .env.local" }, { status: 503 });

  const { error } = await supabase.from("games").insert({ ...parsed.data, featured: false });
  if (error) {
    const dup = error.code === "23505";
    return NextResponse.json({ error: dup ? "هذا المعرف مستخدم من قبل" : "تعذر حفظ اللعبة" }, { status: dup ? 409 : 500 });
  }
  revalidateAll(parsed.data.slug);
  return NextResponse.json({ ok: true });
}

// تعديل لعبة (يشمل تمييزها featured)
export async function PATCH(request: Request) {
  const denied = authenticate(request);
  if (denied) return denied;

  const supabase = adminClient();
  if (!supabase) return NextResponse.json({ error: "Supabase غير مهيأ" }, { status: 503 });

  const body = await readJson(request);
  const id = body?.id;
  if (typeof id !== "string" || !/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "معرّف غير صالح" }, { status: 400 });

  const parsed = validateGame(body, true);
  if (!parsed.ok) return NextResponse.json({ error: parsed.error }, { status: 400 });
  if (Object.keys(parsed.data).length === 0) return NextResponse.json({ error: "لا توجد تغييرات" }, { status: 400 });

  const { data, error } = await supabase.from("games").update(parsed.data).eq("id", id).select("slug").maybeSingle();
  if (error) return NextResponse.json({ error: error.code === "23505" ? "هذا المعرف مستخدم من قبل" : "تعذر التعديل" }, { status: 500 });
  if (!data) return NextResponse.json({ error: "اللعبة غير موجودة" }, { status: 404 });
  revalidateAll(data.slug);
  return NextResponse.json({ ok: true });
}

// حذف لعبة
export async function DELETE(request: Request) {
  const denied = authenticate(request);
  if (denied) return denied;

  const supabase = adminClient();
  if (!supabase) return NextResponse.json({ error: "Supabase غير مهيأ" }, { status: 503 });

  const id = new URL(request.url).searchParams.get("id") ?? "";
  if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({ error: "معرّف غير صالح" }, { status: 400 });

  const { data, error } = await supabase.from("games").delete().eq("id", id).select("slug").maybeSingle();
  if (error) return NextResponse.json({ error: "تعذر الحذف" }, { status: 500 });
  if (!data) return NextResponse.json({ error: "اللعبة غير موجودة" }, { status: 404 });
  revalidateAll(data.slug);
  return NextResponse.json({ ok: true });
}
