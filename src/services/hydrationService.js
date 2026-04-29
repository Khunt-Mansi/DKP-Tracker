import { supabase } from "../lib/supabase";
import { todayKey } from "../utils/date";

export function emptyLog(date = todayKey()) {
  return {
    id: null,
    log_date: date,
    tumblers: 0,
    liters: 0,
    mood: "",
    note: "",
  };
}

export async function getLogs() {
  const { data, error } = await supabase
    .from("hydration_logs")
    .select("id, log_date, tumblers, liters, mood, note, created_at, updated_at")
    .order("log_date", { ascending: false });

  if (error) throw error;
  return data || [];
}

export async function upsertTodayLog({ userId, tumblers, mood, note }) {
  const payload = {
    user_id: userId,
    log_date: todayKey(),
    tumblers,
    mood: mood || null,
    note: note || null,
  };

  const { data, error } = await supabase
    .from("hydration_logs")
    .upsert(payload, { onConflict: "user_id,log_date" })
    .select("id, log_date, tumblers, liters, mood, note, created_at, updated_at")
    .single();

  if (error) throw error;
  return data;
}

export async function deleteLog(id) {
  const { error } = await supabase.from("hydration_logs").delete().eq("id", id);
  if (error) throw error;
}
