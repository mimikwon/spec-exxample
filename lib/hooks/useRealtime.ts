import { useEffect } from "react";
import { supabaseClient } from "@/lib/supabase";

export function useRealtimeSubscription(
  tables: string[],
  onUpdate: () => void
) {
  useEffect(() => {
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
      subscriptions.forEach((sub) => {
        supabaseClient.removeChannel(sub);
      });
    };
  }, [tables, onUpdate]);
}
