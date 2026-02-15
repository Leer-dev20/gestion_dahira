import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { MONTHLY_AMOUNT } from "@/types/cotisation";

export interface DbCotisation {
  id: string;
  member_id: string;
  cell_id: number;
  month: number;
  year: number;
  amount: number;
  paid: boolean;
  paid_date: string | null;
  notes: string | null;
  created_at: string;
}

export function useCotisations(year: number, cellId?: number) {
  return useQuery({
    queryKey: ["cotisations", year, cellId],
    queryFn: async () => {
      let query = supabase.from("cotisations").select("*").eq("year", year);
      if (cellId) query = query.eq("cell_id", cellId);
      const { data, error } = await query;
      if (error) throw error;
      return data as DbCotisation[];
    },
  });
}

export function useAllCotisations() {
  return useQuery({
    queryKey: ["cotisations", "all"],
    queryFn: async () => {
      const { data, error } = await supabase.from("cotisations").select("*").eq("paid", true);
      if (error) throw error;
      return data as DbCotisation[];
    },
  });
}

export function useToggleCotisation() {
  const qc = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: async ({
      memberId,
      cellId,
      month,
      year,
      existingId,
      currentlyPaid,
    }: {
      memberId: string;
      cellId: number;
      month: number;
      year: number;
      existingId?: string;
      currentlyPaid: boolean;
    }) => {
      if (existingId) {
        const { error } = await supabase
          .from("cotisations")
          .update({
            paid: !currentlyPaid,
            paid_date: !currentlyPaid ? new Date().toISOString().slice(0, 10) : null,
          })
          .eq("id", existingId);
        if (error) throw error;
      } else {
        const { error } = await supabase.from("cotisations").insert({
          member_id: memberId,
          cell_id: cellId,
          month,
          year,
          amount: MONTHLY_AMOUNT,
          paid: true,
          paid_date: new Date().toISOString().slice(0, 10),
        });
        if (error) throw error;
      }
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["cotisations"] });
    },
    onError: (e) => toast({ title: "Erreur", description: e.message, variant: "destructive" }),
  });
}
