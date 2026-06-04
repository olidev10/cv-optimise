import { ResumeData } from "./types";

export const sampleResume: ResumeData = {
  id: "sample-olivier-1",
  meta: {
    title: "Olivier K. — Développeur Fullstack",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  personal: {
    name: "Olivier KOUASSI",
    jobTitle: "Développeur Fullstack",
    subtitle: "TypeScript | React / React Native",
    summary:
      "Développeur full-stack TypeScript spécialisé en React et React Native, en reconversion après une première carrière d'ingénieur. Je conçois des applications web et mobiles modernes avec interfaces ergonomiques, intégration d'APIs, backend Supabase et services d'IA.",
    age: 26,
    seekingType: "Alternance",
    seekingDetails: "(18 mois) 1 semaine école / 3 semaines entreprise",
  },
  contact: {
    phone: "+33 6 59 92 58 37",
    email: "kouassiolivier18@gmail.com",
    location: "Paris, France",
    linkedin: "https://www.linkedin.com/in/olivierkouassi-a5abb616a/",
    github: "https://github.com/olidev10",
    portfolio: "https://oko-portfolio.vercel.app/",
    codingame: "https://www.codingame.com",
  },
  languages: [{ id: "lang-1", name: "Anglais", level: "B2" }],
  softSkills: ["Autonomie", "Esprit d'équipe", "Apprentissage continu"],
  interests: ["Chess", "Manga", "Football", "Guitare & piano"],
  mobility: "Permis B - France",
  education: [
    {
      id: "edu-1",
      school: "SIMPLON",
      location: "France",
      period: "Octobre 2025 – Avril 2027",
      degree:
        "Titre professionnel Développeur d'application JavaScript React — Bac+3 Niveau 6",
      bullets: ["Concepteur développeur fullstack en alternance"],
    },
    {
      id: "edu-2",
      school: "OpenClassrooms",
      location: "Bordeaux, France",
      period: "Avril – Septembre 2025",
      degree: "Titre professionnel Développeur web — Bac+2",
      bullets: [
        "Concevoir un site web responsive et dynamique",
        "Créer des APIs et des bases de données",
        "Optimisation SEO et maintenance des performances de sites web existants. Lighthouse.",
      ],
    },
    {
      id: "edu-3",
      school: "ENSI Poitiers",
      location: "Poitiers, France",
      period: "Sept 2018 – Sept 2021",
      degree: "Diplôme d'ingénieur Géotechnique & matériaux de construction",
      bullets: [],
    },
    {
      id: "edu-4",
      school: "Esprit Prépa",
      location: "Tunis, Tunisie",
      period: "2016 – 2018",
      degree: "Classe préparatoire MP (Math Physique)",
      bullets: [],
    },
  ],
  experience: [
    {
      id: "exp-1",
      company: "SIAL",
      role: "Ingénieur géotechnique",
      location: "Bordeaux",
      period: "Août 2023 (+1 an)",
      bullets: ["Rapports d'étude et dépouillements"],
    },
    {
      id: "exp-2",
      company: "Ginger CEBTP",
      role: "Ingénieur géotechnique",
      location: "Poitiers",
      period: "Janvier 2022 (+1 an)",
      bullets: ["Gestion de projet | Devis et Planification"],
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "MangaPrompt",
      description:
        "Application mobile React Native permettant de générer des mangas avec l'IA. Intégration de Supabase pour le backend et un système de crédits avec export PDF.",
      codeUrl: "https://github.com/olidev10",
      demoUrl: "",
    },
    {
      id: "proj-2",
      name: "Geo Collectivités Explorer",
      description:
        "Interface cartographique Next.js pour explorer des données géographiques de collectivités au format GeoJSON.",
      codeUrl: "https://github.com/olidev10",
      demoUrl: "",
    },
    {
      id: "proj-3",
      name: "Hotel Reservation Website",
      description:
        "Site de réservation hôtelier développé avec Next.js, intégrant la Google Places API.",
      codeUrl: "https://github.com/olidev10",
      demoUrl: "",
    },
  ],
  skills: [
    {
      id: "sk-1",
      label: "Frontend",
      items: ["React", "React Native", "Next.js", "Tailwind", "TypeScript"],
    },
    {
      id: "sk-2",
      label: "Backend",
      items: ["Node.js", "Express", "Supabase", "PostgreSQL", "REST API"],
    },
    {
      id: "sk-3",
      label: "Langages",
      items: ["TypeScript", "JavaScript", "Python"],
    },
    {
      id: "sk-4",
      label: "Outils",
      items: ["Git", "GitHub Actions", "Postman", "Docker", "n8n"],
    },
  ],
  referent: {
    name: "Leslie Bitene",
    company: "Simplon",
    email: "lbitene@simplon.com",
  },
};
