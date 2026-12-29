import { createClient } from "@supabase/supabase-js";
import type { Database } from "../integrations/supabase/types";
import type { BookFilter, BookPage } from "./catalogue-shards";

export async function searchPublicCatalogue(data: BookFilter & { department: string }): Promise<BookPage> {
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  const client = createClient<Database>(process.env["SUPABASE_URL"]!, key, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
      headers.set("apikey", key);
      return fetch(input, { ...init, headers });
    } },
  });
  const { data: result, error } = await client.rpc("search_catalogue", {
    p_department: data.department, p_query: data.q ?? "", p_class: data.class ?? "",
    p_subject: data.subject ?? "", p_sort: data.sort ?? "", p_page: data.page ?? 1,
  });
  if (error) throw new Error("The catalog could not be searched. Please try again.");
  return result as unknown as BookPage;
}
