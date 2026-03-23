export default function Footer() {
  return (
    <footer className="bg-primary-container py-20 px-6 lg:px-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 text-left">
        <div>
          <div className="font-headline font-bold text-white text-2xl mb-6 uppercase tracking-widest">IIM Lucknow</div>
          <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
            The Indian Institute of Management Lucknow is one of the premier business schools in Asia, dedicated to creating future leaders through academic excellence.
          </p>
        </div>

        <div>
          <h5 className="text-secondary-fixed-dim font-bold mb-8 text-sm uppercase tracking-[0.2em]">Quick Links</h5>
          <ul className="space-y-4">
            {["Privacy Policy", "Terms of Service", "Contact Us", "Brochure Download"].map((link) => (
              <li key={link}>
                <a href="#" className="text-slate-400 text-sm hover:text-secondary-fixed-dim transition-colors">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h5 className="text-secondary-fixed-dim font-bold mb-8 text-sm uppercase tracking-[0.2em]">Accreditation</h5>
          <div className="flex gap-6 items-center flex-wrap">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAnUx9aeJRIvOD3D2VcSOIWy8byRLGOnoDhAGa0vk4V5U8x0lYtL2DSvFeV5VlCERGSygKW9ziD3RtQ2tMR-P1AKHwBH4kA1LHnhAd_dklegQX1iZPnG4kDXw8uEwy_c2MElCFDfyGPxEAJN2_sGB4-sTtfCT5Lvme9lnrg4LXoYoJXBoh-Md9pdbPE9Qj_ZNSfIHCR_ZwbxgDLVz5-Sf9lmiR8j94vwY3Ww8LDPWSGtcI16cr1sY2uoVYZZfvTCmS_-qgBkvuR3s3T"
              alt="AACSB"
              className="h-8 opacity-40 grayscale brightness-200 hover:opacity-100 transition-opacity"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAb9A9v6HYJi1DKBuubdDMdactQfrFHPJDrQxV2zmItHj_-nOMPh2ZdLq4Qz_AAkbyJ7EXaz1ONLEA0jIqzwvHdPoqI5wh9nlFxuWtKO8k3CLrxjxBQ5h8tZeoFqg1q-4htgmpKnH9dMPomQOqhvhsT0zTgtufgbVCbcbg8FLi96e_P7o2YwkjUALWcWBCNfHXZxLTHGEIM6bq36CT07b19BYPgVZJACjpHjZyq7Axk16avrdoWxb9MylWuspw7elDD2O1BIQNCqqiz"
              alt="AMBA"
              className="h-8 opacity-40 grayscale brightness-200 hover:opacity-100 transition-opacity"
              referrerPolicy="no-referrer"
            />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAECGMNUgZUJGLIDYTZV5aweyvrAQ38mtPkcCs0OcTpUHHEPYOkeLdt52rwlDW89Qanx5P8Ry70672VM1Y4NWMktQL-OI4eQ4q26NXkQIZWKxEMigt6H1oivvL35ab_TiQry1jNiQUujn2UMAJnzCPG1ly2nbWfcjoKgMQrWpu9pQvxeQGzF5N9gB2JaMDCVTdFmqWaB_TKBIqwjKoi9L4ku0rUhMJ5KK-BdpYkIF6EF314DySrsNV9k32To1AlVvQBydMbIVKX-t70"
              alt="EQUIS"
              className="h-8 opacity-40 grayscale brightness-200 hover:opacity-100 transition-opacity"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="text-slate-500 text-[10px] mt-10 uppercase tracking-widest">
            © 2024 IIM Lucknow Executive Education. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
