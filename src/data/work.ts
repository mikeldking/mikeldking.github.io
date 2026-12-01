export interface Job {
  company: string;
  /** Most recent title at the company. */
  role?: string;
  /** First year in the role. */
  start: number;
  /** Last year in the role. Leave out for the current job. */
  end?: number;
  /** Company site. The row links to it when set. */
  href?: string;
}

/** Job history, newest first, one row per company. Shown on the home page and in its Markdown twin. */
export const WORK: Job[] = [
  { company: "Arize AI", role: "Head of Open Source, Founding Engineer", start: 2020, href: "https://arize.com" },
  { company: "Engine ML", role: "Founding Engineer", start: 2019, end: 2020 },
  { company: "Apple", role: "Senior UI Engineer", start: 2015, end: 2019 },
  { company: "Fluke Networks", role: "Software Engineer", start: 2008, end: 2015 },
];

/** `2020–Now` for the current job, `2016–2020` for a past one, `2016` for a single year. */
export function formatYears(job: Job): string {
  if (job.end === job.start) return String(job.start);
  return `${job.start}–${job.end ?? "Now"}`;
}
