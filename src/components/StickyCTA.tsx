export default function StickyCTA() {
  return (
    <div className="fixed bottom-0 left-0 w-full z-[60] py-4 bg-surface-container-lowest/90 backdrop-blur-md border-t border-outline-variant/20 shadow-[0_-10px_40px_rgba(0,0,0,0.08)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        <div className="hidden md:block">
          <span className="block text-[10px] font-body uppercase tracking-[0.2em] text-secondary font-extrabold mb-0.5">Admissions Closing Soon</span>
          <span className="block font-headline text-lg font-bold text-primary">CFO Programme Cohort 04</span>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <button className="flex-1 md:flex-none px-8 py-3 border-2 border-secondary text-secondary font-bold text-sm uppercase tracking-widest hover:bg-secondary/5 transition-colors">
            Download Syllabus
          </button>
          <button className="flex-1 md:flex-none px-12 py-3 gold-metallic text-white font-bold text-sm uppercase tracking-widest shadow-xl hover:scale-[1.02] active:scale-95 transition-all">
            Apply Now
          </button>
        </div>
      </div>
    </div>
  );
}
