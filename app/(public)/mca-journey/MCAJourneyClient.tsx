"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BiArrowBack,
  BiArrowToRight,
  BiBookOpen,
  BiBriefcase,
  BiCheck,
  BiChevronDown,
  BiChevronRight,
  BiCodeAlt,
  BiLayer,
  BiSolidGraduation,
  BiTargetLock,
  BiTimeFive,
} from "react-icons/bi";

import { STARS } from "@/lib/util";
import { StartJourneyCard } from "@/components/StartJourney";
import { API_BASE_URL } from "@/services/api.service";
import {
  mcaToolsService,
  type JourneyData,
  type JourneyExam,
  type JourneySalarySnapshot,
} from "@/services/mca-tools.service";

/* -------------------------------------------------------------------------- */
/*                                   STAGES                                   */
/* -------------------------------------------------------------------------- */

const STAGES = [
  {
    id: "what",
    label: "Understand MCA",
    short: "Understand",
    phase: "01 · Foundation",
    icon: BiSolidGraduation,
    number: "01",
    description: "Understand the degree and what it can offer.",
  },
  {
    id: "why",
    label: "Is MCA right for you?",
    short: "Decide",
    phase: "02 · Decision",
    icon: BiTargetLock,
    number: "02",
    description: "Evaluate the value, trade-offs, and alternatives.",
  },
  {
    id: "exams",
    label: "Entrance exams",
    short: "Exams",
    phase: "03 · Preparation",
    icon: BiBookOpen,
    number: "03",
    description: "Explore the exams and their admission routes.",
  },
  {
    id: "timeline",
    label: "Admission timeline",
    short: "Timeline",
    phase: "04 · Planning",
    icon: BiTimeFive,
    number: "04",
    description: "Plan applications, exams, results, and counselling.",
  },
  {
    id: "mca-life",
    label: "Life during MCA",
    short: "MCA life",
    phase: "05 · Degree",
    icon: BiCodeAlt,
    number: "05",
    description: "Know what to learn and build during your degree.",
  },
  {
    id: "career",
    label: "Career after MCA",
    short: "Career",
    phase: "06 · Career",
    icon: BiBriefcase,
    number: "06",
    description: "Explore career directions and salary insights.",
  },
] as const;

type StageId = (typeof STAGES)[number]["id"];

/* -------------------------------------------------------------------------- */
/*                               STATIC CONTENT                               */
/* -------------------------------------------------------------------------- */

const WHY_POINTS = [
  {
    number: "01",
    title: "A deeper technical foundation",
    body: "MCA gives you structured postgraduate learning in computing, software development, systems, and related areas.",
    icon: BiSolidGraduation,
  },
  {
    number: "02",
    title: "Access to more opportunities",
    body: "Some employers and recruitment processes specify a postgraduate qualification. Always check the eligibility criteria for the roles you want.",
    icon: BiBriefcase,
  },
  {
    number: "03",
    title: "A structured learning environment",
    body: "A good programme can provide faculty guidance, peer learning, projects, internships, and placement support.",
    icon: BiBookOpen,
  },
  {
    number: "04",
    title: "Multiple technical directions",
    body: "You can build towards software engineering, data, cloud, cybersecurity, or research depending on your interests and skills.",
    icon: BiCodeAlt,
  },
];

const MCA_SEMESTERS = [
  {
    sem: "Semester 1 & 2",
    label: "Build your foundation",
    description:
      "Strengthen the fundamentals that support almost every technical role.",
    subjects: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Computer Architecture",
      "Discrete Mathematics",
      "Object-Oriented Programming",
    ],
    focus:
      "Don't study only to pass exams. Build a clear understanding of programming, problem-solving, and computer science fundamentals.",
    accent: "cyan",
  },
  {
    sem: "Semester 3",
    label: "Explore your direction",
    description:
      "Start connecting your fundamentals to practical engineering skills.",
    subjects: [
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
      "Electives and specialisation subjects",
      "Mini project",
    ],
    focus:
      "Explore areas such as web development, data, cloud, or security. Choose a direction based on your interests and the kind of work you want to do.",
    accent: "amber",
  },
  {
    sem: "Final semester",
    label: "Build proof of your skills",
    description:
      "Turn your learning into projects, internship experience, and job readiness.",
    subjects: [
      "Advanced electives",
      "Major project or dissertation",
      "Internship, where offered",
      "Placement preparation",
      "Technical and interview practice",
    ],
    focus:
      "Your project should demonstrate that you can solve a real problem, explain your decisions, and build something beyond a classroom assignment.",
    accent: "purple",
  },
];

const CAREER_PATHS = [
  {
    path: "Software development",
    roles: "Frontend · Backend · Full-stack · Software Engineer",
    skills: "Programming, DSA, databases, APIs, system design",
    icon: BiCodeAlt,
    color: "cyan",
  },
  {
    path: "Data & analytics",
    roles: "Data Analyst · BI Analyst · Data Engineer",
    skills: "SQL, Python, statistics, data visualisation",
    icon: BiLayer,
    color: "amber",
  },
  {
    path: "Cloud & DevOps",
    roles: "Cloud Engineer · DevOps Engineer · Platform Engineer",
    skills: "Linux, networking, cloud platforms, CI/CD",
    icon: BiBriefcase,
    color: "blue",
  },
  {
    path: "Cybersecurity",
    roles: "Security Analyst · SOC Analyst · Security Engineer",
    skills: "Networking, operating systems, security fundamentals",
    icon: BiTargetLock,
    color: "purple",
  },
  {
    path: "Research & higher studies",
    roles: "MTech · MS · PhD · Research roles",
    skills: "Research methods, mathematics, specialisation",
    icon: BiSolidGraduation,
    color: "green",
  },
  {
    path: "Government IT roles",
    roles: "Technical and IT roles across public organisations",
    skills: "Role-specific technical knowledge and exam preparation",
    icon: BiBookOpen,
    color: "orange",
  },
];

