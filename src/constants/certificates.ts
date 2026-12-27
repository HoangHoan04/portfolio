export type Certificate = {
  id: string;
  titleKey: string;
  issuerKey: string;
  periodKey: string;
  gradient: string;
};

export const certificates: Certificate[] = [
  {
    id: "1",
    titleKey: "home.certificates.degree.title",
    issuerKey: "home.certificates.degree.issuer",
    periodKey: "periods.university",
    gradient: "from-blue-500 to-cyan-600",
  },
  {
    id: "2",
    titleKey: "home.certificates.webDev.title",
    issuerKey: "home.certificates.webDev.issuer",
    periodKey: "periods.scholarship",
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "3",
    titleKey: "home.certificates.database.title",
    issuerKey: "home.certificates.database.issuer",
    periodKey: "periods.university",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    id: "4",
    titleKey: "home.certificates.agile.title",
    issuerKey: "home.certificates.agile.issuer",
    periodKey: "periods.apetech",
    gradient: "from-amber-500 to-orange-600",
  },
];
