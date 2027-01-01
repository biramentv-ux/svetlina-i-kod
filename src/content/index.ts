import { algorithmsContent } from "./algorithms";
import { gitWorkflowContent } from "./gitWorkflow";
import { computerNetworksContent } from "./computerNetworks";
import { reactProductionContent } from "./reactProduction";
import { sqlDatabasesContent } from "./sqlDatabases";
import { webSecurityContent } from "./webSecurity";
import { creativeCodingContent } from "./creativeCoding";
import { dataEngineeringContent } from "./dataEngineering";
import { discreteMathContent } from "./discreteMath";
import { cloudNativeContent } from "./cloudNative";
import { mlEngineeringContent } from "./mlEngineering";
import { operatingSystemsContent } from "./operatingSystems";
import { ragEvaluationContent } from "./ragEvaluation";
import { ethicalHackingContent } from "./ethicalHacking";
import { webHackersWeaponsContent } from "./webHackersWeapons";
import { djProductionContent } from "./djProduction";
import { mobileAppsContent } from "./mobileApps";
import { distributedSystemsContent } from "./distributedSystems";
import { computerVisionContent } from "./computerVision";
import type { Content } from "./types";
import { c1 } from "./c1";
import { c2 } from "./c2";
import { c3 } from "./c3";
import { c4 } from "./c4";
import { c5 } from "./c5";
import { c6 } from "./c6";
import { c7 } from "./c7";
import { c8 } from "./c8";
import { c9 } from "./c9";
import { c10 } from "./c10";
import { c11 } from "./c11";
import { c12 } from "./c12";
import { c13 } from "./c13";
import { c14 } from "./c14";
import { c15 } from "./c15";
import { reverseEngineeringExpansionContent } from "./reverseEngineeringExpansion";
import { c16 } from "./c16";
import { c17 } from "./c17";
import { c18 } from "./c18";
import { c19 } from "./c19";
import { c20 } from "./c20";
import { c21 } from "./c21";
import { c22 } from "./c22";
import { c23 } from "./c23";
import { c24 } from "./c24";
import { c25 } from "./c25";
import { c26 } from "./c26";
import { c27 } from "./c27";
import { c28 } from "./c28";

export const content: Record<string, Content[][]> = {
  "nachinaesht-vj": c1,
  resolume: c2,
  "saveti-i-trikove": c3,
  synesthesia: c4,
  nestdrop: c5,
  "notch-vfx": c6,
  "back-to-back": c7,
  "2d-animaciya": c8,
  "zapisi-ot-strimove": c9,
  "ii-ot-perceptrona-do-llm": c10,
  "ghidra-reverse-engineering": c11,
  "rabota-s-ii": c12,
  "ii-agenti-i-avtomatizaciya": c13,
  "ii-za-vizualni-artisti": c14,
  "reverse-engineering": [...c15, ...reverseEngineeringExpansionContent],
  "programirane-ot-nulata": c16,
  "sheydari-glsl": c17,
  "linux-komanden-red": c18,
  "matematika-za-ii": c19,
  "c-sistemno": c20,
  "cpp-moderen": c21,
  "rust-ot-nulata": c22,
  "asembler-x86-arm": c23,
  "html-css-uebsait": c24,
  "javascript-za-ueb": c25,
  "node-api-bazi": c26,
  "igri-js-canvas": c27,
  "ii-modeli-destilaciya-kvantizaciya": c28,
  "algoritmi-strukturi-danni": algorithmsContent,
  "git-testing-workflow": gitWorkflowContent,
  "kompyutarni-mrezhi": computerNetworksContent,
  "react-typescript-production": reactProductionContent,
  "sql-dizayn-bazi-danni": sqlDatabasesContent,
  "web-application-security": webSecurityContent,
  "creative-coding-audio-midi": creativeCodingContent,
  "data-engineering-pipelines": dataEngineeringContent,
  "diskretna-matematika-programisti": discreteMathContent,
  "docker-cicd-cloud-native": cloudNativeContent,
  "machine-learning-engineering": mlEngineeringContent,
  "operating-systems-praktika": operatingSystemsContent,
  "rag-agent-evaluation": ragEvaluationContent,
  "etichno-hakerstvo-kibersigurnost": ethicalHackingContent,
  "webhackersweapons-tools": webHackersWeaponsContent,
  "dj-production-academy": djProductionContent,
  "mobilni-prilozheniya-offline": mobileAppsContent,
  "distributed-systems-praktika": distributedSystemsContent,
  "computer-vision-praktika": computerVisionContent,
};
export type { Content } from "./types";
