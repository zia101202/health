import Image from "next/image";
//update gitube graph
const HOW_STEPS = [
  {
    step: "1. Choose a physician advisor",
    desc: "Browse doctor profiles and specialties to find your perfect match.",
    image: "/videoCall/v1.png",
    objectPosition: "center 15%",
    overlay: { name: "Sergio E. Trevino", specialty: "Critical Care Specialist" },
  },
  {
    step: "2. Book a session",
    desc: "Book paid hourly advisory time based on the physician's availability and pricing.",
    image: "/videoCall/v2.svg",
  },
  {
    step: "3. Get in touch with your physician",
    desc: "Coordinate your call with your physician via internal messaging.",
    image: "/videoCall/v3.svg",
  },
  {
    step: "4. Join your session",
    desc: "Meet by video or phone call with the physician advisor for education, context, and guidance.",
    image: "/videoCall/v4.svg",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-14 sm:py-20 lg:py-24 px-4 sm:px-6">
      <div className="max-w-[1320px] mx-auto flex flex-col gap-8 sm:gap-14">
        <h2 className="text-[#0a0a1a] text-[36px] text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-center max-w-[800px] mx-auto leading-tight">
          Four simple steps to get <span className="text-[#3260ec]">physician guidance</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 justify-items-center lg:justify-items-stretch">
          {HOW_STEPS.map(({ step, desc, image, objectPosition, overlay }) => (
            <div key={step} className="flex flex-col gap-4 sm:gap-5 w-full sm:max-w-[321px] lg:max-w-none lg:min-w-[321px]">
              <div className="relative w-full aspect-[321/354] sm:max-w-[321px] lg:w-[321px] lg:min-w-[321px] lg:h-[354px] rounded-[20px] overflow-hidden mx-auto lg:mx-0">
                <Image
                  src={image}
                  alt={step}
                  width={321}
                  height={354}
                  className="w-full h-full shrink-0 select-none object-cover"
                  style={objectPosition ? { objectPosition } : undefined}
                  sizes="(max-width: 640px) 100vw, 321px"
                />
                {overlay && (
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-[14px] px-4 py-3"
                    style={{ background: 'linear-gradient(135deg, rgba(80,80,80,0.65) 0%, rgba(60,60,60,0.55) 100%)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
                  >
                    <div className="flex flex-col min-w-0">
                      <span className="text-white font-semibold text-[14px] sm:text-[16px] leading-tight truncate">{overlay.name}</span>
                      <span className="text-white/70 text-[8px] sm:text-[11px] leading-tight mt-0.5">{overlay.specialty}</span>
                    </div>
                    <div className="flex items-center gap-1.5 bg-[#3260ec] rounded-full px-3 py-1.5 shrink-0">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M9 12l2 2 4-4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M12 2l2.09 1.91L17 3.18l.73 2.91 2.27 1.91-.27 3 1.27 2.73L18.27 16l-.73 2.91-2.91.73L12 22l-2.09-1.91L7 20.82l-.73-2.91L4 15.91l.27-3L3 10.18 5.73 8l.73-2.91L9.37 4.36 12 2z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
                      </svg>
                      <span className="text-white font-semibold text-[10px] sm:text-[12px] whitespace-nowrap">Verified Expert</span>
                    </div>
                  </div>
                )}
              </div>
              <div>
                <p className="text-[#0a0a1a] font-hanken font-semibold text-[18px] leading-none mb-1" style={{ letterSpacing: '-0.04em' }}>{step}</p>
                <p className="text-[#555] font-['Inter',sans-serif] font-normal text-[14px] sm:text-[16px] leading-[21px] sm:leading-[23px]" style={{ letterSpacing: '-1%' }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
