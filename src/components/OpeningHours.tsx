import { Clock, Facebook } from "lucide-react";

const barHours = [
  { day: "Man-Tors", time: "17.00-00.30" },
  { day: "Fredag", time: "15.00-01.30" },
  { day: "Lørdag", time: "13.00-01.30" },
  { day: "Søndag", time: "15.00-00.30" },
];

const HoursCard = ({
  title,
  hours,
}: {
  title: string;
  hours: { day: string; time: string }[];
}) => (
  <div className="card p-6 md:p-8">
    <div className="flex items-center justify-center gap-3 mb-6">
      <Clock className="w-5 h-5 text-bar-gold" aria-hidden="true" />
      <h3 className="text-xl md:text-2xl font-serif font-semibold text-bar-gold tracking-wide">
        {title}
      </h3>
    </div>
    <dl className="space-y-3">
      {hours.map((h) => (
        <div key={h.day} className="flex justify-between items-center">
          <dt className="text-bar-cream/70">{h.day}</dt>
          <dd className="font-semibold text-bar-gold">{h.time}</dd>
        </div>
      ))}
    </dl>
  </div>
);

const OpeningHours = () => {
  return (
    <section
      id="apningstider"
      className="py-20 md:py-28 bg-bar-green-dark"
      aria-label="Åpningstider for Smauet Bar"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2 className="section-title">Åpningstider</h2>

        <div className="max-w-md mx-auto">
          <HoursCard title="Bar" hours={barHours} />
        </div>

        <div className="text-center mt-10">
          <a
            href="https://www.facebook.com/smauetbar"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-bar-gold/80 hover:text-bar-gold transition-colors group"
            aria-label="Besøk Smauet Bar på Facebook"
          >
            <Facebook
              className="w-5 h-5 group-hover:scale-110 transition-transform"
              aria-hidden="true"
            />
            <span className="text-sm md:text-base">
              Se vår Facebook-side for oppdateringer og nyheter
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default OpeningHours;
