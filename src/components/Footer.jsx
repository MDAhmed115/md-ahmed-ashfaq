import React from "react";
import { C, mono } from "../theme";
import data from "../data/portfolioData.json";

export default function Footer() {
  return (
    <footer className="no-print border-t px-5 pb-28 pt-6 text-xs md:px-12" style={{ ...mono, borderColor: C.line }}>
      &copy; {new Date().getFullYear()} {data.profile.name}
    </footer>
  );
}
