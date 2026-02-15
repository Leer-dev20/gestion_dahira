import { DbMember } from "@/hooks/useMembers";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Trash2, Edit } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MemberTableProps {
  members: DbMember[];
  onDelete: (id: string) => void;
  onEdit: (member: DbMember) => void;
}

const getRoleBadgeClass = (role: string) => {
  switch (role.toLowerCase()) {
    case "président":
    case "présidente":
      return "bg-primary text-primary-foreground";
    case "secrétaire":
      return "bg-accent text-accent-foreground";
    case "trésorier":
    case "trésorière":
      return "bg-emerald-light text-primary-foreground";
    default:
      return "bg-secondary text-secondary-foreground";
  }
};

const MemberTable = ({ members, onDelete, onEdit }: MemberTableProps) => {
  if (members.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <p className="font-display text-lg">Aucun membre trouvé</p>
        <p className="text-sm mt-1">Ajoutez un nouveau membre pour commencer</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-secondary/50">
            <TableHead className="font-semibold">Nom Complet</TableHead>
            <TableHead className="font-semibold">Téléphone</TableHead>
            <TableHead className="font-semibold hidden md:table-cell">Email</TableHead>
            <TableHead className="font-semibold hidden lg:table-cell">Adresse</TableHead>
            <TableHead className="font-semibold">Rôle</TableHead>
            <TableHead className="font-semibold text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {members.map((member) => (
            <TableRow key={member.id} className="hover:bg-secondary/30 transition-colors">
              <TableCell className="font-medium">
                {member.first_name} {member.last_name}
              </TableCell>
              <TableCell className="text-muted-foreground">{member.phone}</TableCell>
              <TableCell className="text-muted-foreground hidden md:table-cell">
                {member.email || "—"}
              </TableCell>
              <TableCell className="text-muted-foreground hidden lg:table-cell">{member.address}</TableCell>
              <TableCell>
                <Badge className={getRoleBadgeClass(member.role)}>{member.role}</Badge>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="icon" onClick={() => onEdit(member)} className="h-8 w-8 text-muted-foreground hover:text-foreground">
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => onDelete(member.id)} className="h-8 w-8 text-muted-foreground hover:text-destructive">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default MemberTable;
