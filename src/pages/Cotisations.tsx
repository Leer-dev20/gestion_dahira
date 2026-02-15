import { useState, useMemo } from "react";
import Header from "@/components/Header";
import { cellsData } from "@/data/mockData";
import { MONTHS_FR, MONTHLY_AMOUNT } from "@/types/cotisation";
import { useMembers } from "@/hooks/useMembers";
import { useCotisations, useToggleCotisation } from "@/hooks/useCotisations";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Coins, TrendingUp, Users, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Cotisations = () => {
  const [selectedYear, setSelectedYear] = useState("2026");
  const [selectedCell, setSelectedCell] = useState("all");
  const { toast } = useToast();

  const year = Number(selectedYear);
  const cellIdFilter = selectedCell === "all" ? undefined : Number(selectedCell);

  const { data: members = [], isLoading: membersLoading } = useMembers(cellIdFilter);
  const { data: cotisations = [], isLoading: cotsLoading } = useCotisations(year, cellIdFilter);
  const toggleMutation = useToggleCotisation();

  const getMemberCotisation = (memberId: string, month: number) => {
    return cotisations.find(
      (c) => c.member_id === memberId && c.month === month
    );
  };

  const togglePayment = (member: { id: string; cell_id: number; first_name: string; last_name: string }, month: number) => {
    const existing = getMemberCotisation(member.id, month);
    toggleMutation.mutate({
      memberId: member.id,
      cellId: member.cell_id,
      month,
      year,
      existingId: existing?.id,
      currentlyPaid: existing?.paid ?? false,
    });
    toast({
      title: existing?.paid ? "Paiement annulé" : "Paiement enregistré",
      description: `${member.first_name} ${member.last_name} — ${MONTHS_FR[month - 1]} ${year}`,
    });
  };

  const stats = useMemo(() => {
    const totalPaid = cotisations.filter((c) => c.paid).length;
    const totalExpected = members.length * 12;
    const totalAmount = cotisations.filter((c) => c.paid).reduce((sum, c) => sum + Number(c.amount), 0);
    const currentMonth = new Date().getMonth() + 1;
    const currentYear = new Date().getFullYear();
    const monthsToCheck = year < currentYear ? 12 : year === currentYear ? currentMonth : 0;
    const unpaidCount = members.filter((m) => {
      for (let mo = 1; mo <= monthsToCheck; mo++) {
        const cot = cotisations.find((c) => c.member_id === m.id && c.month === mo && c.paid);
        if (!cot) return true;
      }
      return false;
    }).length;
    return { totalPaid, totalExpected, totalAmount, unpaidCount };
  }, [cotisations, year, members]);

  const isLoading = membersLoading || cotsLoading;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="gradient-hero geometric-pattern py-10">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-primary-foreground">Cotisations Mensuelles</h1>
          <p className="text-primary-foreground/70 mt-1">Suivi des paiements par membre — {MONTHLY_AMOUNT} DH/mois</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-card rounded-xl border border-border p-4 shadow-elegant">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Coins className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total collecté</p>
                <p className="font-display text-xl font-bold text-foreground">{stats.totalAmount.toLocaleString()} DH</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 shadow-elegant">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Taux de recouvrement</p>
                <p className="font-display text-xl font-bold text-foreground">
                  {stats.totalExpected > 0 ? Math.round((stats.totalPaid / stats.totalExpected) * 100) : 0}%
                </p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 shadow-elegant">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Paiements reçus</p>
                <p className="font-display text-xl font-bold text-foreground">{stats.totalPaid} / {stats.totalExpected}</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 shadow-elegant">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Membres en retard</p>
                <p className="font-display text-xl font-bold text-foreground">{stats.unpaidCount}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <Select value={selectedYear} onValueChange={setSelectedYear}>
            <SelectTrigger className="w-full sm:w-36">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2024">2024</SelectItem>
              <SelectItem value="2025">2025</SelectItem>
              <SelectItem value="2026">2026</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedCell} onValueChange={setSelectedCell}>
            <SelectTrigger className="w-full sm:w-56">
              <SelectValue placeholder="Toutes les cellules" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes les cellules</SelectItem>
              {cellsData.map((c) => (
                <SelectItem key={c.id} value={String(c.id)}>{c.shortName}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {isLoading ? (
          <div className="text-center py-12 text-muted-foreground">Chargement...</div>
        ) : (
          <div className="rounded-xl border border-border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead className="font-semibold min-w-[160px] sticky left-0 bg-secondary/50 z-10">Membre</TableHead>
                  <TableHead className="font-semibold min-w-[100px] sticky left-[160px] bg-secondary/50 z-10">Cellule</TableHead>
                  {MONTHS_FR.map((m, i) => (
                    <TableHead key={i} className="font-semibold text-center min-w-[80px]">
                      {m.slice(0, 3)}
                    </TableHead>
                  ))}
                  <TableHead className="font-semibold text-center min-w-[80px]">Total</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((member) => {
                  const cellName = cellsData.find((c) => c.id === member.cell_id)?.shortName || "";
                  const paidCount = Array.from({ length: 12 }, (_, i) => getMemberCotisation(member.id, i + 1))
                    .filter((c) => c?.paid).length;

                  return (
                    <TableRow key={member.id} className="hover:bg-secondary/30 transition-colors">
                      <TableCell className="font-medium sticky left-0 bg-card z-10">
                        {member.first_name} {member.last_name}
                      </TableCell>
                      <TableCell className="sticky left-[160px] bg-card z-10">
                        <Badge variant="outline" className="text-xs">{cellName}</Badge>
                      </TableCell>
                      {Array.from({ length: 12 }, (_, i) => {
                        const cot = getMemberCotisation(member.id, i + 1);
                        const isPaid = cot?.paid === true;
                        return (
                          <TableCell key={i} className="text-center p-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => togglePayment(member, i + 1)}
                              className={`w-10 h-10 rounded-lg p-0 ${
                                isPaid
                                  ? "bg-primary/15 text-primary hover:bg-primary/25"
                                  : "bg-destructive/10 text-destructive/60 hover:bg-destructive/20"
                              }`}
                            >
                              {isPaid ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                            </Button>
                          </TableCell>
                        );
                      })}
                      <TableCell className="text-center font-semibold">
                        <span className={paidCount === 12 ? "text-primary" : paidCount >= 6 ? "text-accent" : "text-destructive"}>
                          {paidCount}/12
                        </span>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cotisations;
