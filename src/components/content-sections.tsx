import { Fragment } from "react";

import { BenchmarkPreview } from "@/components/benchmark-preview";
import { BibtexToggle } from "@/components/bibtex-toggle";
import { GitHubStars } from "@/components/github-stars";
import {
  type BenchmarkImage,
  type LinkKind,
  type Publication,
  SELF_NAME,
  advisors,
  authorName,
  education,
  honorsAndAwards,
  isCoFirst,
  modelReleases,
  news,
  profile,
  projects,
  publications,
  service,
} from "@/data/profile";

const LINK_LABELS: Record<LinkKind, string> = {
  paper: "Paper",
  code: "Code",
  huggingFace: "HF Papers",
  leaderboard: "Leaderboard",
  website: "Website",
  contributors: "Contributors",
  productHunt: "Product Hunt",
};

const LINK_ORDER: LinkKind[] = [
  "paper",
  "code",
  "huggingFace",
  "leaderboard",
  "website",
  "contributors",
  "productHunt",
];

function SectionTitle({ id, emoji, children }: { id: string; emoji: string; children: React.ReactNode }) {
  return (
    <h1
      id={`${id}-title`}
      className="mt-8 mb-3 border-b border-rule pb-2 text-[1.4rem] leading-tight font-bold"
    >
      <span aria-hidden="true" className="mr-1.5">
        {emoji}
      </span>
      {children}
    </h1>
  );
}

