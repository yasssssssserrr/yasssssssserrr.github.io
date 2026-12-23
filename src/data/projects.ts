import type { ImageMetadata } from "astro";
import chIps from "../assets/projects/ch-ips-viewer.png";
import kodierCheck from "../assets/projects/kodier-check.png";
import ckdMonitor from "../assets/projects/smart-ckd-monitor.png";

export interface Project {
  /** Repository name on GitHub */
  repo: string;
  title: string;
  summary: string;
  stack: string;
  demo?: string;
  /** Projects with an image are shown large and on the home page. */
  image?: { src: ImageMetadata; alt: string };
}

export const healthData: Project[] = [
  {
    repo: "smart-ckd-monitor",
    title: "SMART CKD Monitor",
    summary:
      "Helps clinicians notice chronic kidney disease. A CDS Hooks service stages it by the KDIGO 2024 rules and checks metformin and NSAID orders; a SMART on FHIR app shows the heat map and the eGFR trend.",
    stack: "Java, Spring Boot, HAPI FHIR, React, TypeScript",
    demo: "https://ckd-monitor.amplify.app",
    image: { src: ckdMonitor, alt: "A CDS Hooks card for a synthetic patient: CKD G4 A2, very high risk, with a button to refer to nephrology" },
  },
  {
    repo: "kodier-check",
    title: "Kodier-Check",
    summary:
      "Looks up ICD-10-GM and OPS 2026 codes and checks German § 21 KHEntgG case files for plausibility. Every rule but one cites its official source, the exception is labelled a heuristic, and no file leaves the browser.",
    stack: "TypeScript",
    demo: "https://yasssssssserrr.github.io/kodier-check/",
    image: { src: kodierCheck, alt: "The code browser of Kodier-Check with the ICD-10-GM code E11.40 open" },
  },
  {
    repo: "ch-ips-viewer",
    title: "Swiss Patient Summary Viewer",
    summary:
      "Shows a Swiss emergency patient summary in German, French, Italian or English. A section missing from the data is never shown as a negative finding.",
    stack: "TypeScript, SMART on FHIR",
    demo: "https://yasssssssserrr.github.io/ch-ips-viewer/",
    image: { src: chIps, alt: "The viewer in German with the emergency overview of a synthetic patient" },
  },
  {
    repo: "fhir-isik-mii-validator",
    title: "ISiK / MII FHIR Validator",
    summary:
      "Validates FHIR R4 resources against the German ISiK and MII profiles and the Swiss CH IPS and CH EMR profiles, offline, with a report people can read.",
    stack: "Java, Spring Boot, HAPI FHIR",
    demo: "https://yptqctlpf66hmcpweakkzmdz2e0zrxqy.lambda-url.eu-north-1.on.aws/",
  },
  {
    repo: "hl7v2-fhir-omop-pipeline",
    title: "HL7 v2 to FHIR to OMOP pipeline",
    summary:
      "Takes synthetic lab data from two hospitals through validation and LOINC mapping to FHIR R4 and OMOP CDM, with a data quality dashboard.",
    stack: "Java, Spring Boot, HAPI FHIR, DuckDB",
  },
  {
    repo: "fhir-terminology-service",
    title: "FHIR Terminology Service",
    summary: "A FHIR R4 terminology server with $expand, $validate-code, $lookup and $translate for LOINC and ICD-10-GM samples and licensed SNOMED CT releases.",
    stack: "Java, Spring Boot, HAPI FHIR",
  },
  {
    repo: "fhir-coding-mcp",
    title: "FHIR Coding MCP",
    summary:
      "Lets a language model check ICD-10-GM and LOINC codes against a FHIR terminology server before it answers. An unknown code comes back as “not found”, never as a guess.",
    stack: "TypeScript, Model Context Protocol",
  },
  {
    repo: "mirth-hl7v2-to-fhir",
    title: "Mirth HL7 v2 to FHIR",
    summary: "Mirth Connect channels that turn HL7 v2 ADT and ORU messages into FHIR R4 transaction Bundles.",
    stack: "Mirth Connect, JavaScript, HAPI FHIR",
  },
  {
    repo: "fhir-bulk-export-client",
    title: "FHIR Bulk Export Client",
    summary: "A client for FHIR Bulk Data $export with SMART Backend Services authorization.",
    stack: "Java",
  },
  {
    repo: "fhir-covid19-screening-questionnaire",
    title: "COVID-19 Screening Questionnaire",
    summary:
      "A children’s screening form modelled as FHIR Questionnaire, response and signature. University group project; I wrote the code.",
    stack: "Java, HAPI FHIR",
  },
];

export const imaging: Project[] = [
  {
    repo: "xai-toolbox-ts",
    title: "Veriscope",
    summary: "Draws heat maps of what a medical imaging model looks at, and tests whether those maps can be trusted.",
    stack: "Python, PyTorch, JavaScript",
    demo: "https://xai-toolbox.amplify.app",
  },
  {
    repo: "sonobox-reconstruction-lab",
    title: "Tracked Ultrasound Reconstruction Lab",
    summary: "Explore 3D reconstructions from robot-tracked 2D ultrasound in the browser and compare them with CT.",
    stack: "Python, JavaScript, Three.js",
    demo: "https://yasssssssserrr.github.io/sonobox-reconstruction-lab/",
  },
  {
    repo: "medquant-mvp",
    title: "MedQuant",
    summary: "A CT viewer prototype that measures lesions in 3D and exports the results as a FHIR R4 Bundle.",
    stack: "Python, FastAPI, React, TypeScript",
  },
  {
    repo: "DualEncoder",
    title: "DualTrack evaluation",
    summary: "Evaluates the DualTrack feature extractor on robotic ultrasound sweeps and analyses what it responds to.",
    stack: "Python, PyTorch",
  },
];
