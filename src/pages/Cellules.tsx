import Header from "@/components/Header";
import CellCard from "@/components/CellCard";
import { cellsData } from "@/data/mockData";
import { useMembers } from "@/hooks/useMembers";

const Cellules = () => {
  const { data: members = [] } = useMembers();

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="gradient-hero geometric-pattern py-10">
        <div className="container mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-primary-foreground">Les Cellules</h1>
          <p className="text-primary-foreground/70 mt-1">Gérez les trois cellules de la Dahira</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cellsData.map((cell) => (
            <CellCard
              key={cell.id}
              {...cell}
              memberCount={members.filter((m) => m.cell_id === cell.id).length}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cellules;
