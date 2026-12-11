import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Stack from "./components/Stack";
import CV from "./components/CV";
import Drawer from "./components/Drawer";
import Dock from "./components/Dock";
import Footer from "./components/Footer";
import DotBackground from "./components/DotBackground";

export default function App() {
  const [view, setView] = useState("overview");
  const [project, setProject] = useState(null);
  const go = (v) => { setView(v); window.scrollTo({ top: 0 }); };
  return (
    <div className="app-root relative min-h-screen text-ink">
      <DotBackground />
      <AnimatePresence mode="wait">
        <motion.main className="relative z-10" key={view} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }}>
          {view === "overview" && (<><Hero go={go} /><About /></>)}
          {view === "work" && <Work open={setProject} />}
          {view === "stack" && <Stack />}
          {view === "cv" && <CV />}
        </motion.main>
      </AnimatePresence>
      {view !== "cv" && <div className="relative z-10"><Footer /></div>}
      <Drawer project={project} close={() => setProject(null)} />
      <Dock view={view} setView={go} />
    </div>
  );
}
