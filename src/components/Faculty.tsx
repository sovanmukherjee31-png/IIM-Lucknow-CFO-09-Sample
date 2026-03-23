import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const faculty = [
  {
    name: "Dr. Rajesh V. Iyer",
    title: "Former CEO, Multi-National Finance Group",
    description: "Expert in global capital markets and IPO strategies. Directed over $40B in market capitalization shifts.",
    tag: "NYSE CEO Credential",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx-Ie_3bgpufyniMX9SEJaaPSU8AKU542XC-BuzBtlVHg2CqYUEsAKYuwJ4qbOPlSSvmgyiEHfgzSSGwQ6Rpu8PpgDaK5hxxEIMUl9WV1_GFH49AzvtnleZ-_GeE7d9reSwdyLexyAd1yGO1M31N46EZiwOwBF8mQ1eF2Z1y2W4a8oy_hUUMX0zSzWOm4ok7nDt0tGLWxP0dGLS1rhOwu5ItwZHqWuJ0xx-Mprho4YaMyzpFgVBfqtAO39v-JC-kZyM9h6q8sWa6oA",
  },
  {
    name: "Prof. Ananya Sen",
    title: "Economic Policy Consultant to GOI",
    description: "Leading authority on fiscal policy and corporate governance in emerging economies.",
    tag: "National Advisor",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDgGbRBV9rv_oupFAx2RV7GKkzUn460RFqFwc-U7HzOIpfWayNS-HsJ-aw0aAk9ml9n7UmlvifwPQOzXG1Zp5jHMvpDsxu2lrKAEC6OdDHCbyfG1RNeLuVyDSSoVif1HYC0OnNss_j6X52lLvWnoaVumOabQpz2_7jui1Rx-yXIMn8-hwo4At3AU4BQRQMbz14CrYjcQDMf3aw2tk2Hqi8AlNBnw4OS0UtDRn_QWS8aeDrPWhbtMLV26oP1uovlaSAf4bQuVUI9ni4N",
  },
];

export default function Faculty() {
  return (
    <section className="py-24 bg-primary-container text-white" id="faculty">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4 flex flex-col justify-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold mb-8 leading-tight">
              Mentorship by <br />
              <span className="text-secondary-fixed-dim italic">Global Icons.</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-10">
              Learn from the architects of global economies. Our faculty board includes former CEOs of Fortune 500 companies and advisors to national governments.
            </p>
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="text-secondary-fixed-dim w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-white text-lg">Elite Practitioner Network</p>
                <p className="text-sm text-slate-400">Exclusively for IIML CFO Cohort</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {faculty.map((member) => (
              <motion.div
                key={member.name}
                whileHover={{ y: -5 }}
                className="bg-primary p-8 rounded-lg border border-white/10 hover:border-secondary/50 transition-all group"
              >
                <div className="flex items-start justify-between mb-8">
                  <div className="w-24 h-24 bg-surface-container rounded-md overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-500">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="text-[10px] font-body uppercase tracking-widest py-1 px-2 bg-secondary/20 text-secondary-fixed-dim border border-secondary/30">
                    {member.tag}
                  </span>
                </div>
                <h4 className="font-headline text-2xl font-bold mb-1">{member.name}</h4>
                <p className="text-secondary-fixed-dim text-xs font-bold mb-4 uppercase tracking-widest">
                  {member.title}
                </p>
                <p className="text-slate-400 text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
