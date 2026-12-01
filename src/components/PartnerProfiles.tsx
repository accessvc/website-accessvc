import { Linkedin } from "lucide-react";

const partners = [
  {
    name: "Charles Rim",
    role: "General Partner",
    bio: "Charles is the founding and General Partner at Access Ventures. Previous to Access, Charles launched Tapjoy in Asia as Managing Director APAC, a leading mobile advertising and monetization platform, and also venture partner for DFJ Athena, based in Seoul, Korea. Prior to Draper Athena and Tapjoy, he was the head of M&A APAC for Google, and led all deals by Google in the APAC region (ex-China) from 2006 to 2011. He also served as Director of Corporate Development for Yahoo APAC for 4 years after his role as CFO of Korea Thrunet (NASDAQ), Korea's first broadband network and enterprise solution provider. He started his career as an international lawyer, after graduating with a BA from the University of Pennsylvania, and a JD from the Emory University School of Law.",
    image: "/profiles/cr-mainpage.webp",
    pastCompanies: ["/logos/google.webp", "/logos/yahoo.webp", "/logos/draperathena.webp"],
    linkedinUrl: "https://linkedin.com/in/charles-rim-1258304"
  },

  {
    name: "David Lee",
    role: "Venture Partner",
    bio: "David was one of the first 200 employees and the first executive for international business at Google where he launched Google's international businesses in Asia, Europe and LATAM. After Google. David co-founded XG Ventures, a Google alumni fund, and was a co-founding partner of SK Telecom Ventures. He is currently an active and integral part of the investment ecosystem in the US, and especially Silicon Valley. David has been a guest lecturer at Stanford, Harvard, MIT, TedX, Zurich Film Festival, and is on the advisory boards of ASES (Stanford Entrepreneurship Society) and HPAIR (Harvard Project for Asian & Intl. Relations) and member of Gold House.",
    image: "/profiles/dl-mainpage.webp",
    pastCompanies: ["/logos/google.webp", "/logos/skt.webp"],
    linkedinUrl: ""
  }
];

type Partner = (typeof partners)[number];

const PartnerCard = ({ partner, featured = false }: { partner: Partner; featured?: boolean }) => (
  <div className="flex flex-col gap-6 h-full bg-white/70 rounded-lg shadow-md p-6 md:p-8">
    <div className="flex justify-center">
      {partner.image.startsWith('/') ? (
        <img
          src={partner.image}
          alt={partner.name}
          className="w-56 h-64 object-cover rounded shadow-lg transition-all duration-300 hover:brightness-110 hover:shadow-md"
        />
      ) : (
        <div className="text-9xl">{partner.image}</div>
      )}
    </div>
    <div className="flex-1">
      <div className="flex items-center gap-4 mb-1">
        <h3 className="text-2xl md:text-3xl font-bold text-foreground">{partner.name}</h3>
        {partner.linkedinUrl && (
          <a
            href={partner.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-accent transition-colors duration-200"
          >
            <Linkedin className="w-5 h-5" />
          </a>
        )}
      </div>
      <p className={featured ? "text-lg font-semibold text-[hsl(158_64%_42%)] mb-3" : "text-lg font-semibold text-black mb-3"}>{partner.role}</p>
      <p className="text-base text-foreground/80 leading-relaxed mb-4">
        {partner.bio}
      </p>
      <div className="flex flex-wrap gap-4">
        {partner.pastCompanies.map((company, idx) => (
          <span key={idx} className={company.startsWith('/') ? "bg-transparent p-0" : "text-sm bg-secondary px-3 py-1 rounded-full text-secondary-foreground inline-flex items-center gap-1"}>
            {company.startsWith('/') ? <img src={company} alt={(company.split('/').pop() || '').replace(/\.webp$/, '').replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} className="w-20 h-20 object-contain" /> : company}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const PartnerProfiles = () => {
  const featured = partners.filter((p) => p.role === "General Partner");
  const others = partners.filter((p) => p.role !== "General Partner");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
      {featured.map((partner) => (
        <PartnerCard key={partner.name} partner={partner} featured />
      ))}
      {others.map((partner) => (
        <PartnerCard key={partner.name} partner={partner} />
      ))}
    </div>
  );
};

export default PartnerProfiles;
