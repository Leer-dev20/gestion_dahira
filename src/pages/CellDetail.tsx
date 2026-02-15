import { useParams, Link } from "react-router-dom";
import Header from "@/components/Header";
import MemberTable from "@/components/MemberTable";
import MemberFormDialog from "@/components/MemberFormDialog";
import { cellsData } from "@/data/mockData";
import { useMembers, useAddMember, useUpdateMember, useDeleteMember, DbMember } from "@/hooks/useMembers";
import { Button } from "@/components/ui/button";
import { ArrowLeft, UserPlus, Users } from "lucide-react";
import { useState } from "react";

const CellDetail = () => {
  const { id } = useParams();
  const cellId = Number(id);
  const cell = cellsData.find((c) => c.id === cellId);

  const { data: allMembers = [], isLoading } = useMembers(cellId);
  const addMember = useAddMember();
  const updateMember = useUpdateMember();
  const deleteMember = useDeleteMember();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editMember, setEditMember] = useState<DbMember | null>(null);

  if (!cell) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-muted-foreground">Cellule introuvable</p>
          <Link to="/cellules" className="text-primary underline mt-2 inline-block">Retour aux cellules</Link>
        </div>
      </div>
    );
  }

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

  const handleDelete = (memberId: string) => {
    deleteMember.mutate(memberId);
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
          <Link to="/cellules" className="inline-flex items-center gap-1 text-primary-foreground/70 hover:text-primary-foreground text-sm mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Retour aux cellules
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold text-primary-foreground">{cell.name}</h1>
              <p className="text-primary-foreground/70 mt-1">{cell.description}</p>
              <div className="flex items-center gap-2 mt-3">
                <Users className="w-4 h-4 text-gold" />
                <span className="text-primary-foreground font-medium">{allMembers.length} membres</span>
              </div>
            </div>
            <Button onClick={() => { setEditMember(null); setDialogOpen(true); }} className="bg-accent text-accent-foreground hover:bg-gold-light shadow-gold">
              <UserPlus className="w-4 h-4 mr-2" /> Ajouter
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Chargement...</div>
        ) : (
          <MemberTable members={allMembers} onDelete={handleDelete} onEdit={handleEdit} />
        )}
      </div>

      <MemberFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onSubmit={handleSubmit}
        editMember={editMember}
        defaultCellId={cellId}
      />
    </div>
  );
};

export default CellDetail;