function ExternalLink({ href, children, className = "prose-link" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

/** Renders `**bold**` markers used in the data file. */
function RichText({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : <Fragment key={i}>{part}</Fragment>,
  );
}

function AdvisorList() {
  return advisors.map((advisor, i) => (
    <Fragment key={advisor.name}>
      {i > 0 ? " and " : null}
      <ExternalLink href={advisor.href}>
        {advisor.title} {advisor.name}
      </ExternalLink>
    </Fragment>
  ));
}

export function AboutSection() {
  const venues = new Intl.ListFormat("en").format(profile.highlightVenues);
  const school = education[0];

  return (
    <section id="about-me" aria-label="About me" className="flex flex-col gap-2.5">
      <p>
        I am currently a master&apos;s student at the {school.department},{" "}
        <ExternalLink href={school.schoolUrl}>{school.school}</ExternalLink>, advised by{" "}
        <AdvisorList />.
      </p>
      <p>
        My research interests include <strong>Agentic Reinforcement Learning</strong> in
        complex interactive environments, with applications in tool-use, deep research,
        and code agents.
      </p>
      <p>{`I have published in venues including ${venues}.`}</p>
      <p>
        Find my daily notes and updates on{" "}
        <ExternalLink href={profile.xiaohongshu}>Xiaohongshu</ExternalLink>. Feel free to
        reach out at{" "}
        <a href={`mailto:${profile.email}`} className="prose-link">
          {profile.email}
        </a>
        .
      </p>
    </section>
  );
}

export function NewsSection() {
  if (news.length === 0) return null;
  return (
    <section id="news" aria-labelledby="news-title">
      <SectionTitle id="news" emoji="🔥">
        News
      </SectionTitle>
      <ul
        aria-label="News updates"
        tabIndex={0}
        className="max-h-32 list-disc space-y-1 overflow-y-auto pr-3 pl-6"
      >
        {news.map((item, i) => (
          <li key={i}>
            <em>{item.date}</em>: &nbsp;
            <RichText text={item.text} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function Authors({ authors }: { authors: string[] }) {
  return authors.map((author, i) => {
    const name = authorName(author);
    return (
      <Fragment key={`${name}-${i}`}>
        {i > 0 ? ", " : null}
        <span className="whitespace-nowrap">
          {name === SELF_NAME ? <strong className="text-[#2f3437]">{name}</strong> : name}
          {isCoFirst(author) ? <sup>†</sup> : null}
        </span>
      </Fragment>
    );
  });
}

function PublicationLinks({ pub, leadingSeparator = false }: { pub: Publication; leadingSeparator?: boolean }) {
  const links = LINK_ORDER.filter((kind) => pub.links[kind]);
  if (links.length === 0 && !pub.bibtex) return null;

  return (
    <>
      {leadingSeparator && " "}
      <span className="inline-block max-w-full">
        {links.map((kind, index) => (
          <Fragment key={kind}>
            {index > 0 && " "}{(leadingSeparator || index > 0) && <>|&nbsp;</>}
            <ExternalLink href={pub.links[kind]!} className="prose-link font-bold">
              {pub.linkLabels?.[kind] ?? LINK_LABELS[kind]}
              {kind === "code" && pub.githubStars !== undefined && (
                <GitHubStars repositoryUrl={pub.links[kind]!} initialCount={pub.githubStars} />
              )}
            </ExternalLink>
          </Fragment>
        ))}
        {pub.bibtex && (
          <>
            {links.length > 0 && " "}{(leadingSeparator || links.length > 0) && <>|&nbsp;</>}
            <BibtexToggle bibtex={pub.bibtex} />
          </>
        )}
      </span>
    </>
  );
}

function PublicationEntry({ pub, figure }: { pub: Publication; figure?: BenchmarkImage }) {
  const badge = [pub.venue, pub.year, pub.track].filter(Boolean).join(" ");
  const titleHref = pub.url ?? pub.links.paper;
  const title = (
    <>
      {pub.highlight ? <span className="text-award">({pub.highlight}) </span> : null}
      {titleHref ? (
        <ExternalLink href={titleHref}>{pub.title}</ExternalLink>
      ) : (
        <span className="font-medium text-[#2f3437]">{pub.title}</span>
      )}
    </>
  );
  const credits = (
    <>
      <Authors authors={pub.authors} />
      {pub.role && <span className="whitespace-nowrap"> ({pub.role})</span>}
      <PublicationLinks pub={pub} leadingSeparator />
    </>
  );

  if (figure) {
    return (
      <li className="grid list-none items-center gap-x-5 gap-y-2 py-2 sm:grid-cols-[minmax(0,14.5rem)_minmax(0,1fr)]">
        <div className="min-w-0 space-y-1 sm:order-2">
          <div className="leading-snug font-semibold">{title}</div>
          <div className="text-sm">{credits}</div>
        </div>
        <BenchmarkPreview
          title={pub.title}
          badge={badge}
          className="w-full max-w-xs sm:order-1 sm:max-w-none"
          {...figure}
        />
      </li>
    );
  }

  return (
    <li className="pl-0.5">
      <span className="venue-badge">{badge}</span>{" "}
      {title}, {credits}
    </li>
  );
}

export function ModelReleasesSection() {
  return (
    <section id="model-releases" aria-labelledby="model-releases-title">
      <SectionTitle id="model-releases" emoji="🚀">
        Model Releases
      </SectionTitle>
      <ul className="divide-y divide-rule">
        {modelReleases.map((model) => (
          <li
            key={model.title}
            className="grid items-center gap-x-5 gap-y-3 py-4 first:pt-0 last:pb-0 sm:grid-cols-[minmax(0,14.5rem)_minmax(0,1fr)]"
          >
            <BenchmarkPreview title={model.title} badge={String(model.year)} {...model.benchmark} />
            <div className="min-w-0 space-y-1">
              <h2 className="text-base leading-snug font-semibold">
                <ExternalLink href={model.url}>{model.title}</ExternalLink>
              </h2>
              <p className="text-sm text-subtle">
                <Authors authors={model.authors} />
              </p>
              <p>{model.summary}</p>
              <div className="text-sm">
                <PublicationLinks pub={model} />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PublicationsSection() {
  return (
    <section id="publications" aria-labelledby="publications-title">
      <SectionTitle id="publications" emoji="📝">
        Publications
      </SectionTitle>
      <p className="mb-3 text-[0.93rem] text-subtle">
        <sup>†</sup> denotes equal contribution. Full list on{" "}
        <ExternalLink href={profile.scholar}>Google Scholar</ExternalLink>.
      </p>
      <ul translate="no" className="notranslate list-disc space-y-2.5 pl-6">
        {publications.map((pub) => (
          <PublicationEntry key={pub.title} pub={pub} />
        ))}
      </ul>
    </section>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <SectionTitle id="projects" emoji="🛠️">
        Projects
      </SectionTitle>
      <ul translate="no" className="notranslate list-disc space-y-2.5 pl-6">
        {projects.map((project) => (
          <PublicationEntry key={project.title} pub={project} figure={project.figure} />
        ))}
      </ul>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" aria-labelledby="education-title">
      <SectionTitle id="education" emoji="📖">
        Education
      </SectionTitle>
      <ul className="list-disc space-y-1 pl-6">
        {education.map((item) => (
          <li key={`${item.school}-${item.start}`}>
            <em>
              {item.start} - {item.end}
            </em>
            , {item.degree}, {item.department},{" "}
            <ExternalLink href={item.schoolUrl}>{item.school}</ExternalLink>. Advised by{" "}
            <AdvisorList />.
          </li>
        ))}
      </ul>
    </section>
  );
}

export function HonorsAndAwardsSection() {
  return (
    <section id="honors-and-awards" aria-labelledby="honors-and-awards-title">
      <SectionTitle id="honors-and-awards" emoji="🎖">
        Honors and Awards
      </SectionTitle>
      <ul className="list-disc space-y-1 pl-6">
        {honorsAndAwards.map((item) => (
          <li key={`${item.title}-${item.date}`}>
            <time dateTime={item.date} className="italic">{item.date.replace("-", ".")}</time>{" "}
            {item.title}, {item.institution}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ServiceSection() {
  return (
    <section id="service" aria-labelledby="service-title">
      <SectionTitle id="service" emoji="🤝">
        Academic Service
      </SectionTitle>
      <ul className="list-disc space-y-1 pl-6">
        {service.map((item) => (
          <li key={item.role}>
            <strong>{item.role}</strong>:{" "}
            {item.venues.map((venue, i) => (
              <Fragment key={venue}>
                {/* Venue names contain commas, so keep each one whole and separate with "·". */}
                <span className="whitespace-nowrap">
                  {venue}
                  {i < item.venues.length - 1 ? <span className="text-subtle"> ·</span> : null}
                </span>{" "}
              </Fragment>
            ))}
          </li>
        ))}
      </ul>
    </section>
  );
}
