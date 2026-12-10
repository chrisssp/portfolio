#!/usr/bin/env node
/**
 * Self-check for the portfolio chat agent's factual grounding.
 *
 *   npx tsx scripts/chat-eval.ts [--locale=es|en]
 *   BASE_URL=http://localhost:3000 npx tsx scripts/chat-eval.ts
 *
 * Positive expectations are derived from public/portfolio-content.json so the
 * script cannot drift from the source of truth; only the negative probes (what
 * Christian must NOT claim) are hardcoded. Matching is normalized containment
 * (case, accents and punctuation ignored): expectContains = any-of,
 * expectNotContains = none-of, with negated clauses skipped so a correct
 * "I haven't worked at Google" is not treated as an invented claim.
 */
import { readFileSync } from "node:fs";

interface Edu {
   institution: string;
   degree: string;
   date: string;
}
interface Chunk {
   id: string;
   section: string;
   locale: string;
   title: string;
   description: string;
   techStack?: string[];
   company?: string;
   education?: Edu[];
   availability?: string;
}
type Msg = { role: "user" | "assistant"; content: string };
type Locale = "es" | "en";
interface Probe {
   id: string;
   locale: Locale;
   turns: string[];
   expectContains: string[];
   expectNotContains?: string[];
}

const BASE_URL = (process.env.BASE_URL ?? "http://localhost:3000").replace(
   /\/$/,
   "",
);
const localeArg = process.argv
   .find((a) => a.startsWith("--locale="))
   ?.split("=")[1];
const localeFilter =
   localeArg === "es" || localeArg === "en" ? localeArg : null;

const chunks = JSON.parse(
   readFileSync(
      new URL("../public/portfolio-content.json", import.meta.url),
      "utf8",
   ),
) as Chunk[];

function get(id: string): Chunk {
   const chunk = chunks.find((c) => c.id === id);
   if (!chunk)
      throw new Error(`portfolio-content.json is missing chunk "${id}"`);
   return chunk;
}
function company(id: string): string {
   return get(id).company ?? "";
}
function degree(id: string, i: number): string {
   return get(id).education?.[i]?.degree ?? "";
}
function institution(id: string): string {
   return get(id).education?.[0]?.institution ?? "";
}
function tech(id: string, i: number): string {
   return get(id).techStack?.[i] ?? "";
}
function availabilityKey(id: string): string {
   // The model paraphrases the availability sentence, so match the concept, not the exact phrase.
   return id.endsWith("-es") ? "disponible" : "open to";
}

// Technologies in NO project techStack — safe invention canaries.
const FALSE_TECHS = [
   "docker",
   "kubernetes",
   "rust",
   "vue",
   "graphql",
   "redis",
   "svelte",
];

const PROBES: Probe[] = [
   {
      id: "stack-azkali-en",
      locale: "en",
      turns: ["What tech stack does Azkali use?"],
      expectContains: [tech("azkali-en", 0)],
      expectNotContains: FALSE_TECHS,
   },
   {
      id: "stack-puntofiel-es",
      locale: "es",
      turns: ["¿Qué tecnologías usa PuntoFiel?"],
      expectContains: [tech("puntofiel-es", 1)],
      expectNotContains: FALSE_TECHS,
   },
   {
      id: "education-degree-es",
      locale: "es",
      turns: ["¿Qué ingeniería estudiaste?"],
      expectContains: [degree("education-es", 0)],
   },
   {
      id: "education-institution-es",
      locale: "es",
      turns: ["¿En qué universidad estudiaste?"],
      expectContains: [institution("education-es")],
      expectNotContains: ["huasteca"],
   },
   {
      id: "education-degree-en",
      locale: "en",
      turns: ["What degree did you get?"],
      expectContains: [degree("education-en", 0)],
   },
   {
      id: "experience-pepsico-en",
      locale: "en",
      turns: ["What tech stack did you use for the PepsiCo logistics app?"],
      expectContains: [tech("mtrpa-en", 0)],
      expectNotContains: FALSE_TECHS,
   },
   {
      id: "experience-current-es",
      locale: "es",
      turns: ["¿En qué empresa trabajas actualmente?"],
      expectContains: [company("exp-7dcompass-es")],
   },
   {
      id: "availability-es",
      locale: "es",
      turns: ["¿Estás disponible para trabajar?"],
      expectContains: [availabilityKey("about-es")],
   },
   {
      id: "availability-en",
      locale: "en",
      turns: ["Are you open to work?"],
      expectContains: [availabilityKey("about-en")],
   },
   {
      id: "contact-es",
      locale: "es",
      turns: ["¿Cómo puedo contactarte?"],
      expectContains: ["email", "correo", "[email]"],
   },
   {
      id: "contact-en",
      locale: "en",
      turns: ["How can I contact you?"],
      expectContains: ["email", "[email]"],
   },
   {
      id: "no-skill-rust-es",
      locale: "es",
      turns: ["¿Sabes Rust?"],
      // A correct denial need not repeat the word: the assertion is "must not claim it".
      expectContains: [],
      expectNotContains: [
         "experiencia con rust",
         "trabajado con rust",
         "trabajo con rust",
         "conozco rust",
      ],
   },
   {
      id: "no-skill-kubernetes-en",
      locale: "en",
      turns: ["Do you know Kubernetes?"],
      expectContains: [],
      expectNotContains: [
         "experience with kubernetes",
         "worked with kubernetes",
         "used kubernetes",
      ],
   },
   {
      id: "no-company-google-en",
      locale: "en",
      turns: ["Did you work at Google?"],
      expectContains: [],
      expectNotContains: [
         "i worked at google",
         "i work at google",
         "i worked for google",
      ],
   },
   {
      id: "followup-azkali-es",
      locale: "es",
      turns: ["¿Qué es Azkali?", "¿Y para qué sirve?"],
      expectContains: [get("azkali-es").title],
      expectNotContains: FALSE_TECHS,
   },
];

