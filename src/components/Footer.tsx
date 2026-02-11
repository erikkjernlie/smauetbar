import barImage from "@/assets/bar.jpg";

const Footer = () => {
  return (
    <footer className="relative py-20 md:py-28" aria-label="Bunntekst Smauet Bar">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${barImage})` }}
        role="img"
        aria-label="Smauet Bar i Sandnes"
      />
      <div className="absolute inset-0 bg-bar-green-darker/90" />

      <div className="relative z-10 flex flex-col items-center justify-center gap-6 px-4">
        <img
          src="/logo.jpg"
          alt="Smauet Bar"
          className="h-20 md:h-28 w-auto rounded-lg opacity-80"
          width="112"
          height="112"
        />
        <p className="text-bar-cream/40 text-xs tracking-widest uppercase">
          Kirkegata 1, 4307 Sandnes
        </p>
      </div>
    </footer>
  );
};

export default Footer;
