import React from "react";
import { motion } from "framer-motion";
import { C, SPRING, mono, display, body } from "../theme";
import data from "../data/portfolioData.json";
import {
  MailIcon, MapPinIcon, GraduationCapIcon, ArrowUpRightIcon,
  GitHubIcon, LinkedInIcon, WhatsAppIcon, InstagramIcon, DiscordIcon,
} from "./Icons";

const p = data.profile;
const LINKS = [
  { label: "GitHub", href: p.github, Icon: GitHubIcon },
  { label: "LinkedIn", href: p.linkedin, Icon: LinkedInIcon },
  { label: "WhatsApp", href: p.whatsapp, Icon: WhatsAppIcon },
  { label: "Instagram", href: p.instagram, Icon: InstagramIcon },
  { label: "Discord", href: p.discord, Icon: DiscordIcon },
  { label: "Email", href: `mailto:${p.email}`, Icon: MailIcon },
];

function Cell({ Icon, label, children }) {
  return (
    <div className="p-6 md:p-10" style={{ background: C.paper }}>
      <p className="mb-3 flex items-center gap-2 text-xs" style={{ ...mono, color: C.accent }}><Icon /> {label}</p>
      {children}
    </div>
  );
}

export default function About() {
  return (
    <section className="grid gap-px" style={{ background: C.line }}>
      <div className="grid gap-px md:grid-cols-3">
        <Cell Icon={MapPinIcon} label="Based in"><p className="text-lg font-medium" style={display}>{p.location}</p></Cell>
        <Cell Icon={GraduationCapIcon} label="Studying"><p className="text-lg font-medium" style={display}>{p.education}</p></Cell>
        <Cell Icon={MailIcon} label="Contact">
          <a href={`mailto:${p.email}`} className="break-all text-sm font-medium underline decoration-1 underline-offset-4 md:text-base" style={display}>{p.email}</a>
        </Cell>
      </div>

      <div className="grid gap-px md:grid-cols-[1.45fr_1fr]">
        <div className="p-6 md:p-10" style={{ background: C.stone }}>
          <p className="max-w-2xl text-lg leading-relaxed" style={body}>{p.bio}</p>
        </div>
        <div className="p-6 md:p-10" style={{ background: C.paper }}>
          <h2 className="mb-5 text-2xl font-bold" style={display}>Contact me</h2>
          <div className="flex flex-wrap gap-2">
            {LINKS.map(({ label, href, Icon }) => (
              <motion.a
                key={label} href={href} target={label === "Email" ? undefined : "_blank"} rel="noreferrer"
                whileHover={{ y: -3 }} whileTap={{ scale: 0.94 }} transition={SPRING}
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
                style={{ ...body, borderColor: C.ink }}
              >
                <Icon /> {label} <ArrowUpRightIcon />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
