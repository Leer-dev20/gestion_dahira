import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";

export interface DbMember {
  id: string;
  cell_id: number;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  address: string;
  join_date: string;
  role: string;
  created_at: string;
  updated_at: string;
}

export function useMembers(cellId?: number) {
  return useQuery({
    queryKey: ["members", cellId],
    queryFn: async () => {
      let query = supabase.from("members").select("*").order("last_name");
      if (cellId) query = query.eq("cell_id", cellId);
      const { data, error } = await query;
      if (error) throw error;
      return data as DbMember[];
    },
  });
}

export function useAddMember() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (member: Omit<DbMember, "id" | "created_at" | "updated_at">) => {
      const { data, error } = await supabase.from("members").insert(member).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["members"] });
      toast({ title: "Membre ajouté" });
    },
    onError: (e) => toast({ title: "Erreur", description: e.message, variant: "destructive" }),
  });
}

export function useUpdateMember() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async ({ id, ...data }: Partial<DbMember> & { id: string }) => {
      const { error } = await supabase.from("members").update(data).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["members"] });
      toast({ title: "Membre modifié" });
    },
    onError: (e) => toast({ title: "Erreur", description: e.message, variant: "destructive" }),
  });
}

export function useDeleteMember() {
  const qc = useQueryClient();
  const { toast } = useToast();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("members").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["members"] });
      qc.invalidateQueries({ queryKey: ["cotisations"] });
      toast({ title: "Membre supprimé" });
    },
    onError: (e) => toast({ title: "Erreur", description: e.message, variant: "destructive" }),
  });
}
