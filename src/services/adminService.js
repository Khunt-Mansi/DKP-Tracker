import { supabase } from "../lib/supabase";

export async function getAllHydrationLogs() {
  const { data, error } = await supabase
    .from("hydration_logs")
    .select("id, user_id, log_date, tumblers, liters, mood, note, created_at, updated_at")
    .order("log_date", { ascending: false });

  if (error) throw error;
  return data || [];
}
