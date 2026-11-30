import { useMemo } from "react";
import { useLang } from "./i18n";
import {
  SITE,
  COUNTRIES,
  DOMAINS,
  VALEURS,
  CHIFFRES,
  PARTNERS,
  type Country,
  type Domain,
  type Partner,
} from "./site-data";

export const DOMAINS_EN: Record<string, Pick<Domain, "titre" | "accroche" | "etapes">> = {
  "etudes-techniques": { titre: "Engineering Studies", accroche: "Comprehensive project lifecycle expertise, from preliminary studies to acceptance of the works.", etapes: [
    { titre: "Preliminary Studies and Assessment", texte: "Data collection and preparation of specifications." },
    { titre: "Tendering and Procurement", texte: "Invitation to tender, contract finalisation, document approval, operational planning and site mobilisation." },
    { titre: "Construction Management and Monitoring", texte: "Project management and coordination, quality assurance, financial control and schedule management." },
    { titre: "Acceptance and Close-out", texte: "Pre-acceptance inspections, resolution of outstanding defects, acceptance of the works and administrative close-out." } ] },
  "assistance-technique": { titre: "Technical Assistance", accroche: "Technical support at every stage, from defining requirements to acceptance of the works.", etapes: [
    { titre: "Needs Assessment and Scoping", texte: "Assessment, definition of objectives and Terms of Reference (ToR)." },
    { titre: "Preliminary and Feasibility Studies", texte: "Technical and environmental studies and budget estimates." },
    { titre: "Operational Planning", texte: "Work breakdown, project scheduling and risk management planning." },
    { titre: "Procurement Planning and Tendering", texte: "Preparation of tender documents, management of the tendering process and assistance with contractor selection." },
    { titre: "Implementation Preparation", texte: "Establishment of monitoring tools, a communication plan, technical and organisational audits, and a management manual for infrastructure and equipment." },
    { titre: "Assessment and Human Resources", texte: "Expert selection, allocation of responsibilities, project management, supervision, construction inspection and acceptance of the works." } ] },
  "infrastructures-de-transports": { titre: "Transport Infrastructure", accroche: "Roads, civil engineering structures and rural access roads: from planning to commissioning.", etapes: [
    { titre: "Planning and Project Identification Studies", texte: "Identification of mobility and socioeconomic development needs, and geotechnical, environmental and economic feasibility studies." },
    { titre: "Design and Detailed Engineering", texte: "Route alignments, longitudinal and cross-sections, pavement and structural design, specifications and construction drawings." },
    { titre: "Procurement and Construction", texte: "Assistance to project owners with contractor selection." },
    { titre: "Acceptance and Commissioning", texte: "Final inspection and acceptance of the works." } ] },
  "ouvrages-de-franchissement": { titre: "Bridges and Crossing Structures", accroche: "Bridges and civil engineering structures: precision engineering from the ground to the structure.", etapes: [
    { titre: "Preliminary Studies and Site Investigations", texte: "Site surveying and boundary delineation, longitudinal and cross-sections, and ground investigation programmes." },
    { titre: "Hydrological and Hydraulic Studies", texte: "Catchment delineation and flood discharge calculations." },
    { titre: "Structure Selection and Design", texte: "Selection of technical solutions, assessment of design alternatives, preliminary sizing and numerical modelling." },
    { titre: "Design Verification Calculations", texte: "Verification of material strength and overall stability, and reinforcement design." },
    { titre: "Tender Documentation", texte: "Preparation of detailed drawings and technical specifications." } ] },
  "infrastructures-des-batiments": { titre: "Building Infrastructure", accroche: "Public buildings, housing and facilities: design down to the finest technical detail.", etapes: [
    { titre: "Feasibility Studies and Project Brief Development", texte: "Needs assessment, site studies and geotechnical investigations." },
    { titre: "Concept and Developed Design", texte: "Preliminary design and final design." },
    { titre: "Technical and Structural Design", texte: "Structural engineering and building services design, including plumbing, air conditioning and refrigeration." },
    { titre: "Tender Documents", texte: "Project-specific technical specifications and priced bills of quantities." },
    { titre: "Construction Drawings and Operational Planning", texte: "Construction drawings and an indicative project schedule." } ] },
  "hydraulique-rurale": { titre: "Rural Water Engineering", accroche: "Developing and managing water resources to support rural development.", etapes: [
    { titre: "Identification and Assessment", texte: "Field data collection and social, economic and environmental feasibility analysis." },
    { titre: "Design and Sizing", texte: "Selection of water resource development infrastructure and sizing of distribution networks and water points." },
    { titre: "Management and Capacity Building", texte: "Training of local water user committees, equitable water allocation and protection of land rights." },
    { titre: "Operation and Maintenance", texte: "Monitoring systems, preventive maintenance and pump repairs." } ] },
  "hydraulique-urbaine-assainissement": { titre: "Urban Water and Sanitation", accroche: "Placing safe drinking water and sanitation at the heart of urban development.", etapes: [
    { titre: "Studies and Assessment", texte: "Collection of demographic, topographic, hydrological and geotechnical data, and assessment of water and sanitation infrastructure." },
    { titre: "Zoning Objectives and Water Demand", texte: "Calculation of drinking water requirements and delineation of sanitation service areas." },
    { titre: "Technical Feasibility Studies", texte: "Technical and economic comparison of master plan options, and sizing of pipelines, pumping stations and treatment plants." },
    { titre: "Financial and Institutional Planning", texte: "Capital cost estimation, identification of funding sources and development of a management strategy." } ] },
  "hydraulique-agricole": { titre: "Irrigation and Drainage Engineering", accroche: "Irrigation and drainage: safeguarding agricultural production through engineering.", etapes: [
    { titre: "Studies, Data Collection and Assessment", texte: "Topographic surveys, soil studies and climate analysis." },
    { titre: "Water Resource and Demand Assessment", texte: "Water balance assessment and quantitative and qualitative water analysis." },
    { titre: "Infrastructure Design and Sizing", texte: "Selection of irrigation and drainage systems, hydraulic sizing, and design of pumping and filtration stations." },
    { titre: "Economic, Financial and Environmental Studies", texte: "Net Present Value (NPV) analysis and Environmental and Social Impact Assessment (ESIA)." },
    { titre: "Operational and Implementation Planning", texte: "Action plans, project schedules, tender documents, construction monitoring and supervision." } ] },
  "hydraulique-fluviale": { titre: "River Engineering", accroche: "Dams, riverbanks and waterways: safe and effective river management.", etapes: [
    { titre: "Preliminary Studies and Data Collection", texte: "Topographic and bathymetric surveys, and hydrological and geotechnical studies." },
    { titre: "Hydraulic Studies and Modelling", texte: "Technical assessment, structural analysis and riverbank stability assessment." },
    { titre: "Environmental and Social Assessment", texte: "Environmental and Social Impact Assessment (ESIA), aquatic biodiversity assessment and analysis of social acceptability." },
    { titre: "Logistical and Economic Capacity Analysis", texte: "Assessment of inland waterway transport competitiveness and dredging requirements." } ] },
  electricite: { titre: "Electrical Engineering", accroche: "From reliable power networks to renewable energy: comprehensive electrical engineering expertise.", etapes: [
    { titre: "Feasibility, Project Viability and Needs Assessment", texte: "Estimation of power requirements, load assessment and analysis of local constraints." },
    { titre: "Detailed Engineering", texte: "Precise route alignments, single-line diagrams, supporting design calculations, detailed electrical diagrams, simulation and virtual testing, and compliance checks." },
    { titre: "Protection and Coordination Studies", texte: "Assessment of interconnection feasibility, power transfer and load flows, and dynamic grid stability." } ] },
  environnement: { titre: "Environmental Services", accroche: "Every project assessed, every impact anticipated, every local environment protected.", etapes: [
    { titre: "Environmental Impact Studies and Analysis", texte: "Baseline environmental data collection, analysis of alternatives, and identification and assessment of impacts." },
    { titre: "Mitigation and Compensation Measures", texte: "Environmental and Social Management Plan (ESMP)." },
    { titre: "Public Consultation and Approval", texte: "Environmental supervision and monitoring, environmental protection measures and plans, and sustainable development." } ] },
  "etudes-economiques-institutionnelles": { titre: "Economic and Institutional Studies", accroche: "Analysing, structuring and strengthening the economic and institutional foundations of projects.", etapes: [
    { titre: "Macroeconomic Studies", texte: "Sector studies covering industry, fisheries, housing and agriculture, and diagnostic assessments by industry." },
    { titre: "Project Studies", texte: "Project identification and location selection, market research, pre-feasibility and feasibility studies, and assistance with institutional and financial structuring." },
    { titre: "Business Assessment and Management Support", texte: "Assessment of administrative and financial functions, commercial operations, human resources and technical capabilities." } ] },
};

