import React from "react";
import { motion } from "framer-motion";
import { C, SPRING, body } from "../theme";

export default function Btn({ children, solid, href, ...rest }) {
  const Tag = href ? motion.a : motion.button;
  const link = href ? { href, target: "_blank", rel: "noreferrer" } : {};
  return (
    <Tag
      whileTap={{ scale: 0.95 }} whileHover={{ y: -2 }} transition={SPRING}
      className={`inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-semibold ${solid ? "dk-link" : "cursor-link"}`}
      style={{ ...body, borderColor: C.ink, background: solid ? C.ink : "transparent", color: solid ? C.paper : C.ink }}
      {...link} {...rest}
    >{children}</Tag>
  );
}