const STATIC_TIMELINE = [
  {
    phase: "OCT – DEC",
    title: "Build your preparation plan",
    detail: "Understand exam patterns, syllabus, and target colleges.",
    tag: "PREPARE",
    tone: "cyan",
  },
  {
    phase: "DEC – FEB",
    title: "Track application announcements",
    detail: "Monitor official notifications and submit applications.",
    tag: "APPLY",
    tone: "blue",
  },
  {
    phase: "MAR – JUN",
    title: "Entrance examination period",
    detail: "Appear for the exams you have registered for.",
    tag: "EXAMS",
    tone: "amber",
  },
  {
    phase: "APR – JUL",
    title: "Results and rank lists",
    detail: "Check scorecards, merit lists, and qualifying criteria.",
    tag: "RESULTS",
    tone: "green",
  },
  {
    phase: "JUN – AUG",
    title: "Counselling and seat allocation",
    detail: "Review preferences, participate in counselling, and confirm your seat.",
    tag: "COUNSELLING",
    tone: "purple",
  },
  {
    phase: "AUG – SEP",
    title: "Begin your MCA programme",
    detail: "Complete admission formalities and prepare for the first semester.",
    tag: "COLLEGE",
    tone: "orange",
  },
];

/* -------------------------------------------------------------------------- */
/*                                SMALL HELPERS                               */
/* -------------------------------------------------------------------------- */