const REP = { "Représentant pays": "Country Representative" };
export const COUNTRIES_EN: Record<string, { pays: string; statut: string; ville?: string; adresses?: string[]; postes?: Record<string, string> }> = {
  Cameroun: { pays: "Cameroon", statut: "Head Office", adresses: ["Garoua, Cameroon (head office)", "P.O. Box 1078 Douala - Akwa"], postes: { Directeur: "Director", "D.A.F.": "CFO" } },
  "République Centrafricaine": { pays: "Central African Republic", statut: "Representative Office", postes: REP },
  Tchad: { pays: "Chad", statut: "Representative Office", postes: REP },
  Niger: { pays: "Niger", statut: "Representative Office", postes: REP },
  Mali: { pays: "Mali", statut: "Representative Office", postes: REP },
  Nigeria: { pays: "Nigeria", statut: "Representative Office", postes: REP },
  Mauritanie: { pays: "Mauritania", statut: "Representative Office", postes: { "Directeur Général": "Managing Director" } },
};

export const PARTNERS_EN: Record<string, string> = {
  "Banque Africaine de Développement (BAD)": "African Development Bank (AfDB)",
  "Banque Mondiale": "World Bank",
  "Agence Française de Développement (AFD)": "French Development Agency (AFD)",
  PNUD: "UNDP",
  PAM: "WFP",
  "Banque Islamique de Développement (BID)": "Islamic Development Bank (IsDB)",
  "Union Européenne": "European Union",
  "Commission du Bassin du Lac Tchad (CBLT)": "Lake Chad Basin Commission (LCBC)",
};
export const SITE_EN = { baseline: "Engineering for sustainable infrastructure in Africa.", hq: "Garoua, Cameroon" };
export const VALEURS_EN: string[] = [
  "Maintain a professional, excellence-driven approach founded on transparency and trust.",
  "Keep pace with advances in techniques and methods to offer clients comprehensive, competitive and high-performance solutions.",
  "Build collaborative partnerships with clients to analyse and address the technical, economic and financial challenges of their projects together.",
  "Maintain open and fair relationships with partners, suppliers and subcontractors in a spirit of mutual cooperation, always serving the best interests of each project.",
];
export const CHIFFRES_EN: string[] = ["Countries of Operation", "Areas of Expertise", "Export Share of Revenue", "Certification in Progress"];


