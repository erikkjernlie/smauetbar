import barImage from "@/assets/bar.jpg";

const Hero = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Smauet Bar - bar i Sandnes"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{ backgroundImage: `url(${barImage})` }}
        role="img"
        aria-label="Utsiden av Smauet Bar i Sandnes sentrum med lys og koselig atmosfære"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bar-green-darker/80 via-bar-green-darker/60 to-bar-green-darker/90" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 py-20">
        <img
          src="/logo.jpg"
          alt="Smauet Bar - Bar i Sandnes sentrum"
          className="mx-auto mb-8 h-32 md:h-48 w-auto rounded-lg shadow-2xl"
          width="192"
          height="192"
        />
        <h1 className="sr-only">
          Smauet Bar – Koselig bar i Sandnes sentrum
        </h1>
        <p className="text-lg md:text-xl text-bar-cream/90 max-w-2xl mx-auto mb-10 leading-relaxed text-shadow font-light">
          En koselig bar i hjertet av Sandnes sentrum. Gode drinker, god stemning
          og hyggelig atmosfære. Kom innom for en avslappende kveld med venner.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#apningstider"
            className="btn-primary"
          >
            Åpningstider
          </a>
          <a
            href="https://www.facebook.com/smauetbar"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            aria-label="Besøk Smauet Bar på Facebook"
          >
            Følg oss på Facebook
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
