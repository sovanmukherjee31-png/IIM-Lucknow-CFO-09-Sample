import { motion } from "motion/react";
import { Award, GraduationCap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDI0TupKGdKrwHsrGILp8g0w87XMfkLDC9uxEk33n3yEnxvsIY0oRBJRft976i-Satm9gBGju2dz1mrUdZK8aKYeqhiTvFKOk88XVeDqlCckuR--XB8zUq_5dYjPyKc1UMGwPdpkn3n-oAtzaVDF7_8jSnMZJNboemWRRkaNfzIUEBgBrieW7EmKs3IG1lqTMRHtfMAwztOjGY6mbUwyWNWT7YAalfomh5PwQoGwV7m4NsU1lTuT-VuG7vxpGzXm-233JaLxGL8LOS3"
          alt="IIM Lucknow Campus"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-16">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 text-white"
        >
          <span className="inline-block py-1 px-3 bg-secondary/20 border border-secondary/30 text-secondary-fixed-dim font-body text-xs tracking-[0.2em] uppercase mb-6">
            Executive Education • IIM Lucknow
          </span>
          <h1 className="font-headline text-5xl md:text-7xl font-black leading-[1.1] mb-8 tracking-tight">
            From Financial <span className="italic text-secondary-fixed-dim">Steward</span> to Strategic <span className="block">Architect.</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-xl leading-relaxed font-light mb-10">
            Master the high-stakes evolution of modern finance. Designed for senior executives ready to command the boardroom and drive global value.
          </p>
          <div className="flex flex-wrap gap-8 items-center">
            <div className="flex items-center gap-3">
              <Award className="text-secondary w-8 h-8" />
              <span className="font-body text-sm tracking-wide">Triple Crown Accredited</span>
            </div>
            <div className="hidden sm:block w-px h-8 bg-white/20"></div>
            <div className="flex items-center gap-3">
              <GraduationCap className="text-secondary w-8 h-8" />
              <span className="font-body text-sm tracking-wide">IIML Executive Alumni Status</span>
            </div>
          </div>
        </motion.div>

        {/* Right Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="lg:col-span-5"
        >
          <div className="glass-panel p-8 lg:p-10 rounded-xl shadow-2xl border border-white/20">
            <h3 className="font-headline text-2xl font-bold text-primary mb-2">Check Your Eligibility</h3>
            <p className="text-on-surface-variant text-sm mb-8">Determine your fit for the cohort in under 60 seconds.</p>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <label className="block text-xs font-body uppercase tracking-widest text-secondary mb-1">Professional Experience</label>
                <select className="w-full bg-transparent border-b border-outline/30 py-2 focus:border-secondary focus:ring-0 transition-all text-on-surface outline-none cursor-pointer">
                  <option>10-15 Years</option>
                  <option>15-20 Years</option>
                  <option>20+ Years</option>
                </select>
              </div>
              <div className="relative">
                <label className="block text-xs font-body uppercase tracking-widest text-secondary mb-1">Current Role</label>
                <input
                  className="w-full bg-transparent border-b border-outline/30 py-2 focus:border-secondary focus:ring-0 transition-all text-on-surface outline-none placeholder:text-outline/50"
                  placeholder="e.g. VP Finance"
                  type="text"
                />
              </div>
              <div className="relative">
                <label className="block text-xs font-body uppercase tracking-widest text-secondary mb-1">Direct Work Email</label>
                <input
                  className="w-full bg-transparent border-b border-outline/30 py-2 focus:border-secondary focus:ring-0 transition-all text-on-surface outline-none placeholder:text-outline/50"
                  placeholder="executive@company.com"
                  type="email"
                />
              </div>
              <button className="w-full gold-metallic text-white font-bold py-4 rounded-md shadow-lg hover:opacity-90 transition-opacity uppercase tracking-widest text-sm mt-4">
                Get Programme Details
              </button>
              <p className="text-[10px] text-center text-outline uppercase tracking-widest mt-4">
                Limited Cohort Capacity • High Selectivity
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
