import { Link } from "react-router-dom";
import Header from "@/components/Header";
import CellCard from "@/components/CellCard";
import { cellsData } from "@/data/mockData";
import { useMembers } from "@/hooks/useMembers";
import { useAllCotisations } from "@/hooks/useCotisations";
import { Users, LayoutGrid, Star, Coins } from "lucide-react";

const Index = () => {
  const { data: members = [] } = useMembers();
  const { data: paidCotisations = [] } = useAllCotisations();

  const totalMembers = members.length;
  const totalCollected = paidCotisations.reduce((s, c) => s + Number(c.amount), 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="gradient-hero geometric-pattern py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-accent/20 backdrop-blur-sm text-primary-foreground/90 rounded-full px-4 py-1.5 text-sm mb-6 border border-accent/30">
            <Star className="w-4 h-4 text-gold" />
            Organisation Religieuse — Casablanca
          </div>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-4">
            Dahira Khidmatoul
            <br />
            <span className="text-gold">Khidmatoul Khadim</span>
          </h1>
          <p className="text-primary-foreground/70 text-lg max-w-xl mx-auto mb-8">
            Plateforme de gestion des membres des cellules de Casablanca
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-8">
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-primary-foreground/10">
              <div className="flex items-center gap-2 text-gold mb-1">
                <LayoutGrid className="w-5 h-5" />
                <span className="font-display text-2xl font-bold">{cellsData.length}</span>
              </div>
              <p className="text-sm text-primary-foreground/60">Cellules</p>
            </div>
            <div className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-primary-foreground/10">
              <div className="flex items-center gap-2 text-gold mb-1">
                <Users className="w-5 h-5" />
                <span className="font-display text-2xl font-bold">{totalMembers}</span>
              </div>
              <p className="text-sm text-primary-foreground/60">Membres</p>
            </div>
            <Link to="/cotisations" className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl px-6 py-4 border border-primary-foreground/10 hover:bg-primary-foreground/15 transition-colors">
              <div className="flex items-center gap-2 text-gold mb-1">
                <Coins className="w-5 h-5" />
                <span className="font-display text-2xl font-bold">{totalCollected.toLocaleString()} DH</span>
              </div>
              <p className="text-sm text-primary-foreground/60">Cotisations</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-foreground">Nos Cellules</h2>
          <Link to="/cellules" className="text-sm text-accent hover:underline font-medium">
            Voir tout →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cellsData.map((cell) => (
            <CellCard
              key={cell.id}
              {...cell}
              memberCount={members.filter((m) => m.cell_id === cell.id).length}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Index;