const toneClasses: Record<string, string> = {
  cyan: "bg-cyan-50 text-cyan-800 border-cyan-200",
  amber: "bg-amber-50 text-amber-800 border-amber-200",
  blue: "bg-blue-50 text-blue-800 border-blue-200",
  purple: "bg-purple-50 text-purple-800 border-purple-200",
  green: "bg-emerald-50 text-emerald-800 border-emerald-200",
  orange: "bg-orange-50 text-orange-800 border-orange-200",
};

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.2em] ${
        light ? "text-amber-300" : "text-amber-700"
      }`}
    >
      {children}
    </p>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-7">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-2 text-2xl sm:text-3xl font-black tracking-tight text-[#073747]">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm sm:text-[15px] leading-7 text-slate-600">
        {description}
      </p>
    </div>
  );
}

function DarkCallout({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[#062f40] p-6 sm:p-8 text-white shadow-[0_18px_45px_rgba(5,51,69,0.14)]">
      <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-amber-400/10 blur-3xl" />
      <div className="relative">
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h3 className="mt-2 text-xl sm:text-2xl font-extrabold leading-tight">
          {title}
        </h3>
        <div className="mt-3 max-w-2xl text-sm leading-7 text-cyan-50/75">
          {children}
        </div>
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  );
}

function AmberButton({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-extrabold text-[#332300] shadow-lg shadow-amber-950/10 transition hover:-translate-y-0.5 hover:bg-amber-300"
    >
      {children}
      <BiArrowToRight className="text-lg" />
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  EXAM CARD                                 */
/* -------------------------------------------------------------------------- */

function ExamCard({
  exam,
  expanded,
  onToggle,
}: {
  exam: JourneyExam;
  expanded: boolean;
  onToggle: () => void;
}) {
  const date = exam.rule_exam_date || exam.config_exam_date || "";

  return (
    <article
      className={`overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
        expanded
          ? "border-[#0b5267] shadow-[0_12px_35px_rgba(5,51,69,0.12)]"
          : "border-slate-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full items-center gap-4 p-4 sm:p-5 text-left"
      >
        {exam.icon ? (
          <div className="relative h-12 w-12 shrink-0 rounded-xl bg-slate-50 p-2">
            <Image
              src={`${API_BASE_URL}/public${exam.icon}`}
              alt={exam.full_name}
              fill
              unoptimized
              className="object-contain p-2"
              sizes="48px"
            />
          </div>
        ) : (
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border text-xs font-black"
            style={{
              backgroundColor: exam.bg_color,
              color: exam.color,
              borderColor: exam.border_color,
            }}
          >
            {exam.short_name.split(" ")[0]}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <h3 className="text-sm sm:text-base font-extrabold text-[#073747]">
            {exam.full_name}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500">
            {date && <span>📅 {date}</span>}
            {exam.seats && <span>{exam.seats} seats</span>}
            {exam.states && <span>{exam.states}</span>}
          </div>
        </div>

        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition ${
            expanded
              ? "rotate-180 bg-[#073747] text-white"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          <BiChevronDown className="text-xl" />
        </span>
      </button>

      {expanded && (
        <div className="border-t border-slate-100 bg-[#f7fafb] p-4 sm:p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-amber-700">
                Eligibility snapshot
              </p>
              <p className="mt-3 text-sm font-bold text-slate-800">
                Minimum percentage
              </p>
              <p className="mt-1 text-xs text-slate-600">
                General: {exam.min_pct_general}% · Reserved:{" "}
                {exam.min_pct_reserved}%
              </p>
              <p className="mt-2 text-xs text-slate-600">
                Mathematics:{" "}
                <span className="font-semibold text-slate-800">
                  {exam.math_req
                    ? exam.math_level || "Required"
                    : "Not required"}
                </span>
              </p>

              {exam.streams?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {exam.streams.slice(0, 5).map((stream) => (
                    <span
                      key={stream}
                      className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600"
                    >
                      {stream}
                    </span>
                  ))}
                  {exam.streams.length > 5 && (
                    <span className="px-1 py-1 text-[10px] text-slate-400">
                      +{exam.streams.length - 5} more
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-amber-700">
                Important dates & details
              </p>
              {exam.conductor && (
                <p className="mt-3 text-xs text-slate-700">
                  Conducted by:{" "}
                  <span className="font-bold">{exam.conductor}</span>
                </p>
              )}
              {exam.reg_start && (
                <p className="mt-2 text-xs text-slate-600">
                  Registration opens: {exam.reg_start}
                </p>
              )}
              {exam.reg_end && (
                <p className="mt-2 text-xs text-slate-600">
                  Registration closes: {exam.reg_end}
                </p>
              )}
              {exam.result_date && (
                <p className="mt-2 text-xs text-slate-600">
                  Result: {exam.result_date}
                </p>
              )}
              {exam.note && (
                <p className="mt-3 border-t border-slate-100 pt-3 text-xs leading-6 text-slate-500">
                  {exam.note}
                </p>
              )}
            </div>
          </div>

          {exam.official_url && (
            <a
              href={exam.official_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="mt-4 inline-flex items-center gap-2 text-xs font-extrabold text-[#08718a] hover:text-amber-700"
            >
              Visit official website <BiArrowToRight />
            </a>
          )}
        </div>
      )}
    </article>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  PANELS                                    */
/* -------------------------------------------------------------------------- */

function WhatPanel() {
  const [comparison, setComparison] = useState("MCA");

  const options = [
    {
      name: "MCA",
      focus: "Computing & software applications",
      outcome: "Software, IT, data, cloud",
      detail:
        "A postgraduate route for building deeper knowledge in computer applications and computing.",
    },
    {
      name: "MBA",
      focus: "Business & management",
      outcome: "Consulting, finance, operations",
      detail:
        "A route for people interested in business strategy, management, operations, and leadership.",
    },
    {
      name: "MTech",
      focus: "Advanced engineering",
      outcome: "Engineering, research, specialised technology",
      detail:
        "A route for deeper study in a specific engineering or technology discipline.",
    },
  ];

  const selected = options.find((item) => item.name === comparison)!;

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="01 / Understand the degree"
        title="What exactly is MCA?"
        description="MCA stands for Master of Computer Applications. It is a postgraduate programme focused on computing, software, and the application of technology to solve problems."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: BiTimeFive,
            label: "Programme duration",
            value: "Often 2 years",
            detail: "Many institutions follow a 4-semester structure.",
            color: "bg-cyan-100 text-cyan-900",
          },
          {
            icon: BiSolidGraduation,
            label: "Qualification",
            value: "Postgraduate",
            detail: "A master's degree after a bachelor's qualification.",
            color: "bg-amber-100 text-amber-900",
          },
          {
            icon: BiCodeAlt,
            label: "Core focus",
            value: "Computing",
            detail: "Programming, systems, software, and applications.",
            color: "bg-purple-100 text-purple-900",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon className="text-2xl" />
              </div>
              <p className="mt-5 text-[10px] font-black uppercase tracking-[0.15em] text-slate-400">
                {item.label}
              </p>
              <p className="mt-1 text-lg font-black text-[#073747]">
                {item.value}
              </p>
              <p className="mt-2 text-xs leading-6 text-slate-500">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-3xl border border-[#0a4052] bg-[#073747]">
        <div className="grid md:grid-cols-[0.9fr_1.1fr]">
          <div className="p-6 sm:p-8 text-white">
            <Eyebrow light>Choose your direction</Eyebrow>
            <h3 className="mt-2 text-2xl font-black">
              MCA vs MBA vs MTech
            </h3>
            <p className="mt-3 text-sm leading-7 text-cyan-50/70">
              These degrees serve different goals. Compare their focus before
              deciding which path makes sense for you.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {options.map((item) => (
                <button
                  key={item.name}
                  onClick={() => setComparison(item.name)}
                  className={`rounded-xl px-4 py-2 text-sm font-extrabold transition ${
                    comparison === item.name
                      ? "bg-amber-400 text-[#302300]"
                      : "border border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-center bg-[#f5f2e9] p-6 sm:p-8">
            <span className="text-xs font-black uppercase tracking-[0.15em] text-amber-700">
              Your selected degree
            </span>
            <h4 className="mt-2 text-3xl font-black text-[#073747]">
              {selected.name}
            </h4>
            <p className="mt-2 text-sm font-bold text-slate-700">
              {selected.focus}
            </p>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              {selected.detail}
            </p>
            <div className="mt-5 rounded-xl border border-[#d9d5c9] bg-white p-4">
              <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                Possible directions
              </p>
              <p className="mt-1 text-sm font-bold text-[#073747]">
                {selected.outcome}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-5">
        <p className="font-extrabold text-amber-950">
          Important before applying
        </p>
        <p className="mt-2 text-sm leading-7 text-amber-950/75">
          MCA duration, eligibility, syllabus, and approval requirements can
          vary by institution. Verify the recognition and current programme
          details of the university you are considering.
        </p>
      </div>
    </div>
  );
}

function WhyPanel() {
  const [showChecklist, setShowChecklist] = useState(false);

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="02 / Make an informed decision"
        title="Is MCA the right next step?"
        description="MCA can be a valuable route, but the degree alone does not guarantee a job. Your goals, college choice, skills, and willingness to build experience all matter."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {WHY_POINTS.map((point) => {
          const Icon = point.icon;
          return (
            <div
              key={point.number}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl"
            >
              <span className="absolute right-4 top-2 text-5xl font-black text-slate-100">
                {point.number}
              </span>
              <div className="relative">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#073747] text-amber-300">
                  <Icon className="text-2xl" />
                </div>
                <h3 className="mt-5 text-base font-extrabold text-[#073747]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  {point.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-[#073747] p-6 text-white">
          <Eyebrow light>MCA may make sense if...</Eyebrow>
          <ul className="mt-4 space-y-3">
            {[
              "You want to build a career in technology.",
              "You need structured learning in computing.",
              "Your target roles or employers value an MCA.",
              "You have shortlisted colleges with a reasonable fee-to-value balance.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-white/80">
                <BiCheck className="mt-0.5 shrink-0 text-xl text-amber-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl border border-rose-200 bg-rose-50 p-6">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-700">
            Think carefully if...
          </p>
          <ul className="mt-4 space-y-3">
            {[
              "You are choosing MCA only because you are unsure what else to do.",
              "The college has unclear placement information.",
              "The fees create a financial burden without a clear plan.",
              "You are expecting the degree alone to guarantee a high salary.",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-rose-950/75">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-rose-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-3xl border border-amber-200 bg-[#fff9e9] p-6 sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Eyebrow>Before you make the decision</Eyebrow>
            <h3 className="mt-2 text-xl font-black text-[#073747]">
              Check these 5 things about a college
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
              Look beyond rankings and placement advertisements. Verify the
              actual programme and student outcomes.
            </p>
          </div>
          <button
            onClick={() => setShowChecklist(!showChecklist)}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#073747] px-4 py-3 text-xs font-extrabold text-white transition hover:bg-[#0b5267]"
          >
            {showChecklist ? "Hide checklist" : "View checklist"}
            <BiChevronDown
              className={`text-lg transition ${showChecklist ? "rotate-180" : ""}`}
            />
          </button>
        </div>

        {showChecklist && (
          <div className="mt-6 grid gap-3 border-t border-amber-200 pt-5 sm:grid-cols-2">
            {[
              "University recognition and programme approval, where applicable",
              "Current syllabus, electives, and practical learning",
              "Placement data with batch size and role details",
              "Total fees, accommodation, and other expenses",
              "Internships, industry exposure, and alumni outcomes",
            ].map((item, index) => (
              <div
                key={item}
                className="flex gap-3 rounded-xl bg-white p-3 text-sm text-slate-700"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-black text-amber-800">
                  {index + 1}
                </span>
                {item}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function ExamsPanel({
  exams,
  loading,
}: {
  exams: JourneyExam[];
  loading: boolean;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="space-y-7">
      <SectionHeading
        eyebrow="03 / Find your admission route"
        title="Which MCA entrance exams should you know?"
        description="MCA admissions can happen through national, state, and university-level entrance examinations. Explore the available exams and always verify eligibility in the latest official brochure."
      />

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            title: "National-level",
            detail: "Participating national institutions",
            icon: "🇮🇳",
          },
          {
            title: "State-level",
            detail: "Participating state institutions",
            icon: "📍",
          },
          {
            title: "University-level",
            detail: "Individual university admissions",
            icon: "🏛️",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#073747] text-xl">
              {item.icon}
            </span>
            <div>
              <p className="text-sm font-extrabold text-[#073747]">
                {item.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-black text-[#073747]">
            Explore entrance exams
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Select an exam to view its details.
          </p>
        </div>
        <span className="rounded-full bg-[#073747] px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-white">
          {loading ? "Loading" : `${exams.length} exams`}
        </span>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-14 text-center">
          <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-amber-500 border-t-transparent" />
          <p className="mt-3 text-sm text-slate-500">
            Loading entrance exam details...
          </p>
        </div>
      ) : exams.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="font-bold text-[#073747]">
            Exam details are being updated.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Please check again soon.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {exams.map((exam) => (
            <ExamCard
              key={exam.exam_id}
              exam={exam}
              expanded={expandedId === exam.exam_id}
              onToggle={() =>
                setExpandedId(
                  expandedId === exam.exam_id ? null : exam.exam_id,
                )
              }
            />
          ))}
        </div>
      )}

      <DarkCallout
        eyebrow="Your next step"
        title="Not sure which exams you are eligible for?"
        action={
          <AmberButton href="/tools/eligibility">
            Check my eligibility
          </AmberButton>
        }
      >
        Use the eligibility tool to understand which entrance routes may be
        relevant to your academic background. Final eligibility must always be
        confirmed using the current official exam brochure.
      </DarkCallout>
    </div>
  );
}

function TimelinePanel({
  exams,
  loading,
}: {
  exams: JourneyExam[];
  loading: boolean;
}) {
  const liveEvents = exams.filter(
    (exam) => exam.rule_exam_date || exam.config_exam_date,
  );

  return (
    <div className="space-y-7">
      <SectionHeading
        eyebrow="04 / Plan the admission cycle"
        title="Your MCA admission timeline"
        description="The sequence below is an illustrative admission cycle. Actual application windows, exam dates, results, and counselling schedules vary by examination and year."
      />

      <div className="relative">
        <div className="absolute bottom-6 left-[17px] top-6 w-0.5 bg-slate-200 sm:left-[23px]" />
        <div className="space-y-3">
          {STATIC_TIMELINE.map((item, index) => (
            <div key={item.phase} className="relative flex gap-4 sm:gap-5">
              <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-4 border-[#f8f7f3] bg-[#073747] text-[10px] font-black text-amber-300 sm:h-12 sm:w-12">
                {index + 1}
              </div>
              <div className="mb-1 flex-1 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 transition hover:border-amber-300 hover:shadow-lg">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-black tracking-[0.15em] text-amber-700">
                    {item.phase}
                  </span>
                  <span
                    className={`rounded-md border px-2 py-1 text-[9px] font-black tracking-wider ${toneClasses[item.tone]}`}
                  >
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-2 text-sm sm:text-base font-extrabold text-[#073747]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs sm:text-sm leading-6 text-slate-500">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {!loading && liveEvents.length > 0 && (
        <div className="rounded-3xl border border-cyan-200 bg-cyan-50 p-5 sm:p-6">
          <Eyebrow>Exam dates in our database</Eyebrow>
          <h3 className="mt-2 text-xl font-black text-[#073747]">
            Keep track of exam dates
          </h3>
          <p className="mt-2 text-xs leading-6 text-slate-600">
            Dates shown here are based on the information currently available
            in our exam database. Confirm every date with the official exam
            authority before making plans.
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {liveEvents.map((exam) => (
              <div
                key={exam.exam_id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white bg-white p-4"
              >
                <span className="text-sm font-extrabold text-[#073747]">
                  {exam.short_name}
                </span>
                <span className="rounded-lg bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900">
                  {exam.rule_exam_date || exam.config_exam_date}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-3xl border border-amber-200 bg-[#fff8e8] p-6">
        <div className="flex items-start gap-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400 text-2xl text-amber-950">
            <BiBookOpen />
          </span>
          <div>
            <h3 className="font-extrabold text-[#073747]">
              Prepare your documents early
            </h3>
            <p className="mt-2 text-sm leading-7 text-slate-600">
              Keep your marksheets, graduation documents, identity proof,
              category certificate (if applicable), photographs, and scanned
              signatures organised. Each exam may ask for a different set of
              documents.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function McaLifePanel() {
  const [openSem, setOpenSem] = useState(0);

  return (
    <div className="space-y-7">
      <SectionHeading
        eyebrow="05 / Make your degree count"
        title="What happens during MCA?"
        description="The exact syllabus differs by university, but your time should go beyond classroom subjects. Build fundamentals, explore a technical direction, and create evidence of what you can do."
      />

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            title: "Learn",
            detail: "Understand CS fundamentals and core subjects.",
            icon: "📚",
          },
          {
            title: "Build",
            detail: "Apply your learning through practical projects.",
            icon: "🛠️",
          },
          {
            title: "Prepare",
            detail: "Develop internship and interview readiness.",
            icon: "🎯",
          },
        ].map((item, index) => (
          <div
            key={item.title}
            className={`rounded-2xl p-5 ${
              index === 1
                ? "bg-amber-400 text-[#332300]"
                : "bg-[#073747] text-white"
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <h3 className="mt-4 text-lg font-black">{item.title}</h3>
            <p
              className={`mt-2 text-xs leading-6 ${
                index === 1 ? "text-amber-950/75" : "text-white/65"
              }`}
            >
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-4">
          <Eyebrow>Explore the programme</Eyebrow>
          <h3 className="mt-2 text-xl font-black text-[#073747]">
            A typical MCA learning journey
          </h3>
        </div>

        <div className="space-y-3">
          {MCA_SEMESTERS.map((sem, index) => {
            const isOpen = openSem === index;
            return (
              <div
                key={sem.sem}
                className={`overflow-hidden rounded-2xl border bg-white transition ${
                  isOpen
                    ? "border-[#0b5267] shadow-[0_12px_30px_rgba(5,51,69,0.10)]"
                    : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenSem(isOpen ? -1 : index)}
                  className="flex w-full items-center gap-4 p-4 sm:p-5 text-left"
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-black ${
                      isOpen
                        ? "bg-[#073747] text-amber-300"
                        : "bg-slate-100 text-[#073747]"
                    }`}
                  >
                    0{index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-base font-black text-[#073747]">
                      {sem.sem}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-slate-500">
                      {sem.label}
                    </p>
                  </div>
                  <BiChevronDown
                    className={`shrink-0 text-xl text-slate-400 transition ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 bg-[#f7fafb] p-4 sm:p-5">
                    <p className="text-sm leading-6 text-slate-600">
                      {sem.description}
                    </p>
                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      {sem.subjects.map((subject) => (
                        <div
                          key={subject}
                          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs font-semibold text-slate-700"
                        >
                          <BiCheck className="shrink-0 text-lg text-emerald-600" />
                          {subject}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 rounded-xl border-l-4 border-amber-400 bg-amber-50 p-4">
                      <p className="text-[10px] font-black uppercase tracking-wider text-amber-800">
                        Your focus
                      </p>
                      <p className="mt-1 text-xs leading-6 text-amber-950/80">
                        {sem.focus}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <DarkCallout
        eyebrow="The part many students overlook"
        title="Don't wait until your final semester to become job-ready."
      >
        Start building projects early. Learn to use Git, write readable code,
        understand databases, explain your decisions, and collaborate with
        others. These habits help turn academic knowledge into practical
        engineering ability.
      </DarkCallout>

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          {
            number: "01",
            title: "Strong fundamentals",
            detail: "Programming, DSA, DBMS, OS, and networking.",
          },
          {
            number: "02",
            title: "Practical projects",
            detail: "Build and document projects that solve real problems.",
          },
          {
            number: "03",
            title: "Industry exposure",
            detail: "Look for internships, collaboration, and interview practice.",
          },
        ].map((item) => (
          <div
            key={item.number}
            className="rounded-2xl border border-slate-200 bg-white p-5"
          >
            <p className="text-3xl font-black text-amber-500">
              {item.number}
            </p>
            <h4 className="mt-3 font-extrabold text-[#073747]">
              {item.title}
            </h4>
            <p className="mt-2 text-xs leading-6 text-slate-500">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function CareerPanel({
  salary,
  loading,
}: {
  salary: JourneySalarySnapshot[];
  loading: boolean;
}) {
  const [selectedPath, setSelectedPath] = useState(0);
  const activePath = CAREER_PATHS[selectedPath];
  const ActiveIcon = activePath.icon;

  return (
    <div className="space-y-8">
      <SectionHeading
        eyebrow="06 / Think beyond the degree"
        title="Where can an MCA take you?"
        description="MCA can open different technical directions. Your career path will depend on your interests, skills, projects, experience, and the opportunities available in the market."
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {CAREER_PATHS.map((path, index) => {
          const Icon = path.icon;
          const active = selectedPath === index;
          return (
            <button
              type="button"
              key={path.path}
              onClick={() => setSelectedPath(index)}
              className={`flex items-center gap-4 rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-[#073747] bg-[#073747] text-white shadow-lg"
                  : "border-slate-200 bg-white text-[#073747] hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  active
                    ? "bg-amber-400 text-[#332300]"
                    : "bg-[#e9f3f5] text-[#073747]"
                }`}
              >
                <Icon className="text-2xl" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold">
                  {path.path}
                </span>
                <span
                  className={`mt-1 block text-[11px] leading-5 ${
                    active ? "text-white/60" : "text-slate-500"
                  }`}
                >
                  {path.roles}
                </span>
              </span>
              <BiChevronRight
                className={`shrink-0 text-xl ${
                  active ? "text-amber-300" : "text-slate-300"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="overflow-hidden rounded-3xl border border-amber-200 bg-[#fff8e8]">
        <div className="grid md:grid-cols-[0.75fr_1.25fr]">
          <div className="flex flex-col justify-between bg-amber-400 p-6 sm:p-8 text-[#332300]">
            <div>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073747] text-amber-300">
                <ActiveIcon className="text-2xl" />
              </span>
              <p className="mt-6 text-[10px] font-black uppercase tracking-[0.18em]">
                Selected career direction
              </p>
              <h3 className="mt-2 text-2xl font-black leading-tight">
                {activePath.path}
              </h3>
            </div>
            <p className="mt-6 text-xs font-semibold text-amber-950/70">
              Select another career card above to explore a different path.
            </p>
          </div>

          <div className="p-6 sm:p-8">
            <p className="text-[10px] font-black uppercase tracking-[0.15em] text-amber-800">
              Roles you can explore
            </p>
            <p className="mt-2 text-sm font-bold leading-7 text-[#073747]">
              {activePath.roles}
            </p>
            <div className="mt-6 border-t border-amber-200 pt-5">
              <p className="text-[10px] font-black uppercase tracking-[0.15em] text-amber-800">
                Skills to work on
              </p>
              <p className="mt-2 text-sm leading-7 text-slate-700">
                {activePath.skills}
              </p>
            </div>
          </div>
        </div>
      </div>

      {!loading && salary.length > 0 && (
        <div>
          <div className="mb-4">
            <Eyebrow>Understand the earning landscape</Eyebrow>
            <h3 className="mt-2 text-xl font-black text-[#073747]">
              Salary insights by specialisation
            </h3>
            <p className="mt-2 text-xs leading-6 text-slate-500">
              These are indicative figures from the available dataset, not
              guaranteed salary offers. Actual compensation varies by employer,
              location, college, skills, experience, and market conditions.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {salary.map((item) => (
              <div
                key={item.specialisation}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="bg-[#073747] px-4 py-3">
                  <p className="text-sm font-extrabold text-white">
                    {item.specialisation}
                  </p>
                </div>
                <div className="space-y-3 p-4">
                  {[
                    {
                      label: "Entry level",
                      value: item.entry_salary,
                      color: "text-cyan-800",
                    },
                    {
                      label: "Mid level",
                      value: item.mid_salary,
                      color: "text-amber-700",
                    },
                    {
                      label: "Senior level",
                      value: item.senior_salary,
                      color: "text-emerald-700",
                    },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="flex items-center justify-between gap-3"
                    >
                      <span className="text-xs font-medium text-slate-500">
                        {row.label}
                      </span>
                      <span className={`text-sm font-black ${row.color}`}>
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-slate-100 bg-slate-50 px-4 py-3 text-[10px] leading-5 text-slate-500">
                  {item.tier_label}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {loading && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
          Loading salary insights...
        </div>
      )}

      <DarkCallout
        eyebrow="Make a practical career plan"
        title="Don't choose a specialisation only because it sounds popular."
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <AmberButton href="/tools/salary">
              Explore salary calculator
            </AmberButton>
            <Link
              href="/tools/eligibility"
              className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Check eligibility
            </Link>
          </div>
        }
      >
        Start with the kind of problems you enjoy solving. Then look at the
        skills required, entry-level roles, learning resources, and the
        opportunities available to you.
      </DarkCallout>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              MOBILE STAGE MENU                             */
/* -------------------------------------------------------------------------- */

function MobileStageSheet({
  open,
  onClose,
  stageIndex,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  stageIndex: number;
  onSelect: (index: number) => void;
}) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:hidden"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-[#031923]/65 backdrop-blur-sm" />

      <div
        className="relative max-h-[85vh] w-full overflow-y-auto rounded-t-[2rem] bg-[#f8f7f3] pb-8 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex justify-center py-3">
          <div className="h-1 w-10 rounded-full bg-slate-300" />
        </div>

        <div className="flex items-center justify-between border-b border-slate-200 px-6 pb-4">
          <div>
            <Eyebrow>Your roadmap</Eyebrow>
            <h2 className="mt-1 text-xl font-black text-[#073747]">
              Jump to a stage
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close stage menu"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl text-slate-600 shadow-sm"
          >
            ×
          </button>
        </div>

        <div className="space-y-2 p-4">
          {STAGES.map((stage, index) => {
            const Icon = stage.icon;
            const active = index === stageIndex;
            const done = index < stageIndex;

            return (
              <button
                key={stage.id}
                onClick={() => {
                  onSelect(index);
                  onClose();
                }}
                className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition ${
                  active
                    ? "border-[#073747] bg-[#073747] text-white"
                    : "border-slate-200 bg-white text-[#073747]"
                }`}
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                    active
                      ? "bg-amber-400 text-[#332300]"
                      : "bg-slate-100 text-[#073747]"
                  }`}
                >
                  {done ? <BiCheck className="text-2xl" /> : <Icon className="text-2xl" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-extrabold">
                    {stage.label}
                  </span>
                  <span
                    className={`mt-1 block text-xs ${
                      active ? "text-white/60" : "text-slate-400"
                    }`}
                  >
                    {stage.phase}
                  </span>
                </span>
                {active && (
                  <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider text-[#332300]">
                    Current
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                MAIN PAGE                                   */
/* -------------------------------------------------------------------------- */

export default function MCAJourneyPage() {
  const [stageIndex, setStageIndex] = useState(0);
  const [journeyData, setJourneyData] = useState<JourneyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [showSheet, setShowSheet] = useState(false);

  useEffect(() => {
    let active = true;

    mcaToolsService
      .getJourneyData()
      .then((data) => {
        if (active) setJourneyData(data);
      })
      .catch((error) => {
        console.error("Unable to load MCA journey data:", error);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const exams = journeyData?.exams ?? [];
  const salary = journeyData?.salary_snapshot ?? [];

  const stage = STAGES[stageIndex];
  const StageIcon = stage.icon;
  const isFirst = stageIndex === 0;
  const isLast = stageIndex === STAGES.length - 1;
  const progress = ((stageIndex + 1) / STAGES.length) * 100;

  const goToStage = (index: number) => {
    setStageIndex(Math.max(0, Math.min(STAGES.length - 1, index)));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const previous = () => goToStage(stageIndex - 1);
  const next = () => goToStage(stageIndex + 1);

  return (
    <main className="min-h-screen overflow-hidden bg-[#f8f7f3] text-slate-800">
      {/* -------------------------------- HERO -------------------------------- */}

      <section className="relative isolate overflow-hidden bg-[#031f2b]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-40 -top-32 h-[30rem] w-[30rem] rounded-full bg-cyan-500/15 blur-[100px]" />
          <div className="absolute -right-40 top-20 h-[28rem] w-[28rem] rounded-full bg-amber-500/10 blur-[100px]" />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_30%,rgba(255,255,255,0.025)_30.2%,transparent_30.5%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.35)_100%)]" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          {STARS.map((star) => (
            <span
              key={star.id}
              className={`absolute rounded-full ${
                star.amber ? "bg-amber-300" : "bg-white"
              }`}
              style={{
                top: star.top,
                left: star.left,
                width: star.w,
                height: star.w,
                opacity: star.opacity,
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-300/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                The MCA roadmap
                <span className="text-white/30">/</span>
                {new Date().getFullYear()}
              </div>

              <h1 className="mt-6 max-w-3xl text-[2.6rem] font-black leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Your MCA journey.
                <span className="block text-amber-300">
                  From entrance to career.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-cyan-50/65 sm:text-base sm:leading-8">
                One practical guide to help you understand the degree, explore
                entrance exams, choose a college, make the most of MCA, and plan
                your next career move.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => goToStage(0)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 text-sm font-black text-[#302300] shadow-xl shadow-amber-950/20 transition hover:-translate-y-1 hover:bg-amber-300"
                >
                  Explore the roadmap <BiArrowToRight className="text-xl" />
                </button>
                <a
                  href="#journey-roadmap"
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-bold text-white/80 transition hover:bg-white/10"
                >
                  See all 6 stages
                </a>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6">
                {[
                  "Entrance exams",
                  "College decisions",
                  "Career planning",
                ].map((item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2 text-xs font-semibold text-white/55"
                  >
                    <BiCheck className="text-lg text-amber-300" />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Hero visual card */}
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-4 rounded-[2rem] bg-cyan-300/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/15 bg-[#f5f2e9] p-5 shadow-2xl sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-[0.18em] text-amber-700">
                      Your roadmap
                    </p>
                    <p className="mt-1 text-lg font-black text-[#073747]">
                      Six steps. One direction.
                    </p>
                  </div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#073747] text-amber-300">
                    <BiSolidGraduation className="text-2xl" />
                  </div>
                </div>

                <div className="mt-6 space-y-2">
                  {STAGES.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => goToStage(index)}
                        className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${
                          index === stageIndex
                            ? "bg-[#073747] text-white shadow-lg"
                            : "bg-white text-[#073747] hover:bg-amber-50"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                            index === stageIndex
                              ? "bg-amber-400 text-[#332300]"
                              : "bg-[#e9f1f2] text-[#073747]"
                          }`}
                        >
                          <Icon className="text-xl" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-xs font-extrabold">
                            {item.label}
                          </span>
                          <span
                            className={`mt-0.5 block text-[10px] ${
                              index === stageIndex
                                ? "text-white/55"
                                : "text-slate-400"
                            }`}
                          >
                            {item.phase}
                          </span>
                        </span>
                        <span
                          className={`text-[10px] font-black ${
                            index === stageIndex
                              ? "text-amber-300"
                              : "text-slate-300"
                          }`}
                        >
                          {item.number}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 rounded-xl bg-amber-100 p-3.5">
                  <p className="text-xs font-extrabold text-amber-950">
                    Clarity before confidence.
                  </p>
                  <p className="mt-1 text-[11px] leading-5 text-amber-950/65">
                    Understand your options before making a two-year decision.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------- ROADMAP NAV ---------------------------- */}

      <section
        id="journey-roadmap"
        className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl"
      >
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between gap-4">
            <div className="hidden min-w-0 sm:block">
              <p className="text-[9px] font-black uppercase tracking-[0.18em] text-amber-700">
                Your progress
              </p>
              <p className="mt-0.5 truncate text-xs font-extrabold text-[#073747]">
                {stage.label}
              </p>
            </div>

            {/* Desktop navigation */}
            <nav className="hidden flex-1 items-center justify-between gap-2 sm:flex">
              {STAGES.map((item, index) => {
                const Icon = item.icon;
                const active = index === stageIndex;
                const done = index < stageIndex;

                return (
                  <button
                    key={item.id}
                    onClick={() => goToStage(index)}
                    title={item.label}
                    className={`group flex min-w-0 items-center gap-2 rounded-xl px-2.5 py-2 transition ${
                      active
                        ? "bg-[#073747] text-white"
                        : "text-slate-400 hover:bg-slate-100 hover:text-[#073747]"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        active
                          ? "bg-amber-400 text-[#332300]"
                          : done
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-slate-100 text-slate-500 group-hover:bg-white"
                      }`}
                    >
                      {done ? (
                        <BiCheck className="text-xl" />
                      ) : (
                        <Icon className="text-lg" />
                      )}
                    </span>
                    <span className="hidden min-[900px]:block text-[10px] font-extrabold">
                      {item.short}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile navigation */}
            <div className="flex w-full items-center justify-between gap-3 sm:hidden">
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#073747] text-amber-300">
                  <StageIcon className="text-xl" />
                </span>
                <div className="min-w-0">
                  <p className="text-[9px] font-black uppercase tracking-wider text-amber-700">
                    {stage.phase}
                  </p>
                  <p className="truncate text-xs font-extrabold text-[#073747]">
                    {stage.label}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowSheet(true)}
                className="shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-extrabold text-[#073747]"
              >
                All stages
              </button>
            </div>
          </div>

          <div className="mt-3 h-1 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-700 via-cyan-600 to-amber-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {/* ------------------------------ MAIN CONTENT -------------------------- */}

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_250px]">
          <div className="min-w-0">
            {/* Stage heading */}
            <div className="mb-9">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#073747] text-amber-300 shadow-lg shadow-cyan-950/10">
                  <StageIcon className="text-2xl" />
                </span>
                <div>
                  <Eyebrow>{stage.phase}</Eyebrow>
                  <p className="mt-1 text-xs font-semibold text-slate-400">
                    Stage {stageIndex + 1} of {STAGES.length}
                  </p>
                </div>
              </div>

              <h2 className="mt-5 text-2xl font-black tracking-tight text-[#073747] sm:text-3xl">
                {stage.label}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
                {stage.description}
              </p>
            </div>

            {/* Current stage panel */}
            <div key={stage.id} className="animate-[fadeIn_.3s_ease-out]">
              {stage.id === "what" && <WhatPanel />}
              {stage.id === "why" && <WhyPanel />}
              {stage.id === "exams" && (
                <ExamsPanel exams={exams} loading={loading} />
              )}
              {stage.id === "timeline" && (
                <TimelinePanel exams={exams} loading={loading} />
              )}
              {stage.id === "mca-life" && <McaLifePanel />}
              {stage.id === "career" && (
                <CareerPanel salary={salary} loading={loading} />
              )}
            </div>

            {/* Previous / Next navigation */}
            <div className="mt-12 flex items-center justify-between gap-3 border-t border-slate-200 pt-6">
              <button
                onClick={previous}
                disabled={isFirst}
                className={`inline-flex min-w-0 items-center gap-2 rounded-xl px-3 py-3 text-left text-xs font-extrabold transition sm:px-4 ${
                  isFirst
                    ? "cursor-not-allowed text-slate-300"
                    : "border border-slate-200 bg-white text-[#073747] hover:border-[#073747] hover:shadow-md"
                }`}
              >
                <BiArrowBack className="shrink-0 text-lg" />
                <span className="hidden sm:inline">
                  {isFirst ? "Beginning" : STAGES[stageIndex - 1].short}
                </span>
                <span className="sm:hidden">Previous</span>
              </button>

              <div className="flex items-center gap-1.5">
                {STAGES.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => goToStage(index)}
                    aria-label={`Go to ${item.label}`}
                    className={`h-2 rounded-full transition-all ${
                      index === stageIndex
                        ? "w-7 bg-amber-500"
                        : index < stageIndex
                          ? "w-2 bg-[#073747]"
                          : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                disabled={isLast}
                className={`inline-flex min-w-0 items-center gap-2 rounded-xl px-4 py-3 text-xs font-extrabold transition ${
                  isLast
                    ? "cursor-not-allowed border border-slate-200 text-slate-300"
                    : "bg-[#073747] text-white shadow-lg shadow-cyan-950/10 hover:-translate-y-0.5 hover:bg-[#0b5267]"
                }`}
              >
                <span className="hidden sm:inline">
                  {isLast ? "Completed" : STAGES[stageIndex + 1].short}
                </span>
                <span className="sm:hidden">
                  {isLast ? "Completed" : "Next"}
                </span>
                <BiArrowToRight className="shrink-0 text-lg" />
              </button>
            </div>
          </div>

          {/* Desktop side panel */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 space-y-4">
              <div className="rounded-2xl bg-[#073747] p-5 text-white shadow-xl shadow-cyan-950/10">
                <Eyebrow light>On this journey</Eyebrow>
                <p className="mt-2 text-lg font-black">
                  Your next step starts with clarity.
                </p>
                <p className="mt-2 text-xs leading-6 text-white/60">
                  Move through each stage at your own pace. You can revisit any
                  section whenever you need it.
                </p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full rounded-full bg-amber-400 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="mt-2 text-[10px] font-bold text-amber-300">
                  {Math.round(progress)}% explored
                </p>
              </div>

              <div className="rounded-2xl border border-amber-200 bg-[#fff8e8] p-5">
                <p className="text-[10px] font-black uppercase tracking-[0.15em] text-amber-800">
                  Need a starting point?
                </p>
                <p className="mt-2 text-sm font-extrabold leading-6 text-[#073747]">
                  Check your MCA entrance eligibility.
                </p>
                <p className="mt-2 text-xs leading-6 text-slate-500">
                  Understand which exam routes may match your academic
                  background.
                </p>
                <Link
                  href="/tools/eligibility"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-black text-[#073747] hover:text-amber-700"
                >
                  Check eligibility <BiArrowToRight className="text-lg" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* --------------------------------- CTA -------------------------------- */}

      <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-8 lg:px-10">
        <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-3 shadow-[0_20px_60px_rgba(5,51,69,0.07)] sm:p-5">
          <StartJourneyCard />
        </div>
      </section>

      {/* ------------------------------- FOOTER ------------------------------- */}

      <footer className="border-t border-white/10 bg-[#031f2b] px-5 py-8 text-center">
        <p className="text-sm font-black text-white">
          Clarity <span className="text-amber-300">Before</span> Confidence.
        </p>
        <p className="mt-2 text-xs text-white/40">
          Make informed decisions about your MCA journey with Crackora.
        </p>
      </footer>

      <MobileStageSheet
        open={showSheet}
        onClose={() => setShowSheet(false)}
        stageIndex={stageIndex}
        onSelect={goToStage}
      />
    </main>
  );
}