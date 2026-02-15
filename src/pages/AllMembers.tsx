import { useState } from "react";
import Header from "@/components/Header";
import MemberTable from "@/components/MemberTable";
import MemberFormDialog from "@/components/MemberFormDialog";
import { cellsData } from "@/data/mockData";
import { useMembers, useAddMember, useUpdateMember, useDeleteMember, DbMember } from "@/hooks/useMembers";
import { Button } from "@/components/ui/button";
import { UserPlus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const AllMembers = () => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMember, setEditMember] = useState<DbMember | null>(null);
  const [search, setSearch] = useState("");
  const [filterCell, setFilterCell] = useState("all");

  const cellIdFilter = filterCell === "all" ? undefined : Number(filterCell);
  const { data: members = [], isLoading } = useMembers(cellIdFilter);
  const addMember = useAddMember();
  const updateMember = useUpdateMember();
  const deleteMember = useDeleteMember();

  const filtered = members.filter((m) => {
    return `${m.first_name} ${m.last_name} ${m.phone}`.toLowerCase().includes(search.toLowerCase());
  });

  const handleSubmit = (data: { id?: string; cell_id: number; first_name: string; last_name: string; phone: string; email: string; address: string; join_date: string; role: string }) => {
    if (data.id) {
      updateMember.mutate(data as DbMember);
    } else {
      addMember.mutate({
        cell_id: data.cell_id,
        first_name: data.first_name,
        last_name: data.last_name,
        phone: data.phone,
        email: data.email,
        address: data.address,
        join_date: data.join_date,
        role: data.role,
      });
    }
    setEditMember(null);
  };

  const handleDelete = (id: string) => {
    deleteMember.mutate(id);
  };

  const handleEdit = (member: DbMember) => {
    setEditMember(member);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="gradient-hero geometric-pattern py-10">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-primary-foreground">Tous les Membres</h1>
          <p className="text-primary-foreground/70 mt-1">{members.length} membres dans l'ensemble des cellules</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Rechercher un membre..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={filterCell} onValueChange={setFilterCell}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Toutes les cellules" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les cellules</SelectItem>
              {cellsData.map((c) => (
                <SelectItem key={c.id} value={String(c.id)}>{c.shortName}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={() => { setEditMember(null); setDialogOpen(true); }} className="gradient-hero text-primary-foreground">
            <UserPlus className="w-4 h-4 mr-2" /> Ajouter
          </Button>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Chargement...</div>
        ) : (
          <MemberTable members={filtered} onDelete={handleDelete} onEdit={handleEdit} />
        )}
      </div>

      <MemberFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmit}
        editMember={editMember}
      />
    </div>
  );
};

export default AllMembers;
