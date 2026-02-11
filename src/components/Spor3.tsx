import { UtensilsCrossed } from "lucide-react";

const Spor3 = () => {
  return (
    <section className="py-20 md:py-28 bg-bar-green-darker">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <UtensilsCrossed className="w-8 h-8 text-bar-gold mx-auto mb-4" aria-hidden="true" />
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-bar-gold mb-4 tracking-wide">
          Sulten?
        </h2>
        <p className="text-bar-cream/70 leading-relaxed mb-8 max-w-xl mx-auto">
          Besøk Spor 3 rett ved siden av for mat fra à la carte
          meny. God biff og mye mer til moderate priser.
        </p>
        <a
          href="https://www.spor3sandnes.no"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline"
        >
          Besøk Spor 3
        </a>
      </div>
    </section>
  );
};

export default Spor3;
