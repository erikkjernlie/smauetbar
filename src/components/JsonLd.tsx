const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: "Smauet Bar",
  description:
    "En koselig bar i hjertet av Sandnes sentrum. Gode drinker, god stemning og hyggelig atmosfære.",
  url: "https://www.smauetbar.no",
  email: "smauetbar@gmail.com",
  image: "https://www.smauetbar.no/logo.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kirkegata 1",
    addressLocality: "Sandnes",
    postalCode: "4307",
    addressRegion: "Rogaland",
    addressCountry: "NO",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 58.8498,
    longitude: 5.7352,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "17:00",
      closes: "00:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Friday",
      opens: "15:00",
      closes: "01:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "13:00",
      closes: "01:30",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "15:00",
      closes: "00:30",
    },
  ],
  priceRange: "$$",
  currenciesAccepted: "NOK",
  paymentAccepted: "Cash, Credit Card, Vipps",
  sameAs: ["https://www.facebook.com/smauetbar"],
};

const JsonLd = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
  />
);

export default JsonLd;
