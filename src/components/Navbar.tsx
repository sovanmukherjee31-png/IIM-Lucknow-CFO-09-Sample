import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/95 backdrop-blur-sm border-b border-primary/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex justify-between items-center">
        <div className="font-headline font-black text-primary uppercase tracking-widest text-lg lg:text-xl">
          IIM Lucknow CFO Programme
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {["Curriculum", "Admissions", "Faculty", "Eligibility"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-primary font-medium font-headline tracking-tight text-lg hover:text-secondary transition-colors duration-300"
            >
              {item}
            </a>
          ))}
          <button className="bg-secondary text-white px-6 py-2 rounded-md font-bold uppercase tracking-wider text-sm hover:bg-secondary/90 transition-all shadow-sm">
            Apply Now
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-surface border-b border-primary/5 px-6 py-8 space-y-6"
        >
          {["Curriculum", "Admissions", "Faculty", "Eligibility"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="block text-primary font-medium font-headline text-xl"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
          <button className="w-full bg-secondary text-white py-4 rounded-md font-bold uppercase tracking-widest text-sm">
            Apply Now
          </button>
        </motion.div>
      )}
    </nav>
  );
}
