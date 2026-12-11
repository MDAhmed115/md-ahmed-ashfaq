import React from "react";
import { C, mono, display, body, host } from "../theme";
import data from "../data/portfolioData.json";
import Btn from "./Btn";
import { PrinterIcon, MailIcon, MapPinIcon, GitHubIcon, LinkedInIcon } from "./Icons";

const H = ({ children }) => (
  <h2 className="mb-2 mt-5 border-b pb-1 text-[13px] font-bold" style={{ ...display, borderColor: C.ink }}>{children}</h2>
);
const Row = ({ left, right, children }) => (
  <div className="cv-item mb-2">
    <div className="flex justify-between gap-4">
      <p className="font-bold">{left}</p>
      <p className="shrink-0 text-right" style={mono}>{right}</p>
    </div>
    {children}
  </div>
);
const Item = ({ Icon, href, children }) => {
  const inner = <><Icon size={12} /> <span>{children}</span></>;
  const cls = "inline-flex items-center gap-1.5";
  return href ? <a href={href} className={cls}>{inner}</a> : <span className={cls}>{inner}</span>;
};

export default function CV() {
  const p = data.profile, S = data.skills;
  const projects = data.projects.filter((x) => x.featured !== false);
  return (
    <section className="cv-wrap px-4 pb-36 pt-10 md:px-12">
      <div className="no-print mx-auto mb-5 flex max-w-[52rem] items-center justify-between gap-3">
        <p className="text-sm" style={mono}>A4, plain text for ATS. Runs to as many pages as needed.</p>
        <Btn solid onClick={() => window.print()}><PrinterIcon /> Save as PDF</Btn>
      </div>
      <article className="cv-sheet mx-auto max-w-[52rem] border bg-white p-8 text-[13px] leading-[1.5] md:p-12" style={{ borderColor: C.line, ...body, color: C.ink }}>
        <header className="flex items-start justify-between gap-5">
          <div className="min-w-0">
            <h1 className="text-4xl font-bold leading-none" style={display}>{p.name}</h1>
            <p className="mt-2 text-[12px] font-medium" style={mono}>{p.handle.replace(/[</>]/g, "")}</p>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px]" style={mono}>
              <Item Icon={MapPinIcon}>{p.location}</Item>
              <Item Icon={MailIcon} href={`mailto:${p.email}`}>{p.email}</Item>
              <Item Icon={LinkedInIcon} href={p.linkedin}>{host(p.linkedin)}</Item>
              <Item Icon={GitHubIcon} href={p.github}>{host(p.github)}</Item>
            </p>
          </div>
          <img src="/cv-pic.jpg" alt={`Portrait of ${p.name}`} className="h-20 w-20 shrink-0 rounded-xl border border-[#0A0A0B] object-cover" width="80" height="80" />
        </header>

        <section><H>Summary</H><p>{p.bio}</p></section>

        <section>
          <H>Education</H>
          {data.education.map((e) => (
            <Row key={e.school} left={e.school} right={e.period}>
              <p>{e.degree}</p>
              <p>{e.details}</p>
            </Row>
          ))}
        </section>

        <section>
          <H>Experience</H>
          {data.experience.map((e) => (
            <Row key={e.role} left={`${e.role}${e.organization ? `, ${e.organization}` : ""}`} right={e.period}>
              <p>{e.summary}</p>
            </Row>
          ))}
        </section>

        <section>
          <H>Best Projects</H>
          {projects.map((x) => (
            <div key={x.id} className="cv-item mb-2">
              <p><span className="font-bold">{x.title}</span> ({x.year}). {x.oneLiner} {x.impact}</p>
              <p className="text-[11px]" style={mono}>{x.stack.join(", ")} | {x.repoUrl ? host(x.repoUrl) : "n8n workflow"}{x.liveUrl ? ` | ${host(x.liveUrl)}` : ""}</p>
            </div>
          ))}
        </section>

        <section>
          <H>Skills</H>
          <p><b>Languages:</b> {S.languages.join(", ")}</p>
          <p><b>Frameworks:</b> {S.frameworks.join(", ")}</p>
          <p><b>Tools:</b> {S.systemsAndTools.join(", ")}</p>
          {S.design && <p><b>Design:</b> {S.design.join(", ")}</p>}
        </section>

        <section>
          <H>Leadership</H>
          {data.activities.map((a) => (
            <Row key={a.role} left={`${a.role}, ${a.org}`} right={a.period} />
          ))}
        </section>

        <section>
          <H>Workshops & Courses</H>
          {data.certifications.map((x) => (
            <Row key={x.title} left={`${x.title}, ${x.org}`} right={x.period} />
          ))}
        </section>

        <section>
          <H>Hobbies</H>
          {data.hobbies.map((h) => (
            <p key={h.name}><b>{h.name}:</b> {h.detail}</p>
          ))}
        </section>
      </article>
    </section>
  );
}
