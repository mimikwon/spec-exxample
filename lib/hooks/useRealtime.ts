import { useEffect } from "react";
import { supabaseClient, isSupabaseConfigured } from "@/lib/supabase";

export function useRealtimeSubscription(
  tables: string[],
  onUpdate: () => void
) {
  useEffect(() => {
    // Skip if Supabase not configured
    if (!isSupabaseConfigured || !supabaseClient) {
      console.log("[Realtime] Supabase not configured. Skipping Realtime subscriptions.");
      return;
    }

    const subscriptions = tables.map((table) => {
      return supabaseClient
        .channel(`public:${table}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table,
          },
          (payload) => {
            console.log(`[Realtime] ${table} updated:`, payload);
            onUpdate();
          }
        )
        .on("error", (error) => {
          console.error(`[Realtime] Error on ${table}:`, error);
        })
        .subscribe((status) => {
          console.log(`[Realtime] ${table} subscription status:`, status);
        });
    });

    return () => {
      if (supabaseClient) {
        subscriptions.forEach((sub) => {
          supabaseClient.removeChannel(sub);
        });
      }
    };
  }, [tables, onUpdate]);
}
