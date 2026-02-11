import { Mail, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="kontakt"
      className="py-20 md:py-28 bg-bar-green-dark"
      aria-label="Kontakt Smauet Bar"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="section-title">Kontakt</h2>

        <div className="card max-w-lg mx-auto p-8 md:p-10 text-center space-y-8">
          <address className="flex flex-col items-center gap-3 not-italic">
            <div className="w-12 h-12 rounded-full bg-bar-gold/10 flex items-center justify-center">
              <MapPin className="w-5 h-5 text-bar-gold" aria-hidden="true" />
            </div>
            <div>
              <p className="text-bar-cream font-semibold text-lg">Smauet Bar</p>
              <p className="text-bar-cream/70">Kirkegata 1</p>
              <p className="text-bar-cream/70">4307 Sandnes</p>
            </div>
          </address>

          <div className="flex justify-center">
            <a
              href="mailto:smauetbar@gmail.com"
              className="btn-primary"
              aria-label="Send e-post til Smauet Bar"
            >
              <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
              Send e-post
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
