import { Link } from "react-router-dom";
import { Users, ArrowRight } from "lucide-react";

interface CellCardProps {
  id: number;
  name: string;
  shortName: string;
  description: string;
  memberCount: number;
}

const CellCard = ({ id, name, shortName, description, memberCount }: CellCardProps) => {
  return (
    <Link
      to={`/cellule/${id}`}
      className="group block bg-card rounded-xl border border-border p-6 shadow-elegant hover:shadow-gold transition-all duration-300 hover:-translate-y-1"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-xl gradient-hero flex items-center justify-center shadow-elegant">
          <span className="text-primary-foreground font-display font-bold text-xl">{id}</span>
        </div>
        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-accent transition-colors" />
      </div>

      <h3 className="font-display font-semibold text-foreground text-lg mb-1">{shortName}</h3>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>

      <div className="flex items-center gap-2 text-sm">
        <Users className="w-4 h-4 text-accent" />
        <span className="font-medium text-foreground">{memberCount}</span>
        <span className="text-muted-foreground">membres</span>
      </div>
    </Link>
  );
};

export default CellCard;
