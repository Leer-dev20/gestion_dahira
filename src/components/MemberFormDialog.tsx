import { useState, useEffect } from "react";
import { DbMember } from "@/hooks/useMembers";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cellsData } from "@/data/mockData";

interface MemberFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (member: { id?: string; cell_id: number; first_name: string; last_name: string; phone: string; email: string; address: string; join_date: string; role: string }) => void;
  editMember?: DbMember | null;
  defaultCellId?: number;
}

const MemberFormDialog = ({ open, onOpenChange, onSubmit, editMember, defaultCellId }: MemberFormDialogProps) => {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone: "",
    email: "",
    address: "",
    cell_id: defaultCellId || 1,
    role: "Membre",
    join_date: new Date().toISOString().split("T")[0],
  });

  useEffect(() => {
    if (editMember) {
      setForm({
        first_name: editMember.first_name,
        last_name: editMember.last_name,
        phone: editMember.phone,
        email: editMember.email,
        address: editMember.address,
        cell_id: editMember.cell_id,
        role: editMember.role,
        join_date: editMember.join_date,
      });
    } else {
      setForm({
        first_name: "",
        last_name: "",
        phone: "",
        email: "",
        address: "",
        cell_id: defaultCellId || 1,
        role: "Membre",
        join_date: new Date().toISOString().split("T")[0],
      });
    }
  }, [editMember, defaultCellId, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      ...form,
      ...(editMember ? { id: editMember.id } : {}),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">
            {editMember ? "Modifier le Membre" : "Nouveau Membre"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="firstName">Prénom *</Label>
              <Input id="firstName" value={form.first_name} onChange={(e) => setForm({ ...form, first_name: e.target.value })} required />
            </div>
            <div>
              <Label htmlFor="lastName">Nom *</Label>
              <Input id="lastName" value={form.last_name} onChange={(e) => setForm({ ...form, last_name: e.target.value })} required />
            </div>
          </div>

          <div>
            <Label htmlFor="phone">Téléphone *</Label>
            <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </div>

          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>

          <div>
            <Label htmlFor="address">Adresse</Label>
            <Input id="address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Cellule *</Label>
              <Select value={String(form.cell_id)} onValueChange={(val) => setForm({ ...form, cell_id: Number(val) })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {cellsData.map((cell) => (
                    <SelectItem key={cell.id} value={String(cell.id)}>{cell.shortName}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Rôle</Label>
              <Select value={form.role} onValueChange={(val) => setForm({ ...form, role: val })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Président", "Présidente", "Secrétaire", "Trésorier", "Trésorière", "Membre"].map((r) => (
                    <SelectItem key={r} value={r}>{r}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="joinDate">Date d'adhésion</Label>
            <Input id="joinDate" type="date" value={form.join_date} onChange={(e) => setForm({ ...form, join_date: e.target.value })} />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Annuler</Button>
            <Button type="submit" className="gradient-hero text-primary-foreground">
              {editMember ? "Enregistrer" : "Ajouter"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default MemberFormDialog;