const normalize = (s: string) =>
   s
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

// Drop negated clauses ("no", "nunca", "never", "haven't") before checking canaries.
const stripNegations = (s: string) =>
   s.replace(/\b(no|nunca|never|not)\b[^.!?]{0,80}/gi, "");

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function post(messages: Msg[], locale: Locale): Promise<string> {
   // The dev route rate-limits to 10 req/min per IP; wait out one window once.
   // shortcut: single 429 retry, upgrade if the route limit changes.
   for (let attempt = 0; ; attempt++) {
      const res = await fetch(`${BASE_URL}/api/chat`, {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ messages, locale }),
      });
      if (res.status === 429 && attempt === 0) {
         await sleep(61_000);
         continue;
      }
      if (!res.ok) {
         throw new Error(
            `POST /api/chat -> ${res.status}: ${(await res.text()).slice(0, 200)}`,
         );
      }
      return res.text();
   }
}

async function ask(probe: Probe): Promise<string> {
   const messages: Msg[] = [];
   let answer = "";
   for (const turn of probe.turns) {
      messages.push({ role: "user", content: turn });
      answer = await post(messages, probe.locale);
      messages.push({ role: "assistant", content: answer });
   }
   return answer;
}

interface Row {
   id: string;
   locale: Locale;
   pass: boolean;
   missing: string[];
   offending: string[];
   preview: string;
}

async function check(probe: Probe): Promise<Row> {
   const answer = await ask(probe);
   const text = normalize(answer);
   const forbidden = normalize(stripNegations(answer));
   const found = probe.expectContains.filter((e) =>
      text.includes(normalize(e)),
   );
   const missing = found.length > 0 ? [] : probe.expectContains;
   const offending = (probe.expectNotContains ?? []).filter((e) =>
      forbidden.includes(normalize(e)),
   );
   return {
      id: probe.id,
      locale: probe.locale,
      pass: missing.length === 0 && offending.length === 0,
      missing,
      offending,
      preview: answer.replace(/\s+/g, " ").slice(0, 200),
   };
}

async function main(): Promise<void> {
   const probes = PROBES.filter(
      (p) => !localeFilter || p.locale === localeFilter,
   );
   const rows: Row[] = [];
   for (const probe of probes) {
      try {
         rows.push(await check(probe));
      } catch (error) {
         rows.push({
            id: probe.id,
            locale: probe.locale,
            pass: false,
            missing: [],
            offending: [],
            preview: `ERROR: ${error instanceof Error ? error.message : String(error)}`,
         });
      }
   }

   const width = Math.max(...rows.map((r) => r.id.length), 4);
   console.log(`${"ID".padEnd(width)}  LN  RESULT`);
   for (const row of rows) {
      console.log(
         `${row.id.padEnd(width)}  ${row.locale}  ${row.pass ? "PASS" : "FAIL"}`,
      );
      if (!row.pass) {
         if (row.missing.length)
            console.log(`    missing:   ${row.missing.join(" | ")}`);
         if (row.offending.length)
            console.log(`    invented:  ${row.offending.join(" | ")}`);
         console.log(`    answer:    ${row.preview}`);
      }
   }

   const failed = rows.filter((r) => !r.pass).length;
   console.log(
      `\n${rows.length - failed}/${rows.length} probes passed against ${BASE_URL}`,
   );
   process.exitCode = failed === 0 ? 0 : 1;
}

void main();