export function localizeDomain(d: Domain, lang: "fr" | "en"): Domain {
  const en = lang === "en" ? DOMAINS_EN[d.slug] : undefined;
  return en ? { ...d, ...en } : d;
}

export function localizeCountry(c: Country, lang: "fr" | "en"): Country {
  const en = lang === "en" ? COUNTRIES_EN[c.pays] : undefined;
  if (!en) return c;
  return {
    ...c,
    pays: en.pays,
    statut: en.statut,
    ville: en.ville ?? c.ville,
    ...(en.adresses ? { adresses: en.adresses } : {}),
    contacts: c.contacts.map((k) =>
      k.poste && en.postes?.[k.poste] ? { ...k, poste: en.postes[k.poste] } : k,
    ),
  };
}

/** Localized site content. Note: country `pays` is translated; use `paysFr` for flag lookups. */
export function useSiteData() {
  const { lang } = useLang();
  return useMemo(() => {
    const en = lang === "en";
    const domains = DOMAINS.map((d) => localizeDomain(d, lang));
    return {
      lang,
      SITE: en
        ? { ...SITE, baseline: SITE_EN.baseline || SITE.baseline, hq: SITE_EN.hq || SITE.hq }
        : SITE,
      COUNTRIES: COUNTRIES.map((c) => ({ ...localizeCountry(c, lang), paysFr: c.pays })),
      DOMAINS: domains,
      getDomain: (slug: string) => domains.find((d) => d.slug === slug),
      VALEURS: en ? VALEURS.map((v, i) => VALEURS_EN[i] ?? v) : VALEURS,
      CHIFFRES: en
        ? CHIFFRES.map((c, i) => ({ ...c, label: CHIFFRES_EN[i] ?? c.label }))
        : CHIFFRES,
      PARTNERS: en
        ? PARTNERS.map((p): Partner => ({ ...p, nom: PARTNERS_EN[p.nom] ?? p.nom }))
        : PARTNERS,
    };
  }, [lang]);
}
